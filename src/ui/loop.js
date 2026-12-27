import {createTiming, runFrame} from "./tick.js"

export function startLoop(getState, defs, onFrame){
    var timing = createTiming()
    function redraw(currentTime){
        runFrame(getState(),defs,timing,currentTime)
        onFrame(getState())
        requestAnimationFrame(redraw) 
    }
    requestAnimationFrame(redraw)        
}
