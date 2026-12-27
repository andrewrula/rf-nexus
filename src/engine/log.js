import { MAX_LOG_ENTRIES } from "./constants.js"

export function addLog(state, text){
    state.log.push({
        timeMs: state.clock.timeMs,
        text: text,
    })
    while(state.log.length > MAX_LOG_ENTRIES) {
        state.log.shift()
    }
}
