import {STEP_MS} from "./constants.js"

export function startWait(state){
    if (state.current != null){
        throw new Error("There is an action currently running. Cancel current action.")
    }
    if (state.wait != null){
        throw new Error("Currently waiting. Can not add another wait.")
    }
    else state.wait = {elapsedMs: 0} 
}

export function cancelWait(state){
    state.wait = null
}

export function getTimeScale(state,defs){
    var ramp = defs.wait.ramp
    if (state.wait == null){
        return 1
    }
    var secondsWaited = state.wait.elapsedMs / 1000
    var maxScale = 1
    ramp.forEach((scaleLevel) => {
        if (secondsWaited >= scaleLevel.afterSeconds)
            maxScale = scaleLevel.scale
        })
    return maxScale
}

export function stepWait(state){
    if (state.wait == null){return}
    else state.wait.elapsedMs += STEP_MS
}

