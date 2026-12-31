# Data Files

The data folder holds all of the configurable information about the game's items, actions, needs, etc.

## Files:
actions.js - contains a list of all actions that the player can take
needs.js - contains a list of all resources that the player must replenish regularly to survive
wait.js - contains the wait ramp, explaining how the time passage speeds up with wait-time-passing.
deaths.js - contains a list of all deaths that a player can suffer

All content changes should happen in these files, not elsewhere.

All content in the data folder is packaged into defs.js for use by functions.

## Actions.js
    An object that contains one object for each action in the game, with the following keys:
        id: game-internal ID of action, equal to the action's key
        name: Player visible name, as a string
        durationSeconds: Base duration of action
        effects: An array of objects that are looped through when the action completes in the format {type: "restore", resource:"thing", amount:10}
        completeText: text to be displayed in the log when the action is completed, as a string

## Needs.js
    An object that contains one object for each need in the game, with the following keys:
        id:{
            id: game-internal ID of needs, equal to the needs's key
            name: Player visible name, as a string
            max: Max amount of need that can be held by the player
            drainPerSecond: How much of the resource is used per second of game time
            warningThreshold: Low-resource threshold to trigger warning log and auto-pause
            deathCause: which of the deaths in defs.deaths should we look at
            warningText: Log message to be displayed if this need is newly-low
    }

## Wait.js
    An object with one key - ramp. Ramp is an array that contains the speed multiplier as a wait action persists, in the form [{afterSeconds: 0, scale: 1}]    

## Deaths.js

    An object that contains one object for each death cause in the game, with the following keys:
         id:{
            id: game-internal ID of needs, equal to the needs's key
            message: Death message to be displayed if this key is the cause of death
            priority: numerical value to break ties if multiple deaths happen at once. Lower = handled first
         }

## keys.js

    An object that contains key:value pairs for every keybind : command combination