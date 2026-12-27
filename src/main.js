import { createRunState } from "./engine/state.js";
import { defs } from "./data/defs.js";
import { startLoop } from "./ui/loop.js";

var state = createRunState(defs.needs)
function giveState(){return state}
var lastLogged = 0

function onFrame(state){
    if (state.clock.timeMs % 1000 == 0){
        if (lastLogged != state.clock.timeMs){
            console.log(state.clock.timeMs)
            lastLogged = state.clock.timeMs
        }
    }
}


startLoop(giveState, defs, onFrame)