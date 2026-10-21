# Freshers

An open-world UK uni life game by DEGESH. Built in Unity 6 (C#) by Sodeeq and Umar.
Design doc: https://claude.ai/code/artifact/e125700e-00aa-41e3-b8b5-4e2c1c13c538

This repo is the **week 1 starter**: a greybox campus you can walk around, with the core systems already working.

## What already works

| System | File | What it does |
| --- | --- | --- |
| Clock | `Scripts/Core/GameClock.cs` | Day 1 = Monday, 1 in-game hour per real minute, moving sun, hold F to fast-forward |
| Stats | `Scripts/Core/PlayerStats.cs` | Grades, Energy, Rep, Stress (0-100), hourly energy drain, pass out / burnout / kicked out |
| Money | `Scripts/Core/Economy.cs` | Only place money changes. Rules per transaction type, daily income caps, GBP 500 overdraft, weekly rent, loan drop each term |
| Timetable | `Scripts/Core/TimetableTracker.cs` | Weekly lectures; miss one and Grades drop |
| Saving | `Scripts/Core/SaveManager.cs` | K save, L load, N twice for new game, autosave on sleep (browser-safe keys: F5/Tab would reload or lose focus on the web) |
| Player | `Scripts/Player/*` | Third-person movement, low-poly student in a DEGESH tracksuit with a walk cycle, orbit camera that avoids walls and zooms, press E at activity pads |
| Activities | `Scripts/World/ActivityData.cs` | Data assets for lectures, shifts, food, SU, hustles. Add new ones with no code |
| Heat | `Scripts/Core/HeatSystem.cs` | Wanted level: mischief adds heat, level 2 security block more mischief, level 3 fine through Economy, cools over time |
| Start screen | `Scripts/UI/StartScreen.cs` | Title + how to play, freezes the game until the first click (gives the browser keyboard focus) |
| Pause menu | `Scripts/UI/PauseMenu.cs` | P / Esc: controls, timetable, mission list, Save / Load / New game buttons |
| Day wrap-up | `Scripts/UI/DayReport.cs` | Card after sleeping: money, Grades, Rep, Stress, Heat changes, what you did, missions finished |
| Students | `Scripts/World/NpcSpawner.cs`, `StudentNpc.cs` | Wandering students on a path graph with speech bubbles; E to chat once a day (Rep +1, gameplay tip) |
| Sound | `Scripts/Core/SoundFx.cs` | Synthesised placeholder SFX (interact, money in/out, messages, mission, footsteps); M mutes; real clips can be dropped into its fields |
| Minimap | `Scripts/UI/Minimap.cs` | Top-down camera into a RenderTexture, bottom-right; player arrow and gold mission dot |
| Character + progress | `Scripts/Core/PlayerProfile.cs`, `Scripts/UI/StartScreen.cs` | Character creator (name, skin, hair) on first launch; DEGESH outfits owned/worn; housing (halls or studio flat, sets weekly rent) |
| Shop + housing | `Scripts/World/ShopPoint.cs`, `HousingPoint.cs`, `Scripts/UI/ChoiceMenu.cs` | DEGESH pop-up shop and accommodation office, using a reusable tap-friendly pop-up menu |
| Touch controls | `Scripts/UI/TouchControls.cs` | Phones/tablets: floating thumbstick, drag to look, E / RUN / >> / II buttons; feeds InputShim |
| HUD layout | `Scripts/UI/HudLayout.cs` | Shared positions so HUD pieces never overlap in small browser windows; MissionHUD adds an off-screen arrow + distance |
| Missions | `Scripts/Missions/*`, `Scripts/UI/MissionHUD.cs` | Story missions in order. Week 1: Freshers' Week, The Group Project, Flat Wars, The Hustle. Week 2: Society Fair, Deadline Week, Flat Party, The DEGESH Drop, objective bar at the top, gold marker over where to go, rewards paid through Economy |
| HUD | `Scripts/UI/DebugHUD.cs` | Temporary on-screen stats, prompts and messages |
| Campus builder | `Editor/CampusBuilder.cs` | Menu **Freshers > Build Greybox Campus** builds the playable scene |

## Setup (both of you, once)

1. Install **Unity Hub** and **Unity 6 (6000.x LTS)**. Agree the exact version first and both use it.
2. In Unity Hub: **New project > Universal 3D**, name it `Freshers`.
3. Close Unity. Copy everything from this repo into the new project folder, merging with what is there (`Assets/Freshers`, `.gitignore`, `.gitattributes`, `README.md`).
4. In the project folder:
   ```bash
   git lfs install
   git init
   git add .
   git commit -m "Freshers starter"
   git branch -M main
   git remote add origin https://github.com/SudoJasper23/freshers.git
   git push -u origin main
   ```
   (Create the private repo `SudoJasper23/freshers` on GitHub first and add Umar.)
5. Umar: clone the repo, then open the folder in Unity Hub with **Add project from disk**.

## Play it

1. Open the project in Unity.
2. Top menu: **Freshers > Build Greybox Campus**.
3. Press **Play**.

Controls: WASD move, Shift run, hold right mouse to look, mouse wheel zoom, E interact, hold F to fast-forward time, K save, L load, N twice for a new game, P or Esc pause, M mute. On phones: on-screen thumbstick and buttons.

Things to try: go to the **Lecture theatre** on Monday 09:00, work a **Bakery shift**, grab a **Meal deal**, flip **trainers** (25% chance they're fakes), hang out at the **SU**, then sleep in **Your room** after 20:00. Skip a lecture and watch Grades drop. Wait until Monday for rent.

## Adding content without code

- **New activity:** in the Project window, right-click in `Assets/Freshers/Data/Activities` > Create > Freshers > Activity. Fill in the fields, then add an empty GameObject to the scene with an **Activity Point** component and drag the asset in.
- **New mission:** right-click > Create > Freshers > Mission, add steps (activity ids are the activity asset names, `Sleep`, or `Chat`), then drag it into the **Mission Tracker** list on `GameSystems`. Empty list = built-in Term 1 missions.
- **Timetable:** select `GameSystems` in the scene and edit the slots on **Timetable Tracker**.
- **Balance numbers:** rent, loan and overdraft are on **Economy**; drain rates are on **Player Stats**.

## Rules for working together

- **Never** change money anywhere except through `Economy.TryApply`. This is what stops players spawning cash (the Lagos Life exploit). When co-op lands, the Economy moves to the server.
- Never edit the same scene at the same time. Make your own test scene, or split work into prefabs.
- Pull before you start, commit small, push when it runs.
- Big files (models, textures, audio) go through Git LFS automatically via `.gitattributes`.

## Next tasks (weeks 1-4: Foundations)

| Task | Lead |
| --- | --- |
| Replace the shape-built student with a rigged character model + animations | Sodeeq |
| Replace greybox buildings with low-poly Asset Store packs | Sodeeq |
| Real HUD design (replace `DebugHUD`) | Sodeeq |
| Interiors for halls room and lecture theatre | Sodeeq |
| Unit tests for `Economy` rules and `GameClock` | Umar |
| WebGL build running on itch.io (private page) | Umar |
| Pick co-op stack: Netcode + Relay or Photon Fusion; spike a 2-player test | Umar |

## Playtesting

Build with **Freshers > Build WebGL (fast playtest)**: same output folder, Gzip-compressed with decompression fallback (works on itch.io as-is), much quicker build (skips the heavy optimisation pass). The fast settings stay on so Unity can reuse its compile cache; the first fast build after switching is still a full rebuild. For the public demo run **Freshers > Use release WebGL settings**, then **Build WebGL**.


See [TESTING.md](TESTING.md) for the tester guide and feedback questions to send with the itch.io link.
