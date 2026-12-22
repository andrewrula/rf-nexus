
export function getCommand(code, keymap){
    if (Object.hasOwn(keymap,code)){
        return keymap[code]
    }
    else 
        return null
}