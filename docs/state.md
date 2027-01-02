# Game State

The state object holds everything about the current loop. It is discarded and rebuilt at the start of a new loop, and always instantiates itself the same.

## Fields:
clock - holds the clock for the current action
resources - holds the current totals for all resources
current - Current queued action in the form {actionid: id, progress: 0-1}
partialProgress - notes the partial progress of any actions in the current loop (NOT for meta progression)
log - an array that holds log objects in the form {timeMs: 0, text: "words", kind: "story|warning|glitch"}, capped at 200 entries
status - "running" if the loop is running. "dead" if it has already ended
paused - false if not paused, true if paused
pauseReason - plaintext string explaining the reason for the pause ("warning:water", etc. Player pause lists null.)
warned - lists needs that have already tripped their warning in the form "state.warned[key] = true/false"
wait - null if not waiting, {elapsedMs: 0} while waiting
death - null if player is alive. If dead, has {causeId: "explosion", timeMs: clock at deathtime}