import {getBarPercent} from "./format.js"

var barElements = {}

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
        barTrackDiv.className = "bar-track " + need[1].name + "-track"
        barFillDiv.className = "bar-fill " + need[1].name + "-fill"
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
        numberSpan.textContent = Math.ceil(state.resources[needName]) + "/" + defs.needs[needName].max             
    }
}




/*

<div id="resources"> 
    <div class="water-container">    
        <div class="bar-track water-track">
            <div class="bar-fill water-fill">
                Water
            </div>
        </div>
    </div>
        <div class="bar-track food-track">
            <div class="bar-fill food-fill">
                Food
            </div>
        </div>
        <div class="bar-track air-track">
            <div class="bar-fill air-fill">
                Air
            </div>
        </div>
</div>

    */