using System;
using Freshers.Player;
using UnityEngine;

namespace Freshers.Core
{
    /// <summary>
    /// Who you are and what you own:
    ///  - Look (name, skin, hair): set in the character creator, kept even when you start a new game.
    ///  - Progress (DEGESH outfits owned/worn, where you live): reset with a new game.
    /// Money for outfits and moving house goes through Economy like everything else.
    /// </summary>
    [DefaultExecutionOrder(-60)]
    public class PlayerProfile : MonoBehaviour
    {
        const string LookKey = "freshers_profile_v1";
        const string ProgressKey = "freshers_progress_v1";

        public static PlayerProfile Instance { get; private set; }

        public static readonly Color[] SkinTones =
        {
            new Color(0.3f, 0.19f, 0.12f), new Color(0.45f, 0.29f, 0.19f), new Color(0.58f, 0.4f, 0.27f),
            new Color(0.72f, 0.52f, 0.36f), new Color(0.87f, 0.69f, 0.56f), new Color(0.95f, 0.8f, 0.68f),
        };

        public static readonly Color[] HairColours =
        {
            new Color(0.08f, 0.06f, 0.05f), new Color(0.3f, 0.18f, 0.08f), new Color(0.75f, 0.55f, 0.25f),
            new Color(0.5f, 0.1f, 0.1f), new Color(0.85f, 0.85f, 0.85f),
        };

        [Serializable]
        public class Outfit
        {
            public string name;
            public Color suit, piping;
            public int pricePence;
            public float rep;
        }

        /// <summary>DEGESH tracksuits. The first one is what everyone starts in.</summary>
        public static readonly Outfit[] Outfits =
        {
            new Outfit { name = "DEGESH Royal Blue", suit = new Color(0.1f, 0.22f, 0.85f), piping = Color.white, pricePence = 0, rep = 0f },
            new Outfit { name = "DEGESH Jet Black", suit = new Color(0.07f, 0.07f, 0.08f), piping = Color.white, pricePence = 3500, rep = 3f },
            new Outfit { name = "DEGESH Cream", suit = new Color(0.93f, 0.89f, 0.8f), piping = new Color(0.15f, 0.15f, 0.15f), pricePence = 4500, rep = 4f },
            new Outfit { name = "DEGESH Forest", suit = new Color(0.13f, 0.35f, 0.2f), piping = new Color(0.95f, 0.85f, 0.4f), pricePence = 5000, rep = 5f },
            new Outfit { name = "DEGESH Red Drop (limited)", suit = new Color(0.72f, 0.08f, 0.1f), piping = Color.white, pricePence = 8000, rep = 8f },
        };

        public static readonly string[] HousingNames = { "Halls (shared flat)", "Studio flat" };
        public static readonly int[] HousingRentPence = { 14000, 19000 }; // weekly
        public const int StudioDepositPence = 15000;

        [Serializable]
        class Look
        {
            public string name = "";
            public int skin = 1;
            public int hair = 0;
        }

        [Serializable]
        class Progress
        {
            public int ownedMask = 1; // bit per outfit, the starter is owned
            public int wearing = 0;
            public int housing = 0;
        }

        Look look = new Look();
        Progress progress = new Progress();
        CharacterRig rig;

        public static bool HasCharacter => PlayerPrefs.HasKey(LookKey);
        public string PlayerName => string.IsNullOrEmpty(look.name) ? "Fresher" : look.name;
        public int Skin => look.skin;
        public int Hair => look.hair;
        public int Wearing => progress.wearing;
        public int Housing => progress.housing;
        public bool Owns(int outfit) => (progress.ownedMask & (1 << outfit)) != 0;

        void Awake()
        {
            if (Instance != null && Instance != this) { Destroy(this); return; }
            Instance = this;

            if (HasCharacter)
            {
                var l = JsonUtility.FromJson<Look>(PlayerPrefs.GetString(LookKey));
                if (l != null) look = l;
            }

            // Progress belongs to a save: a fresh game (no save) starts back in halls in the blue tracksuit.
            if (SaveManager.HasSave && PlayerPrefs.HasKey(ProgressKey))
            {
                var p = JsonUtility.FromJson<Progress>(PlayerPrefs.GetString(ProgressKey));
                if (p != null) progress = p;
            }
            else PlayerPrefs.DeleteKey(ProgressKey);
        }

