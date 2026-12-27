import test from "node:test";
import assert from "node:assert/strict";
import { defs } from "../src/data/defs.js";
import { createRunState } from "../src/engine/state.js";
import { dangerPause, togglePause, pauseGame } from "../src/engine/pause.js";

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

test("dangerPause logs only when given a message.", () => {
    var testState = createRunState(defs.needs)
    dangerPause(testState, "thirst", "DangerPause Test Is Good!")
    var testState2 = createRunState(defs.needs)
    dangerPause(testState2, "thirst")
    assert.equal(testState.log.length, 1)
    assert.equal(testState2.log.length, 0)
})

test("an ignored dangerPause does not log", ()=> {
    var testState = createRunState(defs.needs)
    dangerPause(testState, "thirst", "good DangerPause message")
    dangerPause(testState, "thirst", "bad DangerPause message")
    assert.equal(testState.log.length, 1)
    assert.equal(testState.log[0].text, "good DangerPause message")
})

test("pauseGame pauses without a reason", ()=>{
    var testState = createRunState(defs.needs)
    pauseGame(testState)
    assert.equal(testState.paused, true)
    assert.equal(testState.pauseReason, null)
})

test("pauseGame never unpauses", () => {
    var testState = createRunState(defs.needs)
    pauseGame(testState)
    pauseGame(testState)
    assert.equal(testState.paused, true)
    assert.equal(testState.pauseReason, null)    

})

test("pauseGame keeps an existing pauseReason", () => {
    var testState = createRunState(defs.needs)
    dangerPause(testState,"warning:water","dangerPause message")
    pauseGame(testState)
    assert.equal(testState.paused, true)
    assert.equal(testState.pauseReason, "warning:water")    

})

test("pauseGame keeps an existing pauseReason", () => {
    var testState = createRunState(defs.needs)
    testState.status = "dead"
    pauseGame(testState)
    assert.equal(testState.paused, false)
})