using Freshers.Core;
using Freshers.Missions;
using Freshers.Player;
using UnityEngine;

namespace Freshers.UI
{
    /// <summary>
    /// P or Esc: pauses the game and shows help, the timetable, mission progress
    /// and Save / Load / New game buttons. Temporary IMGUI like the other HUDs.
    /// </summary>
    [DefaultExecutionOrder(210)]
    public class PauseMenu : MonoBehaviour
    {
        public static bool IsOpen { get; private set; }

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        static void ResetStatics() => IsOpen = false;

        GUIStyle title, head, body, small, button;
        float confirmNewGameUntil = -1f;
        bool clockWasPaused;

        void OnDestroy()
        {
            if (IsOpen) SetOpen(false);
        }

        void Update()
        {
            if (!InputShim.PausePressed || StartScreen.IsShowing || ChoiceMenu.IsOpen || ChoiceMenu.ClosedFrame == Time.frameCount) return;
            SetOpen(!IsOpen);
        }

        void SetOpen(bool open)
        {
            IsOpen = open;
            InputShim.Blocked = open;
            Time.timeScale = open ? 0f : 1f;
            var clock = GameClock.Instance;
            if (clock != null)
            {
                // Put the clock back how we found it (it stays stopped after being kicked out).
                if (open) clockWasPaused = clock.Paused;
                clock.Paused = open || clockWasPaused;
            }
            var player = FindAnyObjectByType<PlayerController>();
            if (player != null) player.InputLocked = open;
            var interactor = FindAnyObjectByType<PlayerInteractor>();
            if (interactor != null) interactor.enabled = !open;
            confirmNewGameUntil = -1f;
        }

        void Styles()
        {
            if (title != null) return;
            title = new GUIStyle(GUI.skin.label) { fontSize = 34, fontStyle = FontStyle.Bold, alignment = TextAnchor.MiddleCenter };
            title.normal.textColor = Color.white;
            head = new GUIStyle(GUI.skin.label) { fontSize = 14, fontStyle = FontStyle.Bold };
            head.normal.textColor = new Color(1f, 0.82f, 0.25f);
            body = new GUIStyle(GUI.skin.label) { fontSize = 14, richText = true, wordWrap = true };
            body.normal.textColor = Color.white;
            small = new GUIStyle(body) { fontSize = 12 };
            small.normal.textColor = new Color(1f, 1f, 1f, 0.7f);
            button = new GUIStyle(GUI.skin.button) { fontSize = 15, fontStyle = FontStyle.Bold };
        }

