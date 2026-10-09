using System;
using System.Collections.Generic;
using Freshers.Player;
using UnityEngine;
using UnityEngine.SceneManagement;

namespace Freshers.Core
{
    [Serializable]
    public class SaveData
    {
        public int version = 1;
        public int day;
        public float hour;
        public StatsData stats;
        public int balancePence;
        public float heat;
        public List<string> attendedLectures;
        public Vector3 playerPosition;
    }

    /// <summary>
    /// Local saves via PlayerPrefs (works in the browser build too).
    /// K save, L load, N twice for a new game. Autosaves when you sleep.
    /// Cloud saves (Supabase / Unity Cloud Save) replace this later.
    /// </summary>
    [DefaultExecutionOrder(100)]
    public class SaveManager : MonoBehaviour
    {
        const string SaveKey = "freshers_save_v1";

        public static SaveManager Instance { get; private set; }
        public static bool HasSave => PlayerPrefs.HasKey(SaveKey);

        [SerializeField] bool loadOnStart = true;

        float newGameAskedAt = -10f;

        void Awake()
        {
            if (Instance != null && Instance != this) { Destroy(gameObject); return; }
            Instance = this;
        }

        void OnDestroy()
        {
            if (Instance == this) Instance = null;
        }

        void Start()
        {
            if (loadOnStart && HasSave) Load();
        }

        void Update()
        {
            if (InputShim.SavePressed) Save();
            if (InputShim.LoadPressed) Load();
            if (InputShim.NewGamePressed)
            {
                // Ask twice so a stray key press can't wipe a save.
                if (Time.unscaledTime - newGameAskedAt < 3f) NewGame();
                else { newGameAskedAt = Time.unscaledTime; Notify.Show("Press N again to delete your save and start a new game"); }
            }
        }

        public void Save()
        {
            var player = FindAnyObjectByType<PlayerController>();
            var data = new SaveData
            {
                day = GameClock.Instance.Day,
                hour = GameClock.Instance.Hour,
                stats = PlayerStats.Instance.Export(),
                balancePence = Economy.Instance.BalancePence,
                heat = HeatSystem.Instance != null ? HeatSystem.Instance.Heat : 0f,
                attendedLectures = TimetableTracker.Instance != null ? TimetableTracker.Instance.ExportAttended() : null,
                playerPosition = player != null ? player.transform.position : Vector3.zero,
            };
            PlayerPrefs.SetString(SaveKey, JsonUtility.ToJson(data));
            PlayerPrefs.Save();
            Notify.Show("Game saved");
        }

        public void Load()
        {
            if (!HasSave) { Notify.Show("No save found"); return; }

            var data = JsonUtility.FromJson<SaveData>(PlayerPrefs.GetString(SaveKey));
            if (data == null) { Notify.Show("Save file is corrupted"); return; }

            GameClock.Instance.SetTime(data.day, data.hour);
            GameClock.Instance.Paused = false;
            PlayerStats.Instance.Import(data.stats);
            Economy.Instance.LoadBalance(data.balancePence);
            if (HeatSystem.Instance != null) HeatSystem.Instance.Load(data.heat);
            if (TimetableTracker.Instance != null) TimetableTracker.Instance.ImportAttended(data.attendedLectures);

            var player = FindAnyObjectByType<PlayerController>();
            if (player != null && data.playerPosition != Vector3.zero) player.Teleport(data.playerPosition);

            Notify.Show($"Loaded: Day {data.day}");
        }

        [ContextMenu("Delete save and start a new game")]
        public void NewGame()
        {
            PlayerPrefs.DeleteKey(SaveKey);
            PlayerPrefs.Save();
            SceneManager.LoadScene(SceneManager.GetActiveScene().buildIndex);
        }
    }
}
