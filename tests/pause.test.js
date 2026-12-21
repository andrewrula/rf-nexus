import test from "node:test";
import assert from "node:assert/strict";
import { defs } from "../src/data/defs.js";
import { createRunState } from "../src/engine/state.js";
import { dangerPause } from "../src/engine/pause.js";

test("dangerPause pauses and records the reason", () => {
    var testState = createRunState(defs.needs)
    assert.equal(testState.paused, false)
    assert.equal(testState.pauseReason, null)
    dangerPause(testState, "warning:water")
    assert.equal(testState.paused, true)
    assert.equal(testState.pauseReason, "warning:water")
})

test("if dangerPause happens twice, the first reason wins", () => {
    var testState = createRunState(defs.needs)
    assert.equal(testState.paused, false)
    assert.equal(testState.pauseReason, null)
    dangerPause(testState, "warning:water")
    dangerPause(testState, "warning:food")
    assert.equal(testState.paused, true)
    assert.equal(testState.pauseReason, "warning:water")
})