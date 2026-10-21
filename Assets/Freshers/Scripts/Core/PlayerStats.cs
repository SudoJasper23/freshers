using System;
using UnityEngine;

namespace Freshers.Core
{
    public enum StatType { Grades, Energy, Rep, Stress }

    [Serializable]
    public class StatsData
    {
        public float grades = 55f;
        public float energy = 90f;
        public float rep = 10f;
        public float stress = 15f;
    }

    /// <summary>
    /// Grades, Energy, Rep and Stress (0-100). Money lives in Economy.
    /// Also handles what happens when a stat hits its limit (design doc: "If it hits zero").
    /// </summary>
    [DefaultExecutionOrder(-90)]
    public class PlayerStats : MonoBehaviour
    {
        public static PlayerStats Instance { get; private set; }

        [SerializeField] StatsData data = new StatsData();
        [SerializeField] float energyDrainPerHour = 2.5f;
        [SerializeField] float stressDriftPerHour = 0.5f;

        public bool IsSleeping { get; set; }
        public bool GameOver { get; private set; }

        public event Action OnStatsChanged;
        public event Action OnGameOver;

        bool resolving;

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

        public float Get(StatType t) => t switch
        {
            StatType.Grades => data.grades,
            StatType.Energy => data.energy,
            StatType.Rep => data.rep,
            StatType.Stress => data.stress,
            _ => 0f
        };

        public void Change(StatType t, float delta)
        {
            if (Mathf.Approximately(delta, 0f)) return;
            SetRaw(t, Get(t) + delta);
            OnStatsChanged?.Invoke();
            CheckLimits();
        }

        public void SetValue(StatType t, float value)
        {
            SetRaw(t, value);
            OnStatsChanged?.Invoke();
            CheckLimits();
        }

        public StatsData Export() => JsonUtility.FromJson<StatsData>(JsonUtility.ToJson(data));

        public void Import(StatsData d)
        {
            if (d == null) return;
            data = d;
            GameOver = false;
            OnStatsChanged?.Invoke();
        }

        void SetRaw(StatType t, float v)
        {
            v = Mathf.Clamp(v, 0f, 100f);
            switch (t)
            {
                case StatType.Grades: data.grades = v; break;
                case StatType.Energy: data.energy = v; break;
                case StatType.Rep: data.rep = v; break;
                case StatType.Stress: data.stress = v; break;
            }
        }

        void HandleHour(int hour)
        {
            if (IsSleeping || GameOver) return;
            Change(StatType.Energy, -energyDrainPerHour);
            Change(StatType.Stress, stressDriftPerHour);
        }

        void CheckLimits()
        {
            if (resolving || GameOver) return;
            resolving = true;
            try
            {
                var clock = GameClock.Instance;

                if (data.energy <= 0f && clock != null)
                {
                    Notify.Show("You passed out from exhaustion and lost the morning.");
                    IsSleeping = true;
                    clock.AdvanceHours(10f);
                    IsSleeping = false;
                    data.energy = 35f;
                    data.stress = Mathf.Min(100f, data.stress + 10f);
                    OnStatsChanged?.Invoke();
                }

                if (data.stress >= 100f && clock != null)
                {
                    Notify.Show("Burnout. You spend the day in bed recovering.");
                    IsSleeping = true;
                    clock.AdvanceHours(12f);
                    IsSleeping = false;
                    data.stress = 60f;
                    data.energy = Mathf.Max(data.energy, 50f);
                    OnStatsChanged?.Invoke();
                }

                // TODO (design doc): a resit chance before being kicked out.
                if (data.grades <= 0f)
                {
                    GameOver = true;
                    if (clock != null) clock.Paused = true;
                    Notify.Show("Kicked out: your grades hit zero. Press L to load your last save, or N twice for a new game.");
                    OnGameOver?.Invoke();
                }
            }
            finally
            {
                resolving = false;
            }
        }
    }
}
