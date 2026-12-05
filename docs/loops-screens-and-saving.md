# Loops, Screens, Saving, and Settings

## Loop end

- **[Decided]** A loop ends when the player completes the entire game or dies because a survival need hit zero.
- **[Decided]** On death the player is told that they died, how they died, some information about that loop, and can **start a new loop** or **exit to the menu**.
- **[Proposed]** One loop summary screen serves both outcomes (death and completion), with a different headline and message for each.
- **[Proposed]** Run state keeps a few counters during the loop so the summary has something to report.
- **[Open]** What "information about that loop" shows. Starter set (not confirmed):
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
- **[Proposed]** Both run state and meta state are saved (queue, location, resources, in-progress actions, and permanent progress).
- **[Proposed]** Meta state changes live during a loop (familiarity, persistent progress), so saving happens regularly, for example after each completed action, not only at loop end.
- **[Proposed]** All state is plain data so it saves and reloads directly.
- **[Proposed]** Every save has a **version number** so old saves can be recognized and upgraded after game updates.
- **[Proposed]** Saving goes through one storage module (browser storage now, files on Steam later).
- **[Proposed]** A "last saved at" timestamp is included in the save data. It costs one field and keeps the offline-bonus option open.
- **[Proposed]** Resuming starts **paused**, with the "Paused" indicator, and the player presses spacebar to continue.

## Settings

- **[Proposed]** A small settings module, saved separately from run and meta state.
- Settings so far:
  - **[Decided]** low-resource auto-pause: on by default, an off switch to be added eventually
  - **[Decided]** leave-location discard warning: on by default, with a "don't ask again" checkbox
  - **[Decided]** show familiarity numbers in tooltips: off by default
  - debug speed multiplier (dev only, not a player setting)

## Offline bonus

- **[Open, parked by you]** Possibly make the whole game run faster to compensate for offline time. To decide later.
- **[Proposed]** To keep the option open cheaply: build the engine with one global speed multiplier (already needed for debug speed) and store a "last saved at" timestamp.
