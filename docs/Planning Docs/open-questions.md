# Open Questions and Parking Lot

Suggested GitHub treatment: one issue per item, labeled `decision` (and `later` where noted), in a "Later" milestone. The five original items already exist as issues #18 to #22. New items are in `tickets/later-b.json`.

## Queue of design conversations

These are the planned design sessions, roughly in the order to hold them.

| # | Conversation | Status | What it needs to settle |
|---|---|---|---|
| 1 | **Queue validation and prerequisites** | **Done.** See `queue.md` and `combined-actions.md` | Lenient validation, failure handling, front insertion, cancelling, stacking, consumption timing, Wait interaction |
| 2 | **UI tick loop and compatibility** | **Done.** See `time-and-actions.md` (Tick loop) | Frame and step caps, tab-hidden pause, mid-batch pauses, slow devices, progress bar smoothing, low-resource highlight, code layout, Electron later |
| 3 | **Inventory and auto-use** | Queued | Auto-use trigger; replenish before the death check; multi-use items; how items are gained; how the carrying limit is defined (total, per item, weight); what the player sees |
| 4 | **Action data format** | Queued, now bigger | What an action can declare: location, persistence, familiarity group and floor class, visibility, start requirements, consumption (on completion or spread over progress, number of payments), production, effect types (restore, move, learn, add item, set world flag, unlock another action, rename), failure and stall text, text variants. Also Combined Action components with `includeIf` |
| 5 | **Locations and movement** | Queued. Start with the tutorial area; the rest of the station is not determined yet | Layout, connections, the two proof-of-concept locations, how movement actions are defined, what a map needs, **how travel routes survive "leaving a location clears the queue"**, where world flags live |
| 6 | **Meta state** | Queued | What it should hold; where persistent partial progress lives; its shape in a save |
| 7 | **Saving** | Queued | One slot first; export/import timing; what happens to a save on death; slot design |
| 8 | **Resource needs** | Wanted soon. Behavior and reveal are covered in one discussion | How water, food and air differ from each other: drain, replenishing, warnings, hiding and reveal, and how each ties to rooms or the player |
| 9 | **Resource bar design** | Queued, after 3 and 8 (it depends on how items and needs work) | Colours and highlighting for full, low and empty; showing "has items to replenish" versus "the bar is all you have left" (as in Terraformental); whether a low resource also gets a text label; how the pulse fits; the time-to-running-out tooltip; how a hidden resource is revealed |

## Decisions made recently

