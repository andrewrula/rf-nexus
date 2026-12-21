import test from "node:test";
import assert from "node:assert/strict";
import { defs } from "../src/data/defs.js";
import { addLog } from "../src/engine/log.js";
import { createRunState } from "../src/engine/state.js";

test("addLog records the game time and the text", () => {
    var testState = createRunState(defs.needs)
    testState.clock.timeMs = 3000
    addLog(testState,"Hello")
    assert.deepEqual(testState.log, [{timeMs: 3000, text:"Hello"}])
})