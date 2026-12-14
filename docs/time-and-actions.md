# Time and Action Model

## Core rules

1. **[Decided]** Game time passes only while an action is running. Wait counts as an action. There is no time pressure otherwise.
2. **[Decided]** There is one in-game speed. A debug-only multiplier exists for development.
3. **[Decided]** The only way actions get faster is familiarity (see `familiarity-and-knowledge.md`).
4. **[Decided]** Wait is the single exception to the one-speed rule (see Wait below).
5. **[Decided]** Action durations are authored in **real seconds**. An action that takes 20 seconds takes 20 seconds of play. Any in-fiction clock ("14:32") would be cosmetic flavor layered on later.
6. **[Proposed]** Action buttons can show the real duration (for example "20s"), which shrinks as familiarity grows.
7. **[Decided]** No action's duration ever drops below **one engine step (100 ms)**, whatever its familiarity floor says.

## Running, cancelling, partial progress

- **[Decided]** The player can cancel a running action and keep its partial progress.
- **[Decided]** Cancelling saves only the cancelled action's progress. It must never erase the saved progress of other actions. (A bug in the first version did; a ticket fixes it.)
- **[Decided]** Progress is stored as a **fraction (0 to 1)**, not seconds, so familiarity changing an action's duration mid-action does not break it.
- **[Decided]** Partial progress is **ephemeral by default**: cleared when the loop ends or when the player leaves the location. **Persistent** actions are the exception (for example, reading a book resumes in a later loop; pushing a box across the room resets). See `locations-and-persistence.md`.
- **[Decided]** Familiarity is earned only on true completion, so cancelling cannot be exploited.
- **[Open]** What exactly cancelling does to the rest of the queue. Earlier proposal: clear everything behind it. Revised proposal: remove only the cancelled action plus anything that becomes invalid. Neither is confirmed. First topic of the queue conversation.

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

- **[Decided]** Wait is an action that **accelerates time passage the longer it runs**.
- **[Decided]** Wait is only allowed in an **otherwise empty queue**.
- **[Decided]** Wait ends when the player cancels it, when a warning fires, or when a narrative event interrupts it. Warnings and narrative events end it through `dangerPause` (see below).
- **[Proposed]** Because Wait cannot share the queue with other actions, the earlier rule "the speed-up resets when another action completes" no longer applies. Every Wait starts at normal speed.
- **[Open]** If the player adds an action while a Wait is running: block it, or cancel the Wait and start the action. Leaning toward cancelling the Wait, since the intent is obvious.
- **[Proposed]** The ramp curve and cap live in a data file, so they can be tuned without code changes. The current table (normal speed, 2x after 5 s, 5x after 15 s, 10x after 30 s) is a **[PLACEHOLDER]**.
- **[Proposed]** Wait is available everywhere and earns no familiarity.

## Pause, danger pause, and focus

- **[Decided]** Spacebar pauses and unpauses at any time. It is the default pause key, especially for the Steam and itch.io releases.
- **[Decided]** The game auto-pauses when the browser tab loses focus and shows a clear "Paused" indicator.
- **[Proposed]** The pause key overrides the browser's default behavior of activating the focused button with spacebar.
- **[Proposed]** Keys route through an input module mapping key codes to named commands, so the default can change or be rebound later.
- **[Decided]** There is a shared **`dangerPause`** function, called whenever something significant happens that the player needs a moment to react to: the low-resource warning now, narrative events later.
- **[Proposed]** `dangerPause` pauses the game, records a short reason in `pauseReason` (for example `warning:water`), ends any running Wait, and writes an optional message to the log. If the game is already paused, the first reason is kept.
- **[Proposed]** A player pause (spacebar) is not a danger pause and leaves the reason empty. Unpausing clears any reason.
- **[Decided]** The low-resource auto-pause is on by default. Eventually a setting will allow turning it off. Wait also triggers it.
- **[Decided]** Once there is a UI, a low resource should stand out (for example flashing once it is low).
- **[Proposed]** Flashing respects accessibility: honor the player's reduced-motion preference and offer a non-flashing highlight.

## Order of one game step

- **[Proposed]** `stepGame` does the following, in order, and does nothing at all if the game is dead or paused:
  1. Move the clock forward one step.
  2. Advance the running action (it may finish and apply its effects).
  3. Advance the Wait timer, if waiting.
  4. Drain resources.
  5. Replenish resources from inventory items (see `inventory-and-items.md`).
  6. Check warnings (may call `dangerPause`).
  7. Check death (may call `killPlayer`).
- **[Open]** Whether replenishing happens before the death check, so an item can save the player on the step a resource hits zero. Proposed: yes.

## Prerequisites

- **[Decided]** Some actions have prerequisites. You cannot eat bread without bread, even with 1 bread and the action queued 9 times.
- **[Decided]** Prerequisites are declared in each action's data (what it requires, consumes, produces), so queue-time validation can be added later without changing the data format.
- **[Open]** The queue validation logic, including what happens when cancelling an action that others depend on. Three options are on the table:
  - **A. Strict:** refuse to add an action that would be impossible after everything ahead of it finishes. Needs a projected picture of the queue and re-checking on front insertion or cancelling.
  - **B. Lenient:** allow anything; check only when an action is about to start; if it fails, skip it, log why, and `dangerPause`.
  - **C. Lenient engine plus a hint:** behave like B, and later let the UI mark queued items that look impossible, without ever blocking.
- **[Proposed]** Recommendation: C, built in stages (B in M2, the hint later). Not yet confirmed. Items are consumed on completion, not on start.

## Tick loop (how time advances)

- **[Decided]** The engine advances in small fixed steps. The UI triggers the steps at a steady real-time rate.
- **[Proposed]** Step size: **100 ms**, kept as one named constant that is easy to change. Not a measured optimum.
- **[Proposed]** The UI redraws once per display frame using `requestAnimationFrame`. Each frame: measure real time passed, convert to game time (normal rate, Wait ramp, or debug multiplier), and run as many whole steps as that covers.
- **[Proposed]** Store game time as **integer milliseconds** to avoid floating-point drift.
- **[Proposed]** Two safety caps: a maximum time any single frame can contribute, and a maximum number of steps per frame.
- **[Proposed]** Progress bars: with 100 ms steps, bars on very short actions would move in visible jumps. Start with nothing, add a one-line CSS transition if short actions look steppy, and only interpolate in code if that is not enough. Smoothing is purely visual and never decides when an action completes.
- **[Decided]** This replaces the earlier idea of a wall-clock timestamp clock. Since time passes only through actions, background tabs and offline progress do not affect the engine, and it stays deterministic for testing.
- **[Open]** The details (cap values, blur versus tab-visibility pause, low-end devices, accessibility, Electron later) are queued as a design conversation with performance, maintainability and broad compatibility as the goals.
