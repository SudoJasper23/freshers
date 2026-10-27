// Builds for game sites (CrazyGames, itch.io): `npm run build:crazygames` / `npm run build:itch`.
// On those sites Freshers runs single-player, drops you straight into the game (one click), and has no
// shop, ads manager or links out (their rules). On CrazyGames it also reports loading/gameplay to their SDK.
export const PORTAL = import.meta.env.VITE_PORTAL || '';
let sdk = null, playing = null;
export async function portalInit() {
  if (PORTAL) document.body.classList.add('portal');
  if (PORTAL !== 'crazygames' || !window.CrazyGames?.SDK) return;
  try {
    await window.CrazyGames.SDK.init();
    const env = window.CrazyGames.SDK.environment;
    if (env === 'crazygames' || env === 'local') sdk = window.CrazyGames.SDK;
  } catch { sdk = null; }
}
export function portalLoading(on) { try { sdk?.game?.[on ? 'loadingStart' : 'loadingStop']?.(); } catch { /* ignore */ } }
/** Tell the site when the player is actually playing (not in menus or a hidden tab). */
export function portalGameplay(on) {
  if (!sdk || on === playing) return;
  playing = on;
  try { sdk.game[on ? 'gameplayStart' : 'gameplayStop'](); } catch { /* ignore */ }
}
