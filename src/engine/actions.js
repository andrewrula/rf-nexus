import { STEP_MS } from "./constants.js";
import {addLog} from "./log.js";


function finishAction(state,defs){
    var currentEffects = defs.actions[state.current.actionId].effects;
    currentEffects.forEach((effect) => {
        var max = defs.needs[effect.resource].max;
        var newValue = state.resources[effect.resource] + effect.amount;
        state.resources[effect.resource] = Math.min(max, newValue)
    })
    if(defs.actions[state.current.actionId].completeText != undefined ){
        addLog(state, defs.actions[state.current.actionId].completeText)
    }
    state.current = null
}

export function startAction(state, defs, id){
    if (defs.actions[id] == null){
        throw new Error ("Error: Action ID not found")
    }
   if (state.current != null){
        throw new Error ("Error: Action already queued")
   }
   if (state.wait != null){
        throw new Error ("Error: Currently Waiting. Cancel Wait action first.")
   }
   else state.current = {
    actionId: id,
    progress: state.partialProgress[id] ?? 0
   }
   if (state.partialProgress[id] != undefined){
        delete state.partialProgress[id];
}}

export function stepAction(state,defs){
    if (state.current == null){
        return
    }
    var currentAction = state.current.actionId
    var currentProgress = state.current.progress
    var durationSeconds =  defs.actions[currentAction].durationSeconds
    var increment = STEP_MS / (durationSeconds* 1000)
    currentProgress += increment
    currentProgress = Math.min(currentProgress, 1)
    state.current.progress = currentProgress
    if (state.current.progress >= 0.999999999)
        finishAction(state,defs)
}

export function cancelAction(state){
    if (state.current == null){
        return
    }
    var currentAction = state.current.actionId
    state.partialProgress[currentAction] = state.current.progress
    state.current = null
}