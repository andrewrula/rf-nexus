# Survival Model

## Needs

- **[Decided]** First version has three survival needs: **food, water, and air**.
- **[Decided]** Temperature and power (and possibly health) will be incorporated later in the design.
- **[Decided]** Food exists in the data as a **placeholder** for now. It has no way to restore it yet and will be dealt with if it interferes with anything.
- **[Open]** Whether health exists at all. Health differs in kind from the others: food, water, and air drain steadily on their own, while health is usually a buffer that only drops when other needs fail. Parked as "Decide: does health exist?" The opening does not force the question: the fire is away from the pathways and is a danger to air, not to health.

## Opening hazards: fire and air

- **[Decided]** The loop opens with a large fire and a loud alarm (see `first-playable-content.md`).
- **[Decided]** The fire is away from the pathways. It is **not** an immediate danger to health. Its danger is that it burns off the oxygen, so the threat is to the **air** need.
- **[Decided]** While the fire burns, the **air drain is much faster**. Putting the fire out returns it to the basic rate. This is the first real use of the "drain rates stay adjustable by game state" hook below.
- **[Open]** The bar for air could show a caution color while the drain rate is atypical.
- **[Decided]** Putting out the fire is part of the tutorial: venting oxygen removes all the oxygen from the room with the fire, which puts it out. The control room is sealed off from that area.
- **[Decided]** Closing the vents lets the oxygen recirculate, and the room then **refills gradually** through an air recycler on the station.
- **[Decided]** The **control room** has a **working recycler** that can outpace the air drain, which is why it has a consistent supply before the fire is out.
- **[Decided]** There will probably be an action in the control room to **re-enable the air recycler** for the fire room. The fire room then recovers its air supply as the recycler works.
- **[Decided]** Air exists in **two layers**: the **air in the room**, and a **personal stockpile** that is very small and represents holding your breath. The player uses the room's air **before** the personal stockpile.
- **[Decided]** Air belongs to **air zones**, which are separate from locations (the fire room and vents share one). Some parts of the station have **no air**, which is a primary challenge. Most stable locations have their own **air recycler**.
- **[Decided]** The air in the player's current room is **always the air used, if it exists**. The personal stockpile is a secondary source. If both are empty, the player **dies**.
- **[Decided]** The personal stockpile **refills from the room's air** at a set rate. The rate is **[PLACEHOLDER]**. At base, a full personal air bar should last about a minute.
- **[Decided]** The personal stockpile refills **automatically**. If the player is in a room with air and the stockpile is not full, air is "drawn in" naturally over time.
- **[Decided]** A suit with a built-in air supply only raises the player's **maximum** personal air. It does **not** provide air to the room.
- **[Proposed]** Each location carries its own air amount and recycler rate in the run state, so the whole station is reset each loop. This is a new kind of per-location state, which the locations conversation needs to cover.
- **[Decided]** Whether an area can be given air depends on the area. There will be actions to, for example, **turn on an air recycler** in an area where it was damaged or disabled. Each damaged recycler is handled **individually**, based on the narrative situation.
- **[Open]** How fast each recycler refills a room.

## Hidden resources

- **[Decided]** **All** resources (air, water and food) are hidden at first, until they become more relevant. Air is revealed once it becomes clear that the fire is burning off the oxygen. From then on it stays visible, **including on later loops**.
- **[Decided]** The reveal is triggered by a certain amount of game time having passed since the loop started. The counter shows the current drain rate. The amount of time is a **[PLACEHOLDER]**.
- **[Open]** What triggers the reveal of water and food. The current guess is shortly after the tutorial rooms end.
- **[Decided]** Reveals are stored as knowledge keys. The bar stays visible on later loops, but items must still be picked up each loop. Each need carries a flag saying whether it starts hidden.

## How the needs differ

