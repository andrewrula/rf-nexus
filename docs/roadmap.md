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

Each ticket should have a short description and a "done when" line.

## Milestones (draft)

### Design phase (before M1)
Output: the docs in this folder. Remaining design tickets:
- Locations and movement (details beyond what is in `locations-and-persistence.md`)
- Queue validation and prerequisites (deferred by you; see `open-questions.md`)
- Loop and meta-progression model (detailed)
- Text model: how descriptions vary by progress and familiarity
- Narrative moments and goals
- First playable content (the actions, resources, and goal for loop 1)
- Early content milestones (what "playable", "fun for 10 minutes", and "full loop" each mean)

### M0: Project setup
- Create repo and deploy a blank page to GitHub Pages
- Set up project structure (`src/engine`, `src/ui`, `src/data`, `src/storage`) and ES-module loading
- Set up GitHub Projects board and labels (for example `[Engine]`, `[UI]`, `decision`, `later`)

### M1: Vertical slice
One action, one resource, one progress bar, one log line, one way to die, end to end.
Draft epics: Game clock, Game state (plain data), Actions (definition, run over time, progress as a fraction), Wait, Resource drain, Text log, Loop end on death, Input (pause), Basic UI.

### M2: Core systems
Draft epics: Multiple actions and resources, Queue (front/end insertion, cancel, auto-cancel/priming), Locations and movement, Persistence rules, Prerequisites (start-of-action check first), Familiarity, Save/load and resume, Settings, Input module and rebinding hooks.

### M3: Loops and meta progression
Draft epics: Loop reset, Loop summary screen, Knowledge system, Station map view, Screen flow (menu, game, summary).

### M4: Narrative and dynamic text
Draft epics: Narrative moments (triggers and effects), Text variants by progress and familiarity, Goals and challenges.

### M5: Content and polish

### M6: Release
itch.io first, Steam later (verify current Steam requirements).

### Parking lot (milestone: Later)
Issues labeled `decision` and `later`. See `open-questions.md`.

## Creating tickets on GitHub

- **[Proposed]** Claude writes tickets into a structured file (JSON or CSV) with titles, descriptions, acceptance criteria, labels, and milestones, plus a script that creates them through the `gh` CLI or the GitHub REST API. You run it locally.
- Setup on your side: a GitHub repo, the `gh` CLI (or Python), and a fine-grained personal access token limited to that repo with Issues read/write permission. Keep the token on your machine and never paste it into a chat.
- Alternatives: Claude Code (can run `gh` itself, more setup), or manual copy and paste for small batches.
- Not decided yet which route you will use.
