# Survival Model

## Needs

- **[Decided]** First version has three survival needs: **food, water, and air**.
- **[Decided]** Temperature and power (and possibly health) will be incorporated later in the design.
- **[Decided]** Food exists in the data as a **placeholder** for now. It has no way to restore it yet and will be dealt with if it interferes with anything.
- **[Open]** Whether health exists at all. Health differs in kind from the others: food, water, and air drain steadily on their own, while health is usually a buffer that only drops when other needs fail. Parked as "Decide: does health exist?" The opening does not force the question: the fire is away from the pathways and is a danger to air, not to health.

## Opening hazards: fire and air

- **[Decided]** The loop opens with a large fire and a loud alarm (see `first-playable-content.md`).
- **[Decided]** The fire is away from the pathways. It is **not** an immediate danger to health. Its danger is that it burns off the oxygen, so the threat is to the **air** need.
- **[Decided]** Putting out the fire is part of the tutorial: venting oxygen puts it out, and closing the vents lets the oxygen recirculate.
- **[Open]** Whether the fire raises the air drain while it burns. The "drain rates stay adjustable by game state" hook below would allow it.
- **[Open]** Whether venting the oxygen also costs the player air, and for how long.

## Hidden resources

- **[Decided]** Resources are hidden at first. The air counter is revealed once it becomes clear that the fire is burning off the oxygen. From then on it stays visible, **including on later loops**.
- **[Open]** An event could trigger the reveal when a certain amount of game time has passed since the loop started. The counter would show the current drain rate.
- **[Open]** Whether water and food are also hidden at first, or only air.
- **[Proposed]** Which resources have been revealed is remembered across loops, so it belongs in meta state, not run state. Each need would carry a flag saying whether it starts hidden.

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
- **[PLACEHOLDER]** Current numbers: water max 100, food max 200, both drain 1 per second, warning at 25.

## Warnings

- **[Decided]** When a need drops to its warning threshold during a queue or a Wait, the game auto-pauses through `dangerPause` and a message is logged. On by default. A setting to turn it off will be added eventually. See `time-and-actions.md`.
- **[Proposed]** The warning threshold for each need lives in its data entry, so the setting only needs to flip one on/off flag.
- **[Proposed]** A need warns once per drop. It can warn again only after rising back above its threshold.
- **[Decided]** Once there is a UI, a low resource should visibly stand out (for example flashing).

## Replenishing

- **[Decided]** Items in the inventory that can fill a resource are used automatically by default. See `inventory-and-items.md`.

## Death causes

- **[Decided]** The ways to die live in **one shared list** (its own data file), not on the needs. Some causes have nothing to do with a need (the station exploding, a story event).
- **[Decided]** Each cause has an **id**, a **message**, and a **priority**. A need names its cause by id (water names `thirst`, food names `hunger`). A narrative event can trigger any cause by id.
- **[Decided]** If several causes occur in the same step, the lowest priority number wins. The priority numbers are **[PLACEHOLDER]** values.
- **[Decided]** When a need hits zero the loop ends **instantly**. There is no grace period.
- **[Decided]** One function ends a loop by death (`killPlayer`). It marks the state dead and records the cause id and the time of death. The first death wins.
- **[Decided]** The death check runs inside `stepGame`.
- **[Open]** A new death cause for running out of air (for example `suffocation`) is needed, with its own message and priority.
- **[Proposed]** Death text can vary with familiarity, so the fifth death from thirst reads differently from the first.

## Failure presentation

- **[Decided]** The player is told that they died, how they died, some information about that loop, and can start a new loop or exit to the menu. See `loops-screens-and-saving.md`.

## Notes

- Dying should come from decisions, not from an unwatched queue. That is the reason for the warning auto-pause.
- Drain rates and thresholds are balancing numbers to be set during the first-playable-content design.
