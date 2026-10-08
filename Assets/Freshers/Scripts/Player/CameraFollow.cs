using Freshers.Core;
using UnityEngine;

namespace Freshers.Player
{
    /// <summary>
    /// Orbit camera. Hold right mouse to look around, mouse wheel to zoom.
    /// Pulls in closer when a building or tree would block the view of the player.
    /// </summary>
    public class CameraFollow : MonoBehaviour
    {
        [SerializeField] Transform target;
        [SerializeField] float distance = 9f;
        [SerializeField] float minDistance = 3f;
        [SerializeField] float maxDistance = 16f;
        [SerializeField] float zoomStep = 1.2f;
        [SerializeField] float heightOffset = 1.5f;
        [SerializeField] float sensitivity = 3f;
        [SerializeField] float minPitch = 8f;
        [SerializeField] float maxPitch = 70f;
        [SerializeField] float yaw = 0f;
        [SerializeField] float pitch = 28f;

        [Header("Collision")]
        [SerializeField] float collisionRadius = 0.35f;
        [SerializeField] float collisionPadding = 0.2f;
        [SerializeField] float returnSpeed = 6f;

        float currentDistance;

        void Start()
        {
            currentDistance = distance;
        }

        void LateUpdate()
        {
            if (target == null) return;

            Vector2 look = InputShim.LookDelta();
            yaw += look.x * sensitivity;
            pitch = Mathf.Clamp(pitch - look.y * sensitivity, minPitch, maxPitch);
            distance = Mathf.Clamp(distance - InputShim.Zoom() * zoomStep, minDistance, maxDistance);

            Quaternion rotation = Quaternion.Euler(pitch, yaw, 0f);
            Vector3 focus = target.position + Vector3.up * heightOffset;
            Vector3 back = rotation * Vector3.back;

            // Pull the camera in if something is between it and the player.
            float wanted = distance;
            if (Physics.SphereCast(focus, collisionRadius, back, out RaycastHit hit, distance, ~0, QueryTriggerInteraction.Ignore)
                && !hit.transform.IsChildOf(target))
            {
                wanted = Mathf.Max(1f, hit.distance - collisionPadding);
            }

            // Snap in instantly (never clip through), ease back out smoothly.
            currentDistance = wanted < currentDistance
                ? wanted
                : Mathf.MoveTowards(currentDistance, wanted, returnSpeed * Time.deltaTime);

            transform.SetPositionAndRotation(focus + back * currentDistance, rotation);
        }
    }
}
