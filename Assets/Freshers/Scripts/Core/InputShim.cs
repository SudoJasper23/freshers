using UnityEngine;
#if ENABLE_INPUT_SYSTEM
using UnityEngine.InputSystem;
#endif

namespace Freshers.Core
{
    /// <summary>
    /// One place for all input. Works with the new Input System (Unity 6 default)
    /// and the old Input Manager, so the project runs whichever is enabled.
    /// Controls: WASD/arrows move, Shift run, hold right mouse to look,
    /// mouse wheel zoom, E interact, Tab fast-forward time, F5 save, F9 load, F10 new game.
    /// </summary>
    public static class InputShim
    {
#if ENABLE_INPUT_SYSTEM
        static Keyboard K => Keyboard.current;

        public static Vector2 Move()
        {
            if (K == null) return Vector2.zero;
            float x = (K.dKey.isPressed || K.rightArrowKey.isPressed ? 1f : 0f)
                    - (K.aKey.isPressed || K.leftArrowKey.isPressed ? 1f : 0f);
            float y = (K.wKey.isPressed || K.upArrowKey.isPressed ? 1f : 0f)
                    - (K.sKey.isPressed || K.downArrowKey.isPressed ? 1f : 0f);
            return Vector2.ClampMagnitude(new Vector2(x, y), 1f);
        }

        public static Vector2 LookDelta()
        {
            var m = Mouse.current;
            if (m == null || !m.rightButton.isPressed) return Vector2.zero;
            return m.delta.ReadValue() * 0.1f;
        }

        public static float Zoom()
        {
            var m = Mouse.current;
            return m == null ? 0f : Mathf.Clamp(m.scroll.ReadValue().y, -1f, 1f);
        }

        public static bool Run => K != null && K.leftShiftKey.isPressed;
        public static bool InteractPressed => K != null && K.eKey.wasPressedThisFrame;
        public static bool FastForward => K != null && K.tabKey.isPressed;
        public static bool SavePressed => K != null && K.f5Key.wasPressedThisFrame;
        public static bool LoadPressed => K != null && K.f9Key.wasPressedThisFrame;
        public static bool NewGamePressed => K != null && K.f10Key.wasPressedThisFrame;
#else
        public static Vector2 Move() =>
            Vector2.ClampMagnitude(new Vector2(Input.GetAxisRaw("Horizontal"), Input.GetAxisRaw("Vertical")), 1f);

        public static Vector2 LookDelta() =>
            Input.GetMouseButton(1) ? new Vector2(Input.GetAxis("Mouse X"), Input.GetAxis("Mouse Y")) : Vector2.zero;

        public static float Zoom() => Mathf.Clamp(Input.mouseScrollDelta.y, -1f, 1f);

        public static bool Run => Input.GetKey(KeyCode.LeftShift);
        public static bool InteractPressed => Input.GetKeyDown(KeyCode.E);
        public static bool FastForward => Input.GetKey(KeyCode.Tab);
        public static bool SavePressed => Input.GetKeyDown(KeyCode.F5);
        public static bool LoadPressed => Input.GetKeyDown(KeyCode.F9);
        public static bool NewGamePressed => Input.GetKeyDown(KeyCode.F10);
#endif
    }
}
