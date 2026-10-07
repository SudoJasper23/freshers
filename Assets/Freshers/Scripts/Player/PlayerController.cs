using Freshers.Core;
using UnityEngine;

namespace Freshers.Player
{
    /// <summary>Third-person movement relative to the camera. WASD to move, Shift to run.</summary>
    [RequireComponent(typeof(CharacterController))]
    public class PlayerController : MonoBehaviour
    {
        [SerializeField] float walkSpeed = 4f;
        [SerializeField] float runSpeed = 7.5f;
        [SerializeField] float turnSpeed = 12f;
        [SerializeField] float gravity = -20f;
        [SerializeField] Transform cameraTransform;

        CharacterController controller;
        float verticalVelocity;

        public bool InputLocked { get; set; }

        void Awake()
        {
            controller = GetComponent<CharacterController>();
            if (cameraTransform == null && Camera.main != null) cameraTransform = Camera.main.transform;
        }

        void Update()
        {
            bool locked = InputLocked || (PlayerStats.Instance != null && PlayerStats.Instance.GameOver);
            Vector2 input = locked ? Vector2.zero : InputShim.Move();

            Vector3 forward = Vector3.forward;
            Vector3 right = Vector3.right;
            if (cameraTransform != null)
            {
                forward = Vector3.ProjectOnPlane(cameraTransform.forward, Vector3.up).normalized;
                right = Vector3.ProjectOnPlane(cameraTransform.right, Vector3.up).normalized;
            }

            Vector3 move = forward * input.y + right * input.x;
            if (move.sqrMagnitude > 0.001f)
            {
                Quaternion target = Quaternion.LookRotation(move);
                transform.rotation = Quaternion.Slerp(transform.rotation, target, turnSpeed * Time.deltaTime);
            }

            if (controller.isGrounded && verticalVelocity < 0f) verticalVelocity = -2f;
            verticalVelocity += gravity * Time.deltaTime;

            float speed = InputShim.Run ? runSpeed : walkSpeed;
            controller.Move((move * speed + Vector3.up * verticalVelocity) * Time.deltaTime);
        }

        public void Teleport(Vector3 position)
        {
            controller.enabled = false;
            transform.position = position;
            controller.enabled = true;
        }
    }
}
