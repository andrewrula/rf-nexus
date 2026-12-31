import { step } from "./clock.js";
import { stepAction } from "./actions.js"
import {drainResources} from "./drain.js"
import { checkWarnings } from "./warnings.js";
import { stepWait } from "./wait.js";
import { checkDeath } from "./death.js";

export function stepGame(state, defs) {
    if (state.status != "running"){return}
    if (state.paused == true) {return}
    if(state.current == null && state.wait == null){return}
    step(state.clock)
    stepAction(state, defs)
    stepWait(state)
    drainResources(state,defs)
    checkWarnings(state, defs)
    checkDeath(state,defs)
}
