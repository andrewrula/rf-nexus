import {dangerPause} from "./pause.js"

export function checkWarnings(state, defs){
    for (const [key] of Object.entries(defs.needs)){
        if (state.resources[key] <= defs.needs[key].warningThreshold + 0.000000001 && state.warned[key] == false){
            dangerPause(state,"warning: " + key, defs.needs[key].warningText)
            state.warned = {[key]:true}
        }   
        if (state.resources[key] > defs.needs[key].warningThreshold + 0.000000001){
            state.warned[key] = false
        }
    }
}