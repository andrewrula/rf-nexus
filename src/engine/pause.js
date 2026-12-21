export function dangerPause(state, reason){
    if (state.paused == true){
        return
    }
    else state.paused = true
    state.pauseReason = reason
}