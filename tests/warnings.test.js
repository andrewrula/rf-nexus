import test from "node:test";
import assert from "node:assert/strict";
import { createRunState } from "../src/engine/state.js";
import {defs} from "../src/data/defs.js"
import { stepGame } from "../src/engine/game.js";

function closeTo(a,b){
    if (Math.abs(a-b) < 0.000000001){
        return true
    }
    else return false
}

test("the game pauses once when water reaches the warning threshold",() => {
    var testState = createRunState(defs.needs);
    var count = 0
    while (testState.paused == false && count < 2000){
        stepGame(testState, defs)
        count += 1
    }
    assert.equal(testState.paused, true)
    assert.ok(closeTo(testState.resources.water,25))
    assert.equal(testState.warned["water"], true)
    assert.equal(count, 750)
    assert.equal(testState.pauseReason, "warning: water")
})

 test("after resuming it does not pause again straight away",() => {
    var testState = createRunState(defs.needs);
    var count = 0
    while (testState.paused == false && count < 2000){
        stepGame(testState, defs)
        count += 1
    }
    testState.paused = false;
    for (var i=0; i < 5; i++){
    stepGame(testState,defs)
    }
    assert.equal(testState.paused,false)
})


test("water going back above the threshold re-arms the warning",() => {
var testState = createRunState(defs.needs);
    var count = 0
    while (testState.paused == false && count < 2000){
        stepGame(testState, defs)
        count += 1
    }
    testState.resources.water = 100
    testState.paused = false;
    stepGame(testState, defs)
    assert.equal(testState.warned.water, false)
    while (testState.paused == false && count < 2000){
        stepGame(testState, defs)
        count += 1
    }
    assert.equal(testState.paused, true)
})
