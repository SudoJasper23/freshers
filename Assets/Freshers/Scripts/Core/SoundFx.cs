using System;
using Freshers.Player;
using UnityEngine;

namespace Freshers.Core
{
    /// <summary>
    /// Placeholder sound effects, synthesised in code so there are no audio files yet:
    /// interact blip, money in / money out, message pop, mission fanfare, footsteps.
    /// Listens to existing events, so other systems don't need to know it exists.
    /// M mutes (remembered between sessions). Swap in real clips later via the public fields.
    /// </summary>
    public class SoundFx : MonoBehaviour
    {
        const string MuteKey = "freshers_muted";
        const int Rate = 44100;

        public static SoundFx Instance { get; private set; }

        [Header("Optional real clips (leave empty for the synth placeholders)")]
        public AudioClip interact, moneyIn, moneyOut, message, mission, step;

        [SerializeField, UnityEngine.Range(0f, 1f)] float volume = 0.6f;

        AudioSource source;
        Transform player;
        Vector3 lastPos;
        float stepTimer;
        int lastBalance = int.MinValue;
        int lastMissionNumber = -1;
        int lastSfxFrame = -1;
        bool messagePending;

        public bool Muted { get; private set; }

        void Awake()
        {
            if (Instance != null && Instance != this) { Destroy(this); return; }
            Instance = this;
            source = gameObject.AddComponent<AudioSource>();
            source.playOnAwake = false;
            source.spatialBlend = 0f;

            if (interact == null) interact = Tone("Interact", 0.09f, 880f, 1320f, Wave.Sine, 0.5f);
            if (moneyIn == null) moneyIn = Arp("MoneyIn", new[] { 988f, 1319f }, 0.07f, Wave.Square, 0.25f);
            if (moneyOut == null) moneyOut = Tone("MoneyOut", 0.14f, 520f, 330f, Wave.Triangle, 0.45f);
            if (message == null) message = Tone("Message", 0.06f, 660f, 700f, Wave.Sine, 0.35f);
            if (mission == null) mission = Arp("Mission", new[] { 523f, 659f, 784f, 1047f }, 0.11f, Wave.Square, 0.22f);
            if (step == null) step = Noise("Step", 0.045f, 0.18f);

            Muted = PlayerPrefs.GetInt(MuteKey, 0) == 1;
        }

        void Start()
        {
            GameEvents.OnActivityCompleted += HandleActivity;
            Notify.OnShown += HandleNotify;
            if (Economy.Instance != null)
            {
                lastBalance = Economy.Instance.BalancePence;
                Economy.Instance.OnBalanceChanged += HandleBalance;
            }
            var pc = FindAnyObjectByType<PlayerController>();
            if (pc != null) { player = pc.transform; lastPos = player.position; }
        }

        void OnDestroy()
        {
            GameEvents.OnActivityCompleted -= HandleActivity;
            Notify.OnShown -= HandleNotify;
            if (Economy.Instance != null) Economy.Instance.OnBalanceChanged -= HandleBalance;
            if (Instance == this) Instance = null;
        }

        void Update()
        {
            if (InputShim.MutePressed)
            {
                Muted = !Muted;
                PlayerPrefs.SetInt(MuteKey, Muted ? 1 : 0);
                PlayerPrefs.Save();
                Notify.Show(Muted ? "Sound off (M to turn it back on)" : "Sound on");
            }

            // Mission complete: the tracker's mission number goes up.
            var tracker = Missions.MissionTracker.Instance;
            if (tracker != null)
            {
                if (lastMissionNumber >= 0 && tracker.MissionNumber > lastMissionNumber) Play(mission, 1f);
                lastMissionNumber = tracker.MissionNumber;
            }

            Footsteps();
        }

