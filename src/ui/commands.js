import {togglePause } from "../engine/pause.js"
import {startAction, cancelAction} from "../engine/actions.js"
import { cancelWait } from "../engine/wait.js"

export function runCommand(state,command){
    if(command == "togglePause"){
        togglePause(state)
        return
    }  
    else {throw new Error("Command " + command + " not recognized.")}
}

export function handleActionClick(state, defs, id){
    if (state.status != "running"){
        return
    }
    if(state.wait != null){
        cancelWait(state)
    }
    if (state.current != null){
        if(state.current.actionId == id){
        cancelAction(state)
        return
        }
        //this is where the queue will go
        return
    }
    if(state.current == null){
        startAction(state,defs,id)
    }
}   