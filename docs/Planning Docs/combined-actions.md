# Combined Actions

Groups of actions that are frequently taken together (gathering a set of supplies) or in sequence (travelling through intermediary areas). Inspired by the Combined Actions in Terraformental.

**Status: designed in outline, not scheduled.** Not in M2. The action data format is settled (`action-data-format.md`), and nothing in it blocks this feature. Status tags are explained in `README.md`.

## Decisions

- **[Decided]** The game gets Combined Actions eventually, but not in M2.
- **[Decided]** The tutorial has a large combined action, and a shorter one is expected to be among the first the player finds (see below). That makes it doubtful that the feature can be left out of 1.0. **[Open]** Confirm.
- **[Decided]** A Combined Action **expands at queue time** into its component actions. The queue receives ordinary actions, so stacking, failure, cancelling, partial progress, consumption and familiarity all work with no special cases.
- **[Decided]** A component can be included even if it is **not visible or possible yet** at queue time, as long as it is expected to be by the time it runs. Example: "Gather Resources" includes "Open Locker" then "Grab Data Disk", even though Grab Data Disk has no button until the locker is open.
- **[Decided]** Group visibility is hidden until the component actions have been done a number of times.
- **[Decided]** Components can be added conditionally (for example batteries from a hidden cache the player knows about).
- **[Decided]** A time discount beyond normal familiarity is wanted, but is a later development.

## Design goals

- **[Decided]** Combined Actions must be flexible and able to absorb additional sub-actions as the game goes on.
- **[Decided]** They should feel seamless to the player.
- **[Decided]** They should not require endless maintenance from you.
- **[Open]** How to decide what belongs in a Combined Action, and how to identify combined-action loops.
- Possible later step: ask Shadow Sound about their thinking while developing.

## Early Combined Actions

- **[Decided]** A large tutorial combined action runs through the opening area. The current idea:
  Wake Up, Use Injector, Focus, Enter Door Code, Go to Control Room, Activate Terminal, Vent Oxygen, Close Vents, Disable Alarm.
- **[Decided]** A shorter one is expected to be among the first the player finds: enter the door code, go into the control room and activate fire suppression.
- **[Open]** How the two relate. The choices are: (A) the short one is a separate group that sits inside the big one, which needs groups inside groups; (B) it is the same group at an earlier stage, starting small and growing as the player learns more; (C) they are two independent groups.
- **[Open]** How the group is unlocked and shown. Knowledge of the door code could decide whether the early steps are included.
- See `first-playable-content.md`.

## Two kinds of condition

Inclusion and start checks are separate questions (see the table in `queue.md`).

- **[Proposed]** `includeIf` on a component: "should this be part of the group?" Evaluated **once, at queue time**, against **knowledge and completion counts** (meta state), which cannot change while the queue is being built.
- **[Proposed]** `requires` on an action: "can this start now?" Evaluated **when the action starts**, as for every other action. A failure removes that one action, and is logged if the action has failure text.

The engine never predicts the queue. The **order of the components** guarantees dependencies: Open Locker comes before Grab Data Disk, so by the time Grab Data Disk starts, the locker is open. If Open Locker fails (for example the player lacks the code), Grab Data Disk fails at its own start check.

## Data sketch (not final)

```
gather_resources
  name: "Gather Resources"
  visibleWhen: take_food and fill_water each completed at least N times
  components:
    - take_food
    - fill_water
    - open_locker       includeIf: knows "locker_has_data_disk"
    - grab_data_disk    includeIf: knows "locker_has_data_disk"

grab_data_disk
  visibleWhen: world flag locker_open
  requires: world flag locker_open
```

## Behaviour

- **[Proposed]** Group rows follow the queue row style in `ui-design.md`.

- **[Proposed]** Expanded entries carry a group tag `{ id, instance }`. The UI draws entries that share an instance as one group, and a stack of groups can show as a multiplier.
- **[Proposed]** Cancelling the group header removes all of its remaining entries. Components can still be cancelled one at a time.
- **[Proposed]** Each component completes as an ordinary action and earns its own familiarity. The group discount, when built, is one more duration multiplier.
- **[Proposed]** Group visibility uses completion counts that familiarity already tracks (meta state), so it needs no new storage.
- **[Proposed]** Everything in the expanded group is plain data, so saves and resume need nothing new.

## Known limits and open points

- **[Decided, accepted]** Because expansion happens at queue time, a component that only **becomes known mid-queue** is not picked up. The player re-queues. A hybrid ("pending" slots re-checked when the group's turn comes) is possible later if playtesting shows it matters.
- **[Decided]** A route of several moves survives location changes: entries from the same Combined Action as the finished move are kept. See `queue.md`.
- **[Open]** Whether groups can contain other groups.
- **[Open]** How a group lists its components to the player before the first use.
