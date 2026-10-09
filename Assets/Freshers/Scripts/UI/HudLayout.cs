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
    
        static Texture2D arrow;

        /// <summary>Gold triangle pointing right (+x); rotate it with GUIUtility.RotateAroundPivot.</summary>
        public static Texture2D Arrow => arrow != null ? arrow : (arrow = MakeArrow());

        static Texture2D MakeArrow()
        {
            const int s = 64;
            var tex = new Texture2D(s, s, TextureFormat.RGBA32, false) { filterMode = FilterMode.Bilinear, wrapMode = TextureWrapMode.Clamp };
            var gold = new Color(1f, 0.82f, 0.25f, 1f);
            var edge = new Color(0f, 0f, 0f, 0.8f);
            for (int y = 0; y < s; y++)
            for (int x = 0; x < s; x++)
            {
                // Triangle pointing right (+x): tip at (60, 32), base from (6, 4) to (6, 60).
                float u = x + 0.5f, v = y + 0.5f;
                float half = (60f - u) / 54f * 28f; // half-height of the triangle at this x
                bool inside = u >= 6f && u <= 60f && Mathf.Abs(v - 32f) <= half;
                bool inner = u >= 10f && u <= 55f && Mathf.Abs(v - 32f) <= half - 4f;
                tex.SetPixel(x, y, inner ? gold : inside ? edge : Color.clear);
            }
            tex.Apply();
            return tex;
        }
    }
}
