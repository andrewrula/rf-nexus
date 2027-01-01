# First Playable Content: Act 1 Opening

The opening of a loop, the soft Act 1 tutorial, and the characters in it. Status tags are explained in `README.md`. Anything tagged **[Open]** is an idea that is still being worked out. Action names are working names and are expected to change.

## Opening scene

- **[Decided]** At the start of the loop the player is woken in a room on a station where a fire is burning. A loud alarm is sounding and it hurts their ears.
- **[Decided]** The fire is described in the lore text as large but **away from the pathways**. It is not an immediate burning danger to the player's health. Its danger is to the **air supply**, because it burns off the oxygen and makes the air drain much faster (see `survival.md`).
- **[Decided, tentative]** The player is probably **not** impaled. That would set a much darker tone than you want right at the start.
- **[Decided]** All resources (air, water and food) are **hidden at first** and are revealed again each loop: air shortly after the start, water in the control room, food on the walk out of the tutorial (see `survival.md`).

- **[Decided]** The first screen shows only the actions list and the log. Other panels fade in as they become relevant (see `ui-design.md`).

## Characters and names

- **[Decided]** **Glitch** is a nanite swarm that lives inside the player. Healing is one of the things it can do, but not the only one.
- **[Decided]** Glitch is very weak from the events before the loop starts. At first the player can only talk to it at a **terminal**.
- **[Decided]** Glitch is the one thing that **physically persists between loops**.
- **[Decided]** Glitch grows stronger by **absorbing other nanites and functionalities at terminals across the station**. This will ultimately be one of the most significant progressions in the game. Each upgrade gives Glitch more capabilities, which in turn unlock new areas to explore.
- **[Decided]** Upgrades **persist**. The nanites Glitch absorbs **no longer exist in the world** on later loops. This may cause world-state changes that also persist (an exception to the usual rule; see `locations-and-persistence.md`).
- **[Open]** Whether Glitch can later speak away from a terminal (for example near a radio, or anywhere).
- **[Decided]** **Herensoge** is the name of a ship and metaphysical being in this world. Earlier notes called it "the Herron shoes", which was a dictation error. Its role will be worked out **much later**.
- **[Decided]** The boss's desk should hold some power bars as a **Terraformental homage**. (Earlier notes said "feral homage", also a dictation error.)

## Opening action sequence

Working names and a working order. These are the actions a first-time player meets.

| Order | Action | Result or note |
|---|---|---|
| 1 | Wake Up | |
| 2 | Check Label | Optional. Once ever: it disappears once done (see below) |
| 3 | Use Injector | The injector holds the healing nanites (Glitch). It already starts in the player's hand |
| 4 | Focus | Comes after the injector, once the player feels a little better and can take stock |
| 5 | Look Around | A **one-time action** (once ever). Reveals the door |
| 6 | Try Door | It is locked |
| 7 | Break Down Door | Does not work (see below) |
| 8 | Enter Door Code | Only available once the code is known |

- **[Decided]** **Grab Injector** is no longer an action. It is deprecated, because the injector starts in the player's hand.
- **[Decided]** The injector is **not an inventory item**. It exists only narratively, as a narrative moment, and not in the data.
- **[Decided]** Check Label and Use Injector are both available from the start. Checking the label first is **optional**.
- **[Decided]** A **one-time action** is offered from **loop 2** (`loopNumber` of 2 or more) until done, to introduce the idea of looping. The player must **choose** it, and it writes a text log explaining that they seem to have looped back in time.

- **[Decided]** The player is warned that breaking down the door is a bad idea.
- **[Proposed]** **Try Door** does this: its text says the door is locked, made of metal and unlikely to budge, before Break Down Door is offered.

### One-time actions

- **[Decided]** Some actions are one-time: Look Around, Check Label, and the second-loop introduction.
- **[Decided]** "One-time" means **once ever**, not once per loop.
- See `locations-and-persistence.md`.

### Focus

