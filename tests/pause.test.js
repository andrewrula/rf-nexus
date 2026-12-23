import test from "node:test";
import assert from "node:assert/strict";
import { defs } from "../src/data/defs.js";
import { createRunState } from "../src/engine/state.js";
import { dangerPause, togglePause } from "../src/engine/pause.js";
import { create } from "node:domain";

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

test("toggling pauses and unpauses", () => {
    var testState = createRunState(defs.needs)
    assert.equal(testState.paused, false)
    togglePause(testState)
    assert.equal(testState.pauseReason, null)
    assert.equal(testState.paused, true)
    togglePause(testState)
    assert.equal(testState.paused, false)
})

test("unpausing clears a danger reason", () => {
    var testState = createRunState(defs.needs)
    assert.equal(testState.paused, false)
    assert.equal(testState.pauseReason, null)
    dangerPause(testState, "warning:water")
    assert.equal(testState.paused, true)
    assert.equal(testState.pauseReason, "warning:water")  
    togglePause(testState)
    assert.equal(testState.paused, false)
    assert.equal(testState.pauseReason, null)
})

test("a dead game ignores the toggle", () => {
    var testState = createRunState(defs.needs)
    assert.equal(testState.paused, false)
    testState.status = "dead"
    togglePause(testState)
    assert.equal(testState.paused, false)

})