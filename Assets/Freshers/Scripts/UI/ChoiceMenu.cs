using System;
using System.Collections.Generic;
using Freshers.Core;
using UnityEngine;

namespace Freshers.UI
{
    /// <summary>
    /// A small pop-up list of buttons (shops, the accommodation office...). Opened from
    /// gameplay code with ChoiceMenu.Open(title, text, buildOptions). The options are
    /// rebuilt after every click, so "Buy" can turn into "Wear" straight away.
    /// Click/tap a button, or press Esc / P to close. Works with mouse and touch.
    /// </summary>
    [DefaultExecutionOrder(205)]
    public class ChoiceMenu : MonoBehaviour
    {
        public struct Option
        {
            public string Label;
            public string Detail;
            public bool Enabled;
            public Action OnPick;
            public bool KeepOpen;

            public Option(string label, string detail, bool enabled, Action onPick, bool keepOpen = true)
            {
                Label = label; Detail = detail; Enabled = enabled; OnPick = onPick; KeepOpen = keepOpen;
            }
        }

        public static bool IsOpen { get; private set; }

        /// <summary>Frame the menu last closed on, so the same Esc press doesn't also open the pause menu.</summary>
        public static int ClosedFrame { get; private set; } = -1;

        static string title, text;
        static Func<List<Option>> build;
        static List<Option> options = new List<Option>();

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        static void ResetStatics()
        {
            IsOpen = false;
            build = null;
            options = new List<Option>();
        }

        GUIStyle titleStyle, textStyle, buttonStyle, detailStyle;

        public static void Open(string menuTitle, string menuText, Func<List<Option>> buildOptions)
        {
            title = menuTitle;
            text = menuText;
            build = buildOptions;
            options = build != null ? build() : new List<Option>();
            IsOpen = true;
            InputShim.Blocked = true;
        }

        public static void Close()
        {
            if (!IsOpen) return;
            IsOpen = false;
            build = null;
            InputShim.Blocked = false;
            ClosedFrame = Time.frameCount;
        }

        void Update()
        {
            if (IsOpen && InputShim.PausePressed) Close();
        }

        void OnDestroy() => Close();

        void OnGUI()
        {
            if (!IsOpen) return;
            if (titleStyle == null)
            {
                titleStyle = new GUIStyle(GUI.skin.label) { fontSize = 22, fontStyle = FontStyle.Bold, alignment = TextAnchor.MiddleCenter };
                titleStyle.normal.textColor = new Color(1f, 0.82f, 0.25f);
                textStyle = new GUIStyle(GUI.skin.label) { fontSize = 14, wordWrap = true, alignment = TextAnchor.UpperCenter, richText = true };
                textStyle.normal.textColor = Color.white;
                buttonStyle = new GUIStyle(GUI.skin.button) { fontSize = 15, fontStyle = FontStyle.Bold, alignment = TextAnchor.MiddleLeft, padding = new RectOffset(14, 10, 4, 4) };
                detailStyle = new GUIStyle(GUI.skin.label) { fontSize = 12, alignment = TextAnchor.MiddleRight };
                detailStyle.normal.textColor = new Color(1f, 1f, 1f, 0.75f);
            }

            GUI.depth = -150;
            HudLayout.Begin();
            float w = HudLayout.Width, h = HudLayout.Height;
            HudLayout.Panel(new Rect(0, 0, w, h), 0.45f);

            float pw = Mathf.Min(520f, w - 24f);
            float rowH = 46f;
            float ph = 110f + options.Count * (rowH + 8f) + 50f;
            var r = new Rect((w - pw) / 2f, Mathf.Max(12f, (h - ph) / 2f), pw, ph);
            HudLayout.Panel(r, 0.88f);

            GUI.Label(new Rect(r.x, r.y + 12f, r.width, 30f), title, titleStyle);
            GUI.Label(new Rect(r.x + 20f, r.y + 46f, r.width - 40f, 54f), text, textStyle);

            float y = r.y + 104f;
            for (int i = 0; i < options.Count; i++)
            {
                var o = options[i];
                var br = new Rect(r.x + 20f, y, r.width - 40f, rowH);
                GUI.enabled = o.Enabled;
                if (GUI.Button(br, o.Label, buttonStyle))
                {
                    o.OnPick?.Invoke();
                    if (!o.KeepOpen) Close();
                    else if (build != null) options = build();
                    GUI.enabled = true;
                    break;
                }
                GUI.enabled = true;
                if (!string.IsNullOrEmpty(o.Detail))
                    GUI.Label(new Rect(br.x, br.y, br.width - 12f, br.height), o.Detail, detailStyle);
                y += rowH + 8f;
            }

            if (IsOpen && GUI.Button(new Rect(r.x + r.width / 2f - 70f, r.yMax - 46f, 140f, 34f), "Close", buttonStyle)) Close();
        }
    }
}
