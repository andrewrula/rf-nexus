export function createMetaState() {
    return {
        loopNumber: 1,
        completionCounts: {},
        knowledge: {},
        neverResetProgress: {},
        hiddenActions: [],
        itemPriorities: {},
        pastLoopsTimeMs: 0,
    }
}