        void Footsteps()
        {
            if (player == null || Time.deltaTime <= 0f) return;
            Vector3 d = player.position - lastPos;
            d.y = 0f;
            lastPos = player.position;
            float speed = d.magnitude / Time.deltaTime;
            if (speed < 0.5f || speed > 30f) { stepTimer = 0f; return; } // standing still, or teleported
            stepTimer -= Time.deltaTime;
            if (stepTimer <= 0f)
            {
                stepTimer = speed > 6f ? 0.28f : 0.42f;
                Play(step, 0.5f, UnityEngine.Random.Range(0.85f, 1.15f));
            }
        }

        void HandleActivity(string id)
        {
            if (id == "Sleep" || id.StartsWith("Lecture:")) return;
            Play(interact, 1f);
        }

        // Messages often arrive with another sound (money, interact): only pop when nothing else played.
        void HandleNotify(string text) => messagePending = true;

        void LateUpdate()
        {
            if (messagePending && lastSfxFrame != Time.frameCount) Play(message, 0.8f);
            messagePending = false;
        }

        void HandleBalance(int balance)
        {
            if (lastBalance != int.MinValue && balance != lastBalance)
                Play(balance > lastBalance ? moneyIn : moneyOut, 1f);
            lastBalance = balance;
        }

        public void Play(AudioClip clip, float vol, float pitch = 1f)
        {
            if (Muted || clip == null || source == null) return;
            if (clip != step) lastSfxFrame = Time.frameCount;
            source.pitch = pitch;
            source.PlayOneShot(clip, vol * volume);
        }

        // ---------- tiny synth ----------

        enum Wave { Sine, Square, Triangle }

        static float Osc(Wave w, float phase)
        {
            switch (w)
            {
                case Wave.Square: return Mathf.Sin(phase) >= 0f ? 1f : -1f;
                case Wave.Triangle: return Mathf.PingPong(phase / Mathf.PI, 2f) - 1f;
                default: return Mathf.Sin(phase);
            }
        }

        static float Envelope(float t, float length)
        {
            float attack = Mathf.Min(0.005f, length * 0.1f);
            if (t < attack) return t / attack;
            return Mathf.Clamp01(1f - (t - attack) / (length - attack));
        }

        static AudioClip Tone(string name, float length, float fromHz, float toHz, Wave w, float amp)
        {
            int n = Mathf.CeilToInt(length * Rate);
            var data = new float[n];
            float phase = 0f;
            for (int i = 0; i < n; i++)
            {
                float t = (float)i / Rate;
                float hz = Mathf.Lerp(fromHz, toHz, t / length);
                phase += 2f * Mathf.PI * hz / Rate;
                data[i] = Osc(w, phase) * Envelope(t, length) * amp;
            }
            return Make(name, data);
        }

        static AudioClip Arp(string name, float[] notes, float noteLength, Wave w, float amp)
        {
            int per = Mathf.CeilToInt(noteLength * Rate);
            var data = new float[per * notes.Length];
            for (int k = 0; k < notes.Length; k++)
            {
                float phase = 0f;
                for (int i = 0; i < per; i++)
                {
                    float t = (float)i / Rate;
                    phase += 2f * Mathf.PI * notes[k] / Rate;
                    data[k * per + i] = Osc(w, phase) * Envelope(t, noteLength) * amp;
                }
            }
            return Make(name, data);
        }

        static AudioClip Noise(string name, float length, float amp)
        {
            int n = Mathf.CeilToInt(length * Rate);
            var data = new float[n];
            var rng = new System.Random(7);
            float lp = 0f;
            for (int i = 0; i < n; i++)
            {
                float t = (float)i / Rate;
                float white = (float)(rng.NextDouble() * 2.0 - 1.0);
                lp += (white - lp) * 0.15f; // soft low-pass: a scuff, not a hiss
                data[i] = lp * Envelope(t, length) * amp * 3f;
            }
            return Make(name, data);
        }

        static AudioClip Make(string name, float[] data)
        {
            var clip = AudioClip.Create(name, data.Length, 1, Rate, false);
            clip.SetData(data, 0);
            return clip;
        }
    }
}
