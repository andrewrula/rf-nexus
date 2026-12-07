import { createClock } from "./clock.js";
import{ needs } from "../data/needs.js"

class state {
    constructor(){
        this.clock = createClock()
        this.resources = {}
        this.current = null
        this.partialProgress = {}
        this.log = []
        this.status = "running"
    }
}

export function createRunState(needs){
    const resources = {};
    for(const[id,max] of Object.entries(needs)) {
        resources[id] = needs[id].max
    };
    const newState = new state
    newState.resources = resources;
    return newState
}  