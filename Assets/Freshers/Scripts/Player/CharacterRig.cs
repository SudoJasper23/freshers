using UnityEngine;
using UnityEngine.SceneManagement;

namespace Freshers.Player
{
    /// <summary>
    /// A low-poly student built from simple shapes, wearing a DEGESH tracksuit
    /// (royal blue with white piping), with a code-driven walk cycle.
    /// Stand-in until a proper rigged character model is imported.
    /// Colours are editable on the component, ready for a character creator.
    /// </summary>
    [RequireComponent(typeof(PlayerController))]
    public class CharacterRig : MonoBehaviour
    {
        [Header("Look")]
        [SerializeField] Color tracksuit = new Color(0.1f, 0.22f, 0.85f);
        [SerializeField] Color piping = Color.white;
        [SerializeField] Color skin = new Color(0.45f, 0.29f, 0.19f);
        [SerializeField] Color hair = new Color(0.08f, 0.06f, 0.05f);
        [SerializeField] Color trainers = new Color(0.95f, 0.95f, 0.95f);

        [Header("Walk cycle")]
        [SerializeField] float strideSpeed = 9f;
        [SerializeField] float legSwing = 35f;
        [SerializeField] float armSwing = 30f;
        [SerializeField] float bobHeight = 0.05f;
        [SerializeField] float runSpeedReference = 7.5f;

        Transform body, leftLeg, rightLeg, leftArm, rightArm;
        Material baseMaterial;
        Material suitMat, pipeMat, skinMatRef, hairMatRef;
        Vector3 lastPosition;
        float phase, moveBlend, bodyBaseY;

        void Awake()
        {
            var ownRenderer = GetComponent<Renderer>();
            baseMaterial = ownRenderer != null ? ownRenderer.sharedMaterial : null;

            // Hide the placeholder capsule and its visor.
            if (ownRenderer != null) ownRenderer.enabled = false;
            foreach (Transform child in transform)
                if (child.name == "Visor") child.gameObject.SetActive(false);

            Build();
            lastPosition = transform.position;
        }

        void Build()
        {
            var suit = suitMat = Mat(tracksuit);
            var pipe = pipeMat = Mat(piping);
            var skinMat = skinMatRef = Mat(skin);
            var hairMat = hairMatRef = Mat(hair);
            var shoe = Mat(trainers);

            // The CharacterController capsule is 2 units tall, centred on this transform: feet at y = -1.
            body = new GameObject("Rig").transform;
            body.SetParent(transform, false);
            bodyBaseY = 0f;

            // Torso, chest logo, side piping
            Part("Torso", body, new Vector3(0f, 0.25f, 0f), new Vector3(0.56f, 0.62f, 0.32f), suit, PrimitiveType.Cube);
            Part("Logo", body, new Vector3(0.12f, 0.4f, 0.165f), new Vector3(0.1f, 0.1f, 0.01f), pipe, PrimitiveType.Cube);
            Part("PipeL", body, new Vector3(-0.285f, 0.25f, 0f), new Vector3(0.015f, 0.62f, 0.06f), pipe, PrimitiveType.Cube);
            Part("PipeR", body, new Vector3(0.285f, 0.25f, 0f), new Vector3(0.015f, 0.62f, 0.06f), pipe, PrimitiveType.Cube);
            Part("Collar", body, new Vector3(0f, 0.58f, 0f), new Vector3(0.3f, 0.06f, 0.24f), pipe, PrimitiveType.Cube);

            // Head and hair
            Part("Neck", body, new Vector3(0f, 0.63f, 0f), new Vector3(0.14f, 0.08f, 0.14f), skinMat, PrimitiveType.Cube);
            Part("Head", body, new Vector3(0f, 0.86f, 0f), new Vector3(0.4f, 0.42f, 0.4f), skinMat, PrimitiveType.Sphere);
            Part("Hair", body, new Vector3(0f, 0.98f, -0.02f), new Vector3(0.42f, 0.22f, 0.42f), hairMat, PrimitiveType.Sphere);

            // Arms (pivot at the shoulder so they swing)
            leftArm = Limb("ArmL", new Vector3(-0.36f, 0.52f, 0f), new Vector3(0.15f, 0.52f, 0.16f), suit, skinMat, pipe, false);
            rightArm = Limb("ArmR", new Vector3(0.36f, 0.52f, 0f), new Vector3(0.15f, 0.52f, 0.16f), suit, skinMat, pipe, false);

            // Legs (pivot at the hip)
            leftLeg = Limb("LegL", new Vector3(-0.14f, -0.06f, 0f), new Vector3(0.21f, 0.78f, 0.23f), suit, shoe, pipe, true);
            rightLeg = Limb("LegR", new Vector3(0.14f, -0.06f, 0f), new Vector3(0.21f, 0.78f, 0.23f), suit, shoe, pipe, true);
        }

