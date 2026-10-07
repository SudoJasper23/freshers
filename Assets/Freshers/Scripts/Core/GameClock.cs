using System;
using UnityEngine;

namespace Freshers.Core
{
    public enum DayPeriod { Morning, Afternoon, Evening, Night }

    /// <summary>
    /// In-game time. Day 1 is a Monday. Drives the sun and fires an event every
    /// in-game hour, which the stats, timetable and economy listen to.
    /// </summary>
    [DefaultExecutionOrder(-100)]
    public class GameClock : MonoBehaviour
    {
        public static GameClock Instance { get; private set; }

        [Tooltip("Real seconds for one full 24h in-game day. 1440 = one in-game hour per real minute.")]
        [SerializeField] float realSecondsPerGameDay = 1440f;
        [SerializeField] float fastForwardMultiplier = 20f;
        [SerializeField] int startDay = 1;
        [SerializeField] float startHour = 8f;
        [SerializeField] Light sun;

        public int Day { get; private set; }
        public float Hour { get; private set; }
        public bool Paused { get; set; }

        /// <summary>Fires once per in-game hour with the new whole hour (0-23).</summary>
        public event Action<int> OnHourChanged;
        /// <summary>Fires when a new day starts, with the new day number.</summary>
        public event Action<int> OnNewDay;

        int lastWholeHour;

        public DayOfWeek Weekday => WeekdayOf(Day);
        public int Week => (Day - 1) / 7 + 1;
        public bool IsFastForwarding => !Paused && InputShim.FastForward;

        public DayPeriod Period
        {
            get
            {
                if (Hour >= 6f && Hour < 12f) return DayPeriod.Morning;
                if (Hour >= 12f && Hour < 17f) return DayPeriod.Afternoon;
                if (Hour >= 17f && Hour < 22f) return DayPeriod.Evening;
                return DayPeriod.Night;
            }
        }

        public string TimeText
        {
            get
            {
                int h = Mathf.FloorToInt(Hour);
                int m = Mathf.FloorToInt((Hour - h) * 60f);
                return $"{h:00}:{m:00}";
            }
        }

        public static DayOfWeek WeekdayOf(int day) => (DayOfWeek)(((day % 7) + 7) % 7);

        void Awake()
        {
            if (Instance != null && Instance != this) { Destroy(gameObject); return; }
            Instance = this;
            Day = startDay;
            Hour = startHour;
            lastWholeHour = Mathf.FloorToInt(Hour);
            UpdateSun();
        }

        void OnDestroy()
        {
            if (Instance == this) Instance = null;
        }

        void Update()
        {
            if (Paused) return;
            float multiplier = InputShim.FastForward ? fastForwardMultiplier : 1f;
            Tick(Time.deltaTime * multiplier * 24f / realSecondsPerGameDay);
        }

        /// <summary>Skips time forward (sleeping, lectures, shifts), firing every hour on the way.</summary>
        public void AdvanceHours(float hours)
        {
            float remaining = hours;
            while (remaining > 0.0001f)
            {
                float step = Mathf.Min(1f, remaining);
                Tick(step);
                remaining -= step;
            }
        }

        /// <summary>Hours from now until the given clock time (always in the future, up to 24h).</summary>
        public float HoursUntil(float targetHour)
        {
            float d = targetHour - Hour;
            if (d <= 0.01f) d += 24f;
            return d;
        }

        /// <summary>Used by the save system only.</summary>
        public void SetTime(int day, float hour)
        {
            Day = Mathf.Max(1, day);
            Hour = Mathf.Repeat(hour, 24f);
            lastWholeHour = Mathf.FloorToInt(Hour);
            UpdateSun();
        }

        void Tick(float hours)
        {
            Hour += hours;
            while (Hour >= 24f)
            {
                Hour -= 24f;
                Day++;
                OnNewDay?.Invoke(Day);
            }

            int whole = Mathf.FloorToInt(Hour);
            if (whole != lastWholeHour)
            {
                lastWholeHour = whole;
                OnHourChanged?.Invoke(whole);
            }

            UpdateSun();
        }

        void UpdateSun()
        {
            if (sun == null) return;
            // 06:00 = sunrise (0 deg), 12:00 = overhead (90 deg), 18:00 = sunset (180 deg).
            float angle = Hour / 24f * 360f - 90f;
            sun.transform.rotation = Quaternion.Euler(angle, -30f, 0f);
            float daylight = Mathf.Clamp01(Mathf.Sin(angle * Mathf.Deg2Rad) * 1.5f);
            sun.intensity = Mathf.Lerp(0.05f, 1.2f, daylight);
        }
    }
}
