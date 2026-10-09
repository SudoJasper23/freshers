using Freshers.Core;
using UnityEngine;

namespace Freshers.World
{
    /// <summary>A spot in the world where an ActivityData can be done.</summary>
    public class ActivityPoint : Interactable
    {
        [SerializeField] ActivityData activity;

        int usesToday;
        int lastUseDay = -1;

        public ActivityData Activity
        {
            get => activity;
            set => activity = value;
        }

        public override string Prompt => activity != null ? activity.prompt : "(no activity set)";

        public override bool CanInteract(out string reason)
        {
            reason = null;
            var clock = GameClock.Instance;
            var stats = PlayerStats.Instance;
            var economy = Economy.Instance;

            if (activity == null) { reason = "No activity assigned"; return false; }
            if (clock == null || stats == null || economy == null) { reason = "Game systems missing"; return false; }

            if (!activity.IsOpenAt(clock.Hour))
            {
                reason = $"Open {activity.openFromHour:00}:00-{activity.openToHour:00}:00";
                return false;
            }

            if (activity.maxPerDay > 0 && lastUseDay == clock.Day && usesToday >= activity.maxPerDay)
            {
                reason = "Done for today";
                return false;
            }

            if (activity.energyDelta < 0f && stats.Get(StatType.Energy) + activity.energyDelta < 0f)
            {
                reason = "Too tired";
                return false;
            }

            bool risky = activity.heatDelta > 0f || activity.failHeatDelta > 0f;
            if (risky && HeatSystem.Instance != null && HeatSystem.Instance.UnderWatch)
            {
                reason = "Security are watching you. Lie low first";
                return false;
            }

            if (activity.requiresLecture)
            {
                var timetable = TimetableTracker.Instance;
                if (timetable == null || !timetable.HasLectureNow(out _)) { reason = "No lecture right now"; return false; }
                if (timetable.AttendedCurrent()) { reason = "Already attended"; return false; }
            }

            if (activity.moneyPence > 0 && !economy.IsIncome(activity.transactionType) && !economy.CanAfford(activity.moneyPence))
            {
                reason = "Can't afford it";
                return false;
            }

            return true;
        }

        public override void Interact()
        {
            if (!CanInteract(out string reason)) { Notify.Show(reason); return; }

            var a = activity;
            var clock = GameClock.Instance;
            var stats = PlayerStats.Instance;
            var economy = Economy.Instance;

            bool failed = a.failChance > 0f && Random.value < a.failChance;

            if (failed)
            {
                if (a.failMoneyPence > 0) economy.TryApply(a.failTransactionType, a.failMoneyPence, a.displayName + " (went wrong)");
                stats.Change(StatType.Rep, a.failRepDelta);
                stats.Change(StatType.Stress, a.failStressDelta);
                if (HeatSystem.Instance != null) HeatSystem.Instance.Add(a.failHeatDelta, a.displayName);
                Notify.Show(string.IsNullOrEmpty(a.failMessage) ? $"{a.displayName} went wrong." : a.failMessage);
            }
            else
            {
                if (a.moneyPence > 0 && !economy.TryApply(a.transactionType, a.moneyPence, a.displayName))
                {
                    Notify.Show("That didn't go through.");
                    return;
                }

                string lectureEvent = null;
                if (a.requiresLecture && TimetableTracker.Instance != null)
                {
                    if (TimetableTracker.Instance.HasLectureNow(out var slot)) lectureEvent = "Lecture:" + slot.module;
                    TimetableTracker.Instance.MarkAttendedNow();
                }

                stats.Change(StatType.Grades, a.gradesDelta);
                stats.Change(StatType.Energy, a.energyDelta);
                stats.Change(StatType.Rep, a.repDelta);
                stats.Change(StatType.Stress, a.stressDelta);
                Notify.Show(string.IsNullOrEmpty(a.successMessage) ? $"{a.displayName}: done." : a.successMessage);
                if (HeatSystem.Instance != null) HeatSystem.Instance.Add(a.heatDelta, a.displayName);
                GameEvents.ActivityCompleted(a.name);
                if (lectureEvent != null) GameEvents.ActivityCompleted(lectureEvent);
            }

            if (lastUseDay != clock.Day) { lastUseDay = clock.Day; usesToday = 0; }
            usesToday++;

            clock.AdvanceHours(a.hoursCost);
        }
    }
}
