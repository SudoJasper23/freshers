using Freshers.Core;
using Freshers.Player;
using UnityEngine;

namespace Freshers.UI
{
    /// <summary>
    /// Title + how-to-play card shown at launch. The clock and the player are frozen
    /// until the tester clicks or presses a key. That click also gives the browser
    /// canvas keyboard focus, which WebGL needs before WASD works.
    /// </summary>
    [DefaultExecutionOrder(200)] // after SaveManager, which unpauses the clock when it loads a save
    public class StartScreen : MonoBehaviour
    {
        public const string Version = "Playtest v0.4";

        /// <summary>True while the title card is up (the pause menu stays shut until it goes).</summary>
        public static bool IsShowing { get; private set; }

        bool showing = true;
        GUIStyle title, sub, body, small;
        PlayerController player;

        void Awake() => IsShowing = true;

        void OnDestroy() => IsShowing = false;

        void Start()
        {
            player = FindAnyObjectByType<PlayerController>();
            SetFrozen(true);
        }

        void SetFrozen(bool frozen)
        {
            IsShowing = frozen;
            InputShim.Blocked = frozen;
            if (GameClock.Instance != null) GameClock.Instance.Paused = frozen;
            if (player != null) player.InputLocked = frozen;
            var interactor = FindAnyObjectByType<PlayerInteractor>();
            if (interactor != null) interactor.enabled = !frozen;
        }

        void Styles()
        {
            if (title != null) return;
            title = new GUIStyle(GUI.skin.label) { fontSize = 54, fontStyle = FontStyle.Bold, alignment = TextAnchor.MiddleCenter };
            title.normal.textColor = Color.white;
            sub = new GUIStyle(GUI.skin.label) { fontSize = 15, alignment = TextAnchor.MiddleCenter };
            sub.normal.textColor = new Color(1f, 0.82f, 0.25f);
            body = new GUIStyle(GUI.skin.label) { fontSize = 16, alignment = TextAnchor.UpperCenter, wordWrap = true, richText = true };
            body.normal.textColor = Color.white;
            small = new GUIStyle(GUI.skin.label) { fontSize = 12, alignment = TextAnchor.LowerRight };
            small.normal.textColor = new Color(1f, 1f, 1f, 0.6f);
        }

        void OnGUI()
        {
            Styles();
            float scale = Mathf.Max(1f, Screen.height / 900f);
            GUI.matrix = Matrix4x4.Scale(new Vector3(scale, scale, 1f));
            float w = Screen.width / scale, h = Screen.height / scale;

            if (!showing)
            {
                GUI.Label(new Rect(w - 260f, h - 26f, 248f, 20f), "Freshers " + Version, small);
                return;
            }

            GUI.depth = -100;
            GUI.color = new Color(0.03f, 0.05f, 0.18f, 0.92f);
            GUI.DrawTexture(new Rect(0, 0, w, h), Texture2D.whiteTexture);
            GUI.color = Color.white;

            float cx = w / 2f, top = Mathf.Max(30f, h / 2f - 250f);
            GUI.Label(new Rect(cx - 400f, top, 800f, 70f), "FRESHERS", title);
            GUI.Label(new Rect(cx - 400f, top + 68f, 800f, 24f), "A DEGESH game  -  " + Version, sub);

            GUI.Label(new Rect(cx - 330f, top + 110f, 660f, 340f),
                "You're a first-year at a London uni. Pass your modules, keep money in your account, " +
                "make your name on campus, and don't burn out.\n\n" +
                "<b>Follow the gold marker</b> to do your current mission.\n" +
                "Walk onto a yellow pad and press <b>E</b> to do things.\n\n" +
                "<b>WASD</b> move  -  <b>Shift</b> run  -  hold <b>Right mouse</b> look  -  <b>Wheel</b> zoom\n" +
                "<b>E</b> interact  -  hold <b>F</b> fast-forward time\n" +
                "<b>P</b> or <b>Esc</b> pause: help, timetable, save and load  -  <b>M</b> mute\n\n" +
                "Mischief builds <b>Heat</b>. Too much and campus security step in.",
                body);

            float pulse = 0.6f + Mathf.Sin(Time.unscaledTime * 3f) * 0.4f;
            sub.normal.textColor = new Color(1f, 0.82f, 0.25f, pulse);
            GUI.Label(new Rect(cx - 300f, top + 460f, 600f, 30f), "Click anywhere to start", sub);
            sub.normal.textColor = new Color(1f, 0.82f, 0.25f);

            var e = Event.current;
            if (e.type == EventType.MouseDown || e.type == EventType.KeyDown)
            {
                showing = false;
                SetFrozen(false);
                e.Use();
            }
        }
    }
}
