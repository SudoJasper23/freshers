using Freshers.Missions;
using Freshers.Player;
using Freshers.World;
using UnityEngine;

namespace Freshers.UI
{
    /// <summary>
    /// Shows the current mission objective at the top of the screen and puts a
    /// spinning marker above the place you need to go. Temporary IMGUI like DebugHUD.
    /// </summary>
    public class MissionHUD : MonoBehaviour
    {
        [SerializeField] float markerHeight = 3.4f;
        [SerializeField] float bobAmount = 0.3f;

        GUIStyle head, body, dist;
        Transform marker;
        Interactable target;
        Transform player;
        Texture2D arrow;

        void Start()
        {
            var tracker = MissionTracker.Instance;
            if (tracker != null) tracker.OnChanged += RefreshTarget;
            CreateMarker();
            RefreshTarget();
            var pc = FindAnyObjectByType<PlayerController>();
            if (pc != null) player = pc.transform;
        }

        void OnDestroy()
        {
            if (MissionTracker.Instance != null) MissionTracker.Instance.OnChanged -= RefreshTarget;
        }

        void CreateMarker()
        {
            var go = GameObject.CreatePrimitive(PrimitiveType.Cube);
            go.name = "MissionMarker";
            Destroy(go.GetComponent<Collider>());
            go.transform.localScale = new Vector3(0.6f, 0.6f, 0.6f);

            // Reuse the yellow pad material so it renders in every pipeline and build.
            var anyPad = FindAnyObjectByType<ActivityPoint>();
            var padRenderer = anyPad != null ? anyPad.GetComponentInChildren<Renderer>() : null;
            if (padRenderer != null) go.GetComponent<Renderer>().sharedMaterial = padRenderer.sharedMaterial;

            marker = go.transform;
            marker.gameObject.SetActive(false);
        }

        void RefreshTarget()
        {
            target = null;
            var step = MissionTracker.Instance != null ? MissionTracker.Instance.CurrentStep : null;
            if (step != null)
            {
                // "Lecture:Seminar" etc. all happen at the lecture theatre pad.
                string id = step.activityId.StartsWith("Lecture:") ? "Lecture" : step.activityId;
                foreach (var it in Interactable.All)
                {
                    if (it == null) continue;
                    if (it is ActivityPoint ap && ap.Activity != null && ap.Activity.name == id) { target = it; break; }
                    if (it is Bed && id == "Sleep") { target = it; break; }
                }
            }
            if (marker != null) marker.gameObject.SetActive(target != null);
        }

        void Update()
        {
            if (marker == null || target == null) return;
            float bob = Mathf.Sin(Time.time * 3f) * bobAmount;
            marker.position = target.transform.position + Vector3.up * (markerHeight + bob);
            marker.rotation = Quaternion.Euler(45f, Time.time * 90f, 45f);
        }

        /// <summary>
        /// Shows how far the objective is. On screen: "42 m" under the marker.
        /// Off screen: a gold arrow at the screen edge pointing the way.
        /// </summary>
        void DrawTargetPointer()
        {
            var cam = Camera.main;
            if (target == null || marker == null || cam == null) return;
            if (arrow == null) arrow = MakeArrow();
            if (dist == null)
            {
                dist = new GUIStyle(GUI.skin.label) { fontSize = 14, fontStyle = FontStyle.Bold, alignment = TextAnchor.MiddleCenter };
                dist.normal.textColor = new Color(1f, 0.82f, 0.25f);
            }

            float scale = HudLayout.Scale, w = HudLayout.Width, h = HudLayout.Height;
            Vector3 sp = cam.WorldToScreenPoint(marker.position);
            var p = new Vector2(sp.x / scale, (Screen.height - sp.y) / scale);
            bool behind = sp.z < 0f;

            float metres = player != null ? Vector3.Distance(player.position, target.transform.position) : 0f;
            string label = metres < 3f ? "HERE" : $"{Mathf.RoundToInt(metres)} m";

            const float m = 50f;
            float top = HudLayout.Mission.yMax + 30f;
            bool onScreen = !behind && p.x > m && p.x < w - m && p.y > top && p.y < h - m;
            if (onScreen)
            {
                GUI.Label(new Rect(p.x - 50f, p.y + 18f, 100f, 22f), label, dist);
                return;
            }

            // Clamp the direction to a box inset from the screen edges.
            var c = new Vector2(w / 2f, (top + h - m) / 2f);
            Vector2 d = p - c;
            if (behind) d = -d;
            if (d.sqrMagnitude < 0.01f) d = Vector2.down;
            float hx = w / 2f - m, hy = (h - m - top) / 2f;
            float t = Mathf.Min(hx / Mathf.Max(Mathf.Abs(d.x), 0.001f), hy / Mathf.Max(Mathf.Abs(d.y), 0.001f));
            Vector2 pos = c + d * t;

            float angle = Mathf.Atan2(d.y, d.x) * Mathf.Rad2Deg;
            var saved = GUI.matrix;
            GUIUtility.RotateAroundPivot(angle, pos * scale); // pivot is in screen pixels
            GUI.DrawTexture(new Rect(pos.x - 18f, pos.y - 18f, 36f, 36f), arrow);
            GUI.matrix = saved;

            Vector2 lp = pos - d.normalized * 34f;
            HudLayout.Panel(new Rect(lp.x - 30f, lp.y - 11f, 60f, 22f), 0.45f);
            GUI.Label(new Rect(lp.x - 40f, lp.y - 11f, 80f, 22f), label, dist);
        }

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

        void OnGUI()
        {
            var tracker = MissionTracker.Instance;
            if (tracker == null) return;

            if (head == null)
            {
                head = new GUIStyle(GUI.skin.label) { fontSize = 13, fontStyle = FontStyle.Bold, alignment = TextAnchor.MiddleCenter };
                head.normal.textColor = new Color(1f, 0.82f, 0.25f);
                body = new GUIStyle(GUI.skin.label) { fontSize = 16, alignment = TextAnchor.MiddleCenter, richText = true };
                body.normal.textColor = Color.white;
            }

            if (PauseMenu.IsOpen) return;
            HudLayout.Begin();
            DrawTargetPointer();

            var rect = HudLayout.Mission;
            HudLayout.Panel(rect);

            var mission = tracker.Current;
            var step = tracker.CurrentStep;
            if (mission == null || step == null)
            {
                GUI.Label(new Rect(rect.x, rect.y + 6f, rect.width, 18f), "ALL MISSIONS COMPLETE", head);
                GUI.Label(new Rect(rect.x, rect.y + 26f, rect.width, 26f), "More of Term 1 coming soon", body);
                return;
            }

            string counter = step.count > 1 ? $"  ({tracker.StepProgress}/{step.count})" : "";
            GUI.Label(new Rect(rect.x, rect.y + 6f, rect.width, 18f),
                $"MISSION {tracker.MissionNumber}/{tracker.MissionCount}: {mission.title.ToUpperInvariant()}  -  STEP {tracker.StepNumber}/{mission.steps.Count}", head);
            GUI.Label(new Rect(rect.x, rect.y + 26f, rect.width, 26f), step.description + counter, body);
        }
    }
}
