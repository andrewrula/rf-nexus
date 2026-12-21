import { cancelWait } from "./wait.js";
import {addLog} from "./log.js"

export function checkWarnings(state, defs){
    for (const [key] of Object.entries(defs.needs)){
        if (state.resources[key] <= defs.needs[key].warningThreshold + 0.000000001 && state.warned[key] == false){
            state.paused = true;
            state.warned = {[key]:true}
            cancelWait(state)
            if(defs.needs[key].warningText != undefined){
                addLog(state,defs.needs[key].warningText)
                }   
        }
        if (state.resources[key] > defs.needs[key].warningThreshold + 0.000000001){
            state.warned[key] = false
        }
    }
}