# Loops, Screens, Saving, and Settings

## Loop end

- **[Decided]** A loop ends when the player completes the entire game or dies. A death comes from one of the shared death causes (see `survival.md`).
- **[Decided]** An **"end this loop"** button also ends a loop. It keeps everything that dying would, with its own flavor text. Each new loop adds 1 to `loopNumber`.
- **[Decided]** On death the player is told that they died, how they died, some information about that loop, and can **start a new loop** or **exit to the menu**.
- **[Decided]** For the first version (M1) this is a quick popup along the lines of: "You died because of ... Total Run Time: ... Start New Loop?". The full summary screen stays in M3.
- **[Decided]** The death popup can be closed, so the player can look around the final state. A button reopens it, possibly where the pause button sits. Start new loop stays reachable.
- **[Open, low priority]** A journal or statistics page for past loops.
- **[Decided]** Death is detected in `stepGame`, which records the cause and the time of death.
- **[Proposed]** The popup draws from a small summary object (death message and run time in milliseconds). The M3 summary screen grows the same object.
- **[Proposed]** One loop summary screen serves both outcomes (death and completion), with a different headline and message for each.
- **[Proposed]** Run state keeps a few counters during the loop so the summary has something to report.
- **[Proposed]** Starting a new loop builds a brand-new run state from the data. Nothing is carried over except meta state (once it exists).
- **[Open]** What "information about that loop" shows in the M3 summary. Starter set (not confirmed):
  - time survived (in game time)
  - number of actions completed
  - new familiarity levels reached this loop
  - locations visited
  - anything permanently gained, once meta progression exists
- Spending anything between loops is not designed (and, by the knowledge-only principle, mostly will not exist). See `familiarity-and-knowledge.md`.

## Screen flow

- **[Proposed]** Three screens: main menu, game, loop summary. A tiny "which screen is showing" module manages them and also gives pause and settings a home.
- **[Decided]** The main menu offers **Continue** (resume) and **New game**, **[Proposed]** as part of the resume feature.

- **[Decided]** Equipment, Codex and Options open as overlays over the game, which pauses. Options holds save, quit, menu and end loop (see `ui-design.md`).

## Saving and resume

### Terms

- **[Decided]** A **profile** is one playthrough (the save "slot" you work in). **New game** starts a new profile with fresh meta state. It is not the same as a new loop.
- **[Decided]** A **save** is a snapshot inside a profile: run state and meta state together. Loading an older save rewinds both.
- **[Decided]** Each profile has **one autosave** and up to **20 manual saves**.

### Profiles

- **[Decided]** Unlimited profiles. Each can be named, copied and deleted.
- **[Decided]** The profile list shows name, number of loops, play time, last played and location, and possibly the number of Glitch upgrades.
- **[Proposed]** Play time is game time across all loops.
- **[Open, parked]** Browser storage is about 5 MiB, so very many profiles could fill it. More than 10 is treated as an extreme case for now.

### When the game saves

- **[Decided]** The autosave is written on **location change**, on a **significant flagged event**, on **death**, and on a **new loop**. No other automatic triggers.
- **[Decided]** Closing or hiding the tab does **not** save. It is treated like a force quit.
- **[Decided]** The player can make **manual saves**. Each press adds a new entry. At 20, the player picks one to overwrite.
- **[Open]** Which events count as significant flagged events.
- **[Decided]** Save scumming is not designed against.

### Loading

- **[Decided]** Continue loads the **newest** save, autosave or manual.
- **[Decided]** Later enhancement: show which save was loaded ("Autosave" or "Manual save").
- **[Decided]** A loaded game starts **paused**, and any running Wait is cancelled.
- **[Decided]** The game asks before anything that overwrites or discards progress.
- **[Decided]** A dead run is kept until the player starts a new loop.

### Safety and feedback

- **[Decided]** One backup: the previous autosave. More backups only if versioning proves unstable.
- **[Decided]** Show a saved indicator, the time since the last save, and a notice when saving fails.
- **[Decided]** A second open tab is warned or blocked. Low priority.

### Export and import

- **[Decided]** Ships together with saving. Copyable text first; a downloadable file later.
- **[Decided]** Export covers one save. Importing creates a new profile, so it never overwrites anything.

### Updates and versions

| Update | Current loop | Meta progress |
|---|---|---|
| Major | Ends | Converted and kept |
| Minor | Converted and kept | Converted and kept |
| Hotfix | Unchanged | Unchanged |

- **[Decided]** The table above. Breaking changes get a written conversion.
- **[Decided]** A save from a newer game version cannot be loaded by an older one.
- **[Proposed]** "Newer" compares major and minor numbers only, since hotfixes change nothing in saves.

### Technical

- **[Decided]** Saves live in localStorage, behind one storage module (files and cloud saves possible on Steam later).
- **[Decided]** Every save stores a timestamp, so offline time can be tracked later.
- **[Proposed]** Every save also stores the game version and a save format number.
- **[Proposed]** All state is plain data, and a save is checked before it is loaded.

### Later

- **[Decided]** Possible archive saves before major story changes. Expected to be rarely used.
- **[Decided]** An in-game "report a bug" screen with a description and optional save and client information. How it is sent is **[Open]**.

## Settings

- **[Proposed]** A small settings module, saved separately from run and meta state.
- Settings so far:
  - **[Decided]** low-resource auto-pause: on by default, an off switch to be added eventually
  - **[Decided]** leave-location discard warning: on by default, with a "don't ask again" checkbox
  - **[Decided]** familiarity information in tooltips: a setting, shown for now, default decided later
  - **[Decided]** failure pause: none, all, or important only (default)
  - debug speed multiplier (dev only, not a player setting)

## Offline bonus

- **[Open, not a priority]** Idea: bank offline time and spend it as a game speed multiplier until it runs out. To be tested later.
- **[Decided]** Design so it can be added cleanly: saves carry a timestamp. Because autosaves are infrequent, measuring time away will likely need its own "last seen" timestamp.
