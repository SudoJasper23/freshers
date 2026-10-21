using System.Collections.Generic;
using UnityEngine;

namespace Freshers.Core
{
    /// <summary>On-screen messages ("You missed a lecture", "Rent paid"). The HUD reads Recent.</summary>
    public static class Notify
    {
        public struct Entry
        {
            public string Text;
            public float Time;
        }

        const int MaxEntries = 6;
        static readonly List<Entry> recent = new List<Entry>();
        public static IReadOnlyList<Entry> Recent => recent;

        /// <summary>Raised for every message (the sound effects listen to this).</summary>
        public static event System.Action<string> OnShown;

        public static void Show(string text)
        {
            if (string.IsNullOrEmpty(text)) return;
            recent.Add(new Entry { Text = text, Time = UnityEngine.Time.realtimeSinceStartup });
            if (recent.Count > MaxEntries) recent.RemoveAt(0);
            Debug.Log("[Freshers] " + text);
            OnShown?.Invoke(text);
        }

        // Clears messages when entering Play Mode with domain reload turned off.
        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        static void ResetStatics()
        {
            recent.Clear();
            OnShown = null;
        }
    }
}
