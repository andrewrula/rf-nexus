import { createRunState } from "./state.js";
import { defs } from "../data/defs.js";
import { STEP_MS } from "./constants.js";

export function startAction(state, defs, id){
    if (defs.actions[id] == null){
        throw new Error ("Error: Action ID not found")
    }
   if (state.current != null){
        throw new Error ("Error: Action already queued")
   }
   else state.current = {
    actionId: id,
    progress: state.partialProgress[id] ?? 0
   }
   if (state.partialProgress[id] != undefined){}
        delete state.partialProgress[id];
}

export function stepAction(state,defs){
    if (state.current == null){
        return
    }
    var currentAction = state.current.actionId
//    console.log("Current Action is " & currentAction)
    var currentProgress = state.current.progress
//    console.log("Current progress is" & currentProgress)
    var durationSeconds =  defs.actions[currentAction].durationSeconds
//    console.log("Duration Seconds is " & durationSeconds)
    var increment = STEP_MS / (durationSeconds* 1000)
//    console.log("increment is  " & increment)
    currentProgress += increment
    currentProgress = Math.min(currentProgress, 1)
    state.current.progress = currentProgress
//    console.log("New Current Progress is" & currentProgress) 
}

export function cancelAction(state){
    if (state.current == null){
        return
    }
    var currentAction = state.current.actionId
    state.partialProgress = {
        [currentAction] : state.current.progress
    }
    state.current = null
}