        void OnDestroy()
        {
            if (Instance == this) Instance = null;
        }

        void Start()
        {
            if (Economy.Instance != null) Economy.Instance.WeeklyRentPence = HousingRentPence[progress.housing];
        }

        void Update()
        {
            // The rig is added at scene load and may arrive a frame later; dress it once it exists.
            if (rig != null) return;
            var pc = FindAnyObjectByType<PlayerController>();
            if (pc == null) return;
            rig = pc.GetComponent<CharacterRig>();
            if (rig != null) ApplyToRig();
        }

        public void ApplyToRig()
        {
            if (rig == null) return;
            var o = Outfits[Mathf.Clamp(progress.wearing, 0, Outfits.Length - 1)];
            rig.ApplyLook(o.suit, o.piping, SkinTones[Mathf.Clamp(look.skin, 0, SkinTones.Length - 1)],
                HairColours[Mathf.Clamp(look.hair, 0, HairColours.Length - 1)]);
        }

        // ---------- character creator ----------

        public void SetLook(string name, int skin, int hair)
        {
            look.name = string.IsNullOrWhiteSpace(name) ? "" : name.Trim();
            if (look.name.Length > 16) look.name = look.name.Substring(0, 16);
            look.skin = Mathf.Clamp(skin, 0, SkinTones.Length - 1);
            look.hair = Mathf.Clamp(hair, 0, HairColours.Length - 1);
            PlayerPrefs.SetString(LookKey, JsonUtility.ToJson(look));
            PlayerPrefs.Save();
            ApplyToRig();
        }

        /// <summary>Preview colours in the creator without saving.</summary>
        public void Preview(int skin, int hair)
        {
            if (rig == null) return;
            var o = Outfits[progress.wearing];
            rig.ApplyLook(o.suit, o.piping, SkinTones[skin], HairColours[hair]);
        }

        // ---------- DEGESH shop ----------

        public bool Buy(int outfit)
        {
            if (outfit <= 0 || outfit >= Outfits.Length || Owns(outfit)) return false;
            var o = Outfits[outfit];
            if (Economy.Instance == null || !Economy.Instance.TryApply(TransactionType.Shop, o.pricePence, "DEGESH: " + o.name))
            {
                Notify.Show("Card declined. You can't afford that right now.");
                return false;
            }
            progress.ownedMask |= 1 << outfit;
            if (PlayerStats.Instance != null && o.rep > 0f) PlayerStats.Instance.Change(StatType.Rep, o.rep);
            Notify.Show($"Bought the {o.name}. Rep +{o.rep}");
            GameEvents.ActivityCompleted("BuyOutfit");
            Wear(outfit);
            return true;
        }

        public void Wear(int outfit)
        {
            if (!Owns(outfit)) return;
            progress.wearing = outfit;
            SaveProgress();
            ApplyToRig();
        }

        // ---------- housing ----------

        public bool MoveToStudio()
        {
            if (progress.housing >= 1) return false;
            if (Economy.Instance == null || !Economy.Instance.TryApply(TransactionType.Rent, StudioDepositPence, "Studio flat deposit"))
            {
                Notify.Show("You can't cover the deposit yet.");
                return false;
            }
            progress.housing = 1;
            Economy.Instance.WeeklyRentPence = HousingRentPence[1];
            SaveProgress();
            if (PlayerStats.Instance != null) PlayerStats.Instance.Change(StatType.Rep, 5f);
            Notify.Show($"You moved into a studio flat. Rent is now {Economy.Format(HousingRentPence[1])} a week, but you sleep much better.");
            GameEvents.ActivityCompleted("MoveHouse");
            return true;
        }

        public void MoveBackToHalls()
        {
            if (progress.housing == 0) return;
            progress.housing = 0;
            if (Economy.Instance != null) Economy.Instance.WeeklyRentPence = HousingRentPence[0];
            SaveProgress();
            Notify.Show("You moved back into halls. Cheaper, louder.");
        }

        void SaveProgress()
        {
            PlayerPrefs.SetString(ProgressKey, JsonUtility.ToJson(progress));
            PlayerPrefs.Save();
        }
    }
}
