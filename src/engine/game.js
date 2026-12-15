import { step } from "./clock.js";
import { stepAction } from "./actions.js"
import {drainResources} from "./drain.js"
import { checkWarnings } from "./warnings.js";

export function stepGame(state, defs) {
    if (state.status != "running"){return}
    if (state.paused == true) {return}
    step(state.clock)
    stepAction(state, defs)
    drainResources(state,defs)
    checkWarnings(state, defs)
}