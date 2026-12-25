# Queue

How the player lines up actions, how they start, and what happens when they cannot run. Status tags are explained in `README.md`.

## Principles

- **[Decided]** The queue is **lenient**. Any action the player can see can be queued, whether or not it will be possible by the time it runs. Possibility is checked only when an action is about to **start**. This is what lets the player queue in anticipation. Example: with a cap of 5 and a repair that needs 20 plates, the player can queue `Pick Up Plate x5, Repair` four times over in one go and the UI never blocks them.
- **[Decided]** The engine never tries to predict the future of the queue (no projected-state validation).
- **[Open, later UI]** A hint that marks queued items that look impossible, without blocking them, is still possible later. It is purely a UI feature.

## Shape

- **[Proposed]** `state.current` is the running action (`{ actionId, progress }`, plus `group` if it came from a Combined Action) or `null`.
- **[Proposed]** `state.queue` is a flat list of entries waiting behind it, next first. Each entry is `{ actionId }`. The running action is not in the list. For display, the running action is shown first, then the queue in order.
- **[Proposed]** Progress is not stored on queue entries. Saved progress lives in `state.partialProgress`, keyed by action id, exactly as before.
- **[Proposed]** Entries created by a Combined Action will carry an optional group tag so the UI can draw them together (see `combined-actions.md`).
- Everything is plain data, so it saves and resumes like the rest of the run state.

## Adding actions

- **[Decided]** The player can add to the **end** or the **front**. Both are allowed while paused.
- **[Decided]** Adding anything while a Wait is running ends the Wait and then adds the action.
- **[Decided]** Inserting at the **front** makes the new action the running action immediately. The previously running action keeps its progress (saved in `partialProgress`) and becomes the first entry of the queue, so the old queue shifts back by one.
- **[Proposed]** If the front-inserted action would fail its start checks, it is reported as a failure (see below) and the running action is left alone.
- **[Proposed]** Quirk, accepted: saved progress belongs to an action id, not to one copy of it. If the same action is inserted at the front of itself, or several copies are queued and the running one is cancelled, the next copy to start picks up the saved progress.

## Cancelling

- **[Decided]** Cancelling the running action saves its partial progress (the earlier rule) and the next queue entry starts.
- **[Proposed]** Cancelling a queued entry removes only that entry. Nothing else is touched. Anything that depended on it fails at its own start. This follows from the lenient rule and replaces the earlier idea of clearing everything behind a cancelled action.
- **[Decided]** Cancelling a **stack** (see below) cancels its **last** copy.
- **[Decided]** Drag-and-drop reordering is **not** planned for now. It is mostly a UI cost (the engine side is "remove at index, insert at index"), so it is parked as a much later goal.

## Stacking

- **[Decided]** Neighbouring identical entries are shown as one line with a multiplier (x2, x3, x4) instead of being listed repeatedly. The queue itself stays a flat list of single actions. Stacking is a display grouping.
- **[Decided]** The first copy in a stack is the one that runs and holds the progress. Cancelling a stack takes away the last copy, so the first one is never disturbed. When only one copy is left it is the running action, and cancelling it saves partial progress as usual.
- **[Decided]** Every pickup action picks up exactly **one** object. "Pick Up Plate x10" is ten queued pickup actions. They complete normally until there is no room or nothing left to pick up, and the rest fail and drop out.

## Starting an action, and failing

When the running slot is empty, the engine takes the next entry from the queue and checks whether it can start.

- **[Decided]** Prerequisites (items, knowledge, anything else an action declares in its data) are checked **only when the action is about to start**.
- **[Decided]** An action that cannot start is **removed from the queue and nothing happens**. The engine moves straight on to the next entry.
- **[Decided]** A failure costs **no game time**. The next valid action begins in the same step.
- **[Decided]** A failure is logged only if the action has failure text. Otherwise it is silent.
- **[Decided]** Repeated identical failure lines collapse into one log line with a count ("... x2", "... x3").
  - **[Proposed]** The count is stored on the log entry as `count`. The "x" formatting is the UI's job.
- **[Decided]** The failure pause setting has three choices: none, all, or **important only** (default). Actions can be marked important. A pause uses `dangerPause` with a reason such as `failed:<actionId>`.
- **[Proposed]** A failure never changes the other queue entries.

## Item consumption

- **[Decided]** An action that consumes **one** of an item consumes it **on completion**. It must be present when the action starts.
- **[Decided]** An action that consumes a **larger quantity** consumes it **periodically while it runs**, for example 1 plate at every 5% of progress for a 20-plate repair.
- **[Proposed]** The schedule is expressed in **progress fractions**, not seconds, so familiarity changing the duration never breaks it.
- **[Proposed]** Pay before progress: when a step would cross a payment mark, the engine takes the items first. If they are not there, the step's progress is not applied and the action stops (see next point). This prevents getting a chunk of progress for free.
- **[Proposed]** Marks already passed are never charged twice. Because progress is a stored fraction, resuming from saved progress needs no extra bookkeeping.
- **[Proposed]** Running out of items **mid-action** removes the action from the queue and saves its progress, like a cancel. Nothing already consumed is refunded. The start check for a spread-consumption action only needs the **first** payment to be possible.
- **[Proposed]** What the player sees: the plates example works exactly this way. The first Repair uses the 10 plates you carry, stalls at about 50% and drops out, then the second Repair resumes at 50% after the next pickup.
- **[Decided]** A stall like that is intended. The action can have optional **stall text**, and it pauses only as the failure pause setting allows.
- **[Decided]** Each cost lists the item, total amount and number of payments. One payment means on completion. See `action-data-format.md`.

## Visibility, requirements and inclusion

Three different questions are answered at three different times:

| Question | Answered | Using | Failing means |
|---|---|---|---|
| Can the player see (and so queue) this action? | Whenever the UI draws | **World state** | No button |
| Can it start now? | When it reaches the front of the queue | The real state (items, world, knowledge) | Removed, logged, no time |
| Is it part of this Combined Action? | When the group is queued | **Knowledge** (meta state) | Not added |

- **[Decided]** **World state is the source of truth for visibility.** Example: "Grab Data Disk" has no button until the locker is actually open, so the player cannot queue it by hand ahead of time.
- **[Decided]** Only a Combined Action can queue such an action in advance, because inclusion is decided by what the player knows, not by the current state of the world. See `combined-actions.md`.
- **[Proposed]** Run state needs a place for world flags (for example `locker_open`) that actions can set through their effects. They reset every loop.
- **[Proposed]** An action that is already queued stays queued if it later becomes invisible. It simply fails at its start check if it cannot run.
- **[Decided]** Visibility and start requirements are separate. See `action-data-format.md`.

## Wait

- **[Decided]** Wait is only allowed with an empty queue and nothing running.
- **[Decided]** Adding any action ends the Wait and the action then goes ahead.

## Leaving a location

- **[Decided]** When a movement action **completes**, the queue keeps only the entries from the **same Combined Action** as that move. Everything else is cleared.
- **[Decided]** A move queued by hand belongs to no group, so it clears the whole queue.
- **[Decided]** The group tag stays with an action whether it is running or queued, so an interrupted step returns to its group.
- **[Decided]** A non-movement action added to the front runs, then the group resumes.
- **[Decided]** A movement action added to the front counts as choosing to leave: the rest of the group is cleared when it finishes.

## Not designed yet

- Combined Actions: see `combined-actions.md`.
- Priming (auto-cancel before completion) inside a queue of several entries.
- Drag-and-drop reordering.