- **[Decided]** Focus comes after Use Injector.
- **[Open]** Focus may not *do* anything other than unlock the next action. It is a deliberate pause for the player to take in their surroundings.
- **[Decided]** Focus gives simple hints, pointing the player at areas they have not progressed in but could. The hints are chosen by **what the player has not done yet**. (Terraformental used "drink a water bottle" as its first action and as a spot for hints in the same way.)

### Check Label

- **[Decided]** Check Label **permanently** replaces the name "Injector" with "Healing Nanites". It happens once.
- **[Decided]** The action goes away once it is done. On the next loop the player sees that the label has already been checked.
- **[Decided]** It is a simple tutorial for how knowledge works.
- **Data implication:** names (and later descriptions) of actions and items can depend on knowledge. See `familiarity-and-knowledge.md`.

### Break Down Door

- **[Open]** Not settled. One option is an **extremely long duration**, to show that it is a bad idea while still letting the player do it if they want.
- Once the player has the code, this action is a good candidate for hiding (see `locations-and-persistence.md`).

## Reaching the control room

- **[Decided]** There is a long route to the control room, and it goes through the **vents** (a simple pathway for now).
- **[Decided]** The vent route still exists after the player learns the door code. More things to do there can be added later.
- **[Decided]** The control room is sealed off from the rest of the area.
- **[Decided, for now]** The room the player wakes in is the burning room. The vents share its air, and the player goes through a **hatch** to the control room, which marks a change of air supply.
- **[Decided]** The vents end at a one-way hatch into the control room. The coded door is a separate way through. See `locations-and-persistence.md`.
- **[Decided]** The **door code is found in the terminal in the control room**, and learning it is **persistent**. So the first time, the player reaches the control room through the vents. Eventually the player knows the code and gets in much more quickly.

## Learning across loops

- **[Decided]** The first couple of loops include persistent actions that teach the player how things are done: learning the door code, learning to use the control room computers, and bypassing their security.
- **[Decided]** What carries over is the **knowledge** gained, plus partial progress for actions that are persistent. **World changes do not carry over.** The code is remembered, but the door is locked again at the start of every loop.

## The tutorial combined action

- **[Decided]** There will be one large combined action that runs through the tutorial area. The current idea (names are flexible):

| Step | Action |
|---|---|
| 1 | Wake Up |
| 2 | Use Injector |
| 3 | Focus |
| 4 | Enter Door Code |
| 5 | Go to Control Room |
| 6 | Activate Terminal |
| 7 | Vent Oxygen (removes the oxygen from the fire room, which puts out the fire) |
| 8 | Close Vents (so oxygen can recirculate) |
| 9 | Disable Alarm |

- **[Decided]** "Vent Oxygen" and "activate fire suppression" are the same thing under two names.
- **[Open]** How the big tutorial combined action relates to the shorter one (enter the door code, go into the control room, activate fire suppression). See `combined-actions.md`, where the options are laid out.

## End of the tutorial

- **[Decided, tentative]** The alarm is switched off when the fire is concluded. That is the end of the soft Act 1 tutorial.

## Terminal actions

- **[Decided]** Restarting the fire room's air recycler is a control room terminal action.
- **[Decided]** A number of actions can be taken at terminals. Some give a piece of knowledge (like the door code), some just give a text hint, and some change the world state.
- **[Decided]** Absorbing nanites is a normal action (working name **Absorb Nanites**) with effects, and follows the knowledge rules.
- **Note:** the examples above are kinds of terminal actions across the station. They are **not** the full list for the control room terminal, which is still to be written.

## Talking to Glitch

- **[Decided]** Glitch speaks through actions that are not persistent.
- **[Decided]** To start with, this only works at a terminal. The control room terminal is the obvious first one.
- **[Open]** What asking Glitch for help does, and how early it can be done.

## Still needed

- Durations, effects and requirements for each opening action
- Room layout, and the route through the vents
- The text log for the second-loop action
- Text for each action, including how it changes with knowledge and familiarity
- The hint list for Focus
- The air and fire numbers (rules are in `survival.md`)
- The full list of actions at the control room terminal
- The tutorial's explicit air caution (log lines and the air counter appearing)
- What Glitch's first few upgrades are
