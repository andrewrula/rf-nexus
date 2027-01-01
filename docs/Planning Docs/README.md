# Ringfall Loop Incremental: Design Docs

Index and overview for the project. Start here.

## Status tags used in every doc

- **[Decided]**: you stated it or explicitly agreed to it.
- **[Proposed]**: suggested by Claude, not yet confirmed. Treat as a working default.
- **[Open]**: not decided yet. See `open-questions.md`.
- **[PLACEHOLDER]**: a balance number or value that exists only so something can be built. Expect it to change after playtesting.

## Contents

| File | What it covers |
|---|---|
| `roadmap.md` | Milestones, epics, ticket sizing, ticket files and scripts |
| `first-playable-content.md` | Opening scene, opening actions, soft Act 1 tutorial, Glitch (new) |
| `time-and-actions.md` | Game time, actions, queue, Wait, pause, danger pause, cancelling, prerequisites, tick loop, order of a step |
| `survival.md` | Survival needs, drain, warnings, death causes, death priority |
| `inventory-and-items.md` | Inventory, items, auto-use of items |
| `locations-and-persistence.md` | Locations, movement, run state vs meta state, what resets |
| `familiarity-and-knowledge.md` | Familiarity (placeholder model, floor classes), knowledge, meta progression |
| `loops-screens-and-saving.md` | Loop end, death popup, summary screen, screen flow, saving, resume, settings |
| `queue.md` | Queue rules, failing, stacking, consumption, visibility |
| `action-data-format.md` | What an action can declare in its data |
| `ui-design.md` | Look and feel, layout, resource bars, action and queue rows, log |
| `combined-actions.md` | Groups of actions queued together |
| `open-questions.md` | Parking lot, decisions made, and the queue of design conversations |

Also in this folder, written by tickets rather than by design sessions: `state.md` (the run state fields) and `data-files.md` (every data file and its fields).

## Concept

- **[Decided]** Incremental/idler genre. Closest analogues: Terraformental and Infinite Loop: Incremental.
- **[Decided]** UI-only game. All information is text and simple UI elements such as progress bars.
- **[Decided]** The player chooses the next action. Feedback arrives through a text scroll.
- **[Decided]** The player overcomes narrative challenges by selecting actions that complete over time, while balancing survival needs (food, water, air) and juggling several goals at once.
- **[Decided]** Roguelike mechanics are required: loops, meta progression between loops, familiarity (actions get faster with repetition), and descriptive text that changes with progress and familiarity.
- **[Decided, tentative theme]** Someone stuck on a space station with amnesia after an unknown accident. The actual plot is still undecided.
- **[Decided]** Each loop opens with the player waking to a loud alarm while a large fire burns off the station's oxygen. The player has **Glitch**, a nanite swarm, inside them (see `first-playable-content.md`).
- **[Decided]** A loop ends when the player completes the entire game or dies. Death can come from a survival need reaching zero or from another cause (see `survival.md`).

## Tech approach

- **[Decided]** Mostly JavaScript (the language you know best), running in the browser.
- **[Decided]** Plain browser JavaScript with ES modules, no framework at first. A build tool such as Vite can be added later.
- **[Decided]** Automated tests use Node's built-in test runner (`npm test`). Every ticket with a testable output includes a test.
- **[Proposed]** Host playtest builds free on GitHub Pages.
- **[Decided]** Eventual ports to itch.io and Steam if the game gets far enough.
  - itch.io runs HTML5 games directly (upload a zip).
  - Steam is usually reached by wrapping the web game in a desktop shell such as Electron, plus a library for Steam features. Verify current Steam requirements when closer.

## Architecture principles

These keep the Steam/itch.io door open and keep the code easy to test.

1. **[Proposed] Engine and UI are separate.** Game rules live in code that never touches the page. A thin UI layer reads state and draws it.
2. **[Proposed] Content lives in data files, not code.** Actions, needs, death causes, items, prerequisites, effects, and text variants are data. Adding content should not mean rewriting systems.
3. **[Proposed] All game state is plain data** (numbers, text, lists, simple objects). No functions or page references. This makes saving, resuming, and cloud saves straightforward.
4. **[Proposed] One storage module.** The rest of the game only calls "save" and "load". Browser storage today, files on Steam later. Every save carries a version number.
5. **[Proposed] Input goes through a small input module** that maps key codes to named commands ("Space" maps to "togglePause"), so keys can be changed or rebound later.
6. **[Proposed] Settings are a third kind of data**, separate from run state and meta state (see `locations-and-persistence.md`).
7. **[Decided]** Time is a simulation, not wall-clock time (see `time-and-actions.md`).
8. **[Proposed] One function for every "stop and get the player's attention" moment** (`dangerPause`), so warnings and story events behave consistently.

## Working agreements

- **[Decided]** You write most of the code. Claude helps with design, tickets, explanations, and reviews.
- **[Decided]** Work is tracked on GitHub using three levels: milestone, epic, ticket.
- **[Decided]** Tickets are small and discrete, so you do not get lost. The "Game clock" epic in `roadmap.md` is the standard size. Ticket descriptions are explicit and hand-holding, and contain no full code, because learning is a major goal.
- **[Decided]** Tickets are created by script from JSON files (see `roadmap.md`).
- **[Decided]** Design work comes before the vertical slice. Design outputs are short docs in `docs/` (these files).
