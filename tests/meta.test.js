import test from "node:test";
import assert from "node:assert/strict";
import { createMetaState } from "../src/engine/meta.js";

test("Meta state is well formed", ()=> {
    const metaState = createMetaState()
    console.log(metaState)
    assert.deepEqual(metaState,
        {loopNumber: 1,
        completionCounts: {},
        knowledge: {},
        neverResetProgress: {},
        hiddenActions: [],
        itemPriorities: {},
        pastLoopsTimeMs: 0,
    })
})

test("Meta states are independent", ()=> {
    const metaState = createMetaState();
    const metaState2 = createMetaState();
    metaState.loopNumber = 7
    assert.equal(metaState2.loopNumber, 1)
})