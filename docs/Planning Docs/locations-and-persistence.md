# Locations and Persistence

## Locations

- **[Decided]** The game has locations. A "scene" is a location.
- **[Decided]** Almost all actions are **location-sensitive**: they can be done only in their location. A few work anywhere (Wait is the clear example).
- **[Decided]** Moving between locations is done by specific **movement actions**. Movement is an ordinary action with a duration, so time still passes only through actions.
- **[Proposed]** Each action definition declares where it can be done. The UI shows only the actions available in the current location.
- **[Decided]** The loop starts in a burning room (see `first-playable-content.md`).
- **[Decided]** Places now mentioned: the fire room where the player wakes, the vents, a control room, and a boss's desk (location not given).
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
- **[Decided]** The hatch and the coded door are **ways through**, not locations.
- **[Decided]** A "Climb into Vent" action, revealed after some exploring of the fire room, moves the player to the vent entrance. The discovery sticks across loops.
- **[Decided]** The hatch is **one-way**: it closes after the player drops into the control room, so the room must be used until the coded door reunites the spaces.
- **[Decided]** The coded door **closes itself** after each passage (explained in the text).
- **[Decided]** Being stuck where the only option is to die is acceptable. It teaches what to avoid next loop.
- **[Decided]** Basic food and water supplies will go in the control room later.
- **[Decided]** Narratively linked rooms usually share air. A location can also show the air of an adjoining zone (the control room shows the fire room). See `survival.md`.
- **[Decided]** Locations are separate from **air zones**. The fire room and vents share one zone; the control room is another. Air and other events keep updating where the player is not.
- **[Open]** Names for the rooms.
- **[Proposed]** The station map is built from knowledge of known locations and connections.
- **[Decided]** The layout beyond the tutorial area is **not determined yet**. The tutorial area is designed first, and the rest of the station comes after.

## What resets, what persists

- **[Decided]** Everything in a loop resets by default. The player starts each loop with nothing, from the same template, adjusted only by what meta state says (and by narrative moments).
- **[Decided]** Each action declares when its partial progress clears: **immediate** (on cancel), **room** (on leaving the location), **loop** (when the loop ends) or **neverReset**. **[Proposed]** default `loop`.
  - `neverReset` progress survives leaving and the loop ending, for example searching the library over several loops. It is written directly to meta state. An action still running when a loop ends must have its progress saved.
- **[Decided]** The first couple of loops include several `neverReset` actions that teach the player how things are done: learning the control room door code, learning to use the control room computers, and bypassing their security.
- **[Decided]** The exception to "world changes do not carry over" is **absorbed nanites**. The nanites Glitch absorbs at a terminal no longer exist in the world on later loops, so some world-state changes persist (see `familiarity-and-knowledge.md`).
- **[Decided]** This is a **general mechanism**. Some of the nanites are causing problems elsewhere on the station, so absorbing them (and so removing them from later loops) makes things in those areas work differently, generally better. This is one way the game opens up more to the player.
- **[Decided]** Each one is stored as a knowledge key with a descriptive name. When a loop starts, knowledge is checked to decide what changes the new world needs.
- **[Decided]** Each upgrade's data lists the world changes to apply at loop start.
- **[Decided]** Each room has its own air supply, and some areas have none (see `survival.md`). Most stable locations have an air recycler.
- **[Decided]** Completed actions carry over the **knowledge** gained, but **not changes to the world state**, including repairs and items. Example: the player remembers the door code, but the door is locked again at the start of every loop.
- **[Decided]** The vent route stays available after the player knows the code. It is a simple pathway for now and can get more actions later.
- **[Decided]** Leaving a location clears the queue.
- **[Decided]** The game warns before leaving would discard `room` progress, with a "don't ask again" checkbox (also in settings).
- **[Decided]** Primed (auto-cancelled) actions with `room` progress disappear when the player leaves the location.
- **[Decided]** Actions are kept until the player chooses to **hide** them. The game does not take options away until it is obvious they are not useful (no need to break down a door once you have the key).
- **[Decided]** A hidden action stays hidden. Hidden actions are listed in a **"Hidden Actions" section** that starts minimized and can be expanded with a click. Each action has an **unhide** option that lets it rejoin the other actions.
- **[Decided]** Hidden actions are stored in meta state. A new loop does not unhide them; a new save starts with none hidden.
- **[Decided]** Some actions are **one-time** and go away by design once done (Check Label, Look Around). This is different from hiding, which is the player's choice. See `first-playable-content.md`.
- **[Decided]** "One-time" means once ever. Many other actions have a **per-loop limit**; travel does not.

## State is split into three kinds

- **[Decided]** **Run state** resets every loop: current location, resources, **inventory**, item cooldowns, queue, progress that is not `neverReset`, world flags, active effects, the pause and warning flags, the death record, loop counters. See `state.md` for the fields that exist in code today.
- **[Decided]** **Meta state** survives loops: completion counts, knowledge, `neverReset` progress, hidden actions, `loopNumber`, item priorities. Resource reveals are **not** kept; needs are revealed again each loop (see `survival.md`). See `familiarity-and-knowledge.md`.
- **[Decided]** **Settings** are a third kind, kept per client, outside the save file. Settings so far:
  - low-resource auto-pause (on by default)
  - leave-location discard warning (on by default)
  - show familiarity information in tooltips (shown for now; default decided later)
  - failure pause: none, all, or important only (default)
- **[Proposed]** Meta state changes live during a loop (for example, familiarity updates the moment an action completes), and it is saved regularly, not only at loop end.

## Changing the starting conditions

- **[Decided]** Loop conditions change only through **specific narrative moments**. There is no generic "start with more stuff" system. See `familiarity-and-knowledge.md`.

## Panels

- **[Decided]** A panel the player has discovered stays visible on later loops, so it is remembered in meta state.
- **[Decided]** An area can later tint the UI. Only the hook is built now.

## Codex

- **[Decided]** Each location has a codex entry that updates with the player's knowledge. It reminds the player of their place in the narrative and outstanding goals, and lists items, their locations, counts and sources.
- **[Decided]** For a room visited **this loop**, the codex shows its **current** state. For a room visited only in **earlier loops**, it shows the **known starting** state.
- **[Decided]** Hidden contents appear only once discovered. The codex knows about food on a table, but not in a locker until the locker has been opened at some point.
- **[Proposed]** Run state tracks rooms visited this loop. Rooms and containers discovered are knowledge keys.
