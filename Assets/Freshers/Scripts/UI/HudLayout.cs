using UnityEngine;

namespace Freshers.UI
{
    /// <summary>
    /// Shared layout for the IMGUI HUDs so the stats panel, mission bar and
    /// notifications never overlap, even in a small browser window.
    /// All rects are in "virtual" pixels (screen pixels divided by Scale).
    /// </summary>
    public static class HudLayout
    {
        public const float Margin = 12f;
        public const float StatsWidth = 310f;
        public const float StatsHeight = 262f;
        public const float MissionMaxWidth = 520f;
        public const float MissionHeight = 58f;
        public const float NotifyWidth = 380f;

        public static float Scale => Mathf.Max(1f, Screen.height / 900f);
        public static float Width => Screen.width / Scale;
        public static float Height => Screen.height / Scale;

        public static void Begin() => GUI.matrix = Matrix4x4.Scale(new Vector3(Scale, Scale, 1f));

        public static Rect Stats => new Rect(Margin, Margin, StatsWidth, StatsHeight);

        /// <summary>Centred on screen, pushed right of the stats panel when the window is narrow.</summary>
        public static Rect Mission
        {
            get
            {
                float w = Width;
                float left = Margin + StatsWidth + Margin;
                float width = Mathf.Min(MissionMaxWidth, w - left - Margin);
                float x = Mathf.Max(left, w / 2f - width / 2f);
                return new Rect(x, Margin, width, MissionHeight);
            }
        }

        /// <summary>Notifications sit top right, or below the mission bar if they'd collide with it.</summary>
        public static float NotifyTop
        {
            get
            {
                var m = Mission;
                float notifyLeft = Width - Margin - NotifyWidth;
                return notifyLeft < m.xMax + 8f ? m.yMax + 8f : Margin + 4f;
            }
        }

        public static void Panel(Rect r, float alpha = 0.55f)
        {
            GUI.color = new Color(0f, 0f, 0f, alpha);
            GUI.DrawTexture(r, Texture2D.whiteTexture);
            GUI.color = Color.white;
        }
    }
}
