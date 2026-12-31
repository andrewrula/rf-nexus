# Files

src/ui/tick.js - contains the calculations (calculateSteps, createTiming, resetTiming, runSteps, runFrame). It never mentions the browser so it can be independently tested by npm.
src/ui/loopjs: the thin browser part, tab-hidden listener, and startLoop

# Constants 
MAX_FRAME_MS: the most real time one redraw can count for
MAX_STEPS_PER_FRAME: the most steps one redraw may run after any speed up. Currently only a safety function.
DEBUG_SPEED: multiplier to speed of all actions for debug purporses. Does not change the game-time spent to do things, but only the real clock duration.

# runFrame Order
1: If state is paused or not running, reset timing and return 0
2: If last timestamp in timing was null, set it to newly provided value and return 0
3: calculate how many steps to run
4: run that many steps, store how many in count
5: if we paused or died, resetTiming
6: If we are not paused or dead, update the last timestamp and leftoverMs for the next runFrame

# pauseGame vs togglePause:
The browser should only ever pause the game automatically, hence using a pause instead of the previous toggle. Unpause is only at player command.

