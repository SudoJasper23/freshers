using System;
using System.Collections.Generic;
using Freshers.Core;
using Freshers.Missions;
using Freshers.Player;
using Freshers.UI;
using Freshers.World;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using Object = UnityEngine.Object;

namespace Freshers.EditorTools
{
    /// <summary>
    /// Menu: Freshers > Build Greybox Campus.
    /// Builds a playable blockout of the four MVP zones (Halls, Lecture block,
    /// Students' Union, High street) with the player, camera, game systems and
    /// activities wired up. Re-run any time; activity assets and materials you
    /// have edited are kept.
    /// </summary>
    public static class CampusBuilder
    {
        const string Root = "Assets/Freshers";
        const string MatDir = Root + "/Art/Materials";
        const string DataDir = Root + "/Data/Activities";
        const string SceneDir = Root + "/Scenes";
        const string ScenePath = SceneDir + "/Campus_Greybox.unity";

        static readonly Color PadColor = new Color(1f, 0.82f, 0.25f);
        static readonly Color DegeshBlue = new Color(0.12f, 0.25f, 0.85f);

        [MenuItem("Freshers/Build Greybox Campus", priority = 0)]
        public static void Build()
        {
            if (!EditorSceneManager.SaveCurrentModifiedScenesIfUserWantsTo()) return;

            EnsureFolder(MatDir);
            EnsureFolder(DataDir);
            EnsureFolder(SceneDir);

            var scene = EditorSceneManager.NewScene(NewSceneSetup.EmptyScene, NewSceneMode.Single);

            // Lighting
            var sunGo = new GameObject("Sun");
            var sun = sunGo.AddComponent<Light>();
            sun.type = LightType.Directional;
            sun.shadows = LightShadows.Soft;
            sun.intensity = 1.1f;
            sunGo.transform.rotation = Quaternion.Euler(50f, -30f, 0f);
            RenderSettings.sun = sun;

            // Ground and paths
            var world = new GameObject("World").transform;
            var ground = GameObject.CreatePrimitive(PrimitiveType.Plane);
            ground.name = "Ground";
            ground.transform.SetParent(world);
            ground.transform.localScale = new Vector3(12f, 1f, 12f);
            Paint(ground, "Grass", new Color(0.36f, 0.55f, 0.3f));

            Block(world, "Path_NorthSouth", new Vector3(0f, 0.02f, 0f), new Vector3(6f, 0.04f, 100f), "Path", new Color(0.6f, 0.6f, 0.57f));
            Block(world, "Path_EastWest", new Vector3(0f, 0.021f, 0f), new Vector3(100f, 0.04f, 6f), "Path", new Color(0.6f, 0.6f, 0.57f));

            // Zones
            Building(world, "Halls", new Vector3(-28f, 0f, -22f), new Vector3(20f, 9f, 12f), "Brick", new Color(0.62f, 0.33f, 0.26f));
            Building(world, "Lecture Block", new Vector3(28f, 0f, -22f), new Vector3(26f, 13f, 14f), "Concrete", new Color(0.72f, 0.72f, 0.7f));
            Building(world, "Students' Union", new Vector3(-28f, 0f, 22f), new Vector3(18f, 7f, 14f), "SU", new Color(0.45f, 0.3f, 0.65f));
            Building(world, "Bakery", new Vector3(16f, 0f, 24f), new Vector3(8f, 5f, 8f), "Shop", new Color(0.85f, 0.75f, 0.55f));
            Building(world, "Corner Shop", new Vector3(28f, 0f, 24f), new Vector3(8f, 5f, 8f), "Shop", new Color(0.85f, 0.75f, 0.55f));
            Building(world, "Flat 4B (rivals)", new Vector3(8f, 0f, -26f), new Vector3(8f, 7f, 8f), "RivalFlat", new Color(0.55f, 0.6f, 0.45f));
            Building(world, "Uni Gym", new Vector3(-10f, 0f, 26f), new Vector3(10f, 6f, 8f), "Gym", new Color(0.3f, 0.55f, 0.6f));
            Building(world, "DEGESH Pop-up", new Vector3(40f, 0f, 24f), new Vector3(8f, 4f, 8f), "Degesh", DegeshBlue);

            Trees(world);

            // Activities (data assets, editable without code)
            var lecture = Activity("Lecture", a =>
            {
                a.displayName = "Lecture"; a.prompt = "Attend your lecture"; a.hoursCost = 2f;
                a.gradesDelta = 6f; a.energyDelta = -10f; a.stressDelta = 2f; a.requiresLecture = true;
                a.successMessage = "You made it to the lecture. Grades +6";
            });
            var library = Activity("LibraryStudy", a =>
            {
                a.displayName = "Library study"; a.prompt = "Study in the library"; a.hoursCost = 2f;
                a.openFromHour = 8; a.openToHour = 23;
                a.gradesDelta = 3f; a.energyDelta = -10f; a.stressDelta = 4f;
                a.successMessage = "Two hours of revision. Grades +3";
            });
            var bakery = Activity("BakeryShift", a =>
            {
                a.displayName = "Bakery shift"; a.prompt = "Work a bakery shift (4h)"; a.hoursCost = 4f;
                a.openFromHour = 6; a.openToHour = 20; a.maxPerDay = 1;
                a.energyDelta = -20f; a.stressDelta = 5f;
                a.transactionType = TransactionType.JobWage; a.moneyPence = 5000;
                a.successMessage = "Shift done. +£50";
            });
            var mealDeal = Activity("MealDeal", a =>
            {
                a.displayName = "Meal deal"; a.prompt = "Grab a meal deal (£4)"; a.hoursCost = 0.25f;
                a.openFromHour = 7; a.openToHour = 23; a.maxPerDay = 3;
                a.energyDelta = 15f;
                a.transactionType = TransactionType.Food; a.moneyPence = 400;
                a.successMessage = "Meal deal secured. Energy +15";
            });
            var suHangout = Activity("SUHangout", a =>
            {
                a.displayName = "SU hangout"; a.prompt = "Hang out at the SU (£12)"; a.hoursCost = 2f;
                a.openFromHour = 12; a.openToHour = 24;
                a.energyDelta = -8f; a.repDelta = 6f; a.stressDelta = -10f;
                a.transactionType = TransactionType.Social; a.moneyPence = 1200;
                a.successMessage = "Good night with the flat. Rep +6, Stress -10";
            });
            var trainers = Activity("TrainerFlip", a =>
            {
                a.displayName = "Trainer flip"; a.prompt = "Flip a pair of trainers"; a.hoursCost = 1f;
                a.openFromHour = 10; a.openToHour = 20; a.maxPerDay = 1;
                a.repDelta = 2f; a.stressDelta = 6f;
                a.transactionType = TransactionType.HustleProfit; a.moneyPence = 3500;
                a.successMessage = "Sold them on. +£35 profit";
                a.failChance = 0.25f; a.failTransactionType = TransactionType.Shop; a.failMoneyPence = 3000;
                a.failRepDelta = -4f; a.failStressDelta = 10f;
                a.failMessage = "They were fakes. -£30 and your Rep takes a hit.";
            });

            var prank = Activity("PrankRivals", a =>
            {
                a.displayName = "Prank"; a.prompt = "Prank the rival flat"; a.hoursCost = 0.5f;
                a.openFromHour = 18; a.openToHour = 24; a.maxPerDay = 1;
                a.energyDelta = -5f; a.repDelta = 8f; a.stressDelta = -5f; a.heatDelta = 25f;
                a.successMessage = "Clingfilmed their kitchen door. Rep +8, Heat +25";
                a.failChance = 0.3f; a.failRepDelta = -4f; a.failStressDelta = 8f; a.failHeatDelta = 45f;
                a.failMessage = "Caught in the act. Security have your name. Heat +45";
            });

            var gym = Activity("Gym", a =>
            {
                a.displayName = "Gym"; a.prompt = "Work out at the uni gym (£3)"; a.hoursCost = 1f;
                a.openFromHour = 6; a.openToHour = 22; a.maxPerDay = 1;
                a.energyDelta = -12f; a.repDelta = 1f; a.stressDelta = -15f;
                a.transactionType = TransactionType.Shop; a.moneyPence = 300;
                a.successMessage = "Good session. Stress -15";
            });

            // Week 2 activities
            var society = Activity("JoinSociety", a =>
            {
                a.displayName = "Join a society"; a.prompt = "Sign up to a society (£5)"; a.hoursCost = 1f;
                a.openFromHour = 12; a.openToHour = 20; a.maxPerDay = 1;
                a.repDelta = 5f; a.stressDelta = -4f;
                a.transactionType = TransactionType.Social; a.moneyPence = 500;
                a.successMessage = "Signed up to the Afrobeats Dance Society. Rep +5";
            });
            var supplies = Activity("PartySupplies", a =>
            {
                a.displayName = "Party supplies"; a.prompt = "Buy party supplies (£15)"; a.hoursCost = 0.25f;
                a.openFromHour = 8; a.openToHour = 23; a.maxPerDay = 1;
                a.transactionType = TransactionType.Shop; a.moneyPence = 1500;
                a.successMessage = "Crisps, cups and a speaker. Sorted.";
            });
            var party = Activity("HostParty", a =>
            {
                a.displayName = "Flat party"; a.prompt = "Host a flat party (after 20:00)"; a.hoursCost = 3f;
                a.openFromHour = 20; a.openToHour = 24; a.maxPerDay = 1;
                a.energyDelta = -20f; a.repDelta = 15f; a.stressDelta = -15f; a.heatDelta = 20f;
                a.successMessage = "The flat party went off. Rep +15, Heat +20";
                a.failChance = 0.25f; a.failStressDelta = 10f; a.failHeatDelta = 35f;
                a.failMessage = "Noise complaint. Security shut it down. Heat +35";
            });
            var degesh = Activity("DegeshShift", a =>
            {
                a.displayName = "DEGESH shift"; a.prompt = "Work the DEGESH pop-up (3h)"; a.hoursCost = 3f;
                a.openFromHour = 10; a.openToHour = 19; a.maxPerDay = 1;
                a.energyDelta = -15f; a.repDelta = 4f; a.stressDelta = 3f;
                a.transactionType = TransactionType.JobWage; a.moneyPence = 4000;
                a.successMessage = "Shift at the DEGESH pop-up done. +£40, Rep +4";
            });

            // Interaction pads in front of each building
            Pad<Bed>(world, "Pad_Bed", new Vector3(-28f, 0f, -12f), "Your room (bed)");
            Pad<ActivityPoint>(world, "Pad_Lecture", new Vector3(22f, 0f, -11f), "Lecture theatre").Activity = lecture;
            Pad<ActivityPoint>(world, "Pad_Library", new Vector3(34f, 0f, -11f), "Library").Activity = library;
            Pad<ActivityPoint>(world, "Pad_SU", new Vector3(-28f, 0f, 11f), "SU bar").Activity = suHangout;
            Pad<ActivityPoint>(world, "Pad_Bakery", new Vector3(16f, 0f, 17f), "Bakery job").Activity = bakery;
            Pad<ActivityPoint>(world, "Pad_MealDeal", new Vector3(28f, 0f, 17f), "Meal deals").Activity = mealDeal;
            Pad<ActivityPoint>(world, "Pad_Prank", new Vector3(8f, 0f, -19f), "Flat 4B door").Activity = prank;
            Pad<ActivityPoint>(world, "Pad_Gym", new Vector3(-10f, 0f, 18f), "Uni gym").Activity = gym;
            Pad<ActivityPoint>(world, "Pad_Society", new Vector3(-21f, 0f, 11f), "Societies stall").Activity = society;
            Pad<ActivityPoint>(world, "Pad_Supplies", new Vector3(33f, 0f, 17f), "Party supplies").Activity = supplies;
            Pad<ActivityPoint>(world, "Pad_Party", new Vector3(-21f, 0f, -12f), "Flat kitchen").Activity = party;
            Pad<ActivityPoint>(world, "Pad_Degesh", new Vector3(47f, 0f, 24f), "DEGESH pop-up").Activity = degesh;
            Pad<ShopPoint>(world, "Pad_DegeshShop", new Vector3(34f, 0f, 24f), "DEGESH shop");
            Pad<HousingPoint>(world, "Pad_Housing", new Vector3(-35f, 0f, -12f), "Accommodation office");
            Pad<ActivityPoint>(world, "Pad_Trainers", new Vector3(40f, 0f, 17f), "Trainer resale").Activity = trainers;

            // Player
            var player = GameObject.CreatePrimitive(PrimitiveType.Capsule);
            player.name = "Player";
            player.tag = "Player";
            player.transform.position = new Vector3(0f, 1.1f, -4f);
            Object.DestroyImmediate(player.GetComponent<Collider>());
            Paint(player, "Player", DegeshBlue);
            var visor = GameObject.CreatePrimitive(PrimitiveType.Cube);
            visor.name = "Visor";
            visor.transform.SetParent(player.transform, false);
            visor.transform.localPosition = new Vector3(0f, 0.5f, 0.35f);
            visor.transform.localScale = new Vector3(0.5f, 0.15f, 0.3f);
            Object.DestroyImmediate(visor.GetComponent<Collider>());
            Paint(visor, "Visor", Color.white);
            var cc = player.AddComponent<CharacterController>();
            cc.height = 2f;
            cc.radius = 0.4f;
            cc.center = Vector3.zero;
            player.AddComponent<PlayerController>();
            player.AddComponent<PlayerInteractor>();
            player.AddComponent<CharacterRig>();

            // Camera
            var camGo = new GameObject("Main Camera");
            camGo.tag = "MainCamera";
            var cam = camGo.AddComponent<Camera>();
            cam.farClipPlane = 500f;
            camGo.AddComponent<AudioListener>();
            var follow = camGo.AddComponent<CameraFollow>();
            SetRef(follow, "target", player.transform);
            SetRef(player.GetComponent<PlayerController>(), "cameraTransform", camGo.transform);
            camGo.transform.position = player.transform.position + new Vector3(0f, 5f, -8f);
            camGo.transform.LookAt(player.transform);

            // Game systems
            var systems = new GameObject("GameSystems");
            SetRef(systems.AddComponent<GameClock>(), "sun", sun);
            systems.AddComponent<PlayerStats>();
            systems.AddComponent<Economy>();
            systems.AddComponent<HeatSystem>();
            systems.AddComponent<TimetableTracker>();
            systems.AddComponent<SaveManager>();
            systems.AddComponent<DebugHUD>();
            systems.AddComponent<MissionTracker>();
            systems.AddComponent<MissionHUD>();
            systems.AddComponent<StartScreen>();
            systems.AddComponent<PauseMenu>();
            systems.AddComponent<DayReport>();
            systems.AddComponent<NpcSpawner>();
            systems.AddComponent<SoundFx>();
            systems.AddComponent<Minimap>();
            systems.AddComponent<PlayerProfile>();
            systems.AddComponent<ChoiceMenu>();
            systems.AddComponent<TouchControls>();

            EditorSceneManager.SaveScene(scene, ScenePath);
            AddSceneToBuild(ScenePath);
            AssetDatabase.SaveAssets();

            Debug.Log("[Freshers] Greybox campus built at " + ScenePath + ". Press Play.");
        }

