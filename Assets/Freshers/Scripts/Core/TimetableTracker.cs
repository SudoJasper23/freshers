using System;
using System.Collections.Generic;
using UnityEngine;

namespace Freshers.Core
{
    [Serializable]
    public class LectureSlot
    {
        public DayOfWeek day = DayOfWeek.Monday;
        [UnityEngine.Range(0, 23)] public int startHour = 9;
        [UnityEngine.Range(1, 4)] public int durationHours = 2;
        public string module = "Lecture";
    }

    /// <summary>
    /// The weekly timetable. Attending a lecture is done at a lecture ActivityPoint;
    /// a lecture that ends without you there costs Grades.
    /// </summary>
    [DefaultExecutionOrder(-70)]
    public class TimetableTracker : MonoBehaviour
    {
        public static TimetableTracker Instance { get; private set; }

        [SerializeField] float missedLecturePenalty = 6f;
        [SerializeField] List<LectureSlot> slots = new List<LectureSlot>
        {
            new LectureSlot { day = DayOfWeek.Monday,    startHour = 9,  module = "Intro to Uni Life" },
            new LectureSlot { day = DayOfWeek.Tuesday,   startHour = 11, module = "Academic Writing" },
            new LectureSlot { day = DayOfWeek.Wednesday, startHour = 10, module = "Group Project Lab" },
            new LectureSlot { day = DayOfWeek.Thursday,  startHour = 14, module = "Statistics" },
            new LectureSlot { day = DayOfWeek.Friday,    startHour = 9,  module = "Seminar" },
        };

        readonly HashSet<string> attended = new HashSet<string>();

        void Awake()
        {
            if (Instance != null && Instance != this) { Destroy(gameObject); return; }
            Instance = this;
        }

        void Start()
        {
            if (GameClock.Instance != null) GameClock.Instance.OnHourChanged += HandleHour;
        }

        void OnDestroy()
        {
            if (GameClock.Instance != null) GameClock.Instance.OnHourChanged -= HandleHour;
            if (Instance == this) Instance = null;
        }

        static string Key(int day, LectureSlot s) => $"{day}:{s.startHour}";

        public bool HasLectureNow(out LectureSlot slot)
        {
            var c = GameClock.Instance;
            slot = null;
            if (c == null) return false;
            foreach (var s in slots)
            {
                if (s.day == c.Weekday && c.Hour >= s.startHour && c.Hour < s.startHour + s.durationHours)
                {
                    slot = s;
                    return true;
                }
            }
            return false;
        }

        public bool AttendedCurrent()
        {
            return HasLectureNow(out var s) && attended.Contains(Key(GameClock.Instance.Day, s));
        }

        public void MarkAttendedNow()
        {
            if (HasLectureNow(out var s)) attended.Add(Key(GameClock.Instance.Day, s));
        }

        public string NextLectureText()
        {
            var c = GameClock.Instance;
            if (c == null) return "-";
            for (int offset = 0; offset < 8; offset++)
            {
                int day = c.Day + offset;
                DayOfWeek wd = GameClock.WeekdayOf(day);
                LectureSlot best = null;
                foreach (var s in slots)
                {
                    if (s.day != wd) continue;
                    if (offset == 0 && s.startHour + s.durationHours <= c.Hour) continue;
                    if (best == null || s.startHour < best.startHour) best = s;
                }
                if (best == null) continue;

                bool now = offset == 0 && c.Hour >= best.startHour;
                string when = offset == 0 ? "Today" : offset == 1 ? "Tomorrow" : wd.ToString();
                return now
                    ? $"NOW: {best.module} (until {best.startHour + best.durationHours:00}:00)"
                    : $"{when} {best.startHour:00}:00 - {best.module}";
            }
            return "None this week";
        }

        public IReadOnlyList<LectureSlot> Slots => slots;

        public List<string> ExportAttended() => new List<string>(attended);

        public void ImportAttended(List<string> keys)
        {
            attended.Clear();
            if (keys != null) foreach (var k in keys) attended.Add(k);
        }

        void HandleHour(int hour)
        {
            var c = GameClock.Instance;
            foreach (var s in slots)
            {
                if (s.day != c.Weekday || hour != s.startHour + s.durationHours) continue;
                if (attended.Contains(Key(c.Day, s))) continue;

                if (PlayerStats.Instance != null) PlayerStats.Instance.Change(StatType.Grades, -missedLecturePenalty);
                Notify.Show($"You missed {s.module}. Grades -{missedLecturePenalty}");
            }
        }
    }
}
