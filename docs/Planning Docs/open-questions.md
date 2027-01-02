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
| 5 | **Locations and movement** | **Done.** See `locations-and-persistence.md` | Layout, connections, the two proof-of-concept locations, how movement actions are defined, what a map needs, **how travel routes survive "leaving a location clears the queue"**, items left on the ground, moving large objects by vehicle |
| 6 | **Meta state** | **Done.** See `familiarity-and-knowledge.md` | What it should hold; where progress that is never cleared lives; knowledge; its shape in a save |
| 7 | **Saving** | **Done.** See `loops-screens-and-saving.md` | Profiles, autosave and manual saves, death, export/import, versioning |
| 8 | **Resource needs** | **Done.** See `survival.md` | Air, water and food; drain, replenishing, warnings, hiding and reveal |
| 9 | **Resource bar design** **Done.** See `ui-design.md` | Exact colors and highlighting, text labels, tooltip layout, how a reveal looks, how the pulse and item-use cue fit |
| 10 | **Large Objects and Systems** | **Next** | Standard air and water recyclers, damage, upgrades, power use, waiting-item caps, vehicles |
| 11 | **Power** | Queued, later | Generation, systems, moving power, batteries, vehicles |

## Decisions made recently

| Item | Decision |
|---|---|
| Loop opening | Wake with a loud alarm; a large fire is away from the pathways and burns oxygen |
| Impalement | Probably not, to avoid a dark tone |
| Glitch | A nanite swarm inside the player; very weak at first, so only available at a terminal |
| Herensoge | A ship and metaphysical being in this world. Its role will be worked out much later |
| Hidden resources | Hidden needs do not drain. Revealed each loop: air shortly after start, water in the control room, food on the walk out of the tutorial |
| Fire and air | The fire makes the air drain much faster; putting it out restores the basic rate |
| Venting | Removes the oxygen from the fire room, which puts out the fire. The control room is sealed. An air recycler refills the room gradually |
| Door code | Found in the control room terminal; persistent |
| Grab Injector | Deprecated; the injector starts in the player's hand |
| Check Label | Permanently renames the injector to "Healing Nanites", then goes away. Look Around is a one-time action |
| Focus | After Use Injector; gives hints based on what the player has not done yet |
| Hiding actions | A minimized "Hidden Actions" section; each action can be unhidden |
| Glitch upgrades | Glitch absorbs nanites and functions at terminals; a major progression that unlocks areas. Upgrades persist, and the absorbed nanites are gone from the world on later loops |
| Air | Two layers: personal air always drains and room air resupplies it; a very small personal stockpile (holding your breath). A suit could expand it later |
| Rooms and air | Each room has its own air supply; some areas have none; stable locations have an air recycler |
| No air at all | The player dies when both room air and personal air are gone |
| Personal air refill | Automatic, from room air, at a rate to be set; a full bar lasts about a minute at base |
| Persistent world changes | A general mechanism: absorbing nanites removes them from later loops and changes areas, generally for the better |
| Absorb Nanites | A normal action with effects; each absorption is a descriptively named knowledge key |
| Suit | Only raises the personal air maximum; it does not give the room air |
| Recyclers | Damaged or disabled ones can be turned on by actions, each handled individually by narrative situation |
| Need urgency | Air is the most urgent; food is the least urgent and least accessible |
| Water and food | Tie to resources in the inventory, not to rooms |
| Time to running out | A hover readout on any resource, including items used automatically |
| Knowledge | Key: true/false pairs in meta state, including upgrades |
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
| Second-loop action | Offered from loop 2 until done |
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
| Progress clearing | Immediate, room, loop or neverReset |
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
| Low resources in the UI | Slow pulse. Accessibility versions are deferred |
| Tab auto-pause | When the tab is hidden, not when the window loses focus. Stays paused on return |
| Tick loop | 100 ms cap per redraw (try 250 if stuttery), at most 50 steps, leftover discarded on pause or death, slow devices run slower |
| Minimum duration | No action goes below one engine step (100 ms) |
| Saving | localStorage, unlimited profiles, export/import from the start |
| Autosave | Location change, flagged events, death, new loop. Not on tab close |
| Manual saves | Up to 20 per profile; the player picks which to overwrite |
| Loading | Newest save; starts paused; Wait cancelled |
| Save versions | Major ends the loop, minor converts it, hotfix changes nothing; meta progress is always kept |
| Death window | Can be closed and reopened |

