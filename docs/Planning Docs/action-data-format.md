# Action Data Format

What an action can declare in its data file. Status tags are explained in `README.md`. Field names are **[Proposed]**.

## Principles

- **[Decided]** Content lives in data. Adding an action should rarely mean adding code.
- **[Decided]** No randomness: no chance to fail and no random results.
- **[Decided]** Requirements are hard locks by default.

## Fields

| Field | Meaning | Default |
|---|---|---|
| `id`, `name`, `durationSeconds` | As today | required |
| `locations` | One, several or everywhere | not designed yet (locations conversation) |
| `visibleWhen` | Conditions for the button to show | always shown |
| `requires` | Conditions to start | none |
| `consumes` | Items taken: `{ item, amount, payments }` | none |
| `effects` | What happens on completion | empty list |
| `progressClear` | `immediate`, `room`, `loop` or `neverReset` | `loop` (proposed) |
| `limitPerLoop` | Completions allowed per loop | unlimited |
| `onceEver` (working name) | Can be completed once per save, checked against the completion count | false |
| `speedFactors` | `{ when, factor }` entries | none |
| `familiarityGroup` | Own or shared group | its own |
| `important` | A failure may pause the game | false |
| `completeText`, `failText`, `stallText` | Log text | none (silent) |

## Display

- **[Proposed]** Optional `icon`, `group` (collect, terminal, vehicle, travel) and `flavorText` fields for the action row and tooltip (see `ui-design.md`).

## Location

- **[Decided]** An action can belong to one location, several, everywhere, or depend on context (for example "Get Into Vehicle" only where the vehicle is).

## Visibility and requirements

- **[Decided]** These are separate. The player cannot see an action they don't know they can take. Once they know it, they can see what it needs.
- **[Decided]** Any game state can be a condition: inventory items, player knowledge, world flags, completion counts.
- **[Decided]** Missing knowledge locks the action.

## Progress

- **[Decided]** `immediate` loses progress on cancel. `room` clears on leaving the location. `loop` clears when the loop ends. `neverReset` is kept across loops, and its progress is written directly to meta state.
- **[Decided]** Physical changes never carry over, including repairs and consumed items. At the start of a loop only meta state has changed. Knowledge (including absorbed upgrades) can change how areas are built.
- **[Decided]** An action that consumes items cannot be `neverReset`. A test checks every action and fails `npm test` if one breaks this.

## Limits

- **[Decided]** Many actions are limited per loop (5 bottles on a table, unlocking a door, detonating an explosive). Travel is unlimited.
- **[Decided]** Some actions are once ever (`onceEver`), separate from per-loop limits.

## Speed

- **[Decided]** Impractical but possible actions use a scale factor (x0.1 with no tools, x2 with a quality shovel).
- **[Decided]** Factors stack multiplicatively with each other and with familiarity. A factor multiplies speed.
- **[Decided]** Some gear (suit, shovel, wrench) is something you have or don't, not a consumable.
- **[Proposed]** Gear is stored as flags, not inventory counts.
- **[Decided]** Familiarity is per action or per shared group. Tooltips will show it. For now it is displayed, behind a setting; the default is decided later.

## Consumption

- **[Decided]** Each cost lists item, total amount and number of payments. One payment means on completion.
- **[Proposed]** Payments are equal, taken before progress passes each mark. If items are missing, the action stops and keeps its progress.

## Output and effects

- **[Decided]** Avoid multiple outputs from one action. Drop items and pick each up separately.
- **[Proposed]** If an action does yield more than fits, keep what fits. It fails to start only when nothing fits.
- **[Decided]** Most world changes (air restored, drain rate changed) are handled through state flags.
- **[Proposed]** Effect types: restore, move, learn, add item, set world flag, unlock, rename, start active effect, set zone air.

## Active effects

- **[Decided]** Things such as a machine making a bottle every 10 seconds (up to a cap) run independently of player actions, and keep running after the player leaves the room.
- **[Proposed]** They run on game time, and output waits at the machine until picked up.

## Failures and text

- **[Decided]** Failure and stall text are optional. Silent failure is fine.
- **[Decided]** Failure pause setting: none, all, or important only (default).
- **[Decided]** Text can vary with knowledge, world flags and past actions, with more conditions added as the narrative grows.

## Later

- **[Decided]** Objects too large for the inventory: load onto or into a vehicle (for example by forklift), travel between areas in it, unload elsewhere.
- Combined Actions need no decision now. They can list ordinary action ids and reuse these conditions.
