# Open Questions and Parking Lot

Suggested GitHub treatment: one issue per item, labeled `decision` (and `later` where noted), in a "Later" milestone. The five original items already exist as issues #18 to #22. New items are in `tickets/later-b.json`.

## Queue of design conversations

These are the planned design sessions, roughly in the order to hold them.

| # | Conversation | Status | What it needs to settle |
|---|---|---|---|
| 1 | **Queue validation and prerequisites** | **Done.** See `queue.md` and `combined-actions.md` | Lenient validation, failure handling, front insertion, cancelling, stacking, consumption timing, Wait interaction |
| 2 | **UI tick loop and compatibility** | **Done.** See `time-and-actions.md` (Tick loop) | Frame and step caps, tab-hidden pause, mid-batch pauses, slow devices, progress bar smoothing, low-resource highlight, code layout, Electron later |
| 3 | **Inventory and auto-use** | **Done.** See `inventory-and-items.md` | Auto-use trigger, cooldown, manual use, priorities, item caps, how items are gained, what the player sees |
| 4 | **Action data format** | **Done.** See `action-data-format.md` | Location, progress clearing, limits, speed factors, visibility, requirements, consumption, effects, active effects, failure and stall text |
| 5 | **Locations and movement** | **Next.** Start with the tutorial area; the rest of the station is not determined yet | Layout, connections, the two proof-of-concept locations, how movement actions are defined, what a map needs, **how travel routes survive "leaving a location clears the queue"**, items left on the ground, moving large objects by vehicle |
| 6 | **Meta state** | Queued | What it should hold; where progress that is never cleared lives; knowledge; its shape in a save |
| 7 | **Saving** | Queued | One slot first; export/import timing; what happens to a save on death; slot design |
| 8 | **Resource needs** | Wanted soon. Behavior and reveal are covered in one discussion | How water, food and air differ from each other: drain, replenishing, warnings, hiding and reveal, and how each ties to rooms or the player |
| 9 | **Resource bar design** | Queued, after 8 | Colours and highlighting for full, low and empty; showing "has items to replenish" versus "the bar is all you have left" (as in Terraformental); whether a low resource also gets a text label; how the pulse and the item-use cue fit; the time-to-running-out tooltip; how a hidden resource is revealed |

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
| Personal air refill | Automatic, from room air, at a rate to be set; a full bar lasts about a minute at base |
| Persistent world changes | A general mechanism: absorbing nanites removes them from later loops and changes areas, generally for the better |
| Absorb Nanites | A normal action with effects; each absorption is a meta-state flag (for example `hasNaniteUpgrade1`) checked when a loop starts |
| Suit | Only raises the personal air maximum; it does not give the room air |
| Recyclers | Damaged or disabled ones can be turned on by actions, each handled individually by narrative situation |
| Need urgency | Air is the most urgent; food is the least urgent and least accessible |
| Water and food | Tie to resources in the inventory, not to rooms |
| Time to running out | A hover readout on any resource, including items used automatically |
| Knowledge flags | The list lives in meta state |
| Station layout | Not determined beyond the tutorial area; tutorial area first |
| Tutorial area | The burning room, the control room and a few small vent areas. All have air at the start; only the control room has a consistent supply before the fire goes out |
| Wake-up room | The burning room. The vents are joined to it and share its air, for now |
| Hatch | The player goes through a hatch to the control room, marking a switch of air supply |
| Control room air | A working recycler that outpaces the drain |
| Recovering the fire room's air | An action in the control room re-enables the fire room's recycler |
| Air warning | Triggers off the personal stockpile, uses the existing auto-pause; color, log and pause at about the same time; extra caution in the tutorial |
| Terminal actions | Many; some give knowledge, a text hint, or a world change |
| One-time actions | Once ever |
| Injector | Not an inventory item; narrative only. Check Label first is optional |
| Second-loop action | A player-chosen action that writes a text log explaining the loop |
| Knowledge versus world state | Knowledge carries over; world changes, repairs and items do not |
| Vent route | Stays after the code is learned |
| Old actions | Kept until the player hides them |
| Tutorial combined action | Wake Up through Disable Alarm (see `first-playable-content.md`) |
| Early persistent actions | Door code, control room computers, bypassing security, over the first couple of loops |
| Combined Action goals | Flexible, absorb new sub-actions, seamless, low maintenance |
| Queue validation | Lenient. Checked only when an action starts |
| Failed action | Removed from the queue, no game time; logged only if the action has failure text |
| Failed action pause | Three settings: none, all, or important only (default) |
| Front insertion | New action becomes current immediately; the old current becomes the first queued entry |
| Cancelling | Running action saves progress unless its rule is immediate; a queued entry removes only itself; a stack cancels its last copy |
| Stacking | Display only; the queue stays a flat list |
| Drag-and-drop reordering | Not now; much later goal |
| Adding an action during Wait | Ends the Wait and the action begins |
| Consumption | Item, total amount and number of payments; one payment means on completion |
| Running out mid-action | The action stops and keeps progress; optional stall text; pauses only as the failure pause setting allows |
| Pickups and outputs | One object per pickup; avoid multiple outputs from one action |
| Item cap | 5 of each item, no weight, no multi-use items |
| Auto-use | When the full refill fits; can save the player on the step they would hit zero |
| Item cooldown | About 5 seconds; nothing bypasses it |
| Manual use | Double-click; fills to the maximum and wastes the rest; nothing happens when full |
| Item priority | High, Mid, Low or None |
| Action visibility and requirements | Separate. World state, knowledge, items and completion counts can all be conditions |
| Missing knowledge | Locks the action |
| Impractical actions | A speed factor, stacking multiplicatively with familiarity |
| Progress clearing | Immediate, room, loop or never |
| Per-loop limits | Many actions are limited per loop; travel is not |
| Active effects | Run without player action and keep running after the player leaves |
| Randomness | None |
| Familiarity display | Shown for now, behind a setting; default decided later |
| Combined Actions | Wanted, not in M2. Expand at queue time |
| Leaving a location | Queue generally cleared |
| Food need | Stays as a placeholder; drain is 0 for now |
| Death detection | In `stepGame`; records cause and time |
| Death causes | One shared data list (id, message, priority); lowest priority number wins ties |
| Loop end in M1 | A quick popup with the cause and total run time, plus "Start new loop" |
| Wait | Only in an otherwise empty queue; ends by cancel, warning, narrative event or an added action |
| `dangerPause` | One shared function for warnings, narrative events and failed actions |
| Low resources in the UI | Slow pulse by default; steady, thicker-bordered highlight for reduced motion |
| Tab auto-pause | When the tab is hidden, not when the window loses focus. Stays paused on return |
| Tick loop | 100 ms cap per redraw (try 250 if stuttery), at most 50 steps, leftover discarded on pause or death, slow devices run slower |
| Minimum duration | No action goes below one engine step (100 ms) |
| Saving | localStorage, plus manual import/export, one slot first and more later |

