# Inventory and Items

Covers things the player carries, and how they interact with resources and actions. Status tags are explained in `README.md`.

## Inventory versus resources

- **[Decided]** The player has a separate **inventory**. A resource (water, food, air) is a value the character has inside them, such as water 63 out of 100. Items are objects, such as a water bottle.
- **[Decided]** The inventory resets every loop. The player starts each loop with nothing (knowledge, not possessions; see `familiarity-and-knowledge.md`). It is part of **run state**.
- **[Proposed]** The inventory is plain data: item ids with counts (for example `{ water_bottle: 3 }`).
- **[Proposed]** Items are defined in a data file: an id, a name, and what the item restores (which resource, and how much).

## Carrying

- **[Decided]** Each item has its **own cap**, and all caps are the same. The cap is **5** for now (**[PLACEHOLDER]**).
- **[Decided]** There is no weight and no total limit across item types.
- **[Decided]** There are **no multi-use items**. Four drinks means four bottles, not one jug with four uses.
- **[Decided]** A narrative handwave (Bag of Holding or nano-storage) explains the room.
- **[Decided, tentative]** The cap might be upgraded later by giving Glitch more nanites to work with.

## Gaining items

- **[Decided]** Items are typically gained as an **effect of a completed action**.
- **[Decided]** Every pickup action picks up exactly **one** object. When there is no room, or nothing left to pick up, the action fails and drops out of the queue (see `queue.md`).

## Using items in actions

- **[Decided]** An action that consumes one of an item consumes it **on completion**. The item must be there when the action starts.
- **[Decided]** An action that consumes a larger quantity consumes it **periodically while it runs**. Details are in `queue.md`.

## Auto-use

- **[Decided]** A resource item is used automatically as soon as there is **room for its full refill value**.
- **[Decided]** An item **can save the player** on the step a resource would hit zero.
- **[Decided]** Using an item removes one from the inventory.
- **[Proposed]** Auto-use happens inside `stepGame`, after drain and before warnings and the death check. It costs no game time.
- **[Proposed]** Items are used one at a time, checking the room again after each.
- **[Proposed]** An item's refill value must not exceed the resource's maximum, or it would never auto-use.

- **[Decided]** **Design rule:** no item refills more than the need's maximum minus its warning threshold, so it can always be used before the warning.

## Cooldown

- **[Decided]** After an item is used, there is a short visible **cooldown** (about 5 seconds, **[PLACEHOLDER]**) before the same item can be used again.
- **[Decided]** **Nothing bypasses the cooldown.** A player can die while carrying an item that is still cooling down.
- **[Proposed]** The cooldown is per item type and runs on game time, so pause freezes it and Wait speeds it up.

## Manual use

- **[Decided]** The player can use any resource item that is not on cooldown by **double-clicking** it.
- **[Decided]** Manual use restores as much as it can and never goes over the maximum.
- **[Decided, tentative]** If the resource is already full, nothing happens and no item is used.
- **[Proposed]** Manual use starts the same cooldown, and works on items set to None.
- **[Proposed]** A second way to use an item (for keyboard and touch) is chosen with the UI design.

## Priorities

- **[Decided]** The player can set each item to **High, Mid, Low or None**. None means the item is never used automatically.
- **[Proposed]** On a tie, the smaller refill is used first.
- **[Decided]** Priorities are part of the main UI, not settings. They are adjusted during play, stored in the save, and generally stay the same across loops within a profile.

## What the player sees

- **[Decided]** The item count drops by one, the resource bar rises with a pulse or other notice, and the cooldown is visible.
- **[Proposed]** Each use writes a log line. The visual cue looks different from the low-resource pulse and has a reduced-motion version.

## Screen design

- **[Decided]** A used item greys out and clears right to left over the cooldown. Priority is cycled by an icon on the item (High, Mid, Low, None). Manual use is double click only. See `ui-design.md`.

## Links to other systems

- Prerequisites: see `queue.md` and `time-and-actions.md`.
- Persistence: inventory (and cooldowns) are run state, so a save holds them. Item priorities are saved in meta state. See `loops-screens-and-saving.md`.

## Items in the world

- **[Decided]** Each location keeps a stock count per item. Stock starts from data, pickups take from it, and machines add to it up to a cap. Vehicles can hold stock later.
- **[Decided]** Items can be created during play (for example a water machine making bottles).
- **[Decided]** There is no drop action. Placing an item somewhere is an action that costs it.
- **[Decided]** Later: carried items include vehicle contents, and large movable modules (water and air recyclers, food fabricator, battery printer) can be installed in places. Machines can gain options (ration packs, later Slop). Several items restoring the same resource extend storage for endurance challenges.
