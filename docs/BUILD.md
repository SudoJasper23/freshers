# Building Freshers for WebGL (itch.io)

## One-time setup

1. In Unity Hub, make sure the **WebGL Build Support** module is installed for your Unity 6 version (Unity Hub > Installs > your 6000.x install > gear icon > Add modules > WebGL Build Support).

## Building

1. Open the project in Unity.
2. Top menu: **Freshers > Build Greybox Campus** (if you haven't already, or to refresh the scene).
3. Top menu: **Freshers > Build WebGL**.
   - This builds `Campus_Greybox` to `Builds/WebGL` with WebGL compression **disabled**, so the output needs no special server config.
   - First time building for WebGL, Unity will reimport assets for the new platform — this can take a few minutes.
4. Check the Console for `[Freshers] WebGL build succeeded: Builds/WebGL (...)`. If it logs a module error instead, go back to the one-time setup step above.

`Builds/` is git-ignored — the build output never gets committed.

## Testing the build locally

WebGL builds won't run by double-clicking `index.html` (browsers block the file access the build needs). Use one of:

- **Easiest**: in Unity, **File > Build Settings**, select **WebGL**, then click **Build And Run** instead of using the menu item above — Unity builds to a temp folder and serves it with a local web server automatically, opening it in your browser.
- **From the Builds/WebGL folder**: open a terminal in `Builds/WebGL` and run `python -m http.server 8000`, then open `http://localhost:8000` in your browser.

## Uploading to a private itch.io page

1. On itch.io, go to **Dashboard > Create new project**.
2. **Kind of project**: HTML.
3. **Uploads**: zip the *contents* of `Builds/WebGL` (select the files inside that folder, not the folder itself, so `index.html` is at the root of the zip) and upload that zip.
4. Check **"This file will be played in the browser"** next to the zip.
5. Under **Embed options**, set the viewport width/height to match the game (e.g. 960 x 600 is a reasonable default; adjust if you change the player camera aspect).
6. **Visibility & access**: set to **Restricted** (private) — pick "Only people with the link" or add specific itch.io usernames, so it isn't public.
7. Save, then **Publish** (or leave as a draft and share the preview link with Umar/Sodeeq for now).
8. Share the page URL with the team — anyone with the link (or added access) can play it in-browser; no download needed.

Re-upload a new zip and save whenever you ship a new build; itch.io keeps the page URL the same.
