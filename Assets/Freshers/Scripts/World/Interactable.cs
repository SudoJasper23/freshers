using System.Collections.Generic;
using UnityEngine;

namespace Freshers.World
{
    /// <summary>Anything the player can walk up to and press E on.</summary>
    public abstract class Interactable : MonoBehaviour
    {
        public static readonly List<Interactable> All = new List<Interactable>();

        [SerializeField] protected float radius = 2.5f;
        public float Radius => radius;

        public abstract string Prompt { get; }
        public abstract bool CanInteract(out string reason);
        public abstract void Interact();

        protected virtual void OnEnable() => All.Add(this);
        protected virtual void OnDisable() => All.Remove(this);

        void OnDrawGizmosSelected()
        {
            Gizmos.color = Color.cyan;
            Gizmos.DrawWireSphere(transform.position, radius);
        }

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        static void ResetStatics() => All.Clear();
    }
}
