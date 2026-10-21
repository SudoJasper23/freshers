using Freshers.Core;
using UnityEngine;

namespace Freshers.World
{
    /// <summary>
    /// A fellow student who wanders campus along the paths, stops at places for a
    /// while, and says things in a speech bubble. Walk up and press E to chat once
    /// a day: a small Rep and Stress boost, plus a tip about how the game works.
    /// Spawned by NpcSpawner; built from shapes like the player.
    /// </summary>
    public class StudentNpc : Interactable
    {
        public string DisplayName { get; private set; } = "Student";

        NpcSpawner spawner;
        int node, prevNode = -1;
        float speed, waitUntil;
        int lastChatDay = -1;

        Transform body, legL, legR, armL, armR;
        float phase;
        TextMesh bubble;
        Transform bubbleRoot;
        float bubbleUntil, nextLineAt;

        static readonly string[] Ambient =
        {
            "Anyone got the notes from Monday?",
            "SU tonight?",
            "Meal deal is elite. No debate.",
            "My loan's gone already...",
            "Who clingfilmed Flat 4B? Legend.",
            "Gym, then library. Maybe.",
            "Why is the seminar at 9am. Why.",
            "Rent day hurts.",
            "Is that DEGESH? Hard.",
            "Group project chat is dead again.",
            "Bakery's hiring, apparently.",
            "I've not slept since Freshers'.",
        };

        static readonly string[] Tips =
        {
            "The bakery pays £50 a shift. Bit tiring though.",
            "Miss a lecture and your Grades take a hit. Check the timetable (P).",
            "Rent leaves every Monday. Keep some money back.",
            "Security watching you? Lie low or sleep it off.",
            "Gym's the cheapest way to de-stress.",
            "Trainer flips pay well... unless they're fakes.",
            "Running on empty? A meal deal sorts your Energy.",
            "The SU costs a bit, but it's where you build Rep.",
            "Library sessions help your Grades between lectures.",
            "Hold F to skip time if you're early for something.",
        };

        public void Init(NpcSpawner owner, int startNode, string name, Color hoodie, Color skin, Color hair, Material baseMat)
        {
            spawner = owner;
            radius = 1.6f; // smaller than activity pads so students never block them
            node = startNode;
            DisplayName = name;
            speed = Random.Range(1.4f, 2.3f);
            transform.position = spawner.NodePosition(node);
            waitUntil = Time.time + Random.Range(0f, 6f);
            nextLineAt = Time.time + Random.Range(5f, 30f);
            BuildBody(hoodie, skin, hair, baseMat);
            BuildBubble();
        }

        // ---------- interaction ----------

        public override string Prompt => $"Chat with {DisplayName}";

        public override bool CanInteract(out string reason)
        {
            reason = null;
            var clock = GameClock.Instance;
            if (clock != null && clock.Day == lastChatDay)
            {
                reason = $"You've already caught up with {DisplayName} today";
                return false;
            }
            return true;
        }

        public override void Interact()
        {
            var clock = GameClock.Instance;
            if (clock != null) lastChatDay = clock.Day;

            var stats = PlayerStats.Instance;
            if (stats != null)
            {
                stats.Change(StatType.Rep, 1f);
                stats.Change(StatType.Stress, -3f);
            }
            if (clock != null) clock.AdvanceHours(0.25f);

            string tip = Tips[Random.Range(0, Tips.Length)];
            string you = PlayerProfile.Instance != null ? PlayerProfile.Instance.PlayerName : "mate";
            Say($"Alright {you}! {tip}", 6f);
            Notify.Show($"{DisplayName}: \"Alright {you}! {tip}\"  (Rep +1)");
            GameEvents.ActivityCompleted("Chat");
            waitUntil = Time.time + 5f; // stop and talk
        }

        // ---------- movement ----------

        void Update()
        {
            if (spawner == null) return;

            bool walking = false;
            if (Time.time >= waitUntil)
            {
                Vector3 target = spawner.NodePosition(node);
                Vector3 pos = transform.position;
                Vector3 to = target - pos;
                to.y = 0f;
                if (to.magnitude < 0.1f)
                {
                    // Arrived: linger at places, keep moving at junctions.
                    if (spawner.IsStop(node)) waitUntil = Time.time + Random.Range(4f, 12f);
                    int next = spawner.NextNode(node, prevNode);
                    prevNode = node;
                    node = next;
                }
                else
                {
                    Vector3 step = Vector3.MoveTowards(pos, new Vector3(target.x, pos.y, target.z), speed * Time.deltaTime);
                    transform.position = step;
                    transform.rotation = Quaternion.Slerp(transform.rotation, Quaternion.LookRotation(to.normalized), 8f * Time.deltaTime);
                    walking = true;
                }
            }

            Animate(walking);
            UpdateBubble();
        }

        void Animate(bool walking)
        {
            if (body == null) return;
            if (walking) phase += Time.deltaTime * 8f;
            float s = walking ? Mathf.Sin(phase) : 0f;
            legL.localRotation = Quaternion.Euler(s * 30f, 0f, 0f);
            legR.localRotation = Quaternion.Euler(-s * 30f, 0f, 0f);
            armL.localRotation = Quaternion.Euler(-s * 25f, 0f, 0f);
            armR.localRotation = Quaternion.Euler(s * 25f, 0f, 0f);
            body.localPosition = new Vector3(0f, walking ? Mathf.Abs(Mathf.Cos(phase)) * 0.04f : 0f, 0f);
        }

        // ---------- speech bubble ----------

