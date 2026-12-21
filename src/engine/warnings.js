import { cancelWait } from "./wait.js";

export function checkWarnings(state, defs){
    for (const [key] of Object.entries(defs.needs)){
        if (state.resources[key] <= defs.needs[key].warningThreshold + 0.000000001 && state.warned[key] == false){
            state.paused = true;
            state.warned = {[key]:true}
            cancelWait(state)   
        }
        if (state.resources[key] > defs.needs[key].warningThreshold + 0.000000001){
            state.warned[key] = false
        }
    }
}