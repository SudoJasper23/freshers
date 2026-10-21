using Freshers.Player;
using UnityEngine;

namespace Freshers.UI
{
    /// <summary>
    /// Top-down map in the bottom-right corner, north up. A second camera renders the
    /// campus around the player into a small texture; the HUD draws it with an arrow
    /// for you (pointing where you face) and a gold dot for the current mission.
    /// </summary>
    public class Minimap : MonoBehaviour
    {
        [SerializeField] float worldRadius = 32f;  // metres shown from centre to edge
        [SerializeField] float size = 190f;       // on-screen size (virtual pixels)
        [SerializeField] int textureSize = 256;

        Camera mapCam;
        RenderTexture rt;
        Transform player;
        MissionHUD missions;
        Texture2D dot;

        void Start()
        {
            var pc = FindAnyObjectByType<PlayerController>();
            if (pc != null) player = pc.transform;
            missions = FindAnyObjectByType<MissionHUD>();

            rt = new RenderTexture(textureSize, textureSize, 16) { name = "MinimapRT" };
            var go = new GameObject("MinimapCamera");
            mapCam = go.AddComponent<Camera>();
            mapCam.orthographic = true;
            mapCam.orthographicSize = worldRadius;
            mapCam.nearClipPlane = 1f;
            mapCam.farClipPlane = 200f;
            mapCam.clearFlags = CameraClearFlags.SolidColor;
            mapCam.backgroundColor = new Color(0.2f, 0.3f, 0.2f);
            mapCam.targetTexture = rt;
            mapCam.depth = -10f;
            mapCam.transform.rotation = Quaternion.Euler(90f, 0f, 0f); // looking down, north (+z) up

            dot = new Texture2D(1, 1);
            dot.SetPixel(0, 0, Color.white);
            dot.Apply();
        }

        void OnDestroy()
        {
            if (rt != null) rt.Release();
        }

        void LateUpdate()
        {
            if (mapCam == null || player == null) return;
            mapCam.transform.position = new Vector3(player.position.x, 80f, player.position.z);
        }

        void OnGUI()
        {
            if (rt == null || player == null || PauseMenu.IsOpen || StartScreen.IsShowing) return;

            HudLayout.Begin();
            float w = HudLayout.Width, h = HudLayout.Height;
            if (TouchControls.Active && HudLayout.Stats.yMax + 160f > h - 150f) return; // small phone: no room
            // On phones the bottom right is taken by the touch buttons, so the map sits under the stats panel.
            var r = TouchControls.Active
                ? new Rect(HudLayout.Margin, HudLayout.Stats.yMax + 10f, 140f, 140f)
                : new Rect(w - size - HudLayout.Margin, h - size - 40f, size, size);

            HudLayout.Panel(new Rect(r.x - 3f, r.y - 3f, r.width + 6f, r.height + 6f), 0.7f);
            GUI.DrawTexture(r, rt, ScaleMode.StretchToFill, false);

            // Mission target: gold dot, pinned to the edge when it's off the map.
            var target = missions != null ? missions.Target : null;
            if (target != null)
            {
                Vector2 p = WorldToMap(target.transform.position, r, out bool inside);
                float s = inside ? 12f : 10f;
                GUI.color = new Color(1f, 0.82f, 0.25f);
                GUI.DrawTexture(new Rect(p.x - s / 2f, p.y - s / 2f, s, s), dot);
                GUI.color = Color.white;
            }

            // Player: arrow in the middle, turned to match the way you're facing.
            Vector3 f = player.forward;
            float angle = Mathf.Atan2(-f.z, f.x) * Mathf.Rad2Deg; // map y grows downward
            Vector2 c = r.center;
            var saved = GUI.matrix;
            GUIUtility.RotateAroundPivot(angle, c * HudLayout.Scale);
            GUI.DrawTexture(new Rect(c.x - 10f, c.y - 10f, 20f, 20f), HudLayout.Arrow);
            GUI.matrix = saved;

            GUI.Label(new Rect(r.x + 4f, r.y + 2f, 20f, 18f), "N");
        }

        Vector2 WorldToMap(Vector3 world, Rect r, out bool inside)
        {
            Vector3 d = world - player.position;
            var v = new Vector2(d.x, -d.z) / worldRadius; // -1..1 inside the map
            inside = Mathf.Abs(v.x) <= 0.95f && Mathf.Abs(v.y) <= 0.95f;
            float m = Mathf.Max(Mathf.Abs(v.x), Mathf.Abs(v.y));
            if (m > 0.95f) v *= 0.95f / m;
            return r.center + v * (r.width / 2f);
        }
    }
}
