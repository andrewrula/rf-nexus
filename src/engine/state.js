import { createClock } from "./clock.js";
import{ needs } from "../data/needs.js"

class state {
    constructor(){
        const newClock = createClock()
        this.clock = newClock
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
    return {        
        clock : createClock(),
        resources : resources,
        current : null,
        partialProgress : {},
        log : [],
        status : "running"
    }
}  