using System;
using System.Collections.Generic;
using UnityEngine;

namespace Freshers.Core
{
    public enum TransactionType { LoanDrop, JobWage, HustleProfit, Food, Rent, Social, Fine, Shop, MissionReward }

    /// <summary>
    /// The ONLY place money changes. Every change must name a transaction type and
    /// pass that type's rules (max per transaction, daily income cap, overdraft limit).
    /// This is the anti-exploit foundation: when co-op arrives, this class moves to the
    /// server and clients only ask for transactions. Never set the balance directly.
    /// Money is stored in pence (int) to avoid rounding bugs.
    /// </summary>
    [DefaultExecutionOrder(-80)]
    public class Economy : MonoBehaviour
    {
        public static Economy Instance { get; private set; }

        [SerializeField] int startingBalancePence = 5000;    // GBP 50 in your pocket
        [SerializeField] int loanPerTermPence = 150000;      // GBP 1,500 per term
        [SerializeField] int overdraftLimitPence = 50000;    // GBP 500 student overdraft
        [SerializeField] int weeklyRentPence = 14000;        // GBP 140, taken every Monday
        [SerializeField] int daysPerTerm = 70;

        struct Rule
        {
            public bool Income;
            public int MaxPerTransaction;
            public int DailyCap; // income only, 0 = no cap

            public Rule(bool income, int max, int dailyCap = 0)
            {
                Income = income;
                MaxPerTransaction = max;
                DailyCap = dailyCap;
            }
        }

        static readonly Dictionary<TransactionType, Rule> Rules = new Dictionary<TransactionType, Rule>
        {
            { TransactionType.LoanDrop,     new Rule(true,  300000, 300000) },
            { TransactionType.JobWage,      new Rule(true,   10000,  20000) },
            { TransactionType.HustleProfit, new Rule(true,   15000,  30000) },
            { TransactionType.Food,         new Rule(false,   2000) },
            { TransactionType.Rent,         new Rule(false, 100000) },
            { TransactionType.Social,       new Rule(false,   5000) },
            { TransactionType.Fine,         new Rule(false,  10000) },
            { TransactionType.Shop,         new Rule(false,  20000) },
            { TransactionType.MissionReward, new Rule(true,  20000,  40000) },
        };

        readonly Dictionary<TransactionType, int> incomeToday = new Dictionary<TransactionType, int>();
        readonly List<string> ledger = new List<string>();

        public int BalancePence { get; private set; }

        /// <summary>Taken every Monday. Changes when you move house (PlayerProfile).</summary>
        public int WeeklyRentPence
        {
            get => weeklyRentPence;
            set => weeklyRentPence = Mathf.Max(0, value);
        }
        public IReadOnlyList<string> Ledger => ledger;
        public event Action<int> OnBalanceChanged;

        void Awake()
        {
            if (Instance != null && Instance != this) { Destroy(gameObject); return; }
            Instance = this;

            BalancePence = startingBalancePence;
            if (!SaveManager.HasSave)
            {
                if (TryApply(TransactionType.LoanDrop, loanPerTermPence, "Student loan, term 1"))
                    Notify.Show($"Your student loan landed: +{Format(loanPerTermPence)}");
            }
        }

        void Start()
        {
            if (GameClock.Instance != null) GameClock.Instance.OnNewDay += HandleNewDay;
        }

        void OnDestroy()
        {
            if (GameClock.Instance != null) GameClock.Instance.OnNewDay -= HandleNewDay;
            if (Instance == this) Instance = null;
        }

        public bool IsIncome(TransactionType t) => Rules[t].Income;

        public bool CanAfford(int pence) => BalancePence - pence >= -overdraftLimitPence;

        /// <summary>Request a money change. Returns false (and changes nothing) if any rule fails.</summary>
        public bool TryApply(TransactionType type, int amountPence, string note)
        {
            if (amountPence <= 0) return Refuse(type, amountPence, "amount must be positive");

            var rule = Rules[type];
            if (amountPence > rule.MaxPerTransaction) return Refuse(type, amountPence, "over the per-transaction limit");

            if (rule.Income)
            {
                incomeToday.TryGetValue(type, out int soFar);
                if (rule.DailyCap > 0 && soFar + amountPence > rule.DailyCap)
                    return Refuse(type, amountPence, "over today's income cap");
                incomeToday[type] = soFar + amountPence;
                BalancePence += amountPence;
            }
            else
            {
                if (!CanAfford(amountPence)) return Refuse(type, amountPence, "over the overdraft limit");
                BalancePence -= amountPence;
            }

            string day = GameClock.Instance != null ? $"Day {GameClock.Instance.Day} {GameClock.Instance.TimeText}" : "Start";
            ledger.Add($"{day} | {type} | {(rule.Income ? "+" : "-")}{Format(amountPence)} | {note}");
            if (ledger.Count > 100) ledger.RemoveAt(0);

            OnBalanceChanged?.Invoke(BalancePence);
            return true;
        }

        /// <summary>Used by the save system only. Moves to the server with co-op.</summary>
        public void LoadBalance(int pence)
        {
            BalancePence = pence;
            OnBalanceChanged?.Invoke(BalancePence);
        }

        public static string Format(int pence)
        {
            int abs = Mathf.Abs(pence);
            return $"{(pence < 0 ? "-" : "")}£{abs / 100}.{abs % 100:00}";
        }

        bool Refuse(TransactionType type, int amount, string why)
        {
            Debug.LogWarning($"[Economy] Refused {type} {Format(amount)}: {why}");
            return false;
        }

        void HandleNewDay(int day)
        {
            incomeToday.Clear();

            if (GameClock.WeekdayOf(day) == DayOfWeek.Monday)
            {
                if (TryApply(TransactionType.Rent, weeklyRentPence, "Weekly rent"))
                {
                    Notify.Show($"Rent paid: -{Format(weeklyRentPence)}");
                }
                else
                {
                    Notify.Show("You couldn't pay rent. The landlord is not happy.");
                    if (PlayerStats.Instance != null) PlayerStats.Instance.Change(StatType.Stress, 15f);
                }
            }

            if (daysPerTerm > 0 && day > 1 && (day - 1) % daysPerTerm == 0)
            {
                int term = (day - 1) / daysPerTerm + 1;
                if (TryApply(TransactionType.LoanDrop, loanPerTermPence, $"Student loan, term {term}"))
                    Notify.Show($"Loan drop! +{Format(loanPerTermPence)}");
            }
        }
    }
}
