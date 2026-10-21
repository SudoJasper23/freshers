using Freshers.Core;
using UnityEngine;

namespace Freshers.World
{
    /// <summary>
    /// A thing you can do somewhere: a lecture, a shift, a meal deal, a hustle.
    /// Create new ones with right-click > Create > Freshers > Activity. No code needed.
    /// </summary>
    [CreateAssetMenu(menuName = "Freshers/Activity", fileName = "NewActivity")]
    public class ActivityData : ScriptableObject
    {
        [Header("Text")]
        public string displayName = "Activity";
        public string prompt = "Do the thing";
        [TextArea] public string successMessage;

        [Header("Time")]
        [Min(0f)] public float hoursCost = 1f;
        [Range(0, 24)] public int openFromHour = 0;
        [Range(0, 24)] public int openToHour = 24;
        [Tooltip("0 = unlimited")] [Min(0)] public int maxPerDay = 0;

        [Header("Stat changes (on success)")]
        public float gradesDelta;
        public float energyDelta;
        public float repDelta;
        public float stressDelta;

        [Header("Heat (mischief)")]
        [Tooltip("Heat added on success. Anything with heat is blocked while security are watching.")]
        [Min(0f)] public float heatDelta;

        [Header("Money (pence, always positive; the type decides in or out)")]
        public TransactionType transactionType = TransactionType.Shop;
        [Min(0)] public int moneyPence;

        [Header("Rules")]
        [Tooltip("Only works while a lecture is on the timetable.")]
        public bool requiresLecture;

        [Header("Risk (optional)")]
        [Range(0f, 1f)] public float failChance;
        public TransactionType failTransactionType = TransactionType.Shop;
        [Min(0)] public int failMoneyPence;
        public float failRepDelta;
        public float failStressDelta;
        [Min(0f)] public float failHeatDelta;
        [TextArea] public string failMessage;

        public bool IsOpenAt(float hour) => hour >= openFromHour && hour < openToHour;
    }
}
