import {MAX_FRAME_MS, DEBUG_SPEED, MAX_STEPS_PER_FRAME, STEP_MS} from "../engine/constants.js"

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
    var remainderMs
    if (wholeSteps >= MAX_STEPS_PER_FRAME){
        wholeSteps = MAX_STEPS_PER_FRAME
        remainderMs = 0
    }
    if (wholeSteps < MAX_STEPS_PER_FRAME){
        var remainderMs = scaledTime % STEP_MS    
    }
    var output = {steps: wholeSteps, leftoverMs: remainderMs}
    return output
}