        Transform Limb(string name, Vector3 pivot, Vector3 size, Material cloth, Material end, Material pipe, bool isLeg)
        {
            var p = new GameObject(name).transform;
            p.SetParent(body, false);
            p.localPosition = pivot;

            Part("Cloth", p, new Vector3(0f, -size.y / 2f, 0f), size, cloth, PrimitiveType.Cube);
            float side = pivot.x < 0f ? -1f : 1f;
            Part("Pipe", p, new Vector3(side * (size.x / 2f + 0.005f), -size.y / 2f, 0f), new Vector3(0.012f, size.y, 0.05f), pipe, PrimitiveType.Cube);

            if (isLeg) Part("Trainer", p, new Vector3(0f, -size.y - 0.04f, 0.05f), new Vector3(0.23f, 0.12f, 0.34f), end, PrimitiveType.Cube);
            else Part("Hand", p, new Vector3(0f, -size.y - 0.06f, 0f), new Vector3(0.12f, 0.12f, 0.12f), end, PrimitiveType.Cube);
            return p;
        }

        static void Part(string name, Transform parent, Vector3 pos, Vector3 scale, Material mat, PrimitiveType type)
        {
            var go = GameObject.CreatePrimitive(type);
            go.name = name;
            DestroyImmediate(go.GetComponent<Collider>());
            go.transform.SetParent(parent, false);
            go.transform.localPosition = pos;
            go.transform.localScale = scale;
            var r = go.GetComponent<Renderer>();
            if (mat != null) r.sharedMaterial = mat;
        }

        /// <summary>Recolour the character (character creator, outfits from the DEGESH shop).</summary>
        public void ApplyLook(Color suitColour, Color pipingColour, Color skinColour, Color hairColour)
        {
            tracksuit = suitColour; piping = pipingColour; skin = skinColour; hair = hairColour;
            Tint(suitMat, suitColour);
            Tint(pipeMat, pipingColour);
            Tint(skinMatRef, skinColour);
            Tint(hairMatRef, hairColour);
        }

        static void Tint(Material m, Color c)
        {
            if (m == null) return;
            if (m.HasProperty("_BaseColor")) m.SetColor("_BaseColor", c);
            if (m.HasProperty("_Color")) m.SetColor("_Color", c);
        }

        Material Mat(Color c)
        {
            // Copy the scene's own material so the shader is always included in builds.
            if (baseMaterial == null) return null;
            var m = new Material(baseMaterial);
            if (m.HasProperty("_BaseColor")) m.SetColor("_BaseColor", c);
            if (m.HasProperty("_Color")) m.SetColor("_Color", c);
            return m;
        }

        void LateUpdate()
        {
            if (body == null) return;

            Vector3 delta = transform.position - lastPosition;
            delta.y = 0f;
            lastPosition = transform.position;
            float speed = Time.deltaTime > 0f ? delta.magnitude / Time.deltaTime : 0f;
            float target = Mathf.Clamp01(speed / runSpeedReference * 1.6f);
            moveBlend = Mathf.MoveTowards(moveBlend, target, Time.deltaTime * 6f);

            phase += Time.deltaTime * strideSpeed * Mathf.Lerp(0.6f, 1.2f, moveBlend) * (moveBlend > 0.01f ? 1f : 0f);
            float s = Mathf.Sin(phase);

            leftLeg.localRotation = Quaternion.Euler(s * legSwing * moveBlend, 0f, 0f);
            rightLeg.localRotation = Quaternion.Euler(-s * legSwing * moveBlend, 0f, 0f);
            leftArm.localRotation = Quaternion.Euler(-s * armSwing * moveBlend, 0f, 0f);
            rightArm.localRotation = Quaternion.Euler(s * armSwing * moveBlend, 0f, 0f);

            float idleBreath = Mathf.Sin(Time.time * 2f) * 0.01f * (1f - moveBlend);
            float bob = Mathf.Abs(Mathf.Cos(phase)) * bobHeight * moveBlend;
            body.localPosition = new Vector3(0f, bodyBaseY + bob + idleBreath, 0f);
        }

        // Adds the rig to the player in any scene that doesn't have it yet.
        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.BeforeSceneLoad)]
        static void HookSceneLoads()
        {
            SceneManager.sceneLoaded -= OnSceneLoaded;
            SceneManager.sceneLoaded += OnSceneLoaded;
        }

        // Unity 6 can enter Play mode without reloading the scene, so sceneLoaded never fires: cover that too.
        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.AfterSceneLoad)]
        static void SetUpActiveScene() => OnSceneLoaded(SceneManager.GetActiveScene(), LoadSceneMode.Single);

        static void OnSceneLoaded(Scene scene, LoadSceneMode mode)
        {
            var player = FindAnyObjectByType<PlayerController>();
            if (player != null && player.GetComponent<CharacterRig>() == null) player.gameObject.AddComponent<CharacterRig>();
        }
    }
}
