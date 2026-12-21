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