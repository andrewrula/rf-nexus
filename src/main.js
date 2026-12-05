import add from src/engine/engine.js

const newParagraph = document.createElement("p");
newParagraph.textContent = "MAIN Test Loaded";
document.body.appendChild(newParagraph);
newParagraph.textContent = add(2, 2) & ": Addition Test should be 4"
document.body.appendChild(newParagraph);