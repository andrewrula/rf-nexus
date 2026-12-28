import { createRunState } from "./engine/state.js";
import { defs } from "./data/defs.js";
import { startLoop } from "./ui/loop.js";
import { startKeyboard } from "./ui/keyboard.js";
import { runCommand } from "./ui/commands.js";
import {createResourceBars, renderResources, createActionButtons, renderActions} from "./ui/render.js"
import { handleActionClick } from "./ui/commands.js";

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
    renderResources(state,defs)
    renderActions(state,defs)
}

function onClick(actionId){
    handleActionClick(giveState(),defs,actionId)
}

createResourceBars(defs)
createActionButtons(defs,onClick)
startLoop(giveState, defs, onFrame)
startKeyboard(defs.keys,(element) => {
    runCommand(giveState(),element)
    var currentState = giveState()
    console.log(currentState)
    console.log("Executed command for " + element)
})
