# Freshers: guide for Claude Code

Open-world UK uni life game by DEGESH, built in Unity 6 (C#, URP) by Sodeeq and Umar.
Design doc: https://claude.ai/code/artifact/e125700e-00aa-41e3-b8b5-4e2c1c13c538

## Who owns what
- Sodeeq: game design, missions, activities, HUD/UI, campus layout, DEGESH items, marketing.
- Umar: stats engine, saves, clock, economy, heat system, co-op networking, builds (WebGL/PC), anti-cheat.
- Ask before changing the other person's area in a big way; small fixes are fine.

## Project layout
- `Assets/Freshers/Scripts/Core`: GameClock, PlayerStats, Economy, TimetableTracker, SaveManager, Notify, InputShim
- `Assets/Freshers/Scripts/Player`: PlayerController, CameraFollow, PlayerInteractor
- `Assets/Freshers/Scripts/World`: Interactable, ActivityData (ScriptableObject), ActivityPoint, Bed, Billboard
- `Assets/Freshers/Scripts/UI`: DebugHUD (temporary IMGUI HUD)
- `Assets/Freshers/Editor/CampusBuilder.cs`: menu "Freshers > Build Greybox Campus"
- `Assets/Freshers/Data/Activities`: activity assets (designers edit these, not code)

## Hard rules
1. Money only ever changes through `Economy.TryApply(type, pence, note)`. Never add a setter or a shortcut. Money is int pence.
2. All input goes through `InputShim` (supports new Input System and legacy).
3. Systems are singletons with `Instance`; subscribe to `GameClock` events in `Start`, unsubscribe in `OnDestroy`.
4. Time skips use `GameClock.AdvanceHours` so hourly events (drain, missed lectures, rent) still fire.
5. New gameplay content should be data (ScriptableObjects) wherever possible, not hard-coded.
6. Keep content to mischief: no weapons, drugs or realistic violence. Alcohol is "the SU bar".
7. Don't edit `.unity` scene files by hand. Change scenes through editor scripts (like CampusBuilder) or tell the human what to do in the Unity editor.
8. Don't touch `Library/`, `Temp/`, `Logs/` or `.meta` GUIDs.

## Code style
- Namespaces `Freshers.Core`, `Freshers.Player`, `Freshers.World`, `Freshers.UI`, `Freshers.EditorTools`.
- `[SerializeField] private` fields, PascalCase public members, no `?.` on UnityEngine.Object types.
- Write `[UnityEngine.Range]` in files that have `using System;` (avoids clash with `System.Range`).
- Unity 6 APIs: `FindAnyObjectByType` (not `FindFirstObjectByType` or `FindObjectOfType`, both deprecated).

## How to verify changes
Claude can't press Play. After changes, tell the human exactly what to test in the editor, and ask them to paste any Console errors back.
Edit-mode tests (Unity Test Framework) live in `Assets/Freshers/Tests` once added; Economy and GameClock should have them.

## Git
- Branch per feature: `sodeeq/<thing>` or `umar/<thing>`, then a pull request into `main`.
- Pull before starting. Commit small. Never commit `Library/`.
