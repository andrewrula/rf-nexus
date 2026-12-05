# Familiarity and Knowledge (Meta Progression)

Meta progression has two pillars: **familiarity** (a continuous speed-up) and **knowledge** (discrete facts the player has learned).

## Familiarity

- **[Decided]** Actions take less time the more they are done.
- **[Decided]** Familiarity is earned on true completion only.
- **[Decided]** Similar or identical actions in different locations **share** familiarity. Opening one airlock improves speed with all airlocks.
  - **[Proposed]** Implementation: each action declares a **familiarity group** (a short key such as `open_airlock`). Familiarity is tracked per group, not per action. Unique actions get a group of their own. One group per action in the first version.
- **[Decided]** Benefits apply **immediately within the current loop**. The second airlock is faster than the first even before the player has died.
- **[Decided]** Familiarity carries across loops (it lives in meta state).
- **[Decided]** Familiarity is **continuous and invisible**. The only visible effects are shorter durations and changed descriptive text. There are no named tiers.
- **[Decided]** Familiarity numbers may be added to tooltips, hidden by default (a setting).
- **[Proposed]** Familiarity is a single number per group. A curve converts it into a duration multiplier: fast early gains that taper off.
- **[Proposed]** Each group sets a **floor** in its data file, so no action reaches zero seconds. Floors are tunable per group.
- **[Proposed]** Text variants declare the familiarity range where they apply (for example "from 5 up to 12"). These thresholds are an authoring tool and never appear on screen.
- **[Proposed]** A running action is not disrupted when familiarity improves, because progress is stored as a fraction. It just finishes sooner.
- Pending balance numbers (curve shape, floors) belong to the first-playable-content design.

## Knowledge

- **[Decided]** What the player carries between loops is **knowledge, not possessions**. At minimum:
  - **learned codes**
  - **knowledge of the station**, which may eventually be rendered as a simple map
  - **knowledge of how to do certain things** (for example, how to fix a machine)
- **[Decided]** The player does not simply start loops with more things. The hard reset to having nothing, and resetting everything in the loop, is important.
- **[Decided]** Loop conditions change only through specific narrative moments.
- **[Proposed]** Knowledge is stored in meta state as simple named entries (for example `knows_airlock_code`, `knows_repair_pump`).
- **[Proposed]** Knowledge is learned by completing actions ("learn" is one more kind of action effect).
- **[Proposed]** Knowledge slots into prerequisites. An action can require items and can also require knowledge.
- **[Proposed]** The station map is a view over knowledge. Each location and connection the player has learned counts as a known fact, so the map needs no new engine concepts.
- **[Proposed]** Every loop starts from a fixed template. Only narrative moments modify it, so there is no generic starting-bonus system to build.
- **[Open, deferred by you]** When the player lacks a piece of knowledge, is the action **unavailable** (hidden or locked) or **available but impractical** (for example very slow, or with a chance of failing)? Locking is simpler and gives clearer progression. Blind attempts are more flavorful but add systems. Both could be used for different kinds of knowledge.
- **[Open]** Narrative moments (triggers and effects) need their own design doc.
