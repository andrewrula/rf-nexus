# Time and Action Model

The queue itself (adding, cancelling, stacking, failing, consumption) is covered in `queue.md`.

## Core rules

1. **[Decided]** Game time passes only while an action is running. Wait counts as an action. There is no time pressure otherwise. **While idle, nothing advances and nothing drains.**
2. **[Decided]** There is one in-game speed. A debug-only multiplier exists for development.
3. **[Decided]** Actions get faster through familiarity and through speed factors such as tools, which stack multiplicatively.
4. **[Decided]** Wait is the single exception to the one-speed rule (see Wait below).
5. **[Decided]** Action durations are authored in **real seconds**. An action that takes 20 seconds takes 20 seconds of play. Any in-fiction clock ("14:32") would be cosmetic flavor layered on later.
6. **[Proposed]** Action buttons can show the real duration (for example "20s"), which shrinks as familiarity grows.
7. **[Decided]** No action's duration ever drops below **one engine step (100 ms)**, whatever its familiarity floor says.

## Running, cancelling, partial progress

- **[Decided]** The player can cancel a running action and keep its partial progress.
- **[Decided]** Cancelling saves only the cancelled action's progress. It must never erase the saved progress of other actions. (A bug in the first version did; a ticket fixes it.)
- **[Decided]** Progress is stored as a **fraction (0 to 1)**, not seconds, so familiarity changing an action's duration mid-action does not break it.
- **[Decided]** Each action declares when partial progress clears: `immediate`, `room`, `loop` or `neverReset`. See `action-data-format.md`.
- **[Decided]** Familiarity is earned only on true completion, so cancelling cannot be exploited.
- **[Proposed]** Cancelling the running action leaves the rest of the queue alone and the next entry starts. Cancelling a queued entry removes only that entry. Nothing "becomes invalid", because anything that cannot run simply fails at its own start. This replaces the earlier open question about clearing everything behind a cancelled action.
- **[Proposed]** An action that runs out of items partway through stops and keeps its progress, like a cancel (see `queue.md`).

## Queue

Full detail is in `queue.md`. In short:

- **[Decided]** The queue is **lenient**: anything visible can be queued, and possibility is checked only when the action starts.
- **[Decided]** The player can add actions to the **front or the end** of the queue, and can edit the queue while paused.
- **[Decided]** Inserting at the front makes the new action the running action immediately. The previous running action keeps its progress and becomes the first queued entry.
- **[Decided]** Neighbouring identical entries are shown stacked (x2, x3, x4). Cancelling a stack cancels its last copy.
- **[Decided]** An action that cannot start is removed with no effect, costs no game time, and is reported in the log (with a count when it repeats).
- **[Decided]** The player can set an action to **auto-cancel just before completion** ("priming"), so it can be finished later in the scene.
  - It stops at a fixed point one small step before completion.
  - It leaves the queue when it stops, but its saved progress remains. The player re-adds it to finish it.
  - Priming earns no familiarity until the action truly completes.
- **[Decided]** Leaving a location clears the queue, except entries from the same Combined Action as the finished move (see `queue.md`).
- **[Decided]** Drag-and-drop reordering is not planned for now.

## Wait

- **[Decided]** Wait is an action that **accelerates time passage the longer it runs**.
- **[Decided]** Wait is only allowed in an **otherwise empty queue**.
- **[Decided]** Wait ends when the player cancels it, when a warning fires, when a narrative event interrupts it, or when the player **adds an action** (the Wait ends and the action begins). Warnings and narrative events end it through `dangerPause` (see below).
- **[Proposed]** Because Wait cannot share the queue with other actions, the earlier rule "the speed-up resets when another action completes" no longer applies. Every Wait starts at normal speed.
- **[Proposed]** The ramp curve and cap live in a data file, so they can be tuned without code changes. The current table (normal speed, 2x after 5 s, 5x after 15 s, 10x after 30 s) is a **[PLACEHOLDER]**.
- **[Proposed]** Wait is available everywhere and earns no familiarity.

## Pause, danger pause, and focus

- **[Decided]** Spacebar pauses and unpauses at any time. It is the default pause key, especially for the Steam and itch.io releases.
- **[Decided]** The game auto-pauses when the browser tab is **hidden** (switched away from or minimized), and shows a clear "Paused" indicator. It does **not** pause when the window merely loses focus, so the game can be played on a second screen. Returning to the tab does not unpause. The player presses the pause key. The tab-hidden pause uses a one-way `pauseGame` function that never unpauses.
- **[Proposed]** The pause key overrides the browser's default behavior of activating the focused button with spacebar.
- **[Proposed]** Keys route through an input module mapping key codes to named commands, so the default can change or be rebound later.
- **[Decided]** There is a shared **`dangerPause`** function, called whenever something significant happens that the player needs a moment to react to: the low-resource warning now, narrative events later, and failed or stalled actions when the setting allows.
- **[Proposed]** `dangerPause` pauses the game, records a short reason in `pauseReason` (for example `warning:water` or `failed:repair`), ends any running Wait, and writes an optional message to the log. If the game is already paused, the first reason is kept.
- **[Proposed]** A player pause (spacebar) is not a danger pause and leaves the reason empty. Unpausing clears any reason.
- **[Decided]** The low-resource auto-pause is on by default. Eventually one setting will turn it off for all resources. Story dangers cannot be bypassed. Wait also triggers it.
- **[Decided]** The failure pause is a separate setting: none, all, or important only (default).
- **[Decided]** Once there is a UI, a low resource should stand out (for example flashing once it is low).
- **[Decided]** Accessibility for the highlight (a non-moving version for reduced motion, and not relying on colour alone) is deferred until the UI is closer to a testable product.

