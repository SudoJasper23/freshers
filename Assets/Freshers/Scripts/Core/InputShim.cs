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
    /// mouse wheel zoom, E interact, hold F fast-forward time, K save, L load, N new game,
    /// P or Esc pause, M mute. While Blocked (a menu is open) only the pause key reads as pressed.
    /// No F-keys or Tab: browsers grab those (F5 reloads the page), and Freshers ships on the web.
    /// </summary>
    public static class InputShim
    {
        /// <summary>Set by full-screen menus so gameplay ignores the keyboard and mouse.</summary>
        public static bool Blocked { get; set; }

        // ---------- on-screen touch controls (set by UI/TouchControls on phones and tablets) ----------
        public static Vector2 TouchMove { get; set; }
        public static Vector2 TouchLook { get; set; }
        public static bool TouchRun { get; set; }
        public static bool TouchFastForward { get; set; }
        static int touchInteractFrame = -1, touchPauseFrame = -1;
        public static void TapInteract() => touchInteractFrame = Time.frameCount;
        public static void TapPause() => touchPauseFrame = Time.frameCount;
        static bool TouchInteractNow => !Blocked && touchInteractFrame == Time.frameCount;
        static bool TouchPauseNow => touchPauseFrame == Time.frameCount;

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        static void ResetStatics()
        {
            Blocked = false;
            TouchMove = TouchLook = Vector2.zero;
            TouchRun = TouchFastForward = false;
            touchInteractFrame = touchPauseFrame = -1;
        }

#if ENABLE_INPUT_SYSTEM
        static Keyboard K => Keyboard.current;

        public static Vector2 Move()
        {
            if (Blocked) return Vector2.zero;
            if (TouchMove.sqrMagnitude > 0.0001f) return Vector2.ClampMagnitude(TouchMove, 1f);
            if (K == null) return Vector2.zero;
            float x = (K.dKey.isPressed || K.rightArrowKey.isPressed ? 1f : 0f)
                    - (K.aKey.isPressed || K.leftArrowKey.isPressed ? 1f : 0f);
            float y = (K.wKey.isPressed || K.upArrowKey.isPressed ? 1f : 0f)
                    - (K.sKey.isPressed || K.downArrowKey.isPressed ? 1f : 0f);
            return Vector2.ClampMagnitude(new Vector2(x, y), 1f);
        }

        public static Vector2 LookDelta()
        {
            if (Blocked) return Vector2.zero;
            if (TouchLook != Vector2.zero) return TouchLook;
            var m = Mouse.current;
            if (m == null || !m.rightButton.isPressed) return Vector2.zero;
            return m.delta.ReadValue() * 0.1f;
        }

        public static float Zoom()
        {
            var m = Mouse.current;
            return m == null || Blocked ? 0f : Mathf.Clamp(m.scroll.ReadValue().y, -1f, 1f);
        }

        static bool Live => K != null && !Blocked;
        public static bool Run => (!Blocked && TouchRun) || (Live && K.leftShiftKey.isPressed);
        public static bool InteractPressed => TouchInteractNow || (Live && K.eKey.wasPressedThisFrame);
        public static bool FastForward => (!Blocked && TouchFastForward) || (Live && K.fKey.isPressed);
        public static bool SavePressed => Live && K.kKey.wasPressedThisFrame;
        public static bool LoadPressed => Live && K.lKey.wasPressedThisFrame;
        public static bool NewGamePressed => Live && K.nKey.wasPressedThisFrame;
        public static bool MutePressed => Live && K.mKey.wasPressedThisFrame;
        public static bool PausePressed => TouchPauseNow || (K != null && (K.pKey.wasPressedThisFrame || K.escapeKey.wasPressedThisFrame));
#else
        public static Vector2 Move() => Blocked ? Vector2.zero :
            TouchMove.sqrMagnitude > 0.0001f ? Vector2.ClampMagnitude(TouchMove, 1f) :
            Vector2.ClampMagnitude(new Vector2(Input.GetAxisRaw("Horizontal"), Input.GetAxisRaw("Vertical")), 1f);

        public static Vector2 LookDelta() =>
            Blocked ? Vector2.zero : TouchLook != Vector2.zero ? TouchLook :
            Input.GetMouseButton(1) ? new Vector2(Input.GetAxis("Mouse X"), Input.GetAxis("Mouse Y")) : Vector2.zero;

        public static float Zoom() => Blocked ? 0f : Mathf.Clamp(Input.mouseScrollDelta.y, -1f, 1f);

        public static bool Run => !Blocked && (TouchRun || Input.GetKey(KeyCode.LeftShift));
        public static bool InteractPressed => TouchInteractNow || (!Blocked && Input.GetKeyDown(KeyCode.E));
        public static bool FastForward => !Blocked && (TouchFastForward || Input.GetKey(KeyCode.F));
        public static bool SavePressed => !Blocked && Input.GetKeyDown(KeyCode.K);
        public static bool LoadPressed => !Blocked && Input.GetKeyDown(KeyCode.L);
        public static bool NewGamePressed => !Blocked && Input.GetKeyDown(KeyCode.N);
        public static bool MutePressed => !Blocked && Input.GetKeyDown(KeyCode.M);
        public static bool PausePressed => TouchPauseNow || Input.GetKeyDown(KeyCode.P) || Input.GetKeyDown(KeyCode.Escape);
#endif
    }
}
