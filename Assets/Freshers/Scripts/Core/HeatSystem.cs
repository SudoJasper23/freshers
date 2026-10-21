using System;
using UnityEngine;

namespace Freshers.Core
{
    /// <summary>
    /// The "wanted level". Mischief adds heat; it cools down over time, faster while you sleep.
    ///   Level 1 (20+): warning, people are talking
    ///   Level 2 (40+): campus security are watching, so no more mischief until you cool off
    ///   Level 3 (60+): fined by Accommodation (through Economy), stress up, heat drops back to level 2
    /// Levels 4-5 (misconduct panel, personal tutor) come later with the full design.
    /// </summary>
    [DefaultExecutionOrder(-75)]
    public class HeatSystem : MonoBehaviour
    {
        public static HeatSystem Instance { get; private set; }

        [SerializeField] float coolPerHour = 3f;
        [SerializeField] float coolPerHourAsleep = 6f;
        [SerializeField] int finePence = 4000; // GBP 40
        [SerializeField] float fineStress = 10f;

        public const float Level1 = 20f, Level2 = 40f, Level3 = 60f;

        public float Heat { get; private set; }
        public event Action<int> OnLevelChanged;

        public int Level => Heat >= Level3 ? 3 : Heat >= Level2 ? 2 : Heat >= Level1 ? 1 : 0;

        public string LevelName => Level switch
        {
            1 => "People are talking",
            2 => "Security watching",
            3 => "Fined",
            _ => "Clean",
        };

        /// <summary>True while security are watching: risky activities are blocked.</summary>
        public bool UnderWatch => Level >= 2;

        void Awake()
        {
            if (Instance != null && Instance != this) { Destroy(this); return; }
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

        public void Add(float amount, string reason)
        {
            if (amount <= 0f) return;
            int before = Level;
            Heat = Mathf.Clamp(Heat + amount, 0f, 100f);
            int after = Level;
            if (after > before) Escalate(after, reason);
        }

        /// <summary>Used by the save system only.</summary>
        public void Load(float heat)
        {
            Heat = Mathf.Clamp(heat, 0f, 100f);
            OnLevelChanged?.Invoke(Level);
        }

        void Escalate(int level, string reason)
        {
            switch (level)
            {
                case 1:
                    Notify.Show("Heat 1: people are talking about you. Maybe lie low.");
                    break;
                case 2:
                    Notify.Show("Heat 2: campus security are watching you. No more mischief until things cool off.");
                    break;
                case 3:
                    bool paid = Economy.Instance != null && Economy.Instance.TryApply(TransactionType.Fine, finePence, "Accommodation fine: " + reason);
                    Notify.Show(paid
                        ? $"Heat 3: Accommodation fined you {Economy.Format(finePence)}."
                        : "Heat 3: you couldn't pay the fine. It's going on your record.");
                    if (PlayerStats.Instance != null) PlayerStats.Instance.Change(StatType.Stress, fineStress);
                    Heat = Level2 + 5f; // the fine settles it down to "watched"
                    break;
            }
            OnLevelChanged?.Invoke(Level);
        }

        void HandleHour(int hour)
        {
            if (Heat <= 0f) return;
            int before = Level;
            bool asleep = PlayerStats.Instance != null && PlayerStats.Instance.IsSleeping;
            Heat = Mathf.Max(0f, Heat - (asleep ? coolPerHourAsleep : coolPerHour));
            if (Level < before)
            {
                if (Level == 1) Notify.Show("Security have stopped watching you.");
                if (Level == 0) Notify.Show("Things have cooled off.");
                OnLevelChanged?.Invoke(Level);
            }
        }
    }
}
