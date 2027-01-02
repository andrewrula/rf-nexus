import test from "node:test";
import assert from "node:assert/strict";
import { createMetaState } from "../src/engine/meta.js";
import { create } from "node:domain";

test("Meta state is well formed", ()=> {
    metaState = createMetaState()
    assert.deepEqual(metaState,
        {loopNumber: 5,
        completionCounts: {},
        knowledge: {},
        neverResetProgress: {},
        hiddenActions: [],
        itemPriorities: {},
        pastLoopsTimeMs: 0,
    })
})

test("Meta states are independent", ()=> {
    metaState = createMetaState();
    metaState2 = createMetaState();
    metaState.loopNumber = 7
    assert.equal(metaState2.loopNumber, 1)
})