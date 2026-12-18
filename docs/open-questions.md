# Open Questions and Parking Lot

Suggested GitHub treatment: one issue per item, labeled `decision` (and `later` where noted), in a "Later" milestone. The five original items already exist as issues #18 to #22. New items are in `tickets/later-b.json`.

## Queue of design conversations

These are the planned design sessions, roughly in the order to hold them.

| # | Conversation | Status | What it needs to settle |
|---|---|---|---|
| 1 | **Queue validation and prerequisites** | **Done.** See `queue.md` and `combined-actions.md` | Lenient validation, failure handling, front insertion, cancelling, stacking, consumption timing, Wait interaction |
| 2 | **UI tick loop and compatibility** | Next | Frame cap and steps-per-frame cap values; auto-pause on blur versus tab visibility; behavior at Wait's top speed; low-end devices; accessibility (reduced motion, flashing); Electron and Steam later. Goals: performance, maintainability, broad compatibility |
| 3 | **Inventory and auto-use** | Queued | Auto-use trigger; replenish before the death check; multi-use items; how items are gained; how the carrying limit is defined (total, per item, weight); what the player sees |
| 4 | **Action data format** | Queued, now bigger | What an action can declare: location, persistence, familiarity group and floor class, visibility, start requirements, consumption (on completion or spread over progress, number of payments), production, effect types (restore, move, learn, add item, set world flag, unlock another action, rename), failure and stall text, text variants. Also Combined Action components with `includeIf` |
| 5 | **Locations and movement** | Queued | Layout, connections, the two proof-of-concept locations, how movement actions are defined, what a map needs, **how travel routes survive "leaving a location clears the queue"**, where world flags live |
| 6 | **Meta state** | Queued | What it should hold; where persistent partial progress lives; its shape in a save |
| 7 | **Saving** | Queued | One slot first; export/import timing; what happens to a save on death; slot design |

## Decisions made recently

| Item | Decision |
|---|---|
| Loop opening | Wake with a loud alarm; a large fire is away from the pathways and burns oxygen |
| Impalement | Probably not, to avoid a dark tone |
| Glitch | A nanite swarm inside the player; very weak at first, so only available at a terminal |
| Herensoge | A ship and metaphysical being in this world |
| Check Label | Permanently renames the injector to "Healing Nanites" |
| Hidden resources | Hidden at first; air is revealed once it is clear the fire is burning off the oxygen, and stays visible on later loops |
| Knowledge versus world state | Knowledge carries over; world changes (such as an unlocked door) do not |
| Vent route | Stays after the code is learned |
| Old actions | Kept until the player hides them |
| Tutorial combined action | Wake Up through Disable Alarm (see `first-playable-content.md`) |
| Early persistent actions | Door code, control room computers, bypassing security, over the first couple of loops |
| Combined Action goals | Flexible, absorb new sub-actions, seamless, low maintenance |
| Queue validation | Lenient. Checked only when an action starts |
| Failed action | Removed from the queue, no game time, logged (with a count when repeated), no pause by default |
| Failed action pause | Setting "Auto Pause on Failed Action", proposed default off |
| Front insertion | New action becomes current immediately; the old current keeps its progress and becomes the first queued entry |
| Cancelling | Running action saves progress; a queued entry removes only itself; a stack cancels its last copy |
| Stacking | Display only; the queue stays a flat list |
| Drag-and-drop reordering | Not now; much later goal |
| Adding an action during Wait | Ends the Wait and the action begins |
| Consumption timing | One of an item: on completion. Larger quantities: periodically while the action runs |
| Pickups | Every pickup action picks up exactly one object |
| Action visibility | World state is the source of truth. No button until the world allows it |
| Combined Actions | Wanted, not in M2. Expand at queue time. Components can be included before they are possible, using knowledge |
| Leaving a location | Queue generally cleared |
| Fix to `cancelAction` | Fix now; it must keep other actions' saved progress |
| Food need | Stays as a placeholder |
| Death detection | In `stepGame`; records cause and time |
| Death causes | One shared data list (id, message, priority); needs name a cause; lowest priority number wins ties; placeholders for the numbers |
| Loop end in M1 | A quick popup with the cause and total run time, plus "Start new loop" |
| Inventory | Separate from resources; auto-use by default; priority options later; `replenishResources()`-style function in `stepGame` |
| Wait | Only in an otherwise empty queue; ends by cancel, warning, narrative event or an added action |
| `dangerPause` | One shared function for warnings, narrative events and (optionally) failed actions |
| Low resources in the UI | Should stand out (flashing), with accessibility care |
| Minimum duration | No action goes below one engine step (100 ms) |
| Familiarity numbers | Placeholders accepted; lower floor; floor classes proposed |
| Saving | localStorage, plus manual import/export, one slot first and more later |