| Item | Decision |
|---|---|
| Loop opening | Wake with a loud alarm; a large fire is away from the pathways and burns oxygen |
| Impalement | Probably not, to avoid a dark tone |
| Glitch | A nanite swarm inside the player; very weak at first, so only available at a terminal |
| Herensoge | A ship and metaphysical being in this world. Its role will be worked out much later |
| Hidden resources | All resources (air, water, food) are hidden at first. Air is revealed a set time after loop start and stays visible on later loops |
| Fire and air | The fire makes the air drain much faster; putting it out restores the basic rate |
| Venting | Removes the oxygen from the fire room, which puts out the fire. The control room is sealed. An air recycler refills the room gradually |
| Door code | Found in the control room terminal; persistent |
| Grab Injector | Deprecated; the injector starts in the player's hand |
| Check Label | Permanently renames the injector to "Healing Nanites", then goes away. Look Around is a one-time action |
| Focus | After Use Injector; gives hints based on what the player has not done yet |
| Hiding actions | A minimized "Hidden Actions" section; each action can be unhidden |
| Glitch upgrades | Glitch absorbs nanites and functions at terminals; a major progression that unlocks areas. Upgrades persist, and the absorbed nanites are gone from the world on later loops |
| Air | Two layers: room air, used first, and a very small personal stockpile (holding your breath). A suit could expand it later |
| Rooms and air | Each room has its own air supply; some areas have none; stable locations have an air recycler |
| No air at all | The player dies when both room air and personal air are gone |
| Personal air refill | Refills from the room's air at a rate to be set; a full bar lasts about a minute at base |
| Persistent world changes | A general mechanism: absorbing nanites removes them from later loops and changes areas, generally for the better |
| Absorb Nanites | A normal action with effects; each absorption is a meta-state flag (for example `hasNaniteUpgrade1`) checked when a loop starts |
| Suit | Only raises the personal air maximum; it does not give the room air |
| Recyclers | Damaged or disabled ones can be turned on by actions, each handled individually by narrative situation |
| Need urgency | Air is the most urgent; food is the least urgent and least accessible |
| Water and food | Tie to resources in the inventory, not to rooms |
| Time to running out | A readout based on current supplies |
| Knowledge flags | The list lives in meta state |
| Station layout | Not determined beyond the tutorial area; tutorial area first |
| Tutorial area | The burning room, the control room and a few small vent areas. All have air at the start; only the control room has a consistent supply before the fire goes out |
| Time-to-running-out readout | Includes items used automatically; available on any resource as a hover tooltip |
| Wake-up room | The burning room. The vents are joined to it and share its air, for now |
| Hatch | The player goes through a hatch to the control room, marking a switch of air supply |
| Control room air | A working recycler that outpaces the drain |
| Recovering the fire room's air | An action in the control room re-enables the fire room's recycler, so the air recovers gradually |
| Personal air refill | Automatic, drawn in from room air |
| Air warning | Triggers off the personal stockpile, uses the existing auto-pause; color, log and pause at about the same time; extra caution in the tutorial |
| Terminal actions | Many; some give knowledge, a text hint, or a world change |
| One-time actions | Once ever |
| Injector | Not an inventory item; narrative only. Check Label first is optional |
| Second-loop action | A player-chosen action that writes a text log explaining the loop |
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
| Low resources in the UI | Slow pulse by default; a steady, thicker-bordered highlight when the player asks for reduced motion. A text label is undecided (see resource bar design) |
| Tab auto-pause | When the tab is **hidden**, not when the window loses focus. Stays paused on return |
| Tick loop caps | Real time per redraw capped at 100 ms (try 250 if stuttery); at most 50 steps per redraw; excess time thrown away |
| Pause or death mid-batch | Stop at once and discard the leftover time |
| Unpausing | Timing starts fresh, so no paused time is counted |
| Slow devices | The game runs slower rather than catching up |
| Progress bar smoothing | A CSS glide, ticketed at the end of the M1 UI work |
| Tick loop code layout | Browser-free calculations in `src/ui/tick.js` (tested), a thin browser file `src/ui/loop.js` |
| Electron and Steam | Nothing special now; check at M6 |
| Food drain | 0 for now, because nothing can restore food yet |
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
| **Hidden resources** | What reveals water and food (current guess: shortly after the tutorial rooms end). Where the revealed flags are stored (proposed: meta state). The reveal time is a placeholder. |
| **Air bar caution color** | Whether the bar shows a caution color while the drain is atypical. |
| **Low-resource text label** | Whether a low resource also shows a text label such as LOW, in addition to the pulse and the thicker border. Parked for the resource bar design conversation. |
| **Focus** | May only unlock the next action. The hint list and how hints are chosen. |
| **Break Down Door** | Extremely long duration as a hint that it is a bad idea, or something else. |
| **Glitch upgrades** | Whether upgrades are knowledge entries or their own meta-state structure. What the first upgrades are. Whether Glitch can ever speak away from a terminal. |
| **Persistent world changes** | Exact flag names and how the flags are applied when each loop's world is built. |
| **Hatch and door** | Whether the hatch is the same way into the control room as the coded door, or the end of the vent route. |
| **Recycler step** | Whether re-enabling the fire room's recycler is a step inside the tutorial combined action (near Close Vents), or a separate action. |
| **Air numbers** | Recycler refill rate and personal stockpile refill rate (both placeholders), and per-location air and recycler state in the run state. |
| **Combined Actions** | How the short "code, control room, fire suppression" one relates to the large tutorial one. Whether 1.0 can do without them. How a combined action unlocks. Options A, B and C are in `combined-actions.md`. |
| **Hidden actions** | Where hiding is stored (probably meta state or settings). |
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
| Step size and tick loop | Decided. See `time-and-actions.md` |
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
