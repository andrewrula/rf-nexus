import test from "node:test";
import assert from "node:assert/strict";
import { defs } from "../src/data/defs.js";
import { createRunState } from "../src/engine/state.js";
import { startAction } from "../src/engine/actions.js";
import { stepGame } from "../src/engine/game.js";
import { STEP_MS } from "../src/engine/constants.js";
import { startWait } from "../src/engine/wait.js";

function closeTo(a,b){
    if (Math.abs(a-b) < 0.000000001){
        return true
    }
    else return false
}

test("stepGame moves the clock, the action and the drain together", () => {
    var testState = createRunState(defs.needs)
    testState.resources.water = 40
    startAction(testState,defs,"drink_water")
    for (var i=0; i < 50; i++){
       stepGame(testState,defs)
    }
    assert.equal(testState.clock.timeMs,5000)
    assert.equal(testState.current, null)
    assert.ok(closeTo(testState.resources.water, 65))
})

test("stepGame does nothing unless the status is running", () => {
    var testState = createRunState(defs.needs)
    testState.status = "dead"
    testState.resources.water = 40
    startAction(testState,defs,"drink_water")
    for (var i=0; i < 50; i++){
       stepGame(testState,defs)
    }
    assert.equal(testState.clock.timeMs,0)
    assert.equal(testState.current.actionId, "drink_water")
    assert.ok(closeTo(testState.resources.water, 40))
})

test("stepGame does not move a paused game", () => {
    var testState = createRunState(defs.needs);
    startWait(testState)
    testState.paused = true;
    stepGame(testState, defs)
    assert.equal(testState.clock.timeMs, 0)
})

test("Tests unpause function", () => {
    var testState = createRunState(defs.needs);
    testState.paused = true;
    startWait(testState)
    stepGame(testState, defs)
    assert.equal(testState.clock.timeMs, 0)
    testState.paused = false;
    stepGame(testState, defs)
    assert.equal(testState.clock.timeMs, STEP_MS)
})