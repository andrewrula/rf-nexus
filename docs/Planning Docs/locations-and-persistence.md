# Locations and Persistence

## Locations

- **[Decided]** The game has locations. A "scene" is a location.
- **[Decided]** Almost all actions are **location-sensitive**. A few work anywhere (Wait).
- **[Decided]** Moving is done by **movement actions**: ordinary actions with a duration and a move effect. Travel has no per-loop limit.
- **[Decided]** The loop starts in the fire room. The first proof of concept needs at least two locations.
- **[Proposed]** The earlier wider layout (sleeping quarters, corridor, galley, life support) is to be revisited. **[Decided]** Nothing beyond the tutorial area is determined yet.

## Tutorial area

- **[Decided]** Fire room, a few small vent areas, and the control room. The **hatch** and the **coded door** are ways through, not locations.
- **[Proposed]** Names and movement actions:

| From | Action | To | Needs |
|---|---|---|---|
| Fire Room | Climb into Vent | Vent Entrance | Vent discovered |
| Vent Entrance | Climb Out | Fire Room | Nothing |
| Vent Entrance | Crawl Deeper | Vent 2 | Nothing |
| Vent 2 | Crawl Back | Vent Entrance | Nothing |
| Vent 2 | Drop Through Hatch | Control Room | One way |
| Fire Room or Control Room | Go Through Door | The other | Door unlocked |

- **[Decided]** The vent is revealed after some exploring of the fire room. Once found, it **stays known across loops**.
- **[Decided]** The hatch is **one way**: it closes after you drop through.
- **[Decided]** Entering the door code unlocks the door for the rest of the loop. The door **closes itself after each passage** (explained in narrative text), so the two rooms never share air.
- **[Decided]** A dead end where the only option is to die is acceptable. It teaches what to avoid.
- **[Proposed]** The terminal that gives the code can never be blocked.
- **[Decided]** Basic food and water supplies go in the control room. **[Open]** What they are.

## Locations and air zones

- **[Decided]** A **location** is where you are. An **air zone** is the air you breathe. Each location names its zone.
- **[Decided]** The fire room and vents share one zone. The control room is another.
- **[Proposed]** A zone tracks its air amount, whether it is burning and whether its recycler is on.
- **[Decided]** Air and other events **keep updating in places the player is not in**.
- **[Proposed]** Facts such as "door unlocked" are loop-wide flags, not owned by one room.

## Items in locations

- **[Decided]** Each location keeps a **stock count per item**. It starts from data, pickups take from it, and machines add to it up to a cap. It resets each loop.
- **[Decided]** Per-loop limits remain for things such as unlocking or detonating.
- See `inventory-and-items.md`.

## Map knowledge

- **[Proposed]** A location is learned on first entry and a connection when first discovered, including whether it is one way. A map view can be built from this later.

## What resets, what persists

- **[Decided]** Everything in a loop resets by default. The player starts from the same fixed template each loop, with nothing.
- **[Decided]** Each action declares when its partial progress clears: **immediate** (on cancel), **room** (on leaving the location), **loop** (when the loop ends) or **never**. **[Proposed]** default `loop`.
  - `never` progress survives leaving and the loop ending, for example searching the library over several loops. It also covers once-ever actions.
- **[Decided]** The first couple of loops include several `never` actions that teach the player how things are done: learning the control room door code, learning to use the control room computers, and bypassing their security.
- **[Decided]** The exception to "world changes do not carry over" is **absorbed nanites**. The nanites Glitch absorbs at a terminal no longer exist in the world on later loops, so some world-state changes persist (see `familiarity-and-knowledge.md`).
- **[Decided]** This is a **general mechanism**. Some of the nanites are causing problems elsewhere on the station, so absorbing them (and so removing them from later loops) makes things in those areas work differently, generally better. This is one way the game opens up more to the player.
- **[Decided]** Each one is stored as a **data flag** in meta state (for example `hasNaniteUpgrade1`). When a loop starts, the game checks which flags are present or absent to decide what changes the new world needs.
- **[Decided]** The list of these flags lives in **meta state**.
- **[Open]** Exact flag names and how they are applied when a new loop's world is built.
- **[Decided]** Some areas have no air (see `survival.md`). Most stable locations have an air recycler.
- **[Decided]** Completed actions carry over the **knowledge** gained, but **not changes to the world state**, including repairs and items. Example: the player remembers the door code, but the door is locked again at the start of every loop.
- **[Decided]** The vent route stays available after the player knows the code. It is a simple pathway for now and can get more actions later.
- **[Decided]** Leaving a location clears the queue.
- **[Decided]** The game warns before leaving would discard `room` progress, with a "don't ask again" checkbox (also in settings).
- **[Decided]** Primed (auto-cancelled) actions with `room` progress disappear when the player leaves the location.
- **[Open]** Where `never` progress is stored. The run state's `partialProgress` resets each loop, so it needs a home in meta state. Part of the meta state conversation.
- **[Decided]** Actions are kept until the player chooses to **hide** them. The game does not take options away until it is obvious they are not useful (no need to break down a door once you have the key).
- **[Decided]** A hidden action stays hidden. Hidden actions are listed in a **"Hidden Actions" section** that starts minimized and can be expanded with a click. Each action has an **unhide** option that lets it rejoin the other actions.
- **[Open]** Where hidden actions are remembered. Since they stay hidden, it is probably meta state or settings.
- **[Decided]** Some actions are **one-time** and go away by design once done (Check Label, Look Around). This is different from hiding, which is the player's choice. See `first-playable-content.md`.
- **[Decided]** "One-time" means once ever. Many other actions have a **per-loop limit**; travel does not.

## State is split into three kinds

- **[Decided]** **Run state** resets every loop: current location, resources, **inventory**, item cooldowns, queue, progress that is not `never`, world flags, active effects, the pause and warning flags, the death record, loop counters. See `state.md` for the fields that exist in code today.
- **[Decided]** **Meta state** survives loops: familiarity, knowledge, `never` progress. See `familiarity-and-knowledge.md`.
- **[Proposed]** **Settings** are a third kind, separate from both. They do not reset with loops and are not progression. Settings so far:
  - low-resource auto-pause (on by default)
  - leave-location discard warning (on by default)
  - show familiarity information in tooltips (shown for now; default decided later)
  - failure pause: none, all, or important only (default)
  - item priorities: High, Mid, Low or None
- **[Proposed]** Meta state changes live during a loop (for example, familiarity updates the moment an action completes), and it is saved regularly, not only at loop end.

## Changing the starting conditions

- **[Decided]** Loop conditions change only through **specific narrative moments**. There is no generic "start with more stuff" system. See `familiarity-and-knowledge.md`.
