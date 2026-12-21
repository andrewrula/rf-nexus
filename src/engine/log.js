export function addLog(state, text){
    state.log.push({
        timeMs: state.clock.timeMs,
        text: text,
    })
}
