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
    if(state.wait != null){state.wait = null}
}

export function checkDeath(state, defs){
    var activeDeathCause = []
    for (const [key, value] of Object.entries(state.resources)) {
        if (value == 0){
            activeDeathCause.push(defs.needs[key].deathCause)
        }
    }
    if (activeDeathCause.length == 0){return}
    var adcPrios = []
    activeDeathCause.forEach((element, index) => adcPrios[index] = defs.deaths[element].priority)
    var indexOfLowestPrio = adcPrios.indexOf(Math.min(...adcPrios))
    killPlayer(state, defs, activeDeathCause[indexOfLowestPrio])
}