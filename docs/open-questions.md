# Open Questions and Parking Lot

Suggested GitHub treatment: one issue per item, labeled `decision` (and `later` where noted), in a "Later" milestone.

## Deferred or parked by you

| Item | Notes |
|---|---|
| **Offline bonus** | Whole game runs faster to compensate for offline time? Decide later. Cheap prep: one global speed multiplier plus a "last saved at" field in saves. |
| **Fast-forward for very long actions** | Possible second exception to the one-speed rule (for example actions that take hours, with a warning). Wait is currently the only exception. |
| **Queue validation and prerequisites** | You find projected-state validation complex and want to think it through explicitly. Include front vs end insertion and cancelling actions others depend on. Fallback for early milestones: check only when an action starts. |
| **Knowledge gating** | Action unavailable, or available but impractical, when the player lacks the knowledge? |
| **Off switch for low-resource auto-pause** | Planned setting, to build eventually. |

## Not yet confirmed

| Item | Current working proposal |
|---|---|
| Starting station layout | Sleeping quarters, corridor, galley, life support room |
| Loop summary contents | Time survived, actions completed, new familiarity levels, locations visited, permanent gains |
| What cancelling does to the queue | Remove the cancelled action plus anything that becomes invalid (earlier idea: clear everything behind it) |
| What ends a Wait | Runs until cancelled or interrupted by a warning or story event |
| Wait details | Available everywhere, earns no familiarity, resets when another action completes, triggers the low-resource auto-pause |
| Step size and tick loop | 100 ms steps, integer milliseconds, `requestAnimationFrame` redraw, safety caps |
| Familiarity curve and floors | Fast early gains tapering off, with a per-group floor |
| Consume timing for prerequisites | Items consumed on completion, not on start |
| Does health exist? | Parked for later along with temperature and power |
| How tickets are created on GitHub | Script (`gh` CLI or REST API) reading a JSON/CSV file |
| Tech details | Plain JavaScript with ES modules, GitHub Pages for playtests |

## Design docs still to write

- Locations and movement (detailed)
- Loop and meta-progression model (detailed)
- Text model: how descriptions change with progress and familiarity
- Narrative moments and goals (triggers and effects)
- First playable content: the actions, resources, and goal for loop 1
- Early content milestones: what "playable", "fun for 10 minutes", and "full loop" each mean
- Plot (still undecided; the theme is a space station with amnesia after an unknown accident)

## Possible later features mentioned

- Cosmetic in-fiction clock layered on top of real-second durations
- Station map view
- Keybinding customization
- Temperature and power needs