        [MenuItem("Freshers/Delete Save Data", priority = 20)]
        public static void DeleteSave()
        {
            PlayerPrefs.DeleteKey("freshers_save_v1");
            PlayerPrefs.DeleteKey("freshers_missions_v1");
            PlayerPrefs.DeleteKey("freshers_progress_v1");
            PlayerPrefs.DeleteKey("freshers_profile_v1");
            PlayerPrefs.Save();
            Debug.Log("[Freshers] Save data deleted.");
        }

        // ---------- helpers ----------

        static void Building(Transform parent, string name, Vector3 pos, Vector3 size, string matName, Color color)
        {
            var b = Block(parent, name, new Vector3(pos.x, size.y / 2f, pos.z), size, matName, color);
            Label(parent, name + "_Label", name, new Vector3(pos.x, size.y + 2f, pos.z), 0.3f);
            b.isStatic = true;
        }

        static GameObject Block(Transform parent, string name, Vector3 pos, Vector3 size, string matName, Color color)
        {
            var go = GameObject.CreatePrimitive(PrimitiveType.Cube);
            go.name = name;
            go.transform.SetParent(parent);
            go.transform.position = pos;
            go.transform.localScale = size;
            Paint(go, matName, color);
            return go;
        }

        static T Pad<T>(Transform parent, string name, Vector3 pos, string label) where T : Interactable
        {
            var root = new GameObject(name);
            root.transform.SetParent(parent);
            root.transform.position = pos;

            var disc = GameObject.CreatePrimitive(PrimitiveType.Cylinder);
            disc.name = "Disc";
            disc.transform.SetParent(root.transform, false);
            disc.transform.localPosition = new Vector3(0f, 0.06f, 0f);
            disc.transform.localScale = new Vector3(2.2f, 0.06f, 2.2f);
            Object.DestroyImmediate(disc.GetComponent<Collider>());
            Paint(disc, "Pad", PadColor);

            Label(root.transform, "Label", label, pos + Vector3.up * 2.2f, 0.15f);
            return root.AddComponent<T>();
        }