| Idle time | No time passes and nothing drains while idle |
| Warning levels | One per need. One auto-pause switch for all resources; story dangers not bypassable |
| Room air | A quantity with generation and drain; linked rooms share zones |
| Refill size rule | No item refills more than maximum minus threshold |
| Maximums | Can grow through in-loop upgrades |
| Recycler step | A control room terminal action |
| Later resources | Power (core system), temperature, mental resources |

## Deferred or parked by you

| Item | Notes |
|---|---|
| **Offline bonus** | Bank offline time and spend it as a speed multiplier. Not a priority. Saves carry a timestamp. |
| **Significant flagged events** | Which events trigger an autosave. |
| **Bug reporting** | How a report is sent. Discuss once there is something to report on. |
| **Story archive saves** | Possible backups before major story changes. |
| **Journal or stats page** | Low priority. |
| **Storage space** | Revisit only if more than about 10 profiles becomes realistic. |
| **Fast-forward for very long actions** | Possible second exception to the one-speed rule. Wait is currently the only exception. |
| **Off switch for low-resource auto-pause** | Planned setting, to build eventually. |
| **Low-resource highlight accessibility** | Steady highlight for reduced motion, and not relying on colour alone. Revisit when the UI is closer to a testable product. |
| **Drag-and-drop queue reordering** | Mostly UI cost. Much later. |
| **Combined Actions** | Designed in outline in `combined-actions.md`. May not be in 1.0. |
| **Moving large objects** | Load onto or into a vehicle, travel in it, unload elsewhere. |
| **Future-loop unlocks** | Decide in a content milestones conversation, alongside building out the whole tutorial area, then a plaintext-to-format pass. |
| **Library / glacial world** | "Going to the library mentally or to glacial-world with resources paused". Discuss after a couple of acts of narrative. |

## Open items from the opening content

| Item | Notes |
|---|---|
| **Air bar caution color** | Whether the bar shows a caution color while the drain is atypical. |
| **Low-resource text label** | Parked for the resource bar design conversation. |
| **Focus** | May only unlock the next action. The hint list and how hints are chosen. |
| **Break Down Door** | Duration. The player is warned off by the door check first. |
| **Glitch upgrades** | What the first upgrades are. Whether Glitch can ever speak away from a terminal. |
| **Air numbers** | Recycler refill rate and personal stockpile refill rate (both placeholders), and per-location air and recycler state. |
| **Combined Actions** | How the short "code, control room, fire suppression" one relates to the large tutorial one. Whether 1.0 can do without them. How one unlocks. |
| **Knowledge-dependent names** | The field format for text that changes with knowledge and flags. |

## Other open items

| Item | Notes |
|---|---|
| **Hint for impossible queued items** | Optional later UI feature that never blocks queueing. |
| **Free Drink Water** | Whether the free action stays once water bottles exist. |

## Not yet confirmed

| Item | Current working proposal |
|---|---|
| Starting station layout | Sleeping quarters, corridor, galley, life support room (to be revisited against the burning room opening) |
| Loop summary contents (M3) | Time survived, actions completed, new familiarity levels, locations visited, permanent gains |
| Wait details | Available everywhere, earns no familiarity, every Wait starts at normal speed, ramp table is a placeholder |
| Order of one game step | Clock, start next queued action, advance action, Wait timer, active effects, drain, replenish, warnings, death |
| Familiarity curve, floors and classes | Decay 0.85 per completion; floor classes 0.05 / 0.30 / 0.60 (all placeholders) |
| Consumption marks | Equal payments, pay before progress, nothing refunded |
| Does health exist? | Later; needs only keep you alive for now |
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
- Drag-and-drop queue reordering
- Combined Action time discount

## Open items from UI design

| Item | Notes |
|---|---|
| **Low text label and accessibility** | Parked. |
