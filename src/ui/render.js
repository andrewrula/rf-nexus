import { getTimeScale } from "../engine/wait.js"
import { formatRunTime, isResourceLow, getBarPercent } from "./format.js"
import { getDeathSummary } from "../engine/summary.js"


var barElements = {}
var buttonElements = {}
var logFingerprint = {lastLogLength: 0, lastLogTime: 0, lastLogText: "", lastLogCount: 0}
var deathSummary = {}

export function createResourceBars(defs){
    for(const need of Object.entries(defs.needs)) {
        console.log("Creating from need:")
        console.log(need[1])
        var needName = need[1].id
        var parentDiv = document.getElementById("resources")
        var containerDiv = document.createElement("div")
        var nameSpan = document.createElement("span")
        var barTrackDiv = document.createElement("div")
        var barFillDiv = document.createElement("div")
        var numberSpan = document.createElement("span")
        containerDiv.className = need[1].name + "-container"
        barTrackDiv.className = "bar-track " + need[1].id + "-track"
        barFillDiv.className = "bar-fill " + need[1].id + "-fill"
        nameSpan.textContent = need[1].name
        numberSpan.textContent = need[1].max + "/" + need[1].max
        barTrackDiv.append(barFillDiv)
        containerDiv.append(nameSpan)
        containerDiv.append(barTrackDiv)
        containerDiv.append(numberSpan)
        parentDiv.append(containerDiv)
        barElements[needName] = {fill: barFillDiv, number: numberSpan}
    };
}

export function renderResources(state,defs){
    for(const need of Object.entries(defs.needs)){
        var needName = need[1].id
        var barFillDiv = barElements[needName].fill
        var numberSpan = barElements[needName].number
        var percent = getBarPercent(state.resources[needName],defs.needs[needName].max)
        barFillDiv.style.width = percent + "%"
        if(isResourceLow(state,defs,needName) == true){
            barFillDiv.classList.add("low")
        }
        if(isResourceLow(state,defs,needName) == false){
            barFillDiv.classList.remove("low")
        }
        numberSpan.textContent = Math.ceil(state.resources[needName]) + "/" + defs.needs[needName].max             
    }
}

export function createActionButtons(defs,onClick){
    for(const action of Object.entries(defs.actions)) {
        console.log("Creating from action:")
        console.log(action[1])
        const parentDiv = document.getElementById("actions")
        const actionId = action[1].id
        const actionButton = document.createElement("button")
        actionButton.textContent = action[1].name + " (" + action[1].durationSeconds + "s)" 
        parentDiv.append(actionButton)
        buttonElements[actionId] = actionButton
        actionButton.addEventListener('click', () => {
            console.log(actionId + " was clicked")
            onClick(actionId)
        })
}
}

export function renderActions(state,defs){
    if(state.current == null){
        var activeButton = document.querySelector('.running')
        if(activeButton != null){
        activeButton.classList.remove('running')
        var fillToClear = document.querySelector('.current-action-fill');
        fillToClear.style.width = 0  
        var progressName = document.querySelector('.current-action-name');
        progressName.textContent = ""        
        }
        return
    }
    const currentActionId = state.current.actionId
    for (const [actionId,buttonId] of Object.entries(buttonElements)){
        if(actionId == currentActionId){
            buttonId.className = "running"
        }
        if(actionId != currentActionId){
            buttonId.classList.remove("running")
        }}
    var progressName = document.querySelector('.current-action-name');
    progressName.textContent = defs.actions[currentActionId].name
    var percent = getBarPercent(state.current.progress, 1)
    var progressFill = document.querySelector('.current-action-fill');
    progressFill.style.width = percent + "%";
    }

export function createWaitButton(onClick){
    var waitButton = document.createElement("button")
    waitButton.textContent = "Wait"
    waitButton.id = "wait-button"
    var actionsContainer = document.getElementById("actions")
    actionsContainer.append(waitButton)
    waitButton.addEventListener('click',()=> {
        onClick()
    }
)}

export function renderWait(state,defs){
    var waitButton = document.getElementById("wait-button")
    if (state.wait == null){
        if(waitButton != null){
            waitButton.classList.remove('running')
            waitButton.textContent = "Wait"
        }
    }
    if (state.wait != null){
        waitButton.textContent = "Stop Waiting: x" + getTimeScale(state,defs)
        waitButton.className = "running"
    }
}

export function renderLog(state){
    var lastLogPosition = state.log.length-1
    var lastLog = state.log[lastLogPosition]
    if(logFingerprint.lastLogLength == lastLogPosition && logFingerprint.lastLogTime == (lastLog?.timeMs ?? 0) && logFingerprint.lastLogText == (lastLog?.text ?? "")){
        return;
    }
    console.log(logFingerprint)
    console.log("Rendering new log")
    var runningLog = document.createElement("div")
    var logDiv = document.getElementById("log")
    for(const log of Object.entries(state.log)) {        
        const timestamp = formatRunTime(log[1].timeMs)
        var output = timestamp + ": " + log[1].text
        var logEntry = document.createElement("span")
        var lineBreak = document.createElement("br")
        logEntry.textContent = output
        runningLog.append(logEntry)
        runningLog.append(lineBreak)
    }
    const isAtBottom = logDiv.scrollHeight - logDiv.scrollTop - logDiv.clientHeight <= 5
    logDiv.replaceChildren(runningLog) 
    logFingerprint.lastLogLength = lastLogPosition
    logFingerprint.lastLogTime = (lastLog?.timeMs ?? 0)
    logFingerprint.lastLogText = (lastLog?.text ?? "")
    if (isAtBottom) {logDiv.scrollTop = logDiv.scrollHeight;
}}

export function renderPause(state){
    var pauseContainer = document.getElementById("paused-label")
    if (state.paused == true){
        pauseContainer.classList.remove('hidden')
    }
    if (state.paused == false){
        pauseContainer.classList.add("hidden")
    } 
}

export function renderDeathPopup(state,defs,onStartNewLoop){
    if (state.status == "running"){
        console.log("Not dead")
        var deathPopup = document.getElementById("death-popup")
        deathPopup.classList.add("hidden")
        return
    }
    if (state.status == "dead"){
        console.log("Oh noes, we're dead! Better do death popup things.")
        var deathPopup = document.getElementById("death-popup")
        if(deathPopup.classList.contains("hidden")){
            deathSummary = getDeathSummary(state,defs)
            var lineBreak = document.createElement("br")
            var lineBreak2 = document.createElement("br")
            var lineBreak3 = document.createElement("br")
            var youDied = document.createElement("span")
            youDied.textContent = "You Died"
            var deathMessage = document.createElement("span")
            deathMessage.textContent = getDeathSummary(state,defs).message
            var runTime = document.createElement("span")
            runTime.textContent = "Total Run Time: " + formatRunTime(getDeathSummary(state,defs).runTimeMs)
            var newLoopButton = document.createElement("button")
            newLoopButton.textContent = "Start New Loop?"
            newLoopButton.addEventListener('click', () => {
                onStartNewLoop()
            })
            deathPopup.append(youDied)
            deathPopup.append(lineBreak)
            deathPopup.append(deathMessage)
            deathPopup.append(lineBreak2)
            deathPopup.append(runTime)
            deathPopup.append(lineBreak3)
            deathPopup.append(newLoopButton)
            deathPopup.classList.remove("hidden")
            return
        }
    }
}