# Roadmap

Structure: **milestone > epic > ticket.** Epics below are a draft. Tickets are written only after the relevant design doc is signed off, so nothing gets written twice.

## Ticket size standard

**[Decided]** About five small tickets per epic, each a discrete step with a testable outcome. Example epic, confirmed as the right size:

**Epic: Game clock**
- Create `clock.js` with a game-time value starting at 0 (stored as integer milliseconds)
- Add a function that returns the current game time
- Add a function that advances game time by N seconds
- Log the clock to the console after advancing, to verify it works
- Reject negative or non-numeric values passed to the advance function

Each ticket has a short description, a "done when" line, and a test where the output is testable. Descriptions are explicit and hand-holding, and contain no full code.

## Milestones (draft)

### Design phase (before M1 completes)
Output: the docs in this folder. The remaining design conversations are listed in order in `open-questions.md`. Conversation 1 (queue validation and prerequisites) is done and is written up in `queue.md` and `combined-actions.md`. Still-to-write docs: text model, narrative moments and goals, first playable content, early content milestones.

### M0: Project setup
Complete. Repo, structure, tests, board, issue template, CI workflow.

### M1: Vertical slice
One action, one resource, one progress bar, one log line, one way to die, end to end.

| Epic | State | Ticket file |
|---|---|---|
| Game clock | Built | `m1-a.json` |
| Game state | Built | `m1-a.json` |
| Actions | Built; one fix ticket added | `m1-a.json`, `m1-c.json` |
| Resource drain | Partly built; `dangerPause` added | `m1-b.json`, `m1-c.json` |
| Wait | Ticketed | `m1-b.json` |
| Text log | Ticketed | `m1-b.json` |
| Death causes | Ticketed (4 tickets) | `m1-c.json` |
| Loop end on death | Ticketed (3 tickets) | `m1-c.json` |
| Input (pause) | Engine side ticketed (3 tickets); the keyboard listener waits for the UI conversation | `m1-c.json` |
| Basic UI | Not ticketed yet; waits for the UI tick-loop conversation | |

`m1-b-updates.json` holds four rewritten tickets from `m1-b.json` (warning, Wait ending, warning log, Wait data) to match the `dangerPause` design and the `defs.js` bundle.

### M2: Core systems
Draft epics: Multiple actions and resources, **Queue**, **Start checks and failures**, **Queue display helpers**, **Inventory and auto-use**, **Item consumption**, **Action visibility and world flags**, Locations and movement, Persistence rules (including meta state), Prerequisites, Familiarity (placeholder model, floor classes, one-step minimum), Save/load and resume (localStorage, one slot, import/export), Settings, Input module and rebinding hooks.

| Epic | State | Ticket file |
|---|---|---|
| Queue | Ticketed (7 tickets) | `m2-a.json` |
| Start checks and failures | Ticketed (6 tickets); uses a thin placeholder inventory and one requirement kind (items) until the inventory and action data format conversations | `m2-a.json` |
| Queue display helpers | Ticketed (2 tickets) | `m2-a.json` |
| Item consumption (on completion, and spread over progress) | Not ticketed; waits for the inventory and action data format conversations | |
| Action visibility and world flags | Not ticketed; waits for the action data format conversation | |
| Combined Actions | Designed in outline, **not in M2** (`combined-actions.md`) | `later-b.json` |

### M3: Loops and meta progression
Draft epics: Loop reset, Loop summary screen, Knowledge system, Station map view, Screen flow (menu, game, summary).

### M4: Narrative and dynamic text
Draft epics: Narrative moments (triggers and effects, including triggering death causes and danger pauses), Text variants by progress and familiarity, Goals and challenges, Combined Actions (once the action data format exists).

### M5: Content and polish

### M6: Release
itch.io first, Steam later (verify current Steam requirements).

### Parking lot (milestone: Later)
Issues labeled `decision` and `later`. See `open-questions.md`.

## Creating tickets on GitHub

- **[Decided]** Claude writes tickets into a JSON file with titles, descriptions, acceptance criteria, labels, and milestones. You run scripts locally that create them through the `gh` CLI.
- Setup on your side: the `gh` CLI, signed in (`gh auth login`), run from the root of the repo.
- **To create new tickets:** `node scripts/create-tickets.mjs tickets/<file>.json` for a dry run, then add `--create`. Tickets whose title already exists are skipped, so it is safe to run twice. Labels and milestones must already be in `tickets/config.json`.
- **To rewrite existing tickets:** `node scripts/update-tickets.mjs tickets/<file>.json` for a dry run, then add `--update`. Issues are matched by exact title, and only the description text changes. To rename a ticket, edit it on GitHub by hand.
- Ticket files so far: `m0.json`, `m1-a.json`, `m1-b.json`, `m1-b-updates.json`, `m1-c.json`, `m2-a.json`, `later.json`, `later-b.json`.