        void BuildBubble()
        {
            bubbleRoot = new GameObject("Bubble").transform;
            bubbleRoot.SetParent(transform, false);
            bubbleRoot.localPosition = new Vector3(0f, 2.55f, 0f);
            bubble = bubbleRoot.gameObject.AddComponent<TextMesh>();
            bubble.fontSize = 48;
            bubble.characterSize = 0.06f;
            bubble.anchor = TextAnchor.LowerCenter;
            bubble.alignment = TextAlignment.Center;
            bubble.color = Color.white;
            var font = Resources.GetBuiltinResource<Font>("LegacyRuntime.ttf");
            if (font != null)
            {
                bubble.font = font;
                bubbleRoot.GetComponent<MeshRenderer>().sharedMaterial = font.material;
            }
            bubbleRoot.gameObject.AddComponent<Billboard>();
            bubbleRoot.gameObject.SetActive(false);
        }

        void Say(string line, float seconds)
        {
            if (bubble == null) return;
            bubble.text = DisplayName + ": " + Wrap(line, 28);
            bubbleRoot.gameObject.SetActive(true);
            bubbleUntil = Time.time + seconds;
        }

        void UpdateBubble()
        {
            if (bubbleRoot == null) return;
            if (bubbleRoot.gameObject.activeSelf && Time.time > bubbleUntil) bubbleRoot.gameObject.SetActive(false);
            if (Time.time > nextLineAt)
            {
                nextLineAt = Time.time + Random.Range(20f, 45f);
                if (spawner != null && spawner.NearPlayer(transform.position, 25f))
                    Say(Ambient[Random.Range(0, Ambient.Length)], 4.5f);
            }
        }

        static string Wrap(string text, int width)
        {
            var words = text.Split(' ');
            var sb = new System.Text.StringBuilder();
            int line = 0;
            foreach (var w in words)
            {
                if (line > 0 && line + w.Length + 1 > width) { sb.Append('\n'); line = 0; }
                else if (line > 0) { sb.Append(' '); line++; }
                sb.Append(w);
                line += w.Length;
            }
            return sb.ToString();
        }

        // ---------- body ----------

        void BuildBody(Color hoodie, Color skinCol, Color hairCol, Material baseMat)
        {
            var cloth = Tint(baseMat, hoodie);
            var skin = Tint(baseMat, skinCol);
            var hair = Tint(baseMat, hairCol);
            var jeans = Tint(baseMat, new Color(0.15f, 0.18f, 0.28f));
            var shoe = Tint(baseMat, new Color(0.92f, 0.92f, 0.92f));

            // Feet at y = 0 (NPCs stand on the ground, no CharacterController).
            body = new GameObject("Rig").transform;
            body.SetParent(transform, false);

            Part(body, new Vector3(0f, 1.25f, 0f), new Vector3(0.54f, 0.6f, 0.3f), cloth, PrimitiveType.Cube);   // torso
            Part(body, new Vector3(0f, 1.62f, 0f), new Vector3(0.13f, 0.08f, 0.13f), skin, PrimitiveType.Cube);  // neck
            Part(body, new Vector3(0f, 1.85f, 0f), new Vector3(0.38f, 0.4f, 0.38f), skin, PrimitiveType.Sphere); // head
            Part(body, new Vector3(0f, 1.97f, -0.02f), new Vector3(0.4f, 0.2f, 0.4f), hair, PrimitiveType.Sphere);

            armL = Limb(new Vector3(-0.35f, 1.5f, 0f), new Vector3(0.14f, 0.5f, 0.15f), cloth, skin, 0.12f);
            armR = Limb(new Vector3(0.35f, 1.5f, 0f), new Vector3(0.14f, 0.5f, 0.15f), cloth, skin, 0.12f);
            legL = Limb(new Vector3(-0.13f, 0.95f, 0f), new Vector3(0.2f, 0.85f, 0.22f), jeans, shoe, 0f);
            legR = Limb(new Vector3(0.13f, 0.95f, 0f), new Vector3(0.2f, 0.85f, 0.22f), jeans, shoe, 0f);
        }

        Transform Limb(Vector3 pivot, Vector3 size, Material mat, Material end, float handSize)
        {
            var p = new GameObject("Limb").transform;
            p.SetParent(body, false);
            p.localPosition = pivot;
            Part(p, new Vector3(0f, -size.y / 2f, 0f), size, mat, PrimitiveType.Cube);
            if (handSize > 0f) Part(p, new Vector3(0f, -size.y - 0.06f, 0f), Vector3.one * handSize, end, PrimitiveType.Cube);
            else Part(p, new Vector3(0f, -size.y - 0.05f, 0.05f), new Vector3(0.22f, 0.1f, 0.32f), end, PrimitiveType.Cube);
            return p;
        }

        static void Part(Transform parent, Vector3 pos, Vector3 scale, Material mat, PrimitiveType type)
        {
            var go = GameObject.CreatePrimitive(type);
            Destroy(go.GetComponent<Collider>());
            go.transform.SetParent(parent, false);
            go.transform.localPosition = pos;
            go.transform.localScale = scale;
            if (mat != null) go.GetComponent<Renderer>().sharedMaterial = mat;
        }

        static Material Tint(Material baseMat, Color c)
        {
            if (baseMat == null) return null;
            var m = new Material(baseMat);
            if (m.HasProperty("_BaseColor")) m.SetColor("_BaseColor", c);
            if (m.HasProperty("_Color")) m.SetColor("_Color", c);
            return m;
        }
    }
}
