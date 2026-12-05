# Survival Model

## Needs

- **[Decided]** First version has three survival needs: **food, water, and air**.
- **[Decided]** Temperature and power (and possibly health) will be incorporated later in the design.
- **[Open]** Whether health exists at all. Health differs in kind from the others: food, water, and air drain steadily on their own, while health is usually a buffer that only drops when other needs fail. Parked as "Decide: does health exist?"

## How each need is defined

- **[Proposed]** Each need is a data entry, not code. Each carries:
  - maximum value
  - drain rate
  - warning threshold
  - what restores it
  - what happens at zero, including the death message
- **[Proposed]** Adding temperature or power later means adding a data entry.
- **[Proposed]** Drain rates stay adjustable by game state, so needs can later affect each other (for example, losing power speeding up the air drain). Nothing is designed for this yet; only the hook is kept.

## Warnings

- **[Decided]** When a need drops to its warning threshold during a queue or a Wait, the queue auto-pauses and a message is logged. On by default. A setting to turn it off will be added eventually. See `time-and-actions.md`.
- **[Proposed]** The warning threshold for each need lives in its data entry, so the setting only needs to flip one on/off flag.

## Failure

- **[Decided]** When a need hits zero, the loop ends **instantly**. There is no grace period.
- **[Decided]** The player is told that they died, how they died, some information about that loop, and can start a new loop or exit to the menu. See `loops-screens-and-saving.md`.
- **[Proposed]** Each need has its own death message in its data file. Death text can vary with familiarity, so the fifth death from thirst reads differently from the first.

## Notes

- Dying should come from decisions, not from an unwatched queue. That is the reason for the warning auto-pause.
- Drain rates and thresholds are balancing numbers to be set during the first-playable-content design. None are chosen yet.
