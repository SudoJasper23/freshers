using Freshers.Core;
using Freshers.Player;
using Freshers.World;
using UnityEngine;

namespace Freshers.UI
{
    /// <summary>
    /// Temporary HUD drawn with IMGUI so the game is playable with zero UI setup.
    /// Sodeeq replaces this with the real designed HUD (UI Toolkit or uGUI) later.
    /// </summary>
    public class DebugHUD : MonoBehaviour
    {
        [SerializeField] float messageSeconds = 6f;
        [SerializeField] bool showControls = true;

        GUIStyle label, small, title, prompt, wrap;

        static readonly Color GradesColor = new Color(0.35f, 0.6f, 1f);
        static readonly Color EnergyColor = new Color(0.4f, 0.85f, 0.45f);
        static readonly Color RepColor = new Color(1f, 0.78f, 0.3f);
        static readonly Color StressColor = new Color(1f, 0.4f, 0.4f);
        static readonly Color HeatColor = new Color(1f, 0.55f, 0.1f);

        void EnsureStyles()
        {
            if (label != null) return;
            label = new GUIStyle(GUI.skin.label) { fontSize = 15, richText = true };
            label.normal.textColor = Color.white;
            small = new GUIStyle(label) { fontSize = 12 };
            title = new GUIStyle(label) { fontSize = 18, fontStyle = FontStyle.Bold };
            prompt = new GUIStyle(label) { fontSize = 18, alignment = TextAnchor.MiddleCenter };
        }

        void OnGUI()
        {
            var clock = GameClock.Instance;
            var stats = PlayerStats.Instance;
            var economy = Economy.Instance;
            if (clock == null || stats == null || economy == null) return;

            if (PauseMenu.IsOpen || StartScreen.IsShowing) return;

            EnsureStyles();
            HudLayout.Begin();
            float w = HudLayout.Width;
            float h = HudLayout.Height;

            // Status panel
            Panel(HudLayout.Stats);
            GUI.Label(new Rect(24, 18, 290, 24), $"Day {clock.Day} - {clock.Weekday} - Week {clock.Week}", title);
            string ff = clock.IsFastForwarding ? "  <color=#ffd166>>> fast</color>" : "";
            GUI.Label(new Rect(24, 44, 290, 22), $"{clock.TimeText}  ({clock.Period}){ff}", label);

            string money = Economy.Format(economy.BalancePence);
            if (economy.BalancePence < 0) money = $"<color=#ff6b6b>{money} (overdraft)</color>";
            GUI.Label(new Rect(24, 66, 290, 22), $"Money: <b>{money}</b>", label);

            float y = 94;
            Bar(ref y, "Grades", stats.Get(StatType.Grades), GradesColor);
            Bar(ref y, "Energy", stats.Get(StatType.Energy), EnergyColor);
            Bar(ref y, "Rep", stats.Get(StatType.Rep), RepColor);
            Bar(ref y, "Stress", stats.Get(StatType.Stress), StressColor);
            var heat = HeatSystem.Instance;
            if (heat != null) Bar(ref y, "Heat", heat.Heat, HeatColor, heat.LevelName);

            string next = TimetableTracker.Instance != null ? TimetableTracker.Instance.NextLectureText() : "-";
            GUI.Label(new Rect(24, y + 4, 290, 40), $"Next lecture: {next}", small);

            // Interaction prompt
            var interactor = PlayerInteractor.Instance;
            Interactable current = interactor != null ? interactor.Current : null;
            if (current != null)
            {
                bool ok = current.CanInteract(out string reason);
                string text = ok
                    ? $"<b>[E]</b> {current.Prompt}"
                    : $"{current.Prompt}  <color=#aaaaaa>({reason})</color>";
                var r = new Rect(w / 2f - 260f, h - 110f, 520f, 44f);
                Panel(r);
                GUI.Label(r, text, prompt);
            }

            // Messages, top right
            float my = HudLayout.NotifyTop;
            float now = Time.realtimeSinceStartup;
            var recent = Notify.Recent;
            for (int i = recent.Count - 1; i >= 0; i--)
            {
                if (now - recent[i].Time > messageSeconds) continue;
                if (wrap == null) wrap = new GUIStyle(small) { wordWrap = true };
                float textH = wrap.CalcHeight(new GUIContent(recent[i].Text), HudLayout.NotifyWidth - 20f);
                var r = new Rect(w - HudLayout.Margin - HudLayout.NotifyWidth, my, HudLayout.NotifyWidth, Mathf.Max(30f, textH + 12f));
                Panel(r);
                GUI.Label(new Rect(r.x + 10, r.y + 6, r.width - 20, r.height - 8), recent[i].Text, wrap);
                my += r.height + 4f;
            }

            if (stats.GameOver)
            {
                var r = new Rect(w / 2f - 260f, h / 2f - 40f, 520f, 80f);
                Panel(r);
                GUI.Label(r, "<b>KICKED OUT</b>\nL load last save  -  N twice for a new game", prompt);
            }

            if (showControls && !TouchControls.Active)
            {
                GUI.Label(new Rect(16, h - 26, 900, 22),
                    "WASD move - Shift run - E interact - hold F fast-forward - P pause, help & save - M mute",
                    small);
            }
        }

        static void Panel(Rect r) => HudLayout.Panel(r);

        void Bar(ref float y, string name, float value, Color color, string note = null)
        {
            GUI.Label(new Rect(24, y, 70, 20), name, small);
            GUI.color = new Color(1f, 1f, 1f, 0.15f);
            GUI.DrawTexture(new Rect(96, y + 4, 170, 12), Texture2D.whiteTexture);
            GUI.color = color;
            GUI.DrawTexture(new Rect(96, y + 4, 170f * Mathf.Clamp01(value / 100f), 12), Texture2D.whiteTexture);
            GUI.color = Color.white;
            GUI.Label(new Rect(274, y, 40, 20), Mathf.RoundToInt(value).ToString(), small);
            if (!string.IsNullOrEmpty(note) && value > 0f) GUI.Label(new Rect(100, y, 170, 20), note, small);
            y += 24f;
        }
    }
}
