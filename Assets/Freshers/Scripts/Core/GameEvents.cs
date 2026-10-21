using System;
using UnityEngine;

namespace Freshers.Core
{
    /// <summary>
    /// Game-wide events other systems can listen to without knowing who raised them.
    /// Activity ids are the ActivityData asset names ("Lecture", "BakeryShift", ...) plus "Sleep".
    /// </summary>
    public static class GameEvents
    {
        public static event Action<string> OnActivityCompleted;

        public static void ActivityCompleted(string activityId)
        {
            if (!string.IsNullOrEmpty(activityId)) OnActivityCompleted?.Invoke(activityId);
        }

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        static void ResetStatics() => OnActivityCompleted = null;
    }
}