## Deferred or parked by you

| Item | Notes |
|---|---|
| **Offline bonus** | Whole game runs faster to compensate for offline time? Decide later. Cheap prep: one global speed multiplier plus a "last saved at" field in saves. |
| **Fast-forward for very long actions** | Possible second exception to the one-speed rule (for example actions that take hours, with a warning). Wait is currently the only exception. |
| **Knowledge gating** | Action unavailable, or available but impractical, when the player lacks the knowledge? Needed before M3. |
| **Off switch for low-resource auto-pause** | Planned setting, to build eventually. |
| **Drag-and-drop queue reordering** | Mostly UI cost. Much later. |
| **Combined Actions** | Designed in outline in `combined-actions.md`. After the action data format conversation. May not be in 1.0. |

## Open items from the opening content

| Item | Notes |
|---|---|
| **Hidden resources** | Whether water and food are hidden too. Whether an event a set time after loop start reveals air and its drain rate. Where the revealed flag is stored (proposed: meta state). |
| **Fire and air** | Whether the fire raises the air drain while it burns, and whether venting oxygen costs the player air. |
| **Focus** | May only unlock the next action. Whether it also gives hints about areas that could progress. |
| **Break Down Door** | Extremely long duration as a hint that it is a bad idea, or something else. |
| **Glitch's strength** | How Glitch recovers, and when it can speak away from a terminal (radio, anywhere). |
| **Herensoge** | How it appears in the opening. |
| **Combined Actions** | How the short "code, control room, fire suppression" one relates to the large tutorial one. Whether 1.0 can do without them. How a combined action unlocks. |
| **Order of the opening** | Focus, Grab Injector and Use Injector. |
| **Hidden actions** | Where hiding is stored, and whether a hidden action can be shown again. |
| **Knowledge-dependent names** | How the data lets a name (such as the injector) change once a label is checked. |

## Open items from the queue conversation

| Item | Notes |
|---|---|
| **Travel routes versus clearing the queue** | A route of several moves would be erased after the first move. Proposal: on a location change, keep entries from the same Combined Action instance as the finished move. Needs the locations conversation. |
| **Running out of items mid-action** | Intended and normal (the plates example). Does it count as a "failed action" for the pause setting? What does the log say? Proposal: neutral, data-authored wording, and it does not trigger the failure pause. |
| **Visibility versus requirements data** | One condition list (world conditions hide the action, item conditions do not) or two separate fields. Part of the action data format conversation. |
| **World flags** | Run state needs a place for flags such as `locker_open`, set by action effects and reset each loop. |
| **Carrying limit** | Total, per item type, or weight. |
| **Hint for impossible queued items** | Optional later UI feature that never blocks queueing. |

## Not yet confirmed

| Item | Current working proposal |
|---|---|
| Starting station layout | Sleeping quarters, corridor, galley, life support room (to be revisited against the burning room opening) |
| Loop summary contents (M3) | Time survived, actions completed, new familiarity levels, locations visited, permanent gains |
| Wait details | Available everywhere, earns no familiarity, every Wait starts at normal speed, ramp table is a placeholder |
| Step size and tick loop | 100 ms steps, integer milliseconds, `requestAnimationFrame` redraw, safety caps |
| Order of one game step | Clock, start next queued action, advance action, Wait timer, drain, replenish, warnings, death |
| Familiarity curve, floors and classes | Decay 0.85 per completion; floor classes 0.05 / 0.30 / 0.60 (all placeholders) |
| Consumption marks | In progress fractions; pay before progress; nothing refunded; progress kept on a stall |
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
- First playable content: started in `first-playable-content.md`; still needs durations, resources, effects and the goal for loop 1
- Early content milestones: what "playable", "fun for 10 minutes", and "full loop" each mean
- Plot (still undecided; the theme is a space station with amnesia after an unknown accident)

## Possible later features mentioned

- Cosmetic in-fiction clock layered on top of real-second durations
- Station map view
- Keybinding customization
- Temperature and power needs
- Item priority options for auto-use
- Multiple save slots
- Drag-and-drop queue reordering
- Combined Action time discount
