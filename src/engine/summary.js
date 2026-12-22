export function getDeathSummary(state, defs){
    if (state.death == null){
        return null
    }
    else return {
        message: defs.deaths[state.death.causeId].message,
        runTimeMs: state.death.timeMs
    }
}