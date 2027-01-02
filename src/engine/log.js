import { MAX_LOG_ENTRIES } from "./constants.js"

export function addLog(state, text, kind){
    state.log.push({
        timeMs: state.clock.timeMs,
        text: text,
        kind: "warning" ?? "",
    })
    while(state.log.length > MAX_LOG_ENTRIES) {
        state.log.shift()
    }
}
