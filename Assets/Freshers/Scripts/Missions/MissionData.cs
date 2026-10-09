using System;
using System.Collections.Generic;
using UnityEngine;

namespace Freshers.Missions
{
    [Serializable]
    public class MissionStep
    {
        [Tooltip("Shown on the HUD, e.g. \"Grab a meal deal at the Corner Shop\"")]
        public string description = "Do something";

        [Tooltip("ActivityData asset name (Lecture, MealDeal, BakeryShift, SUHangout, TrainerFlip, LibraryStudy, PrankRivals, Gym, JoinSociety, PartySupplies, HostParty, DegeshShift), Sleep, Chat (talk to a student), or a specific lecture as \"Lecture:<module name>\"")]
        public string activityId = "Lecture";

        [Min(1)] public int count = 1;
    }

    /// <summary>
    /// A story mission made of steps done in order. Create with right-click >
    /// Create > Freshers > Mission, then add it to the Mission Tracker list.
    /// </summary>
    [CreateAssetMenu(menuName = "Freshers/Mission", fileName = "NewMission")]
    public class MissionData : ScriptableObject
    {
        public string title = "New mission";
        [TextArea] public string intro;
        public List<MissionStep> steps = new List<MissionStep>();

        [Header("Reward")]
        [Min(0)] public int rewardPence;
        public float rewardRep;
        public float rewardGrades;
        [TextArea] public string completeMessage;
    }
}
