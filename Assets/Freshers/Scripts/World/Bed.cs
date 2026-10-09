using Freshers.Core;
using UnityEngine;

namespace Freshers.World
{
    /// <summary>Your bed in halls. Sleep until morning, refill Energy, autosave.</summary>
    public class Bed : Interactable
    {
        [SerializeField] float wakeHour = 8f;
        [SerializeField] float earliestSleepHour = 20f;
        [SerializeField] float napEnergyThreshold = 30f;

        public override string Prompt => PlayerProfile.Instance != null && PlayerProfile.Instance.Housing > 0
            ? $"Sleep in your studio until {wakeHour:00}:00"
            : $"Sleep until {wakeHour:00}:00";

        public override bool CanInteract(out string reason)
        {
            reason = null;
            var clock = GameClock.Instance;
            var stats = PlayerStats.Instance;
            if (clock == null || stats == null) { reason = "Game systems missing"; return false; }

            bool lateEnough = clock.Hour >= earliestSleepHour || clock.Hour < 5f;
            bool exhausted = stats.Get(StatType.Energy) < napEnergyThreshold;
            if (!lateEnough && !exhausted)
            {
                reason = $"Too early (after {earliestSleepHour:00}:00, or when exhausted)";
                return false;
            }
            return true;
        }

        public override void Interact()
        {
            var clock = GameClock.Instance;
            var stats = PlayerStats.Instance;

            stats.IsSleeping = true;
            clock.AdvanceHours(clock.HoursUntil(wakeHour));
            stats.IsSleeping = false;

            stats.SetValue(StatType.Energy, 100f);
            bool studio = PlayerProfile.Instance != null && PlayerProfile.Instance.Housing > 0;
            stats.Change(StatType.Stress, studio ? -22f : -10f); // your own place: proper rest

            Notify.Show($"Morning. Day {clock.Day}, {clock.Weekday}.");
            GameEvents.ActivityCompleted("Sleep");
            if (SaveManager.Instance != null) SaveManager.Instance.Save();
        }
    }
}
