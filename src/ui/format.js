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
