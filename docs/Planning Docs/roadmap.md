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

## Dependencies

- **[Decided]** Dependencies are planned whenever tickets are written, so the order of work is clear.
- They are kept in one file, `tickets/dependencies.json`, and shown on GitHub as "blocked by" links.
- `scripts/link-tickets.mjs` applies the file. Run it after creating tickets, or whenever the file changes. It adds links and never removes them.

## Milestones (draft)

### Design phase (before M1 completes)
Output: the docs in this folder. The remaining design conversations are listed in order in `open-questions.md`. Conversations 1 (queue), 2 (tick loop), 3 (inventory and auto-use) and 4 (action data format) are done. Conversations 5 (locations and movement), 6 (meta state) and 7 (saving) are done. Conversation 8 (resource needs) is done. Conversation 9 (resource bars and UI) is done (`ui-design.md`). Large Objects and Systems is next. Still-to-write docs: text model, narrative moments and goals, early content milestones.

### M0: Project setup
Complete. Repo, structure, tests, board, issue template, CI workflow.

### M1: Vertical slice
One action, one resource, one progress bar, one log line, one way to die, end to end.

| Epic | State | Ticket file |
|---|---|---|
| Game clock | Built | `m1-a.json` |
| Game state | Built | `m1-a.json` |
| Actions | Built | `m1-a.json`, `m1-c.json` |
| Resource drain | Built | `m1-b.json`, `m1-c.json` |
| Wait | Built | `m1-b.json` |
| Text log | Built | `m1-b.json` |
| Death causes | Built (data, `killPlayer`); `checkDeath` next | `m1-c.json` (`checkDeath` revised in `m1-d-updates.json`) |
| Loop end on death | Built | `m1-c.json` |
| Input (pause) | Built | `m1-c.json` |
| Warning cleanup | Built (4 tickets): move the warning onto `dangerPause`, fix the `warned` flags | `m1-d.json` |
| Small fixes before the UI | Built, including food drain set to 0 | `m1-d.json` |
| Tick loop maths | Built | `m1-d.json` |
| Browser loop | Built  | `m1-d.json` |
| Input (keyboard) | Built | `m1-d.json` |
| UI logic | Built | `m1-d.json` |
| UI drawing | Built | `m1-d.json` |
| UI feedback and wiring | Built | `m1-d.json` |
| M1 exit check | Built | `m1-d.json` |

**M1 is done when** the vertical slice works end to end on the public GitHub Pages page: a player can drink water, wait (with the speed-up), see the log, get a low-water warning that pauses the game, resume with the spacebar, die, see the death popup, and start a new loop, and `npm test` passes. The M1 exit check epic holds the checklist.

`m1-b-updates.json` holds four rewritten tickets from `m1-b.json` (warning, Wait ending, warning log, Wait data) to match the `dangerPause` design and the `defs.js` bundle. Some of that work was built before `dangerPause` existed, so the Warning cleanup epic moves it over. `m1-d-updates.json` holds the rewritten `checkDeath` ticket, which now accounts for food no longer draining.

### M2: Core systems
Draft epics: Multiple actions and resources, **Queue**, **Start checks and failures**, **Queue display helpers**, **Inventory and auto-use**, **Item consumption**, **Action visibility and world flags**, Locations and movement, Persistence rules (including meta state), Prerequisites, Familiarity (placeholder model, floor classes, one-step minimum), Saving (profiles, autosave, manual saves, import/export), built early in M2 once some content exists, Settings, Input module and rebinding hooks.

| Epic | State | Ticket file |
|---|---|---|
| Queue | Ticketed (7 tickets) | `m2-a.json` |
| Start checks and failures | Ticketed (6 tickets), two rewritten in `m2-a-updates.json` | `m2-a.json` |
| Queue display helpers | Ticketed (2 tickets) | `m2-a.json` |
| Item consumption | Ticketed (3 tickets) | `m2-b.json` |
| Action effects and requirements | Ticketed (4 tickets) | `m2-b.json` |
| Progress rules and limits | Ticketed (2 tickets); `room` in `m2-c.json`, `neverReset` in `m2-h.json` | `m2-b.json` |
| Speed factors | Ticketed (1 ticket) | `m2-b.json` |
| Active effects | Ticketed (3 tickets) | `m2-b.json` |
| Locations and movement, travel and the queue, location stock | Ticketed | `m2-c.json` |
| Idle time (M1 fix) | Ticketed (1 ticket) | `m2-e.json` |
| Idle rule test (before the Queue) | Ticketed (1 ticket) | `m2-f.json` |
| Small fixes: warning pause reason | Ticketed (1 ticket) | `m2-f.json` |
| Air, hidden needs, tutorial air, air display | Ticketed | `m2-e.json` |
| Save format | Ticketed (5 tickets) | `m2-d.json` |
| Profiles and storage | Ticketed (6 tickets) | `m2-d.json` |
| Export and import | Ticketed (2 tickets) | `m2-d.json` |
| Save triggers | Ticketed (3 tickets); the location-change hook waits for Locations | `m2-d.json` |
| Save screens | Ticketed (5 tickets) | `m2-d.json` |
| Death window | Ticketed (2 tickets) | `m2-d.json` |
| UI layout, resource bars, action list, log, queue panel | Ticketed | `m2-g.json` |
| UI features waiting on other systems | Ticketed (Later) | `m2-g.json` |
| Meta in play, Knowledge, Once-ever actions, Never-reset progress | Ticketed | `m2-h.json` |
| Items and auto-use, Inventory panel | Ticketed | `m2-h.json` |
| Settings, Familiarity, Stop before completion, Hidden actions | Ticketed | `m2-h.json` |
| Combined Actions | Designed in outline, **not in M2** (`combined-actions.md`) | `later-b.json` |

### M3: Loops and meta progression
Draft epics: Loop reset, Loop summary screen, Knowledge system, Station map view, Screen flow (menu, game, summary).

### M4: Narrative and dynamic text
Draft epics: Narrative moments (triggers and effects, including triggering death causes and danger pauses), Text variants by progress and familiarity, Goals and challenges, Combined Actions.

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
- Ticket files so far: `m0.json`, `m1-a.json`, `m1-b.json`, `m1-b-updates.json`, `m1-c.json`, `m1-d.json`, `m1-d-updates.json`, `m1-e.json`, `m2-a.json`, `m2-a-updates.json`, `m2-b.json`, `m2-b-updates.json`, `m2-c.json`, `m2-d.json`, `m2-e.json`, `later.json`, `later-b.json`, `later-c.json`, `later-d.json`, `later-e.json`, `m1-f-updates.json`, `m2-f.json`, `m2-g.json`, `m2-e-updates.json`, `m2-h.json`, `m2-h-updates.json`.

## To be ticketed

Designed or partly designed, but needing decisions before tickets:

- Opening actions (durations, text, Focus hints, knowledge-dependent names)
- Food items and the walk out of the tutorial
- Codex and station map
- Combined Actions