        void OnGUI()
        {
            if (!IsOpen) return;
            Styles();
            GUI.depth = -200;
            HudLayout.Begin();
            float w = HudLayout.Width, h = HudLayout.Height;

            HudLayout.Panel(new Rect(0, 0, w, h), 0.78f);

            float pw = Mathf.Min(860f, w - 24f);
            float x = (w - pw) / 2f;
            float y = Mathf.Max(16f, h / 2f - 290f);

            GUI.Label(new Rect(x, y, pw, 44f), "PAUSED", title);
            GUI.Label(new Rect(x, y + 42f, pw, 20f), "Freshers " + StartScreen.Version, new GUIStyle(small) { alignment = TextAnchor.MiddleCenter });
            y += 74f;

            float colW = (pw - 24f) / 3f;
            float top = y;

            // Column 1: missions
            float cx = x, cy = top;
            GUI.Label(new Rect(cx, cy, colW, 20f), "MISSIONS", head); cy += 24f;
            var tracker = MissionTracker.Instance;
            if (tracker != null)
            {
                for (int i = 0; i < tracker.MissionCount; i++)
                {
                    var m = tracker.Missions[i];
                    int n = i + 1;
                    string line;
                    if (n < tracker.MissionNumber) line = $"<color=#7bd88f>Done</color>  {m.title}";
                    else if (n == tracker.MissionNumber) line = $"<b><color=#ffd166>Now</color>  {m.title}</b>";
                    else line = $"<color=#888888>Locked  {m.title}</color>";
                    GUI.Label(new Rect(cx, cy, colW, 20f), line, body); cy += 22f;
                }
                var step = tracker.CurrentStep;
                if (step != null)
                {
                    cy += 6f;
                    GUI.Label(new Rect(cx, cy, colW, 60f), $"Next: {step.description}", small);
                }
            }

            // Column 2: timetable
            cx = x + colW + 12f; cy = top;
            GUI.Label(new Rect(cx, cy, colW, 20f), "TIMETABLE (Lecture theatre)", head); cy += 24f;
            var tt = TimetableTracker.Instance;
            if (tt != null)
            {
                var today = GameClock.Instance != null ? GameClock.Instance.Weekday : System.DayOfWeek.Monday;
                foreach (var s in tt.Slots)
                {
                    string day = s.day.ToString().Substring(0, 3);
                    string line = $"{day} {s.startHour:00}:00  {s.module}";
                    if (s.day == today) line = $"<b><color=#ffd166>{line}</color></b>";
                    GUI.Label(new Rect(cx, cy, colW, 20f), line, body); cy += 22f;
                }
                cy += 6f;
                GUI.Label(new Rect(cx, cy, colW, 60f), "Miss a lecture and your Grades drop. Rent leaves every Monday.", small);
            }

            // Column 3: controls
            cx = x + (colW + 12f) * 2f; cy = top;
            GUI.Label(new Rect(cx, cy, colW, 20f), "CONTROLS", head); cy += 24f;
            GUI.Label(new Rect(cx, cy, colW, 200f),
                "<b>WASD</b> move   <b>Shift</b> run\n" +
                "<b>Right mouse</b> (hold) look\n" +
                "<b>Wheel</b> zoom\n" +
                "<b>E</b> interact on yellow pads\n" +
                "<b>F</b> (hold) fast-forward time\n" +
                "<b>K</b> save   <b>L</b> load\n" +
                "<b>P / Esc</b> pause   <b>M</b> mute", body);
            cy += 150f;
            GUI.Label(new Rect(cx, cy, colW, 80f),
                "Follow the gold marker or arrow. Pranks raise Heat: lie low or sleep to cool off.", small);

            // Buttons
            float by = top + 250f;
            float bw = 150f, gap = 12f;
            float bx = x + (pw - (bw * 4f + gap * 3f)) / 2f;

            if (GUI.Button(new Rect(bx, by, bw, 40f), "Resume", button)) SetOpen(false);
            bx += bw + gap;
            if (GUI.Button(new Rect(bx, by, bw, 40f), "Save", button) && SaveManager.Instance != null) SaveManager.Instance.Save();
            bx += bw + gap;
            GUI.enabled = SaveManager.HasSave;
            if (GUI.Button(new Rect(bx, by, bw, 40f), "Load", button) && SaveManager.Instance != null)
            {
                clockWasPaused = false; // loading always restarts the clock
                SetOpen(false);
                SaveManager.Instance.Load();
            }
            GUI.enabled = true;
            bx += bw + gap;

            bool confirming = Time.unscaledTime < confirmNewGameUntil;
            if (GUI.Button(new Rect(bx, by, bw, 40f), confirming ? "Sure? Click again" : "New game", button) && SaveManager.Instance != null)
            {
                if (confirming)
                {
                    SetOpen(false);
                    SaveManager.Instance.NewGame();
                }
                else confirmNewGameUntil = Time.unscaledTime + 3f;
            }

            GUI.Label(new Rect(x, by + 52f, pw, 20f), "Saves stay in this browser. The game also autosaves when you sleep.",
                new GUIStyle(small) { alignment = TextAnchor.MiddleCenter });

            // Show the latest notification (e.g. "Game saved") so button presses give feedback.
            var recent = Notify.Recent;
            if (recent.Count > 0 && Time.realtimeSinceStartup - recent[recent.Count - 1].Time < 3f)
                GUI.Label(new Rect(x, by + 74f, pw, 22f), recent[recent.Count - 1].Text,
                    new GUIStyle(body) { alignment = TextAnchor.MiddleCenter });
        }
    }
}