        static void Label(Transform parent, string name, string text, Vector3 worldPos, float size)
        {
            var go = new GameObject(name);
            go.transform.SetParent(parent);
            go.transform.position = worldPos;
            var tm = go.AddComponent<TextMesh>();
            tm.text = text;
            tm.fontSize = 64;
            tm.characterSize = size;
            tm.anchor = TextAnchor.MiddleCenter;
            tm.alignment = TextAlignment.Center;
            tm.color = Color.white;
            var font = Resources.GetBuiltinResource<Font>("LegacyRuntime.ttf");
            if (font != null)
            {
                tm.font = font;
                go.GetComponent<MeshRenderer>().sharedMaterial = font.material;
            }
            go.AddComponent<Billboard>();
        }

        static void Trees(Transform parent)
        {
            var spots = new[]
            {
                new Vector3(-10f, 0f, -10f), new Vector3(10f, 0f, -10f), new Vector3(-10f, 0f, 10f),
                new Vector3(10f, 0f, 10f), new Vector3(-45f, 0f, 0f), new Vector3(45f, 0f, 0f),
                new Vector3(-8f, 0f, 38f), new Vector3(8f, 0f, -40f), new Vector3(-48f, 0f, -40f),
                new Vector3(50f, 0f, 40f),
            };
            int i = 0;
            foreach (var s in spots)
            {
                var trunk = Block(parent, $"Tree_{i}_Trunk", s + new Vector3(0f, 1.5f, 0f), new Vector3(0.6f, 3f, 0.6f), "Trunk", new Color(0.4f, 0.27f, 0.17f));
                var top = GameObject.CreatePrimitive(PrimitiveType.Sphere);
                top.name = $"Tree_{i}_Leaves";
                top.transform.SetParent(parent);
                top.transform.position = s + new Vector3(0f, 4f, 0f);
                top.transform.localScale = new Vector3(3.5f, 3.5f, 3.5f);
                Paint(top, "Leaves", new Color(0.2f, 0.45f, 0.22f));
                trunk.isStatic = true;
                top.isStatic = true;
                i++;
            }
        }

