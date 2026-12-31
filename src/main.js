import { createRunState } from "./engine/state.js";
import { defs } from "./data/defs.js";
import { startLoop } from "./ui/loop.js";
import { startKeyboard } from "./ui/keyboard.js";
import { handleWaitClick, runCommand } from "./ui/commands.js";
import {renderPause, renderLog, createResourceBars, renderResources, createActionButtons, renderActions, createWaitButton, renderWait, renderDeathPopup} from "./ui/render.js"
import { handleActionClick } from "./ui/commands.js";
import {startNewLoop } from "./engine/loop.js"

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
    renderResources(state,defs);
    renderActions(state,defs);
    renderWait(state,defs);
    renderLog(state);
    renderPause(state);
    renderDeathPopup(state,defs,onStartNewLoop)
}

function onActionClick(actionId) {handleActionClick(giveState(),defs,actionId)}
function onWaitClick() {handleWaitClick(giveState())}
function onStartNewLoop() {state = startNewLoop(defs)}

createResourceBars(defs)
createActionButtons(defs,onActionClick)
createWaitButton(onWaitClick)
startLoop(giveState, defs, onFrame)
startKeyboard(defs.keys,(element) => {
    runCommand(giveState(),element)
    var currentState = giveState()
    console.log(currentState)
    console.log("Executed command for " + element)

}) 
