# Files

src/ui/tick.js - contains the calculations (calculateSteps, createTiming, resetTiming, runSteps, runFrame). It never mentions the browser so it can be independently tested by npm.
src/ui/loopjs: the thin browser part, tab-hidden listener, and startLoop

# Constants 
MAX_FRAME_MS: the most real time one redraw can count for
MAX_STEPS_PER_FRAME: the most steps one redraw may run after any speed up. Currently only a safety function.
DEBUG_SPEED: multiplier to speed of all actions for debug purporses. Does not change the game-time spent to do things, but only the real clock duration.

