import { createRunState } from "./state.js";
import { defs } from "../data/defs.js";

export function startAction(state, defs, id){
    if (defs.actions[id] == null){
        throw new Error ("Error: Action ID not found")
    }
   if (state.current != null){
        throw new Error ("Error: Action already queued")
   }
   else state.current = {
    actionId: id,
    progress: 0
   }
}