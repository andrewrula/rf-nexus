import test from "node:test";
import assert from "node:assert/strict";
import { defs } from "../src/data/defs.js";
import { addLog } from "../src/engine/log.js";
import { createRunState } from "../src/engine/state.js";
import { MAX_LOG_ENTRIES } from "../src/engine/constants.js";

test("addLog records the game time and the text", () => {
    var testState = createRunState(defs.needs)
    testState.clock.timeMs = 3000
    addLog(testState,"Hello")
    assert.deepEqual(testState.log, [{timeMs: 3000, text:"Hello"}])
})

test("the log keeps only the newest entries", () => {
    var testState = createRunState(defs.needs)
    for (var i=0; i < 250; i++){
        var text = "line " + i
        addLog(testState, text)
    }
    assert.equal(testState.log.length,200)
    assert.equal(testState.log[0].text,"line 50")
})