        static ActivityData Activity(string file, Action<ActivityData> setup)
        {
            string path = $"{DataDir}/{file}.asset";
            var a = AssetDatabase.LoadAssetAtPath<ActivityData>(path);
            if (a != null) return a; // keep designer edits
            a = ScriptableObject.CreateInstance<ActivityData>();
            setup(a);
            AssetDatabase.CreateAsset(a, path);
            return a;
        }

        static void Paint(GameObject go, string matName, Color color)
        {
            var r = go.GetComponent<Renderer>();
            if (r != null) r.sharedMaterial = Mat(matName, color);
        }

        static Material Mat(string name, Color color)
        {
            string path = $"{MatDir}/{name}.mat";
            var m = AssetDatabase.LoadAssetAtPath<Material>(path);
            if (m != null) return m; // keep edited colours

            var shader = Shader.Find("Universal Render Pipeline/Lit");
            if (shader == null) shader = Shader.Find("Standard");
            m = new Material(shader);
            if (m.HasProperty("_BaseColor")) m.SetColor("_BaseColor", color);
            if (m.HasProperty("_Color")) m.SetColor("_Color", color);
            AssetDatabase.CreateAsset(m, path);
            return m;
        }

        static void SetRef(Object component, string field, Object value)
        {
            var so = new SerializedObject(component);
            var prop = so.FindProperty(field);
            if (prop == null)
            {
                Debug.LogWarning($"[Freshers] Field '{field}' not found on {component.GetType().Name}");
                return;
            }
            prop.objectReferenceValue = value;
            so.ApplyModifiedPropertiesWithoutUndo();
        }

        static void EnsureFolder(string path)
        {
            if (AssetDatabase.IsValidFolder(path)) return;
            int slash = path.LastIndexOf('/');
            string parent = path.Substring(0, slash);
            EnsureFolder(parent);
            AssetDatabase.CreateFolder(parent, path.Substring(slash + 1));
        }

        static void AddSceneToBuild(string path)
        {
            var scenes = new List<EditorBuildSettingsScene>(EditorBuildSettings.scenes);
            if (scenes.Exists(s => s.path == path)) return;
            scenes.Insert(0, new EditorBuildSettingsScene(path, true));
            EditorBuildSettings.scenes = scenes.ToArray();
        }
    }
}
