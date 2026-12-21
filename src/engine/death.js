export function killPlayer(state, defs, causeId){
    if(defs.deaths[causeId] === undefined){
        throw new Error("Can not kill player because " + causeId + " is not a valid death.")
    }
    if(state.status != 'running'){
        return
    }
    else state.status = 'dead'
    state.death = {
        causeId: causeId,
        timeMs: state.clock.timeMs
    }
}