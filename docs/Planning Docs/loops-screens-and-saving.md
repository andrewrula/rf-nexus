# Loops, Screens, Saving, and Settings

## Loop end

- **[Decided]** A loop ends when the player completes the entire game or dies. A death comes from one of the shared death causes (see `survival.md`).
- **[Decided]** An **"end this loop"** button also ends a loop. It keeps everything that dying would, with its own flavor text. Each new loop adds 1 to `loopNumber`.
- **[Decided]** On death the player is told that they died, how they died, some information about that loop, and can **start a new loop** or **exit to the menu**.
- **[Decided]** For the first version (M1) this is a quick popup along the lines of: "You died because of ... Total Run Time: ... Start New Loop?". The full summary screen stays in M3.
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

## Saving and resume

- **[Decided]** Build a **resume function**: a player who closes the game mid-loop can resume that loop.
- **[Decided]** Saves are stored in the browser's **localStorage**, through the one storage module.
- **[Decided]** The player can **export and import** a save manually (for backups and for moving between platforms later).
- **[Decided]** The design supports **multiple save slots**, but the first version has one slot.
- **[Proposed]** Name the storage keys per slot from the start, so adding slots later needs no migration.
- **[Decided]** Each save file holds both run state and meta state. Settings are per client and sit outside it.
- **[Proposed]** Meta state changes live during a loop (familiarity, persistent progress), so saving happens regularly: after each completed action, when the game pauses, and when the tab is hidden. Never on every tick.
- **[Proposed]** All state is plain data so it saves and reloads directly.
- **[Proposed]** Every save has a **version number** so old saves can be recognized and upgraded after game updates.
- **[Proposed]** Saving goes through one storage module (browser storage now, files on Steam later; cloud saves possible there).
- **[Proposed]** A "last saved at" timestamp is included in the save data. It costs one field and keeps the offline-bonus option open.
- **[Proposed]** Safety: keep the previous save as a backup when writing a new one, and check a save is readable before loading it, so a corrupted save falls back to the backup.
- **[Decided]** "New game" creates a new save file with its own blank meta state. It is not the same as a new loop.
- **[Proposed]** With one slot, "New game" replaces the old save after a confirmation. Settings has a separate "Delete save" that also asks first.
- **[Proposed]** Resuming starts **paused**, with the "Paused" indicator, and the player presses spacebar to continue.
- **[Open]** What happens to a save when the player dies (cleared, kept until the new loop starts, or kept as the final state until they choose).
- **[Open]** Whether export/import ships in the first version of saving or shortly after. Queued as the saving conversation.

## Settings

- **[Proposed]** A small settings module, saved separately from run and meta state.
- Settings so far:
  - **[Decided]** low-resource auto-pause: on by default, an off switch to be added eventually
  - **[Decided]** leave-location discard warning: on by default, with a "don't ask again" checkbox
  - **[Decided]** familiarity information in tooltips: a setting, shown for now, default decided later
  - **[Decided]** failure pause: none, all, or important only (default)
  - **[Decided]** item priority for auto-use: High, Mid, Low or None (see `inventory-and-items.md`)
  - debug speed multiplier (dev only, not a player setting)

## Offline bonus

- **[Open, parked by you]** Possibly make the whole game run faster to compensate for offline time. To decide later.
- **[Proposed]** To keep the option open cheaply: build the engine with one global speed multiplier (already needed for debug speed) and store a "last saved at" timestamp.
