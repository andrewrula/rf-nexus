# Game State

The state object holds everything about the current loop. It is discarded and rebuilt at the start of a new loop, and always instantiates itself the same.

## Fields:
clock - holds the clock for the current action
resources - holds the current totals for all resources
current - Current queued action
partialProgress - notes the partial progress of any actions in the current loop (NOT for meta progression)
log - holds the current text log that is being shown to the player
status - notes if the loop is running or if it has already ended

