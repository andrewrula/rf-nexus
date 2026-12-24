# Locations and Persistence

## Locations

- **[Decided]** The game has locations. A "scene" is a location.
- **[Decided]** Almost all actions are **location-sensitive**: they can be done only in their location. A few work anywhere (Wait is the clear example).
- **[Decided]** Moving between locations is done by specific **movement actions**. Movement is an ordinary action with a duration, so time still passes only through actions.
- **[Proposed]** Each action definition declares where it can be done. The UI shows only the actions available in the current location.
- **[Decided]** The loop starts in a burning room (see `first-playable-content.md`).
- **[Decided]** Places now mentioned: the room where the player wakes, a control room (sealed off from the fire area, behind a coded door, with a terminal that holds the door code), a vent route to the control room, and a boss's desk (location not given).
- **[Proposed]** Earlier station layout (not confirmed, and to be revisited against the burning room opening):
  - **Sleeping quarters**, where the character wakes with no memory (is this the burning room?)
  - **Corridor**, a hub connecting the rest
  - **Galley**, for food and water
  - **Life support room**, tied to the air supply
- **[Decided]** The first playable proof of concept needs at least two locations joined by a movement action.
- **[Decided]** The **tutorial area** has the burning room, the control room, and a **few small areas in the vents** to navigate through.
- **[Decided]** All of these rooms have air at the start. Only the **control room** has a consistent air supply before the fire goes out.
- **[Decided]** The room the player wakes in **is** the burning room (the fire room).
- **[Decided, for now]** The small vent areas are **joined to the fire room** and **share its air**.
- **[Decided, for now]** The player goes through a **hatch** to reach the control room. This marks that they are switching air supplies.
- **[Open]** Names for the rooms, and how the vent areas connect. Whether the hatch and the coded door are the same way into the control room.
- **[Open]** The detailed location and movement design (how locations connect, what a map needs). Queued as a design conversation. See `open-questions.md`.
- **[Decided]** The layout beyond the tutorial area is **not determined yet**. The tutorial area is designed first, and the rest of the station comes after.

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
- **[Decided]** Each room has its own air supply, and some areas have none (see `survival.md`). Most stable locations have an air recycler.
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
