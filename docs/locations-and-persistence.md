# Locations and Persistence

## Locations

- **[Decided]** The game has locations. A "scene" is a location.
- **[Decided]** Almost all actions are **location-sensitive**: they can be done only in their location. A few work anywhere (Wait is the clear example).
- **[Decided]** Moving between locations is done by specific **movement actions**. Movement is an ordinary action with a duration, so time still passes only through actions.
- **[Proposed]** Each action definition declares where it can be done. The UI shows only the actions available in the current location.
- **[Decided]** The loop starts in a burning room (see `first-playable-content.md`).
- **[Decided]** Places now mentioned: the room where the player wakes, a control room behind a coded door (with a terminal), a vent route to the control room, and a boss's desk (location not given).
- **[Proposed]** Earlier station layout (not confirmed, and to be revisited against the burning room opening):
  - **Sleeping quarters**, where the character wakes with no memory (is this the burning room?)
  - **Corridor**, a hub connecting the rest
  - **Galley**, for food and water
  - **Life support room**, tied to the air supply
- **[Decided]** The first playable proof of concept needs at least two locations joined by a movement action.
- **[Open]** The detailed location and movement design (how locations connect, what a map needs). Queued as a design conversation. See `open-questions.md`.

## What resets, what persists

- **[Decided]** Everything in a loop resets by default. The player starts from the same fixed template each loop, with nothing.
- **[Decided]** Each action has a **persistence** property: **ephemeral** (default) or **persistent**, declared in its data file.
  - **Ephemeral** partial progress clears when the loop ends and when the player leaves the location.
  - **Persistent** partial progress survives both leaving a location and the loop ending. Example: reading a book can be resumed in a later loop with no loss. Pushing a box across the room is ephemeral and resets.
- **[Decided]** The first couple of loops include several persistent actions that teach the player how things are done: learning the control room door code, learning to use the control room computers, and bypassing their security.
- **[Decided]** Partial progress is kept across the loop depending on whether the action is persistent. Completed actions carry over the **knowledge** gained, but **not changes to the world state**. Example: the player remembers the door code, but the door is locked again at the start of every loop.
- **[Decided]** The vent route stays available after the player knows the code. It is a simple pathway for now and can get more actions later.
- **[Decided]** Leaving a location clears the queue.
- **[Decided]** The game warns before leaving would discard ephemeral progress, with a "don't ask again" checkbox (also in settings).
- **[Decided]** Primed (auto-cancelled) ephemeral actions disappear when the player leaves the location.
- **[Open]** Where persistent partial progress is stored. The run state's `partialProgress` resets each loop, so persistent progress needs a home in meta state. Part of the meta state conversation.
- **[Decided]** Actions are kept until the player chooses to **hide** them. The game does not take options away until it is obvious they are not useful (no need to break down a door once you have the key). The player gets a toggle to hide an action.
- **[Open]** Where hidden actions are remembered. It is probably meta state, or settings, since hiding should survive loops. Whether hidden actions can be shown again.

## State is split into three kinds

- **[Decided]** **Run state** resets every loop: current location, resources, **inventory**, queue, in-progress ephemeral actions, the pause and warning flags, the death record, loop counters. See `state.md` for the fields that exist in code today.
- **[Decided]** **Meta state** survives loops: familiarity, knowledge, persistent action progress. See `familiarity-and-knowledge.md`.
- **[Proposed]** **Settings** are a third kind, separate from both. They do not reset with loops and are not progression. Settings so far:
  - low-resource auto-pause (on by default)
  - leave-location discard warning (on by default)
  - show familiarity numbers in tooltips (off by default)
- **[Proposed]** Meta state changes live during a loop (for example, familiarity updates the moment an action completes), and it is saved regularly, not only at loop end.

## Changing the starting conditions

- **[Decided]** Loop conditions change only through **specific narrative moments**. There is no generic "start with more stuff" system. See `familiarity-and-knowledge.md`.
