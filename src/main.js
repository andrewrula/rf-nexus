import {add} from "./engine/engine.js"
const newParagraph = document.createElement("p");
newParagraph.textContent = "MAIN Test Loaded";
document.body.appendChild(newParagraph);

const addCheckParagraph = document.createElement("p");
addCheckParagraph.textContent = "Add Test Loaded. Success on 4"
var addsolve = add(2, 2)
console.log(addsolve)
//addCheckParagraph.append.textContent = addsolve
//document.body.appendChild(addCheckParagraph);
