export function createStorage(backend){
    return {
        read(key){
            return backend.getItem("ringfall:" + key)
            
        },
        write(key, text){
            try {backend.setItem("ringfall:" + key, text)}
            catch {console.error("Something went wrong writing to LocalStorage"); return false}
            return true
        },
        remove(key){
            backend.removeItem("ringfall:" + key)
        }

    }
}