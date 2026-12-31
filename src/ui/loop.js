import {createTiming, runFrame, resetTiming} from "./tick.js"
import { pauseGame } from "../engine/pause.js"

export function startLoop(getState, defs, onFrame){
    var timing = createTiming()
    function redraw(currentTime){
        runFrame(getState(),defs,timing,currentTime)
        onFrame(getState())
        requestAnimationFrame(redraw)    
    }
    //Pause on visibility change if document is hidden.
    document.addEventListener("visibilitychange", () => {
        if(document.hidden == true){
            pauseGame(getState())      
        }
        resetTiming(timing)    
    })
    requestAnimationFrame(redraw)        
}

