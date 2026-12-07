class clock {
    constructor(){
        this.timeMs = 0
    }
}

export function createClock() {
    return new clock()
} 

export function getTime(clock){
    return clock.timeMs
}

export function advance (clock,ms){
   if (ms.isInteger) {
    throw new Error ("Clock has recieved a number that is not a whole integer")
   }
   if(ms < 0){
    throw new Error ("Clock has received a negative number.")
   }
    clock.timeMs = clock.timeMs + ms;
    return clock.timeMs}   