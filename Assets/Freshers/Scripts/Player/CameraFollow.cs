using Freshers.Core;
using UnityEngine;

namespace Freshers.Player
{
    /// <summary>Orbit camera. Hold right mouse to look around.</summary>
    public class CameraFollow : MonoBehaviour
    {
        [SerializeField] Transform target;
        [SerializeField] float distance = 9f;
        [SerializeField] float heightOffset = 1.5f;
        [SerializeField] float sensitivity = 3f;
        [SerializeField] float minPitch = 8f;
        [SerializeField] float maxPitch = 70f;
        [SerializeField] float yaw = 0f;
        [SerializeField] float pitch = 28f;

        void LateUpdate()
        {
            if (target == null) return;

            Vector2 look = InputShim.LookDelta();
            yaw += look.x * sensitivity;
            pitch = Mathf.Clamp(pitch - look.y * sensitivity, minPitch, maxPitch);

            Quaternion rotation = Quaternion.Euler(pitch, yaw, 0f);
            Vector3 focus = target.position + Vector3.up * heightOffset;
            transform.SetPositionAndRotation(focus - rotation * Vector3.forward * distance, rotation);
        }
    }
}
