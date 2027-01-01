# Familiarity and Knowledge (Meta Progression)

Meta progression has two pillars: **familiarity** (a continuous speed-up) and **knowledge** (discrete facts the player has learned).

## Familiarity

- **[Decided]** Actions take less time the more they are done.
- **[Decided]** Familiarity is earned on true completion only.
- **[Decided]** Similar or identical actions in different locations **share** familiarity. Opening one airlock improves speed with all airlocks.
  - **[Proposed]** Implementation: each action declares a **familiarity group** (a short key such as `open_airlock`). Unique actions get a group of their own. One group per action in the first version.
  - **[Decided]** Completion counts are stored **per action** in meta state. A group's familiarity is the sum of its actions' counts, so actions can be regrouped without losing history.
- **[Decided]** Benefits apply **immediately within the current loop**. The second airlock is faster than the first even before the player has died.
- **[Decided]** Familiarity carries across loops (it lives in meta state).
- **[Decided]** Familiarity is **continuous and invisible**. The only visible effects are shorter durations and changed descriptive text. There are no named tiers.
- **[Decided]** Tooltips show familiarity so the player can see the benefit. It is a setting, displayed for now for testing; the default is decided later.
- **[Decided]** Tool and condition **speed factors** stack multiplicatively with familiarity. See `action-data-format.md`.
- **[Proposed]** Familiarity is a single number per group. A curve converts it into a duration multiplier: fast early gains that taper off.
- **[Proposed]** A running action is not disrupted when familiarity improves, because progress is stored as a fraction. It just finishes sooner.
- **[Proposed]** Text variants declare the familiarity range where they apply (for example "from 5 up to 12"). These thresholds are an authoring tool and never appear on screen.

### Placeholder model (all numbers are **[PLACEHOLDER]**)

- **[PLACEHOLDER]** Each true completion adds 1 to the action's group. (Later, some actions might add more.)
- **[PLACEHOLDER]** The duration multiplier starts at 1.0 and moves toward the floor: each completion closes about 15% of the remaining gap (a decay of 0.85 per completion).
- **[PLACEHOLDER]** Example, Drink Water authored at 5 seconds, standard floor 0.30:

| Completions | Multiplier | Duration |
|---|---|---|
| 0 | 1.00 | 5.0 s |
| 1 | 0.90 | 4.5 s |
| 3 | 0.73 | 3.6 s |
| 5 | 0.61 | 3.1 s |
| 10 | 0.44 | 2.2 s |
| 20 | 0.33 | 1.6 s |

### Floors

- **[Decided]** Every group has a **floor** set in its data, so no action reaches zero seconds. Floors are tunable per group.
- **[Decided]** **No duration ever drops below one engine step (100 ms)**, whatever the floor says.
- **[Decided]** The floor placeholder should be lower than the first proposal (0.40).
- **[Proposed]** Floor **classes** as an authoring convenience: an action picks a class instead of a raw number, and can override it. **[PLACEHOLDER]** classes:
  - Trivial, 0.05: becomes nearly instant (opening a familiar door)
  - Standard, 0.30: the default
  - Practical, 0.60: has real-world limits (a long repair)
- Pending balance numbers (curve shape, decay, floors, classes) belong to the first-playable-content design and playtesting.

## Knowledge

- **[Decided]** What the player carries between loops is **knowledge, not possessions**. At minimum:
  - **learned codes**
  - **knowledge of the station**, which may eventually be rendered as a simple map
  - **knowledge of how to do certain things** (for example, how to fix a machine)
- **[Decided]** Completed actions carry over the knowledge they gave, but **not changes to the world state**. Example: the player remembers the control room door code, but the door is locked again when the next loop starts.
- **[Decided]** The player does not simply start loops with more things. The hard reset to having nothing, and resetting everything in the loop, is important. (This includes the inventory; see `inventory-and-items.md`.)
- **[Decided]** Loop conditions change only through specific narrative moments.
- **[Decided]** Knowledge can change how things are shown. Example: the Check Label action permanently renames the "Injector" to "Healing Nanites", and on the next loop the label is already checked. It is also the first, simple tutorial for how knowledge works. See `first-playable-content.md`.
- **[Decided]** Knowledge is stored in meta state as **key: true/false** pairs (for example `metaState.knowledge.knows_airlock_code`).
- **[Proposed]** A small helper returns false for a key that was never set, and a test checks that every key used in the data is spelled correctly.
- **[Decided]** Anything a once-ever action reveals is stored as knowledge, never as a world flag.
- **[Proposed]** Knowledge is learned by completing actions ("learn" is one more kind of action effect).
- **[Proposed]** Knowledge slots into prerequisites. An action can require items and can also require knowledge.
- **[Proposed]** The station map is a view over knowledge. Each location and connection the player has learned counts as a known fact, so the map needs no new engine concepts.
- **[Proposed]** Every loop starts from a fixed template. Only narrative moments modify it, so there is no generic starting-bonus system to build.
- **[Decided]** **Glitch upgrades** are one of the most significant progressions in the game. Glitch grows stronger by absorbing nanites and functionalities at terminals across the station. Each upgrade adds capabilities and unlocks new areas to explore. See `first-playable-content.md`.
- **[Decided]** Glitch is the one thing that physically persists between loops. Upgrades **persist**, and the absorbed nanites **no longer exist in the world** on later loops. This is a **general mechanism**: removing nanites that cause problems elsewhere makes those areas work differently, generally better, in later loops. It is an exception to the rule that world changes do not carry over.
- **[Decided]** Absorbing is a **normal action** (working name **Absorb Nanites**) with effects. It should mostly follow the knowledge rules.
- **[Decided]** Each absorption is stored as a **knowledge key** with a **descriptive name** (named for what was absorbed). There is no separate list of upgrade flags.
- **[Decided]** Each upgrade's data lists its world changes. When a loop is built, knowledge is read to decide which version of each area to create.
- **[Decided]** Glitch's upgrades are stored with knowledge, because knowledge can also change how the world is perceived and built.
- **[Decided]** Missing knowledge **locks** the action. Actions that are possible but impractical (digging without a shovel) use a speed factor instead.

## Meta state

- **[Decided]** Meta state holds everything the player has learned or that persists through loops. It records what the player did or learned; everything else is worked out from that.
- **[Decided]** Contents:
  - completion counts per action
  - knowledge (including absorbed upgrades)
  - `neverReset` progress
  - hidden actions
  - `loopNumber`
  - item priorities (High, Mid, Low or None), set during play
  - panels already discovered (see `ui-design.md`)
- **[Decided]** Meta state belongs to one save file. Each new save has its own, independent meta state. A new loop never erases it.
- **[Open]** How future-loop unlocks are authored. Deferred to the content milestones conversation.
- **[Open]** Narrative moments (triggers and effects) need their own design doc.
