# Inventory and Items

Covers things the player carries, and how they interact with resources and actions.

## Inventory versus resources

- **[Decided]** The player has a separate **inventory**. A resource (water, food, air) is a value the character has inside them, such as water 63 out of 100. Items are objects, such as a water bottle or a water jug.
- **[Decided]** The inventory resets every loop. The player starts each loop with nothing, consistent with the knowledge-not-possessions rule (see `familiarity-and-knowledge.md`). It is part of **run state**.
- **[Proposed]** The inventory is plain data: item ids with counts (for example `{ plate: 3 }`).
- **[Proposed]** Items are defined in a data file: an id, a name, and what the item restores (which resource, and how much).

## Carrying and picking up

- **[Decided]** The player can only carry so much. Example used in design: 10 plates at once.
- **[Decided]** Every pickup action picks up exactly **one** object. Picking up ten plates is ten queued pickup actions. When there is no room, or nothing left to pick up, the remaining copies fail and drop out of the queue (see `queue.md`).
- **[Open]** How the limit is defined: a total number of items, a limit per item type, or weight.
- **[Proposed]** Gaining an item is an action effect.

## Using items in actions

- **[Decided]** An action that consumes one of an item consumes it **on completion**. The item must be there when the action starts.
- **[Decided]** An action that consumes a larger quantity consumes it **periodically while it runs** (for example one plate at every 5% of a 20-plate repair). Details and rules are in `queue.md`.
- **[Proposed]** What an action consumes and when is declared in its data.

## Auto-use

- **[Decided]** If the player holds an item that can effectively fill a resource, it is **used automatically by default**.
- **[Decided]** Priority options (which item to use first when several fit) are wanted **later**, as a player-facing option.
- **[Decided]** The auto-use happens inside `stepGame`, in a function along the lines of `replenishResources()`. (The function name is a **[Proposed]** working name.)
- **[Proposed]** Auto-use is instant and costs no game time, so it does not break the rule that time passes only through actions. It writes a line to the log.
- **[Proposed]** Using an item removes one of it from the inventory.
- **[Proposed]** Position in the step: after drain, before warnings and the death check, so an item can prevent a warning or a death. See "Order of one game step" in `time-and-actions.md`.

## Open design questions

- **[Open]** **Trigger.** When does auto-use fire: whenever the resource has room for the item's full effect (nothing wasted), when the resource falls below its warning threshold, or only near zero?
- **[Open]** Should replenishing happen before the death check (proposed) or should reaching zero always kill?
- **[Open]** Multi-use items (a jug that gives several drinks), and whether an item can have a partial effect.
- **[Open]** How the carrying limit is defined (see above).
- **[Open]** What the player sees: whether auto-use is announced in the log, shown on the resource bar, or both.

## Links to other systems

- Prerequisites: an action can require items and consume them. See `queue.md` and `time-and-actions.md`.
- Persistence: the inventory is run state, so a save holds it alongside the queue and resources. See `loops-screens-and-saving.md`.