## Deferred or parked by you

| Item | Notes |
|---|---|
| **Offline bonus** | Whole game runs faster to compensate for offline time? Decide later. Cheap prep: one global speed multiplier plus a "last saved at" field in saves. |
| **Fast-forward for very long actions** | Possible second exception to the one-speed rule. Wait is currently the only exception. |
| **Off switch for low-resource auto-pause** | Planned setting, to build eventually. |
| **Drag-and-drop queue reordering** | Mostly UI cost. Much later. |
| **Combined Actions** | Designed in outline in `combined-actions.md`. May not be in 1.0. |
| **Moving large objects** | Load onto or into a vehicle, travel in it, unload elsewhere. |

## Open items from the opening content

| Item | Notes |
|---|---|
| **Hidden resources** | What reveals water and food (current guess: shortly after the tutorial rooms end). Where the revealed flags are stored (proposed: meta state). The reveal time is a placeholder. |
| **Air bar caution color** | Whether the bar shows a caution color while the drain is atypical. |
| **Low-resource text label** | Parked for the resource bar design conversation. |
| **Focus** | May only unlock the next action. The hint list and how hints are chosen. |
| **Break Down Door** | Extremely long duration or a speed factor as a hint that it is a bad idea, or something else. |
| **Glitch upgrades** | Whether upgrades are knowledge entries or their own meta-state structure. What the first upgrades are. Whether Glitch can ever speak away from a terminal. |
| **Persistent world changes** | Exact flag names and how the flags are applied when each loop's world is built. |
| **Hatch and door** | Whether the hatch is the same way into the control room as the coded door, or the end of the vent route. |
| **Recycler step** | Whether re-enabling the fire room's recycler is part of the tutorial combined action or separate. |
| **Air numbers** | Recycler refill rate and personal stockpile refill rate (both placeholders), and per-location air and recycler state. |
| **Combined Actions** | How the short "code, control room, fire suppression" one relates to the large tutorial one. Whether 1.0 can do without them. How one unlocks. |
| **Hidden actions** | Where hiding is stored (probably meta state or settings). |
| **Knowledge-dependent names** | The field format for text that changes with knowledge and flags. |

## Other open items

| Item | Notes |
|---|---|
| **Travel routes versus clearing the queue** | A route of several moves would be erased after the first move. Proposal: keep entries from the same Combined Action instance as the finished move. Needs the locations conversation. |
| **Hint for impossible queued items** | Optional later UI feature that never blocks queueing. |
| **Time while idle** | The docs say time passes only while an action runs, but the code and M1 tickets advance time and drain while idle. |

## Not yet confirmed

| Item | Current working proposal |
|---|---|
| Starting station layout | Sleeping quarters, corridor, galley, life support room (to be revisited against the burning room opening) |
| Loop summary contents (M3) | Time survived, actions completed, new familiarity levels, locations visited, permanent gains |
| Wait details | Available everywhere, earns no familiarity, every Wait starts at normal speed, ramp table is a placeholder |
| Order of one game step | Clock, start next queued action, advance action, Wait timer, active effects, drain, replenish, warnings, death |
| Familiarity curve, floors and classes | Decay 0.85 per completion; floor classes 0.05 / 0.30 / 0.60 (all placeholders) |
| Consumption marks | Equal payments, pay before progress, nothing refunded |
| Does health exist? | Parked for later along with temperature and power |
| Danger pause details | Records a reason, ends Wait, logs an optional message, first reason wins |
| Save safety | Backup of the previous save, readable check on load, delete with confirmation |
| Tech details | Plain JavaScript with ES modules, GitHub Pages for playtests |

## Design docs still to write

- Locations and movement (detailed)
- Loop and meta-progression model (detailed)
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
- Multiple save slots
- Drag-and-drop queue reordering
- Combined Action time discount
