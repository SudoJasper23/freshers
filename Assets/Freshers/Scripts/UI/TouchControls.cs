using System.Collections.Generic;
using Freshers.Core;
using Freshers.Player;
using UnityEngine;
#if ENABLE_INPUT_SYSTEM
using UnityEngine.InputSystem;
#endif

namespace Freshers.UI
{
    /// <summary>
    /// On-screen controls for phones and tablets (most people open a shared link on their phone).
    ///  - Left side: floating thumbstick to walk (push further to run).
    ///  - Right side: drag to turn the camera.
    ///  - Buttons: E (interact), RUN (toggle), >> (hold to skip time), II (pause).
    /// Switches on automatically on mobile browsers, or as soon as a touch is seen.
    /// Feeds InputShim, so gameplay code doesn't care where input comes from.
    /// </summary>
    [DefaultExecutionOrder(-200)] // before the player and interactor read input this frame
    public class TouchControls : MonoBehaviour
    {
        public static bool Active { get; private set; }

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        static void ResetStatics() => Active = false;

        [SerializeField] float stickRadius = 70f;      // virtual pixels
        [SerializeField] float lookSensitivity = 0.12f;

        struct TouchInfo
        {
            public int id;
            public Vector2 pos;   // GUI space (virtual pixels, y down)
            public bool began, ended;
        }

        enum Role { None, Stick, Look, Button }

        readonly Dictionary<int, Role> roles = new Dictionary<int, Role>();
        readonly Dictionary<int, Vector2> lastPos = new Dictionary<int, Vector2>();
        readonly List<TouchInfo> touches = new List<TouchInfo>();
        int stickId = -1, ffId = -1;
        Vector2 stickOrigin, stickPos;
        bool runToggle;
        Texture2D disc;
        GUIStyle btnLabel;

        void Awake()
        {
            Active = Application.isMobilePlatform;
        }

        // Button centres and radii in virtual pixels (right-hand cluster, bottom right).
        Vector2 EPos => new Vector2(HudLayout.Width - 100f, HudLayout.Height - 115f);
        Vector2 RunPos => new Vector2(HudLayout.Width - 220f, HudLayout.Height - 75f);
        Vector2 FfPos => new Vector2(HudLayout.Width - 220f, HudLayout.Height - 175f);
        Vector2 PausePos => new Vector2(HudLayout.Width - 100f, HudLayout.Height - 235f);
        const float ERadius = 55f, SmallRadius = 38f, PauseRadius = 30f;

        void Update()
        {
            ReadTouches();
            if (touches.Count > 0) Active = true;
            if (!Active) return;

            bool uiOpen = StartScreen.IsShowing || PauseMenu.IsOpen || ChoiceMenu.IsOpen;
            Vector2 look = Vector2.zero;
            InputShim.TouchFastForward = false;

            foreach (var t in touches)
            {
                if (t.began)
                {
                    lastPos[t.id] = t.pos;
                    roles[t.id] = uiOpen ? Role.None : Classify(t);
                }
                roles.TryGetValue(t.id, out var role);
                lastPos.TryGetValue(t.id, out var prev);

                switch (role)
                {
                    case Role.Stick:
                        if (t.began) { stickId = t.id; stickOrigin = t.pos; }
                        if (t.id == stickId) stickPos = t.pos;
                        break;
                    case Role.Look:
                        look += (t.pos - prev) * lookSensitivity * new Vector2(1f, -1f);
                        break;
                    case Role.Button:
                        if (t.id == ffId && !t.ended) InputShim.TouchFastForward = true;
                        break;
                }

                lastPos[t.id] = t.pos;
                if (t.ended)
                {
                    if (t.id == stickId) stickId = -1;
                    if (t.id == ffId) ffId = -1;
                    roles.Remove(t.id);
                    lastPos.Remove(t.id);
                }
            }

            if (stickId >= 0 && !uiOpen)
            {
                Vector2 d = (stickPos - stickOrigin) / stickRadius;
                d.y = -d.y; // GUI y grows downward; forward is up
                InputShim.TouchMove = Vector2.ClampMagnitude(d, 1f);
                InputShim.TouchRun = runToggle || d.magnitude > 1.3f;
            }
            else
            {
                InputShim.TouchMove = Vector2.zero;
                InputShim.TouchRun = runToggle;
            }
            InputShim.TouchLook = uiOpen ? Vector2.zero : look;
        }

        Role Classify(TouchInfo t)
        {
            if (Hit(t.pos, EPos, ERadius)) { InputShim.TapInteract(); return Role.Button; }
            if (Hit(t.pos, RunPos, SmallRadius)) { runToggle = !runToggle; return Role.Button; }
            if (Hit(t.pos, FfPos, SmallRadius)) { ffId = t.id; return Role.Button; }
            if (Hit(t.pos, PausePos, PauseRadius)) { InputShim.TapPause(); return Role.Button; }
            if (t.pos.x < HudLayout.Width * 0.45f && t.pos.y > HudLayout.Height * 0.35f && stickId < 0) return Role.Stick;
            return Role.Look;
        }

