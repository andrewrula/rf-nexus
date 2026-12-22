import { createRunState } from "./state.js"

export function startNewLoop(defs){
    var loop = createRunState(defs.needs)
    return loop
}