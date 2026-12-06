import { add } from "./engine/engine.js"
import { createClock } from "./engine/clock.js";
import { getTime } from "./engine/clock.js";

const newParagraph = document.createElement("p");
newParagraph.textContent = "MAIN Test Loaded";
document.body.appendChild(newParagraph);

const addCheckParagraph = document.createElement("p");
addCheckParagraph.textContent = "Add Test Loaded. Success on 4"
document.body.appendChild(addCheckParagraph);

var addsolve = add(2, 2)
console.log(addsolve)
const addAnswerParagraph = document.createElement("p");
addAnswerParagraph.textContent = addsolve
document.body.appendChild(addAnswerParagraph);

var testclock = createClock();
console.log(testclock)
const createClockTestPara = document.createElement("p")
createClockTestPara.textContent = JSON.stringify(testclock)
document.body.appendChild(createClockTestPara)
console.log(getTime(testclock))