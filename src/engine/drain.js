import { STEP_MS } from "./constants.js";

export function drainResources (state,defs){
    var needs = defs.needs;
    for (const [key, need] of Object.entries(needs)){
        var drainPerStep = need.drainPerSecond * STEP_MS / 1000;
        var newValue = state.resources[key] - drainPerStep
    //Safety Checks
        state.resources[key] = Math.max(newValue, 0)
        if (Math.abs(state.resources[key]) < 0.000000001){
            state.resources[key] = 0;
        }   
    }
}

