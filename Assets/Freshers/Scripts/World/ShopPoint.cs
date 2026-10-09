using System.Collections.Generic;
using Freshers.Core;
using Freshers.UI;

namespace Freshers.World
{
    /// <summary>The DEGESH pop-up shop: buy and wear tracksuits. Bought ones stay in your wardrobe.</summary>
    public class ShopPoint : Interactable
    {
        public override string Prompt => "Browse the DEGESH shop";

        public override bool CanInteract(out string reason)
        {
            reason = null;
            if (PlayerProfile.Instance == null) { reason = "Shop closed"; return false; }
            return true;
        }

        public override void Interact()
        {
            ChoiceMenu.Open("DEGESH POP-UP",
                "Fresh drops on campus. Every new fit gets you noticed (Rep).",
                BuildOptions);
        }

        static List<ChoiceMenu.Option> BuildOptions()
        {
            var list = new List<ChoiceMenu.Option>();
            var profile = PlayerProfile.Instance;
            var economy = Economy.Instance;
            if (profile == null) return list;

            for (int i = 0; i < PlayerProfile.Outfits.Length; i++)
            {
                int index = i;
                var o = PlayerProfile.Outfits[i];
                if (profile.Wearing == i)
                    list.Add(new ChoiceMenu.Option(o.name, "Wearing", false, null));
                else if (profile.Owns(i))
                    list.Add(new ChoiceMenu.Option(o.name, "Owned - tap to wear", true, () => profile.Wear(index)));
                else
                {
                    bool afford = economy != null && economy.CanAfford(o.pricePence);
                    list.Add(new ChoiceMenu.Option(o.name, $"Buy {Economy.Format(o.pricePence)}  (Rep +{o.rep})", afford, () => profile.Buy(index)));
                }
            }
            return list;
        }
    }
}
