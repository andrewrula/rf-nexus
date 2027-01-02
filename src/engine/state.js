import { createClock } from "./clock.js";

export function createRunState(needs){
    const resources = {};
    for(const[id] of Object.entries(needs)) {
        resources[id] = needs[id].max
    };
    return {        
        clock : createClock(),
        resources : resources,
        inventory: {},
        current : null,
        partialProgress : {},
        log : [],
        status : "running",
        paused: false,
        pauseReason: null,
        warned: {},
        wait: null,
        death: null
    }
}  