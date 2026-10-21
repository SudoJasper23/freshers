using Freshers.Core;
using Freshers.Player;
using UnityEngine;

namespace Freshers.UI
{
    /// <summary>
    /// Launch screens. The clock and the player are frozen until you press Play.
    ///  1. Character creator (first time only, or "Change look"): name, skin tone, hair.
    ///  2. Title + how to play, with Play / Change look buttons.
    /// Pressing Play also gives the browser canvas keyboard focus, which WebGL needs before WASD works.
    /// </summary>
    [DefaultExecutionOrder(200)] // after SaveManager, which unpauses the clock when it loads a save
    public class StartScreen : MonoBehaviour
    {
        public const string Version = "v1.0 public playtest";

        /// <summary>True while a launch screen is up (the pause menu stays shut until it goes).</summary>
        public static bool IsShowing { get; private set; }

        enum Mode { Creator, Title, Playing }

        static readonly string[] RandomNames =
        {
            "Tolu", "Jordan", "Femi", "Aaliyah", "Kai", "Simi", "Ola", "Remi", "Zara", "Dami",
            "Leah", "Musa", "Chidi", "Ife", "Theo", "Nia", "Bayo", "Esme", "Yusuf", "Ada",
        };

        Mode mode;
        string nameField = "";
        int skin = 1, hair = 0;
        GUIStyle title, sub, body, small, label, button, bigButton, field;
        PlayerController player;

        void Awake() => IsShowing = true;

        void OnDestroy() => IsShowing = false;