- **[Decided]** **Air** is the most urgent need.
- **[Decided]** **Food** is the least urgent, and the least readily accessible.
- **[Decided]** Water and food tie to **resources in the inventory**, not to rooms. Air is the one that ties to rooms.
- **[Decided]** The player gets a **"time to running out"** readout, based on their current supplies. It is available on **any resource**, shown in a **hover tooltip**.
- **[Decided]** A full comparison of water, food and air (drain, replenishing, warnings, hiding and reveal) is a planned design conversation. See `open-questions.md`.

## How each need is defined

- **[Proposed]** Each need is a data entry, not code. Each carries:
  - id and display name
  - maximum value
  - drain rate
  - warning threshold, and warning text
  - the **death cause** it triggers at zero (an id into the death list below)
- **[Proposed]** What restores a need is not stored on the need. Actions and items declare what they restore, so there is one place to keep in sync.
- **[Proposed]** Adding temperature or power later means adding a data entry.
- **[Proposed]** Drain rates stay adjustable by game state, so needs can later affect each other (for example, losing power speeding up the air drain). Nothing is designed for this yet; only the hook is kept.
- **[PLACEHOLDER]** Current numbers: water max 100, food max 200, warning at 25. Water drains 1 per second. **Food drain is 0 for now**, because nothing can restore food yet and the vertical slice should not end in unavoidable starvation. It returns when food gets a real design.

## Warnings

- **[Decided]** When a need drops to its warning threshold during a queue or a Wait, the game auto-pauses through `dangerPause` and a message is logged. On by default. A setting to turn it off will be added eventually. See `time-and-actions.md`.
- **[Proposed]** The warning threshold for each need lives in its data entry, so the setting only needs to flip one on/off flag.
- **[Proposed]** A need warns once per drop. It can warn again only after rising back above its threshold.
- **[Decided]** Once there is a UI, a low resource should visibly stand out (for example flashing).
- **[Decided]** The **air warning triggers off the personal stockpile** and uses the existing low-resource auto-pause.
- **[Decided]** The caution color, the log line and the auto-pause should all trigger at **roughly the same time**.
- **[Decided]** In the tutorial area the player gets **more explicit caution**, probably through log lines and through the air resource appearing where it did not exist before.

## Replenishing

- **[Decided]** Items that can fill a resource are used automatically by default, with a short cooldown that nothing bypasses. See `inventory-and-items.md`.
- **[Decided]** The "time to running out" readout **includes items that will be used automatically**. Example: personal water with 30 seconds left plus 5 minutes' worth of water bottles shows **5:30**.

## Death causes

- **[Decided]** The ways to die live in **one shared list** (its own data file), not on the needs. Some causes have nothing to do with a need (the station exploding, a story event).
- **[Decided]** Each cause has an **id**, a **message**, and a **priority**. A need names its cause by id (water names `thirst`, food names `hunger`). A narrative event can trigger any cause by id.
- **[Decided]** If several causes occur in the same step, the lowest priority number wins. The priority numbers are **[PLACEHOLDER]** values.
- **[Decided]** When a need hits zero the loop ends **instantly**. There is no grace period.
- **[Decided]** One function ends a loop by death (`killPlayer`). It marks the state dead and records the cause id and the time of death. The first death wins.
- **[Decided]** Ending a loop by hand is treated the same as dying. It can be one more entry in the death list, with its own text.
- **[Decided]** The death check runs inside `stepGame`.
- **[Open]** A new death cause for running out of air (for example `suffocation`) is needed, with its own message and priority.
- **[Proposed]** Death text can vary with familiarity, so the fifth death from thirst reads differently from the first.

## Failure presentation

- **[Decided]** The player is told that they died, how they died, some information about that loop, and can start a new loop or exit to the menu. See `loops-screens-and-saving.md`.

## Notes

- Dying should come from decisions, not from an unwatched queue. That is the reason for the warning auto-pause.
- Drain rates and thresholds are balancing numbers to be set during the first-playable-content design.