        static bool Hit(Vector2 p, Vector2 centre, float r) => (p - centre).sqrMagnitude <= r * r * 1.3f;

        void ReadTouches()
        {
            touches.Clear();
            float scale = HudLayout.Scale;
#if ENABLE_INPUT_SYSTEM
            var ts = Touchscreen.current;
            if (ts == null) return;
            foreach (var tc in ts.touches)
            {
                bool pressed = tc.press.isPressed, released = tc.press.wasReleasedThisFrame;
                if (!pressed && !released) continue;
                Vector2 p = tc.position.ReadValue();
                touches.Add(new TouchInfo
                {
                    id = tc.touchId.ReadValue(),
                    pos = new Vector2(p.x / scale, (Screen.height - p.y) / scale),
                    began = tc.press.wasPressedThisFrame,
                    ended = released,
                });
            }
#else
            for (int i = 0; i < Input.touchCount; i++)
            {
                var tc = Input.GetTouch(i);
                touches.Add(new TouchInfo
                {
                    id = tc.fingerId,
                    pos = new Vector2(tc.position.x / scale, (Screen.height - tc.position.y) / scale),
                    began = tc.phase == TouchPhase.Began,
                    ended = tc.phase == TouchPhase.Ended || tc.phase == TouchPhase.Canceled,
                });
            }
#endif
        }

        // ---------- drawing ----------

        void OnGUI()
        {
            if (!Active) return;

            // Portrait phones squash the HUD: ask for landscape.
            if (Screen.height > Screen.width)
            {
                GUI.depth = -300;
                HudLayout.Begin();
                HudLayout.Panel(new Rect(0, 0, HudLayout.Width, HudLayout.Height), 0.92f);
                if (btnLabel == null) btnLabel = new GUIStyle(GUI.skin.label) { fontSize = 20, fontStyle = FontStyle.Bold, alignment = TextAnchor.MiddleCenter, wordWrap = true };
                btnLabel.normal.textColor = Color.white;
                GUI.Label(new Rect(20f, 0f, HudLayout.Width - 40f, HudLayout.Height), "Turn your phone sideways to play Freshers", btnLabel);
                return;
            }

            if (StartScreen.IsShowing || PauseMenu.IsOpen || ChoiceMenu.IsOpen) return;
            if (disc == null) disc = MakeDisc();
            if (btnLabel == null)
            {
                btnLabel = new GUIStyle(GUI.skin.label) { fontSize = 20, fontStyle = FontStyle.Bold, alignment = TextAnchor.MiddleCenter };
                btnLabel.normal.textColor = Color.white;
            }

            HudLayout.Begin();
            if (stickId >= 0)
            {
                Disc(stickOrigin, stickRadius, new Color(1f, 1f, 1f, 0.15f));
                Vector2 knob = stickOrigin + Vector2.ClampMagnitude(stickPos - stickOrigin, stickRadius);
                Disc(knob, 32f, new Color(1f, 1f, 1f, 0.45f));
            }
            else
            {
                Disc(new Vector2(110f, HudLayout.Height - 130f), stickRadius, new Color(1f, 1f, 1f, 0.08f));
                GUI.Label(new Rect(40f, HudLayout.Height - 140f, 140f, 20f), "move", btnLabel);
            }

            bool canInteract = PlayerInteractor.Instance != null && PlayerInteractor.Instance.Current != null;
            Button(EPos, ERadius, "E", canInteract ? new Color(1f, 0.82f, 0.25f, 0.85f) : new Color(1f, 1f, 1f, 0.25f));
            Button(RunPos, SmallRadius, "RUN", runToggle ? new Color(0.4f, 0.85f, 0.45f, 0.8f) : new Color(1f, 1f, 1f, 0.25f));
            Button(FfPos, SmallRadius, ">>", ffId >= 0 ? new Color(1f, 0.82f, 0.25f, 0.8f) : new Color(1f, 1f, 1f, 0.25f));
            Button(PausePos, PauseRadius, "II", new Color(1f, 1f, 1f, 0.25f));
        }

        void Button(Vector2 c, float r, string text, Color colour)
        {
            Disc(c, r, colour);
            GUI.Label(new Rect(c.x - r, c.y - r, r * 2f, r * 2f), text, btnLabel);
        }

        void Disc(Vector2 c, float r, Color colour)
        {
            GUI.color = colour;
            GUI.DrawTexture(new Rect(c.x - r, c.y - r, r * 2f, r * 2f), disc);
            GUI.color = Color.white;
        }

        static Texture2D MakeDisc()
        {
            const int s = 64;
            var tex = new Texture2D(s, s, TextureFormat.RGBA32, false) { filterMode = FilterMode.Bilinear };
            for (int y = 0; y < s; y++)
            for (int x = 0; x < s; x++)
            {
                float d = Vector2.Distance(new Vector2(x + 0.5f, y + 0.5f), new Vector2(s / 2f, s / 2f));
                float a = Mathf.Clamp01((s / 2f - d) / 1.5f);
                tex.SetPixel(x, y, new Color(1f, 1f, 1f, a));
            }
            tex.Apply();
            return tex;
        }
    }
}