        void Start()
        {
            player = FindAnyObjectByType<PlayerController>();
            SetFrozen(true);

            var profile = PlayerProfile.Instance;
            if (profile != null)
            {
                nameField = PlayerProfile.HasCharacter ? profile.PlayerName : RandomNames[Random.Range(0, RandomNames.Length)];
                skin = profile.Skin;
                hair = profile.Hair;
            }
            mode = PlayerProfile.HasCharacter ? Mode.Title : Mode.Creator;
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

        void Play()
        {
            mode = Mode.Playing;
            SetFrozen(false);
            var p = PlayerProfile.Instance;
            Notify.Show($"Welcome to uni, {(p != null ? p.PlayerName : "Fresher")}. Follow the gold marker.");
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
            label = new GUIStyle(GUI.skin.label) { fontSize = 15, fontStyle = FontStyle.Bold };
            label.normal.textColor = new Color(1f, 0.82f, 0.25f);
            button = new GUIStyle(GUI.skin.button) { fontSize = 15, fontStyle = FontStyle.Bold };
            bigButton = new GUIStyle(GUI.skin.button) { fontSize = 24, fontStyle = FontStyle.Bold };
            field = new GUIStyle(GUI.skin.textField) { fontSize = 20, alignment = TextAnchor.MiddleLeft, padding = new RectOffset(10, 10, 4, 4) };
        }

        void OnGUI()
        {
            Styles();
            HudLayout.Begin();
            float w = HudLayout.Width, h = HudLayout.Height;

            if (mode == Mode.Playing)
            {
                GUI.Label(new Rect(w - 300f, h - 26f, 288f, 20f), "Freshers " + Version, small);
                return;
            }

            GUI.depth = -100;
            if (mode == Mode.Creator) DrawCreator(w, h);
            else DrawTitle(w, h);
        }

        // ---------- title ----------

        void DrawTitle(float w, float h)
        {
            GUI.color = new Color(0.03f, 0.05f, 0.18f, 0.92f);
            GUI.DrawTexture(new Rect(0, 0, w, h), Texture2D.whiteTexture);
            GUI.color = Color.white;

            float cx = w / 2f, top = Mathf.Max(20f, h / 2f - 260f);
            GUI.Label(new Rect(cx - 400f, top, 800f, 70f), "FRESHERS", title);
            GUI.Label(new Rect(cx - 400f, top + 68f, 800f, 24f), "A DEGESH game  -  " + Version, sub);

            string controls = TouchControls.Active
                ? "<b>Left thumb</b> move  -  <b>drag right side</b> look  -  <b>E</b> button to interact\n" +
                  "<b>RUN</b>, <b>>></b> (skip time) and <b>II</b> (pause) buttons on screen"
                : "<b>WASD</b> move  -  <b>Shift</b> run  -  hold <b>Right mouse</b> look  -  <b>Wheel</b> zoom\n" +
                  "<b>E</b> interact  -  hold <b>F</b> fast-forward  -  <b>P</b>/<b>Esc</b> pause  -  <b>M</b> mute";

            string name = PlayerProfile.Instance != null ? PlayerProfile.Instance.PlayerName : "Fresher";
            GUI.Label(new Rect(cx - 330f, top + 108f, 660f, 300f),
                $"You're <b>{name}</b>, a first-year at a London uni. Pass your modules, keep money in your account, " +
                "make your name on campus, and don't burn out.\n\n" +
                "<b>Follow the gold marker</b> to do your current mission, or just live your uni life: " +
                "work shifts, buy DEGESH fits, move into your own flat, prank the rival flat.\n\n" +
                controls + "\n\n" +
                "Mischief builds <b>Heat</b>. Too much and campus security step in.",
                body);

            if (GUI.Button(new Rect(cx - 130f, top + 410f, 260f, 56f), "PLAY", bigButton)) Play();
            if (GUI.Button(new Rect(cx - 100f, top + 476f, 200f, 34f), "Change look", button)) mode = Mode.Creator;

            var e = Event.current;
            if (e.type == EventType.KeyDown && (e.keyCode == KeyCode.Return || e.keyCode == KeyCode.Space || e.keyCode == KeyCode.KeypadEnter))
            {
                e.Use();
                Play();
            }
        }

        // ---------- character creator ----------

        void DrawCreator(float w, float h)
        {
            // Panel on the left so you can see your character in the middle of the screen.
            float pw = Mathf.Min(400f, w - 24f);
            var r = new Rect(12f, 12f, pw, Mathf.Min(h - 24f, 560f));
            HudLayout.Panel(r, 0.85f);

            float x = r.x + 20f, y = r.y + 16f, iw = r.width - 40f;
            GUI.Label(new Rect(x, y, iw, 30f), "CREATE YOUR FRESHER", new GUIStyle(label) { fontSize = 22 });
            y += 44f;

            GUI.Label(new Rect(x, y, iw, 22f), "Name", label); y += 24f;
            GUI.SetNextControlName("NameField");
            nameField = GUI.TextField(new Rect(x, y, iw - 110f, 38f), nameField, 16, field);
            if (GUI.Button(new Rect(x + iw - 100f, y, 100f, 38f), "Random", button))
                nameField = RandomNames[Random.Range(0, RandomNames.Length)];
            y += 54f;

            GUI.Label(new Rect(x, y, iw, 22f), "Skin tone", label); y += 26f;
            int newSkin = Swatches(new Rect(x, y, iw, 44f), PlayerProfile.SkinTones, skin);
            y += 58f;

            GUI.Label(new Rect(x, y, iw, 22f), "Hair", label); y += 26f;
            int newHair = Swatches(new Rect(x, y, iw, 44f), PlayerProfile.HairColours, hair);
            y += 58f;

            if (newSkin != skin || newHair != hair)
            {
                skin = newSkin; hair = newHair;
                if (PlayerProfile.Instance != null) PlayerProfile.Instance.Preview(skin, hair);
            }

            GUI.Label(new Rect(x, y, iw, 60f),
                "You start in a <b>DEGESH Royal Blue</b> tracksuit. More colourways at the DEGESH pop-up on campus.",
                new GUIStyle(body) { fontSize = 13, alignment = TextAnchor.UpperLeft });
            y += 70f;

            if (GUI.Button(new Rect(x, y, iw, 52f), PlayerProfile.HasCharacter ? "SAVE LOOK" : "START UNI", bigButton))
            {
                if (PlayerProfile.Instance != null) PlayerProfile.Instance.SetLook(nameField, skin, hair);
                mode = Mode.Title;
            }
        }

        int Swatches(Rect r, Color[] colours, int selected)
        {
            float size = Mathf.Min(44f, (r.width - (colours.Length - 1) * 8f) / colours.Length);
            int result = selected;
            for (int i = 0; i < colours.Length; i++)
            {
                var b = new Rect(r.x + i * (size + 8f), r.y, size, size);
                if (i == selected)
                {
                    GUI.color = new Color(1f, 0.82f, 0.25f);
                    GUI.DrawTexture(new Rect(b.x - 3f, b.y - 3f, b.width + 6f, b.height + 6f), Texture2D.whiteTexture);
                }
                GUI.color = colours[i];
                GUI.DrawTexture(b, Texture2D.whiteTexture);
                GUI.color = Color.white;
                if (GUI.Button(b, GUIContent.none, GUIStyle.none)) result = i;
            }
            return result;
        }
    }
}

