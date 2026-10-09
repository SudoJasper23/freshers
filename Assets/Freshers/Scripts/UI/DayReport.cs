using System.Collections.Generic;
using Freshers.Core;
using Freshers.Missions;
using Freshers.World;
using UnityEngine;

namespace Freshers.UI
{
    /// <summary>
    /// When you sleep, shows a "Day N wrap-up" card: money in/out, Grades, Rep,
    /// Stress and Heat changes, what you did, and missions finished.
    /// Click, press any key, or wait to dismiss.
    /// </summary>
    [DefaultExecutionOrder(150)] // after SaveManager loads, so the first snapshot matches the save
    public class DayReport : MonoBehaviour
    {
        [SerializeField] float showSeconds = 14f;

        struct Snapshot
        {
            public int day;
            public int money;
            public float grades, rep, stress, heat;
            public int mission;
        }

        Snapshot start;
        readonly List<string> done = new List<string>();
        bool pending;
        string reportTitle, reportBody;
        float shownAt = -100f;
        GUIStyle title, body, hint;

        void Start()
        {
            GameEvents.OnActivityCompleted += HandleActivity;
            start = Take();
        }

        void OnDestroy() => GameEvents.OnActivityCompleted -= HandleActivity;

        static Snapshot Take()
        {
            var s = new Snapshot();
            if (GameClock.Instance != null) s.day = GameClock.Instance.Day;
            if (Economy.Instance != null) s.money = Economy.Instance.BalancePence;
            var st = PlayerStats.Instance;
            if (st != null)
            {
                s.grades = st.Get(StatType.Grades);
                s.rep = st.Get(StatType.Rep);
                s.stress = st.Get(StatType.Stress);
            }
            if (HeatSystem.Instance != null) s.heat = HeatSystem.Instance.Heat;
            if (MissionTracker.Instance != null) s.mission = MissionTracker.Instance.MissionNumber;
            return s;
        }

        void HandleActivity(string id)
        {
            if (id == "Sleep") { pending = true; return; } // build next frame, after missions update
            if (id.StartsWith("Lecture:")) return;         // duplicate of "Lecture"
            done.Add(DisplayName(id));
        }

        static string DisplayName(string id)
        {
            foreach (var it in Interactable.All)
                if (it is ActivityPoint ap && ap.Activity != null && ap.Activity.name == id)
                    return ap.Activity.displayName;
            return id;
        }

        void Update()
        {
            if (!pending) return;
            pending = false;
            Build(Take());
        }

        void Build(Snapshot now)
        {
            var clock = GameClock.Instance;
            int endedDay = Mathf.Max(1, now.day - 1);
            string weekday = clock != null ? GameClock.WeekdayOf(endedDay).ToString() : "";
            reportTitle = $"DAY {endedDay} WRAP-UP  -  {weekday.ToUpperInvariant()}";

            var lines = new List<string>();
            int dm = now.money - start.money;
            string money = Economy.Format(Mathf.Abs(dm));
            lines.Add(dm >= 0 ? $"Money  <color=#7bd88f>+{money}</color>" : $"Money  <color=#ff8080>-{money}</color>");
            lines.Add(Delta("Grades", now.grades - start.grades, true));
            lines.Add(Delta("Rep", now.rep - start.rep, true));
            lines.Add(Delta("Stress", now.stress - start.stress, false));
            if (now.heat > 0.5f || start.heat > 0.5f) lines.Add(Delta("Heat", now.heat - start.heat, false));

            lines.Add("");
            lines.Add(done.Count > 0 ? "You did: " + string.Join(", ", Summarise(done)) : "You did: nothing much. Tomorrow's a new day.");

            int finished = now.mission - start.mission;
            if (finished > 0) lines.Add($"<color=#ffd166>Missions completed: {finished}</color>");

            reportBody = string.Join("\n", lines);
            shownAt = Time.unscaledTime;

            done.Clear();
            start = now;
        }

        // "Meal deal x2, Lecture" instead of "Meal deal, Meal deal, Lecture"
        static IEnumerable<string> Summarise(List<string> items)
        {
            var counts = new Dictionary<string, int>();
            var order = new List<string>();
            foreach (var i in items)
            {
                if (!counts.ContainsKey(i)) { counts[i] = 0; order.Add(i); }
                counts[i]++;
            }
            foreach (var i in order) yield return counts[i] > 1 ? $"{i} x{counts[i]}" : i;
        }

        static string Delta(string name, float d, bool upIsGood)
        {
            int v = Mathf.RoundToInt(d);
            if (v == 0) return $"{name}  <color=#aaaaaa>no change</color>";
            bool good = (v > 0) == upIsGood;
            string col = good ? "#7bd88f" : "#ff8080";
            return $"{name}  <color={col}>{(v > 0 ? "+" : "")}{v}</color>";
        }

        void OnGUI()
        {
            if (reportBody == null || PauseMenu.IsOpen || StartScreen.IsShowing) return;
            if (Time.unscaledTime - shownAt > showSeconds) return;

            if (title == null)
            {
                title = new GUIStyle(GUI.skin.label) { fontSize = 20, fontStyle = FontStyle.Bold, alignment = TextAnchor.MiddleCenter };
                title.normal.textColor = new Color(1f, 0.82f, 0.25f);
                body = new GUIStyle(GUI.skin.label) { fontSize = 16, richText = true, wordWrap = true };
                body.normal.textColor = Color.white;
                hint = new GUIStyle(GUI.skin.label) { fontSize = 12, alignment = TextAnchor.MiddleCenter };
                hint.normal.textColor = new Color(1f, 1f, 1f, 0.6f);
            }

            GUI.depth = -50;
            HudLayout.Begin();
            float w = HudLayout.Width, h = HudLayout.Height;
            var r = new Rect(w / 2f - 220f, h / 2f - 150f, 440f, 300f);
            HudLayout.Panel(r, 0.8f);
            GUI.Label(new Rect(r.x, r.y + 14f, r.width, 28f), reportTitle, title);
            GUI.Label(new Rect(r.x + 30f, r.y + 56f, r.width - 60f, 200f), reportBody, body);
            GUI.Label(new Rect(r.x, r.yMax - 30f, r.width, 20f), "Click or press any key to carry on", hint);

            var e = Event.current;
            if (e.type == EventType.MouseDown || e.type == EventType.KeyDown) shownAt = -100f; // don't Use(): let the key still act
        }
    }
}
