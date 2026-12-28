import {togglePause } from "../engine/pause.js"

export function runCommand(state,command){
    if(command == "togglePause"){
        togglePause(state)
        return
    }  
    else {throw new Error("Command " + command + " not recognized.")}
}