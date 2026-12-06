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