## Controls on screen

- **[Decided]** A running/paused button pauses on click, with the Wait button above it. The queue panel shows the estimated queue time and the loop time (see `ui-design.md`).

## Order of one game step

- **[Proposed]** `stepGame` does the following, in order, and does nothing at all if the game is dead, paused, or idle (nothing running, nothing queued and no Wait):
  1. Move the clock forward one step.
  2. If nothing is running, start the next queue entry. Entries that cannot start are dropped and logged at no cost, and this repeats until one starts or the queue is empty.
  3. Advance the running action: pay any consumption marks crossed (stop the action if the items are missing), advance progress, and on completion apply effects and consume completion items.
  4. Advance the Wait timer, if waiting, then any active effects.
  5. Reveal any needs that are due, then update room air and drain revealed needs (see `survival.md`).
  6. Use inventory items where the full refill fits and the item is not cooling down (see `inventory-and-items.md`).
  7. Check warnings (may call `dangerPause`).
  8. Check death (may call `killPlayer`).
- **[Proposed]** Starting the next entry at the top of the step means an action that finishes or stops on one step hands over to the next one on the very next step with no idle gap, and the first action of an idle queue gets progress on the step it starts.
- **[Decided]** Replenishing happens before the death check, so an item can save the player on the step a resource hits zero.

## Prerequisites

- **[Decided]** Some actions have prerequisites. You cannot eat bread without bread, even with 1 bread and the action queued 9 times.
- **[Decided]** Prerequisites are declared in each action's data (what it requires, consumes, produces).
- **[Decided]** Prerequisites are checked **only when the action is about to start** (the lenient option). The strict option (refuse to queue anything that would be impossible) was rejected because queueing in anticipation matters more. A UI hint that marks queued items that look impossible stays possible later, without ever blocking.
- **[Decided]** Items are consumed **on completion** when an action uses one of an item, and **periodically during the action** when it uses a larger quantity. See `queue.md`.

## Tick loop (how time advances)

Decided in the tick loop design conversation. Code reference: `docs/tick-loop.md` (written by a ticket).

- **[Decided]** The engine advances in small fixed steps. The UI triggers the steps at a steady real-time rate.
- **[Decided]** Step size: **100 ms**, one named constant (`STEP_MS`), easy to change. Not a measured optimum.
- **[Decided]** Store game time as **integer milliseconds** to avoid floating-point drift.
- **[Decided]** The UI redraws once per display frame using `requestAnimationFrame`. On each redraw: measure the real time since the last redraw, cap it, convert it to game time (Wait speed, debug multiplier), add any leftover, and run as many whole steps as that covers.
- **[Decided]** Two safety caps, both named constants:
  - `MAX_FRAME_MS` = **100**: the most real time one redraw can count for. A freeze or a sleeping computer counts as at most 100 ms. **[Open]** If playtesting shows stutter, try 250 (parked in the Later milestone).
  - `MAX_STEPS_PER_FRAME` = **50**: the most steps one redraw may run after any speed-up. Excess time is thrown away. Not reached at today's speeds; it guards against a mistyped speed.
- **[Decided]** Slow devices run **slower**, not faster to catch up. Catching up would make a struggling device even slower.
- **[Decided]** If a pause or death interrupts a batch of steps, the loop **stops at once and throws away the leftover time**.
- **[Decided]** Pausing freezes everything. While the game is paused or over, the loop keeps its timing record empty, so the first redraw after unpausing (or after the tab becomes visible again) starts timing fresh and counts nothing.
- **[Decided]** The Wait speed is read **once per redraw**.
- **[Decided]** A single debug speed multiplier (`DEBUG_SPEED`, default 1) is applied together with the Wait speed. It is for development only.
- **[Decided]** Code layout: the calculations (`calculateSteps`, `runSteps`, `runFrame`) live in `src/ui/tick.js`, which never mentions the browser so `npm test` can check it. The thin browser part lives in `src/ui/loop.js`. As much as possible stays testable.
- **[Decided]** Progress bars: with 100 ms steps, bars on short actions would move in visible jumps. A one-line CSS glide is ticketed at the end of the M1 UI work. Smoothing is purely visual and never decides when an action completes. Actions shortened to a single step cannot be smoothed and will need another cue (parked).
- **[Decided]** Low-resource highlight: a slow pulse (about once per second). The steady reduced-motion version and a cue that does not rely on colour are deferred until the UI is closer to a testable product, since its layout will change a lot. **[Open]** Whether a text label (such as LOW) is added is parked for the resource bar design conversation.
- **[Decided]** Electron and Steam: nothing special now. Revisit at M6 (the loop uses only standard browser features).
- **[Decided]** Loading a save starts the game paused and cancels any Wait. Closing the tab does not save (see `loops-screens-and-saving.md`).
- **[Decided]** This replaces the earlier idea of a wall-clock timestamp clock. Since time passes only through actions, background tabs and offline progress do not affect the engine, and it stays deterministic for testing.
