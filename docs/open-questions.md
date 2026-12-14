# Open Questions and Parking Lot

Suggested GitHub treatment: one issue per item, labeled `decision` (and `later` where noted), in a "Later" milestone. The five original items already exist as issues #18 to #22.

## Queue of design conversations

These are the planned design sessions, roughly in the order to hold them. The first one blocks M2.

| # | Conversation | What it needs to settle |
|---|---|---|
| 1 | **Queue validation and prerequisites** | Strict, lenient, or lenient-with-hint (see `time-and-actions.md`); what cancelling does to the items behind it; front versus end insertion; consume timing; what happens when Wait is active and an action is added |
| 2 | **UI tick loop and compatibility** | Frame cap and steps-per-frame cap values; auto-pause on blur versus tab visibility; behavior at Wait's top speed; low-end devices; accessibility (reduced motion, flashing); Electron and Steam later. Goals: performance, maintainability, broad compatibility |
| 3 | **Inventory and auto-use** | Auto-use trigger; replenish before the death check; multi-use items; how items are gained; carrying limit; what the player sees |
| 4 | **Action data format** | What an action can declare and what the game can track: location, persistence, familiarity group and floor class, requirements, consumption, production, effect types (restore, move, learn, add item), text variants |
| 5 | **Locations and movement** | Layout, connections, the two proof-of-concept locations, how movement actions are defined, what a map needs |
| 6 | **Meta state** | What it should hold; where persistent partial progress lives; its shape in a save |
| 7 | **Saving** | One slot first; export/import timing; what happens to a save on death; slot design |

## Decisions made recently

| Item | Decision |
|---|---|
| Fix to `cancelAction` | Fix now; it must keep other actions' saved progress |
| Food need | Stays as a placeholder |
| Death detection | In `stepGame`; records cause and time |
| Death causes | One shared data list (id, message, priority); needs name a cause; lowest priority number wins ties; placeholders for the numbers |
| Loop end in M1 | A quick popup with the cause and total run time, plus "Start new loop" |
| Inventory | Separate from resources; auto-use by default; priority options later; `replenishResources()`-style function in `stepGame` |
| Wait | Only in an otherwise empty queue; ends by cancel, warning, or narrative event |
| `dangerPause` | One shared function for warnings and narrative events |
| Low resources in the UI | Should stand out (flashing), with accessibility care |
| Minimum duration | No action goes below one engine step (100 ms) |
| Familiarity numbers | Placeholders accepted; lower floor; floor classes proposed |
| Saving | localStorage, plus manual import/export, one slot first and more later |

## Deferred or parked by you

| Item | Notes |
|---|---|
| **Offline bonus** | Whole game runs faster to compensate for offline time? Decide later. Cheap prep: one global speed multiplier plus a "last saved at" field in saves. |
| **Fast-forward for very long actions** | Possible second exception to the one-speed rule (for example actions that take hours, with a warning). Wait is currently the only exception. |
| **Queue validation and prerequisites** | You find projected-state validation complex and want to think it through explicitly. First conversation in the queue above. Fallback for early milestones: check only when an action starts. |
| **Knowledge gating** | Action unavailable, or available but impractical, when the player lacks the knowledge? Needed before M3. |
| **Off switch for low-resource auto-pause** | Planned setting, to build eventually. |

## Not yet confirmed

| Item | Current working proposal |
|---|---|
| Starting station layout | Sleeping quarters, corridor, galley, life support room |
| Loop summary contents (M3) | Time survived, actions completed, new familiarity levels, locations visited, permanent gains |
| What cancelling does to the queue | Remove the cancelled action plus anything that becomes invalid (earlier idea: clear everything behind it) |
| Adding an action while Wait runs | Cancel the Wait and start the action (alternative: block it) |
| Wait details | Available everywhere, earns no familiarity, every Wait starts at normal speed, ramp table is a placeholder |
| Step size and tick loop | 100 ms steps, integer milliseconds, `requestAnimationFrame` redraw, safety caps |
| Order of one game step | Clock, action, Wait timer, drain, replenish, warnings, death |
| Familiarity curve, floors and classes | Decay 0.85 per completion; floor classes 0.05 / 0.30 / 0.60 (all placeholders) |
| Consume timing for prerequisites | Items consumed on completion, not on start |
| Does health exist? | Parked for later along with temperature and power |
| Danger pause details | Records a reason, ends Wait, logs an optional message, first reason wins |
| Save safety | Backup of the previous save, readable check on load, delete with confirmation |
| Tech details | Plain JavaScript with ES modules, GitHub Pages for playtests |

## Design docs still to write

- Locations and movement (detailed)
- Loop and meta-progression model (detailed)
- Action data format
- Text model: how descriptions change with progress and familiarity
- Narrative moments and goals (triggers and effects)
- First playable content: the actions, resources, and goal for loop 1
- Early content milestones: what "playable", "fun for 10 minutes", and "full loop" each mean
- Plot (still undecided; the theme is a space station with amnesia after an unknown accident)

## Possible later features mentioned

- Cosmetic in-fiction clock layered on top of real-second durations
- Station map view
- Keybinding customization
- Temperature and power needs
- Item priority options for auto-use
- Multiple save slots
