import { getCommand } from "../engine/input.js";

export function startKeyboard(keymap,onCommand){
    document.addEventListener("keydown", (event) =>{
        if (getCommand(event.code, keymap) == null){
            return
        }
        event.preventDefault()
        if (event.repeat == true){
            return
        }
        onCommand(getCommand(event.code,keymap))   
    })
}