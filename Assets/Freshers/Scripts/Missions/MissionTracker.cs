using System;
using System.Collections.Generic;
using Freshers.Core;
using Freshers.UI;
using UnityEngine;
using UnityEngine.SceneManagement;

namespace Freshers.Missions
{
    /// <summary>
    /// Runs the story missions in order: listens for completed activities, advances
    /// steps, pays rewards through Economy, and remembers progress between sessions.
    /// If the list is empty it uses the built-in Term 1 missions below.
    /// </summary>
    public class MissionTracker : MonoBehaviour
    {
        const string SaveKey = "freshers_missions_v1";

        public static MissionTracker Instance { get; private set; }

        [SerializeField] List<MissionData> missions = new List<MissionData>();

        [Serializable]
        class State
        {
            public int mission;
            public int step;
            public int progress;
        }

        State state = new State();

        public event Action OnChanged;

        public MissionData Current => state.mission < missions.Count ? missions[state.mission] : null;

        public MissionStep CurrentStep
        {
            get
            {
                var m = Current;
                return m != null && state.step < m.steps.Count ? m.steps[state.step] : null;
            }
        }

        public int StepNumber => state.step + 1;
        public int StepProgress => state.progress;
        public int MissionNumber => state.mission + 1;
        public int MissionCount => missions.Count;
        public IReadOnlyList<MissionData> Missions => missions;

        void Awake()
        {
            if (Instance != null && Instance != this) { Destroy(this); return; }
            Instance = this;
            if (missions.Count == 0) missions = DefaultMissions();
        }

        void Start()
        {
            GameEvents.OnActivityCompleted += HandleActivity;

            if (SaveManager.HasSave && PlayerPrefs.HasKey(SaveKey))
            {
                var loaded = JsonUtility.FromJson<State>(PlayerPrefs.GetString(SaveKey));
                if (loaded != null) state = loaded;
            }
            else
            {
                PlayerPrefs.DeleteKey(SaveKey);
                if (Current != null) Notify.Show($"New mission: {Current.title}. {Current.intro}");
            }
            OnChanged?.Invoke();
        }

        void OnDestroy()
        {
            GameEvents.OnActivityCompleted -= HandleActivity;
            if (Instance == this) Instance = null;
        }

        void HandleActivity(string activityId)
        {
            var step = CurrentStep;
            if (step == null || !string.Equals(step.activityId, activityId, StringComparison.OrdinalIgnoreCase)) return;

            state.progress++;
            if (state.progress >= step.count)
            {
                state.step++;
                state.progress = 0;
                if (CurrentStep == null) CompleteMission();
                else Notify.Show($"Mission updated: {CurrentStep.description}");
            }
            else
            {
                Notify.Show($"{step.description} ({state.progress}/{step.count})");
            }

            Save();
            OnChanged?.Invoke();
        }

        void CompleteMission()
        {
            var m = Current;
            string reward = "";

            if (m.rewardPence > 0 && Economy.Instance != null &&
                Economy.Instance.TryApply(TransactionType.MissionReward, m.rewardPence, "Mission: " + m.title))
                reward += $" +{Economy.Format(m.rewardPence)}";

            if (!Mathf.Approximately(m.rewardRep, 0f) && PlayerStats.Instance != null)
            {
                PlayerStats.Instance.Change(StatType.Rep, m.rewardRep);
                reward += $" Rep +{m.rewardRep}";
            }

            if (!Mathf.Approximately(m.rewardGrades, 0f) && PlayerStats.Instance != null)
                PlayerStats.Instance.Change(StatType.Grades, m.rewardGrades);

            string done = string.IsNullOrEmpty(m.completeMessage) ? $"Mission complete: {m.title}." : m.completeMessage;
            Notify.Show(done + reward);

            state.mission++;
            state.step = 0;
            state.progress = 0;
            if (Current != null) Notify.Show($"New mission: {Current.title}. {Current.intro}");
        }

        void Save()
        {
            PlayerPrefs.SetString(SaveKey, JsonUtility.ToJson(state));
            PlayerPrefs.Save();
        }

        [ContextMenu("Reset mission progress")]
        public void ResetProgress()
        {
            state = new State();
            PlayerPrefs.DeleteKey(SaveKey);
            OnChanged?.Invoke();
        }

        // ---------- built-in Term 1 missions (design doc: Freshers' Week arc) ----------

        static List<MissionData> DefaultMissions()
        {
            return new List<MissionData>
            {
                Make("Freshers' Week",
                    "Survive day one: get to class, get fed, get paid, make friends.",
                    5000, 10f, 0f,
                    "Freshers' Week survived. Welcome to uni.",
                    Step("Attend your first lecture (Lecture theatre, Mon 09:00)", "Lecture"),
                    Step("Grab a meal deal at the Corner Shop", "MealDeal"),
                    Step("Work a shift at the Bakery", "BakeryShift"),
                    Step("Meet people at the SU bar (after 12:00)", "SUHangout"),
                    Step("Get some sleep in your room (after 20:00)", "Sleep")),

                Make("The Group Project",
                    "You've been put in a group of three. The other two have gone quiet. Carry it.",
                    2000, 5f, 8f,
                    "Group project submitted. You did all of it. Grades +8",
                    Step("Prep the project in the library", "LibraryStudy", 2),
                    Step("Turn up to Group Project Lab (Wed 10:00)", "Lecture:Group Project Lab"),
                    Step("Present it at the Seminar (Fri 09:00)", "Lecture:Seminar")),

                Make("Flat Wars",
                    "The flat next door keeps nicking your milk. Time to respond.",
                    0, 15f, 0f,
                    "Flat Wars won. Your flat is legendary.",
                    Step("Prank the rival flat (after 18:00, one a night)", "PrankRivals", 2),
                    Step("Celebrate at the SU bar", "SUHangout"),
                    Step("Lie low and sleep it off", "Sleep")),

                Make("The Hustle",
                    "Rent comes out every Monday. Get your money up.",
                    3000, 5f, 0f,
                    "Bills paid, bag secured.",
                    Step("Work bakery shifts", "BakeryShift", 2),
                    Step("Flip trainers at the DEGESH Pop-up", "TrainerFlip"),
                    Step("Revise in the library so your grades don't slip", "LibraryStudy")),
            };
        }

        static MissionData Make(string title, string intro, int rewardPence, float rewardRep, float rewardGrades, string done, params MissionStep[] steps)
        {
            var m = ScriptableObject.CreateInstance<MissionData>();
            m.name = title;
            m.title = title;
            m.intro = intro;
            m.rewardPence = rewardPence;
            m.rewardRep = rewardRep;
            m.rewardGrades = rewardGrades;
            m.completeMessage = done;
            m.steps = new List<MissionStep>(steps);
            return m;
        }

        static MissionStep Step(string description, string activityId, int count = 1) =>
            new MissionStep { description = description, activityId = activityId, count = count };

        // ---------- auto-setup: adds missions to any game scene that doesn't have them ----------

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
            if (FindAnyObjectByType<GameClock>() == null) return;
            if (FindAnyObjectByType<MissionTracker>() != null) return;
            new GameObject("Missions", typeof(MissionTracker), typeof(MissionHUD));
        }
    }
}
