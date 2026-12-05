# Time and Action Model

## Core rules

1. **[Decided]** Game time passes only while an action is running. Wait counts as an action. There is no time pressure otherwise.
2. **[Decided]** There is one in-game speed. A debug-only multiplier exists for development.
3. **[Decided]** The only way actions get faster is familiarity (see `familiarity-and-knowledge.md`).
4. **[Decided]** Wait is the single exception to the one-speed rule (see Wait below).
5. **[Decided]** Action durations are authored in **real seconds**. An action that takes 20 seconds takes 20 seconds of play. Any in-fiction clock ("14:32") would be cosmetic flavor layered on later.
6. **[Decided]** Action buttons can show the real duration (for example "20s"), which shrinks as familiarity grows. **[Proposed]**

## Running, cancelling, partial progress

- **[Decided]** The player can cancel a running action and keep its partial progress.
- **[Decided]** Progress is stored as a **fraction (0 to 1)**, not seconds, so familiarity changing an action's duration mid-action does not break it.
- **[Decided]** Partial progress is **ephemeral by default**: cleared when the loop ends or when the player leaves the location. **Persistent** actions are the exception (for example, reading a book resumes in a later loop; pushing a box across the room resets). See `locations-and-persistence.md`.
- **[Decided]** Familiarity is earned only on true completion, so cancelling cannot be exploited.
- **[Open]** What exactly cancelling does to the rest of the queue. Earlier proposal: clear everything behind it. Revised proposal after the prerequisites discussion: remove only the cancelled action plus anything that becomes invalid. Neither is confirmed.

## Queue

- **[Decided]** The player can queue actions and add them to the **front or the end** of the queue.
- **[Decided]** Inserting at the front pauses the current action with its progress saved. **[Proposed]** (it follows from the cancel rule)
- **[Decided]** The player can edit the queue while paused.
- **[Decided]** The player can set an action to **auto-cancel just before completion** ("priming"), so it can be finished later in the scene.
  - It stops at a fixed point one small step before completion.
  - It leaves the queue when it stops, but its saved progress remains. The player re-adds it to finish it.
  - Priming earns no familiarity until the action truly completes.
- **[Decided]** Leaving a location clears the queue.

## Wait

- **[Decided]** Wait is an action that **accelerates time passage the longer it runs**, and the acceleration **resets when another action completes**.
- **[Proposed]** Wait is open-ended: it runs until the player cancels it or something interrupts it (a warning threshold or story event).
- **[Proposed]** The ramp curve and cap live in a data file, so they can be tuned without code changes.
- **[Proposed]** Reset happens when another action completes, not when it merely starts or is cancelled.
- **[Proposed]** Wait is available everywhere and earns no familiarity.

## Pause and focus

- **[Decided]** Spacebar pauses and unpauses at any time. It is the default pause key, especially for the Steam and itch.io releases.
- **[Decided]** The game auto-pauses when the browser tab loses focus and shows a clear "Paused" indicator.
- **[Proposed]** The pause key overrides the browser's default behavior of activating the focused button with spacebar.
- **[Proposed]** Keys route through an input module mapping keys to named commands, so the default can change or be rebound later.

## Low-resource auto-pause

- **[Decided]** When a survival resource gets dangerously low during a queue, the queue auto-pauses at a warning threshold and logs a message. On by default.
- **[Decided]** Eventually a setting will allow turning this off.
- **[Proposed]** Wait also triggers it.

## Leaving a location

- **[Decided]** If leaving would discard ephemeral progress, the game warns the player and asks for confirmation.
- **[Decided]** The warning has a quick "don't ask again" checkbox, and the choice is also available in settings.

## Prerequisites

- **[Decided]** Some actions have prerequisites. You cannot eat bread without bread, even with 1 bread and the action queued 9 times.
- **[Decided]** Prerequisites are declared in each action's data (what it requires, consumes, produces), so queue-time validation can be added later without changing the data format.
- **[Open, deferred by you]** The queue validation logic, including what happens when cancelling an action that others depend on, or whether dependent actions are blocked from being added. See `open-questions.md`.
- **[Proposed]** Direction when we return to it: one function validates the whole queue front to back against projected state (what the player would have after earlier items finish), run after any change, with broken items removed and a log line explaining why. Items are consumed on completion, not on start.
- **[Proposed]** Fallback for early milestones: check prerequisites only when an action is about to start. If unmet, skip it with a log message and auto-pause.

## Tick loop (how time advances)

- **[Decided]** The engine advances in small fixed steps. The UI triggers the steps at a steady real-time rate.
- **[Proposed]** Step size: **100 ms**, kept as one named constant that is easy to change. Not a measured optimum.
- **[Proposed]** The UI redraws once per display frame using `requestAnimationFrame`. Each frame: measure real time passed, convert to game time (normal rate, Wait ramp, or debug multiplier), and run as many whole steps as that covers.
- **[Proposed]** Store game time as **integer milliseconds** to avoid floating-point drift.
- **[Proposed]** Two safety caps: a maximum time any single frame can contribute, and a maximum number of steps per frame.
- **[Proposed]** Progress bars: with 100 ms steps, bars on very short actions would move in visible jumps (a 1-second action shows 10%, 20%, and so on). Start with nothing, add a one-line CSS transition if short actions look steppy, and only interpolate in code if that is not enough. Smoothing is purely visual and never decides when an action completes.
- **[Decided]** This replaces the earlier idea of a wall-clock timestamp clock. Since time passes only through actions, background tabs and offline progress do not affect the engine, and it stays deterministic for testing.
