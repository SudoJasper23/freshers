using Freshers.Core;
using Freshers.World;
using UnityEngine;

namespace Freshers.Player
{
    /// <summary>Finds the nearest Interactable in range and triggers it with E.</summary>
    public class PlayerInteractor : MonoBehaviour
    {
        public static PlayerInteractor Instance { get; private set; }
        public Interactable Current { get; private set; }

        void Awake()
        {
            Instance = this;
        }

        void OnDestroy()
        {
            if (Instance == this) Instance = null;
        }

        void Update()
        {
            Current = null;
            float best = float.MaxValue;
            Vector3 here = transform.position;

            foreach (var it in Interactable.All)
            {
                if (it == null) continue;
                Vector3 there = it.transform.position;
                float d = Vector2.Distance(new Vector2(here.x, here.z), new Vector2(there.x, there.z));
                if (d <= it.Radius && d < best)
                {
                    best = d;
                    Current = it;
                }
            }

            if (Current == null || !InputShim.InteractPressed) return;
            if (PlayerStats.Instance != null && PlayerStats.Instance.GameOver) return;

            if (Current.CanInteract(out string reason)) Current.Interact();
            else Notify.Show(reason);
        }
    }
}
