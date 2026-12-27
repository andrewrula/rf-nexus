import {MAX_FRAME_MS, DEBUG_SPEED, MAX_STEPS_PER_FRAME, STEP_MS} from "../engine/constants.js"
import { stepGame } from "../engine/game.js"
import { getTimeScale } from "../engine/wait.js"

export function calculateSteps(elapsedMs, leftoverMs, timeScale){
    if (elapsedMs <= 0){
        elapsedMs = 0
    }
    if (elapsedMs >= MAX_FRAME_MS){
        elapsedMs = MAX_FRAME_MS
    }
    var scaledTime = elapsedMs * (timeScale) * (DEBUG_SPEED)
    scaledTime += leftoverMs
    var wholeSteps = Math.floor(scaledTime / STEP_MS)
    var remainderMs = 0
    if (wholeSteps >= MAX_STEPS_PER_FRAME){
        wholeSteps = MAX_STEPS_PER_FRAME
        remainderMs = 0
    }
    if (wholeSteps < MAX_STEPS_PER_FRAME){
        remainderMs = scaledTime % STEP_MS    
    }
    var output = {steps: wholeSteps, leftoverMs: remainderMs}
    return output
}

export function runSteps(state,defs,stepCount){
    var count = 0
    for (var i=0; i < stepCount; i++){
        if (state.paused != false || state.status != "running"){
            break;
        }
        stepGame(state,defs)
        count += 1
    }
    return count;
}

export function createTiming(){
    return {lastTimestampMs: null, leftoverMs: 0}
}

export function resetTiming(timing){
    timing.lastTimestampMs = null
    timing.leftoverMs = 0
}

export function runFrame(state,defs,timing,nowMs){
    if (state.paused == true || state.status != "running"){
        resetTiming(timing)
        return 0
    }
    if (timing.lastTimestampMs == null){
        timing.lastTimestampMs = nowMs

        return 0
    }
    console.log(timing.lastTimestampMs + " is lastTimestampMs")
    var elapsedTimeMs = nowMs - timing.lastTimestampMs
   console.log(elapsedTimeMs +  " is elapsedtimeMs")    
    var timeScale = getTimeScale(state,defs)
    var stepsToRun = calculateSteps(elapsedTimeMs, timing.leftoverMs, timeScale)
    console.log(stepsToRun)
    runSteps(state,defs,stepsToRun.steps)
    if(state.paused == true || state.status != "running"){
        resetTiming(timing)
    }
    if(state.paused == false && state.status == "running"){
        timing.leftoverMs = stepsToRun.leftoverMs
        timing.lastTimestampMs = nowMs
        console.log(timing.leftoverMs + " is the leftover")
    }
    return stepsToRun.steps
}