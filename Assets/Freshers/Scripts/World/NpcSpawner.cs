using System.Collections.Generic;
using Freshers.Player;
using UnityEngine;

namespace Freshers.World
{
    /// <summary>
    /// Fills campus with wandering students. They walk a small graph of nodes laid
    /// along the paths, and stop for a while at "stops" just in front of each place.
    /// Node positions match the greybox layout in CampusBuilder.
    /// </summary>
    public class NpcSpawner : MonoBehaviour
    {
        [SerializeField, UnityEngine.Range(0, 30)] int count = 12;

        static readonly string[] Names =
        {
            "Tunde", "Priya", "Jake", "Amara", "Liam", "Zainab",
            "Chloe", "Kofi", "Sofia", "Ryan", "Aisha", "Tom", "Ngozi", "Harry", "Mei", "Dan",
        };

        static readonly Color[] Hoodies =
        {
            new Color(0.08f, 0.08f, 0.1f),  // DEGESH black: one student repping the brand (the player owns the blue)
            new Color(0.85f, 0.2f, 0.2f), new Color(0.15f, 0.15f, 0.15f), new Color(0.2f, 0.6f, 0.35f),
            new Color(0.95f, 0.75f, 0.2f), new Color(0.55f, 0.35f, 0.75f), new Color(0.9f, 0.9f, 0.9f),
            new Color(0.95f, 0.5f, 0.15f), new Color(0.3f, 0.7f, 0.85f),
        };

        static readonly Color[] Skins =
        {
            new Color(0.45f, 0.29f, 0.19f), new Color(0.3f, 0.19f, 0.12f), new Color(0.87f, 0.69f, 0.56f),
            new Color(0.72f, 0.52f, 0.36f), new Color(0.95f, 0.8f, 0.68f), new Color(0.58f, 0.4f, 0.27f),
        };

        static readonly Color[] Hairs =
        {
            new Color(0.08f, 0.06f, 0.05f), new Color(0.3f, 0.18f, 0.08f), new Color(0.75f, 0.55f, 0.25f), new Color(0.5f, 0.1f, 0.1f),
        };

        // x, z. Junctions on the two main paths, then stops in front of each place.
        static readonly Vector2[] Nodes =
        {
            new Vector2(0, -42), new Vector2(0, -20), new Vector2(0, 0), new Vector2(0, 20), new Vector2(0, 42),          // 0-4  north/south path
            new Vector2(-42, 0), new Vector2(-28, 0), new Vector2(-13, 0), new Vector2(8, 0), new Vector2(16, 0),       // 5-9  east/west path
            new Vector2(22, 0), new Vector2(28, 0), new Vector2(34, 0), new Vector2(40, 0), new Vector2(42, 0),          // 10-14
            new Vector2(-26, -9), new Vector2(22, -8), new Vector2(34, -8), new Vector2(-28, 8), new Vector2(16, 14),    // 15-19 stops
            new Vector2(28, 14), new Vector2(40, 14), new Vector2(-10, 15), new Vector2(8, -16),                         // 20-23 stops
        };

        static readonly int[,] Edges =
        {
            {0,1},{1,2},{2,3},{3,4},
            {5,6},{6,7},{7,2},{2,8},{8,9},{9,10},{10,11},{11,12},{12,13},{13,14},
            {6,15},{10,16},{12,17},{6,18},{9,19},{11,20},{13,21},{7,22},{8,23},
        };

        const int FirstStop = 15;

        readonly List<int>[] links = new List<int>[Nodes.Length];
        Transform player;

        void Start()
        {
            for (int i = 0; i < links.Length; i++) links[i] = new List<int>();
            for (int e = 0; e < Edges.GetLength(0); e++)
            {
                links[Edges[e, 0]].Add(Edges[e, 1]);
                links[Edges[e, 1]].Add(Edges[e, 0]);
            }

            var pc = FindAnyObjectByType<PlayerController>();
            if (pc != null) player = pc.transform;

            // Copy a material already in the scene so the shader is always in the build.
            Material baseMat = null;
            var anyPad = FindAnyObjectByType<ActivityPoint>();
            if (anyPad != null)
            {
                var r = anyPad.GetComponentInChildren<Renderer>();
                if (r != null) baseMat = r.sharedMaterial;
            }

            var parent = new GameObject("Students").transform;
            for (int i = 0; i < count; i++)
            {
                var go = new GameObject("Student_" + Names[i % Names.Length]);
                go.transform.SetParent(parent);
                var npc = go.AddComponent<StudentNpc>();
                Color hoodie = i < 1 ? Hoodies[0] : Hoodies[Random.Range(1, Hoodies.Length)];
                npc.Init(this, Random.Range(0, Nodes.Length), Names[i % Names.Length], hoodie,
                    Skins[Random.Range(0, Skins.Length)], Hairs[Random.Range(0, Hairs.Length)], baseMat);
            }
        }

        public Vector3 NodePosition(int i) => new Vector3(Nodes[i].x, 0f, Nodes[i].y);

        public bool IsStop(int i) => i >= FirstStop;

        /// <summary>Random neighbour, avoiding going straight back unless it's a dead end.</summary>
        public int NextNode(int current, int previous)
        {
            var options = links[current];
            if (options.Count == 0) return current;
            if (options.Count == 1) return options[0];
            int pick;
            do pick = options[Random.Range(0, options.Count)];
            while (pick == previous);
            return pick;
        }

        public bool NearPlayer(Vector3 pos, float range) =>
            player != null && (player.position - pos).sqrMagnitude < range * range;
    }
}
