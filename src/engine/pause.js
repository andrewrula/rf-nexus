import {cancelWait} from "./wait.js"
import {addLog} from "./log.js"

export function dangerPause(state, reason, message){
    if (state.paused == true){
        return
    }
    else state.paused = true
    state.pauseReason = reason
    if(message != null){
        addLog(state,message, "warning")
    }
    cancelWait(state)
}

export function togglePause(state){
    if(state.status == "dead"){
        return
    }
    if (state.status == "running" && state.paused == false){
        state.paused = true        
        return
    }
    if(state.status == "running" && state.paused == true)
        state.pauseReason = null
        state.paused = false
        return
}

export function pauseGame(state){
    if (state.status != "running"||state.paused != false){
        return
    }
    else state.paused = true
}