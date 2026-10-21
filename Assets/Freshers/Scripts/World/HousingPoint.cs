using System.Collections.Generic;
using Freshers.Core;
using Freshers.UI;

namespace Freshers.World
{
    /// <summary>The accommodation office in halls: move out to a studio flat (or back).</summary>
    public class HousingPoint : Interactable
    {
        public override string Prompt => "Visit the accommodation office";

        public override bool CanInteract(out string reason)
        {
            reason = null;
            if (PlayerProfile.Instance == null) { reason = "Office closed"; return false; }
            return true;
        }

        public override void Interact()
        {
            var p = PlayerProfile.Instance;
            string now = PlayerProfile.HousingNames[p.Housing];
            string rent = Economy.Format(PlayerProfile.HousingRentPence[p.Housing]);
            ChoiceMenu.Open("ACCOMMODATION OFFICE",
                $"You live in: <b>{now}</b>. Rent: {rent} a week, taken every Monday.",
                BuildOptions);
        }

        static List<ChoiceMenu.Option> BuildOptions()
        {
            var list = new List<ChoiceMenu.Option>();
            var p = PlayerProfile.Instance;
            var economy = Economy.Instance;
            if (p == null) return list;

            if (p.Housing == 0)
            {
                bool afford = economy != null && economy.CanAfford(PlayerProfile.StudioDepositPence);
                list.Add(new ChoiceMenu.Option(
                    "Move into a studio flat",
                    $"{Economy.Format(PlayerProfile.StudioDepositPence)} deposit, {Economy.Format(PlayerProfile.HousingRentPence[1])}/week",
                    afford, () => p.MoveToStudio(), false));
                list.Add(new ChoiceMenu.Option("Why move?", "Your own space: sleep clears much more Stress, Rep +5", false, null));
            }
            else
            {
                list.Add(new ChoiceMenu.Option(
                    "Move back into halls",
                    $"Rent drops to {Economy.Format(PlayerProfile.HousingRentPence[0])}/week",
                    true, () => p.MoveBackToHalls(), false));
            }
            return list;
        }
    }
}
