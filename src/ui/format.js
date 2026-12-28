export function formatRunTime(ms){
    if (typeof(ms) != "number" || ms < 0 || ms % 1 != 0){
        throw new Error("Provided time is negative or non whole")        
    }
    var minutes = Math.floor((ms/1000) / 60)
    var seconds = Math.floor((ms/1000) % 60)
    var formattedMinutes = String(minutes)
    var formattedSeconds = String(seconds).padStart(2, '0');
    var output = formattedMinutes + ":" + formattedSeconds
    return output
}

export function getBarPercent(value, max){
    if(max <= 0){
        throw new Error("Resource maximum is below 0")
    }
    var percent = (value / max) * 100
    if (percent > 100){
        percent = 100
    }
    if (percent < 0) {
        percent = 0
    }
    return percent
}

export function isResourceLow(state,defs,needId){
    console.log("Arguments:")
    console.log(state)
    console.log(needId)
    if(defs.needs[needId] == undefined){
        throw new Error("Unknown needId")
    }    
    var warningThreshold = defs.needs[needId].warningThreshold
    var amount = state.resources[needId]
    if (amount <= warningThreshold + 0.000000001){
        return true
    }
    else {return false}
}