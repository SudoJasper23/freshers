using Freshers.Missions;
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

        GUIStyle head, body;
        Transform marker;
        Interactable target;

        void Start()
        {
            var tracker = MissionTracker.Instance;
            if (tracker != null) tracker.OnChanged += RefreshTarget;
            CreateMarker();
            RefreshTarget();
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

            float scale = Mathf.Max(1f, Screen.height / 900f);
            GUI.matrix = Matrix4x4.Scale(new Vector3(scale, scale, 1f));
            float w = Screen.width / scale;

            var rect = new Rect(w / 2f - 260f, 12f, 520f, 58f);
            GUI.color = new Color(0f, 0f, 0f, 0.55f);
            GUI.DrawTexture(rect, Texture2D.whiteTexture);
            GUI.color = Color.white;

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
