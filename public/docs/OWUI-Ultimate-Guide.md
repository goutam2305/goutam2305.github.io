# OWUI Ultimate - User guide

GOUTAM Lab | Unreal Engine 5.0 – 5.9 | Paid, licensed through Fab

Put a complete game UI into your Unreal Engine project: menus, HUD, settings, saves and eight gameplay packs. Everything is Blueprint and data assets, so every graph can be opened and changed.

OWUI Ultimate is a complete Unreal Engine project. In the Epic Games Launcher, find it in your Fab library and choose Create Project, then press Play: the project opens on L_OWUI_FrontEnd. To use it in a project you already have, right-click the /Game/OWUI folder in the Content Browser and choose Migrate. Keep the folder name: assets refer to each other by path.

## Getting started

One component on your Player Controller runs the whole UI. A config data asset tells it what to show.

Video: [Feature overview](https://www.youtube.com/watch?v=_62RRY7fPvc)

1. Open your Player Controller Blueprint (or make one and set it in your Game Mode).
2. Add the AC_OWUI_Manager component.
3. Set its Config to DA_OWUI_Config_Default, or better, to your own duplicate of it in your own folder.
4. In your config, set Theme (DA_OWUI_Theme_Core is dark, DA_OWUI_Theme_Daylight is light) and HUD Screen, then press Play.

### Settings

| Setting | What it does |
| --- | --- |
| Config | The data asset that ties everything together: theme, layers, HUD, startup screens, settings, saves and languages. |
| Theme | The whole look. Required: without it the Manager prints a red message and stops. |
| HUD Screen | The screen that holds your HUD widgets. Empty in DA_OWUI_Config_Default, so the default config shows no HUD. The demo uses DA_OWUI_Screen_DemoHUD. |
| Startup Screens | Screens that open when the player starts, such as the splash on a front-end map. |
| Menu Screen | The screen that opens when the player comes back from the game, usually the main menu. |

Press Play on L_OWUI_FrontEnd first. It looks empty in the editor because the scene is built when you press Play. Each pack and theme has its own demo map.

The Manager builds UI only for a local player. On a dedicated server it turns itself off.

Packs depend only on the core, never on each other. Delete the folders you do not use, and the Demo folders when you are done learning: nothing outside them refers to them.

## Your own project

OWUI sits on top of your game. It needs no Game Mode, Pawn, character, HUD class, Game Instance or C++ of its own: your classes stay yours.

1. Add AC_OWUI_Manager to your own Player Controller and set Config to DA_OWUI_Config_Default, or to a theme’s DA_OWUI_<XX>_ThemeConfig.
2. Press Play: the HUD shows and Escape opens the pause menu.
3. Send your values with Report Stat (health, ammo...) and call Open Screen for the menus you want.
4. Duplicate the config into your own folder and change what you need.

### Settings

| Setting | What it does |
| --- | --- |
| C++ Player Controller | Make a Blueprint child of it and add the components there, or add them with Add Component by Class on Begin Play, as BP_OWUI_DemoController does. |
| Game Mode, Pawn, HUD class | Not needed. Set your Player Controller in your own Game Mode as usual; your AHUD keeps working. |
| Your stats and abilities | HUD widgets never read your character. Call Report Stat where a value changes, for example from a Gameplay Ability System attribute delegate. |
| Your own pause or main menu | Clear Pause Screen in your config, or duplicate W_OWUI_Pause and remove the buttons you do not want. |
| Your own saves | Keep them: OWUI saves only player settings unless you use its Save and Load screens. |
| Theme demo keys | The theme demos’ extra keys and key card turn on only with the kit’s own demo controllers, so your keys stay free. |

New in 1.1: the Setup Wizard does these steps for you. Right-click /Game/OWUI/Editor/EUW_OWUI_SetupWizard, choose Run Editor Utility Widget, pick a look, packs and your maps, then press Check to see what it will do and Set Up to do it.

UE 5.0 comes in two versions: Enhanced Input (turn the plugin on) and Classic Input (no plugin; key remapping writes your classic Action Mappings). UE 5.1 and later need no input setup.

Key remapping goes through one library, BPFL_OWUI_InputMap (Apply Keys, Keys Of Action). To use another input system, change only that library.

OWUI uses plain UMG and does not take over the viewport. With another menu framework such as CommonUI, keep one system in charge of menus and focus.

## Opening screens

Every menu, dialog and the HUD is a screen: a widget described by a screen data asset. The top screen gets the keys.

Video: [Base Kit overview](https://www.youtube.com/watch?v=IfE_HScR73Q)

1. Call Open Screen with a screen data asset, for example DA_OWUI_Screen_Pause on your pause key.
2. Back (Escape, B or Circle) closes it when Close With Back is on in the screen data.
3. To make your own screen, create a widget whose parent is W_OWUI_ScreenBase and a PDA_OWUI_Screen data asset that points at it.
4. Put W_OWUI_Button in your screens. Its Action opens a screen, closes one, opens a level, quits, continues the last save or fires On Button Action.

### Settings

| Setting | What it does |
| --- | --- |
| Layer | Game, Menu, Modal, System or Loading. Higher layers always draw above lower ones. |
| Input Mode / Show Cursor | Game Only, Game and UI, or UI Only; the cursor shows only with keyboard and mouse. |
| Pause Game / Freeze Time | Pause the game, or stop game time while the world keeps rendering at full quality. |
| Hide HUD / Hide Below | Hide the HUD, or stop drawing the screens underneath, while this screen is open. |
| Camera Tag / Camera Blend | Look through a tagged camera while the screen is open: a 3D menu background. |
| Enter Motion / Exit Motion | Animations for opening and closing. Empty uses the theme’s. |

Events on the Manager: On Screen Opened, On Screen Closed, On Button Action, On Input Device Changed, On Theme Changed, On Confirmed, On Choice Made, On Chapter Chosen, On Setting Changed, On Language Changed.

Menu navigation needs no input mappings: screens read arrows, Tab, Enter, Escape, the D-pad, sticks and face buttons themselves. Focus is remembered when a screen on top closes.

Check Is Game Input Free before your game reacts to a key: keys held in a closed menu do not leak into gameplay.

In networked matches, turn off Pause Game on screens a player opens: pausing stops every player.

## HUD and messages

HUD widgets never read your character. Your game pushes values to them through the Manager.

1. Make a widget whose parent is W_OWUI_ScreenBase, drop in HUD modules from /Game/OWUI/Core/Widgets/HUD/ and set it as HUD Screen in your config.
2. Give each W_OWUI_Meter a Stat Id, such as Health.
3. Call Report Stat (Stat Id, Current, Max) whenever the value changes.
4. Call Push Notice, Show Subtitle, Set Objective, Show Pickup, Set Ammo or Set Experience for the other modules.

### Settings

| Setting | What it does |
| --- | --- |
| Report Stat | Every module with that Stat Id updates. The last value is kept, so modules made later get it at once. |
| Push Notice | Title, Message, Category, Priority (Low to Critical) and Duration. Repeats stack as x2, x3; a full feed queues by priority. |
| Show Subtitle | Speaker and Line. Duration 0 times it from the line length. Speaker colours come from the config or Set Speaker Color. |
| Ask Confirm / Ask Choice | Yes / No and up to three-way questions, optionally timed. Answers arrive in On Confirmed and On Choice Made. |
| Set HUD Context | Show only the modules whose Contexts list the current situation, such as OnFoot or Vehicle. |
| Send HUD Message | Your own channel to your own HUD modules, received in On HUD Message. |

Ready modules: stat bar, notice feed, subtitles, objective, pickup feed, tutorial tips with key icons, saving icon, ammo, XP bar, skill bar with cooldowns, hit edges, FPS counter and the interaction prompt.

Make your own module from W_OWUI_HUDModuleBase and override On Stat Changed, On HUD Message, On Notice, On Subtitle, On Theme Changed or On Input Device Changed. It registers itself.

Write a binding Id in braces, such as {Jump}, in tutorial text to show the player’s own key for it.

## Settings, keys and saves

A full settings screen, key remapping and a save system are ready to use, all driven by data.

1. List the settings you want in the config’s Settings array; remove one to hide it.
2. List the rebindable actions in Bindings (PDA_OWUI_InputBinding: an Enhanced Input action, or an Action Name in the UE 5.0 Classic Input version).
3. For your own save data, make a child of SG_OWUI_GameSave, override Capture and Restore, and set Save Game Class Path in the config.
4. Add AC_OWUI_SaveActor to actors that must keep their state; write values in On Saving and read them in On Restored.

### Settings

| Setting | What it does |
| --- | --- |
| Settings | About 70 ready settings: graphics and scalability, display, audio volumes, controls, accessibility and gameplay, with Apply, reset, auto-detect and a benchmark. |
| Stored-only settings | Mouse and gamepad sensitivity and invert are saved by the kit and read by your character; BP_OWUI_DemoCharacter shows how. |
| Key Conflict | What happens when the player picks a key that is already used. Locked bindings cannot be changed. |
| Max Save Slots / Auto Save Slots | Slots on the Save and Load screens, and how many autosaves to keep. |
| Save Profiles | Up to three profiles, each with its own saves. |
| Save Version | Stored in every save and shown on the Load screen; saves from another version are marked. |
| Upscalers | Video > Upscaling. TSR always works; DLSS, FSR and XeSS, with their frame generation and low latency rows, show only when their plugin is in your project. Each one is a small data asset in /Game/OWUI/Content/Upscalers. |

Set Project Settings > Maps & Modes > Game Instance Class to BP_OWUI_GameInstance (or reparent yours to it) so the next level loads in the background behind the loading screen.

Quick Save and Quick Load are one call each. Loading opens the saved level and restores your actors.

Six extra languages ship with the kit (French, German, Italian, Polish, Portuguese (Brazil), Spanish). Text goes through the Tr function. Have the translations reviewed before you ship.

## Gameplay packs

Each pack is a component on your Player Controller plus a few data assets. Each has its own demo map.

1. Add the pack’s component (for example AC_OWUI_Inventory) to the same Player Controller as the Manager.
2. Fill its data assets: items, quests, skills, vendors, recipes, weapons or wheel slots.
3. Open its screen with Open Screen, or use the pack’s own key.
4. Bind the pack’s events to connect it to your game.

### Settings

| Setting | What it does |
| --- | --- |
| Map & Navigation | Minimap, compass, map screen with zoom, filters, waypoints and pings, markers, a NavMesh route, optional fog of war and a scan pulse. |
| Inventory & Inspect | Grid inventory with drag and drop, stacking, sorting and stats, and a 3D item viewer. Items use the shared PDA_OWUI_Item data. |
| Quest Journal | Quests with steps, categories, tracking to the HUD objective, rewards and failed quests. |
| Skill Tree | Trees of skills with ranks, costs, parent skills, points and a reset. |
| Weapon Customization | Attachment slots on a 3D weapon stage with stat comparison. |
| Shop & Crafting | Buy, sell and craft from vendors and recipes, with stat comparison and money. |
| Combat HUD | Dynamic crosshair, hit markers, damage numbers, damage direction, kill feed and scoreboard. |
| Weapon Wheel | Radial selection with slow motion, for mouse and right stick; hold or toggle. |

Demo maps: L_OWUI_Map2Demo, L_OWUI_ScanDemo, L_OWUI_QuestsDemo, L_OWUI_SkillTreeDemo, L_OWUI_LoadoutDemo, L_OWUI_ShopDemo, and L_OWUI_Phase0Demo for the HUD, interaction and weapon wheel.

Every pack follows the active theme, so a theme switch restyles the packs too.

## Themes and styles

A theme data asset is the whole look. A showcase theme folder adds its own HUD, main menu and pause screen.

1. Set Theme in your config, or call Set Theme on the Manager while the game runs: every open screen repaints.
2. For your own colours and fonts, duplicate DA_OWUI_Theme_Core into your folder and edit the copy.
3. For a different layout, use a showcase theme’s config, or copy its folder and change its widgets.
4. Make your own widgets children of W_OWUI_Base and repaint in On Theme Changed so they follow the theme.

### Settings

| Setting | What it does |
| --- | --- |
| Colours | Background, Surface, Primary, Accent, Text, Success, Warning, Danger and more. |
| Fonts | Display, Body, Button and Mono fonts. |
| Motion | Fast, Medium and Slow durations, curves, stagger, and Motion Scale (0 turns motion off). |
| Sounds and music | The interface sound set, plus menu and game music that ducks under menus. |
| Backdrop | Blurred scene, picture, live view or solid colour behind menus. |
| Showcase themes | Neon Coast (open-world crime), Vector (sci-fi tactical), Dread (survival horror), Gilded (fantasy), Redline (competitive shooter). |

Demo maps: L_OWUI_NeonCoastDemo, L_OWUI_VectorDemo, L_OWUI_DreadDemo, L_OWUI_GildedDemo, L_OWUI_RedlineDemo and L_OWUI_StylesDemo for the 15 animated button and panel styles.

Theme fonts are under the SIL Open Font Licence; the licence texts are in each theme’s Fonts folder.

## Look, motion and layout

New in 1.1: restyle the whole UI while the game runs, pick ready menu animations, and let players arrange their own HUD.

1. Play L_OWUI_Phase0Demo and press F12 to open the UI Studio. Change colours, shape, type and motion, then save the look.
2. In the Studio’s Motion tab, choose one of the 20 animation presets: each sets how the title, buttons and panel come in, with a hover and a press style.
3. For your own widgets, wrap them in OWUI Animate and choose a preset in its Details. It plays when your screen opens.
4. Open Settings > Accessibility > HUD Layout (or the Studio’s HUD tab) to move, resize, fade or hide HUD parts. The layout is saved with the settings.

### Settings

| Setting | What it does |
| --- | --- |
| UI Studio | Look, Colours, Shape, Type, Motion and HUD tabs, with undo and redo, Compare With Theme, a readability check and saved looks. |
| Animation Style | A player setting on the Accessibility tab: the presets your game offers. Reduce Motion still calms everything down. |
| HUD Layout Default / HUD Layout Locked | In your config: the layout players start with, and the parts they may not move. |
| OWUI Look To Theme | Editor tool: turns a look saved in the Studio into a normal theme asset. |
| OWUI Layout To Config | Editor tool: writes a layout you made while playing into your config. |
| OWUI Keyframes | Editor tool: writes a preset into one of your widget’s animations as a few normal keys you can edit. |

The editor tools are in /Game/OWUI/Editor: right-click one and choose Run Editor Utility Widget.

L_OWUI_PresetsDemo shows all 20 presets.

Open DA_OWUI_Screen_Studio with Open Screen to use the Studio from your own key. Leave it out if players should not restyle your game.

## Reading the Blueprints

Every event and function is explained inside its graph, so you can see how OWUI works and find where your game plugs in.

1. Open any OWUI Blueprint, for example AC_OWUI_Manager or BPFL_OWUI.
2. Each event and function sits in a blue box that says what it does; the boxes inside it are its steps, in order.
3. Hover a node with a note to read why it is there, its units or what you can change.
4. Look for the green boxes to find where your own game hooks in.

### Settings

| Setting | What it does |
| --- | --- |
| Blue box | What this event or function does. |
| Grey boxes | The numbered steps inside it. |
| Orange boxes | Safety checks, cancels and error paths. |
| Green boxes | The main path, and the places where your game plugs in: events you bind, data you edit, functions you call. |
| Hover notes | The reason for a node, its units, and what you can change. |

Each Blueprint and widget also has a short description: hover it in the Content Browser, or open Class Settings.

The demo controllers (BP_OWUI_DemoController and one per pack and theme) show the wiring step by step in green boxes.

## Roadmap

What we plan to add next. Updates are free for everyone who owns the kit; plans can change, and Discord always has the latest.

### Next

1. Video tutorials: OWUI in a fresh project, adding it to your own Player Controller and Game Mode, switching themes, and each pack.
2. A branded start scene for the front-end map.

### Later

| Feature | What it adds |
| --- | --- |
| Achievements and codex | An achievements / trophies screen and a lore codex. |
| Character creation | A customisation screen with a 3D preview. |
| Multiplayer screens | Lobby, party, server browser and match results. |
| More languages | Japanese, Chinese, Korean and Russian, and native-speaker reviews of the current six. |
| New showcase themes | More complete looks alongside Neon Coast, Vector, Dread, Gilded and Redline. |

Version 1.1 is out: animation presets, the UI Studio, the HUD Layout editor, upscaler settings and the Setup Wizard are all in the kit now.

The gameplay packs will later also be sold on their own for projects that need only one. OWUI Ultimate already includes all of them.

Tell us what you need in #owui-help on Discord: the most requested features move up the list.
