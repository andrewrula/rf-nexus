import test from "node:test";
import assert from "node:assert/strict";
import { createRunState } from "../src/engine/state.js";
import {defs} from "../src/data/defs.js"
import { stepGame } from "../src/engine/game.js";
import { startWait } from "../src/engine/wait.js";

function closeTo(a,b){
    if (Math.abs(a-b) < 0.000000001){
        return true
    }
    else return false
}

test("the game pauses once when water reaches the warning threshold",() => {
    var testState = createRunState(defs.needs);
    var count = 0
    startWait(testState)   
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
    startWait(testState)    
    while (testState.paused == false && count < 2000){
        stepGame(testState, defs)
        count += 1
    }
    testState.resources.water = 100
    testState.paused = false;
    startWait(testState)
    stepGame(testState, defs)
    assert.equal(testState.warned.water, false)
    while (testState.paused == false && count < 2000){
        stepGame(testState, defs)
        count += 1
    }
    assert.equal(testState.paused, true)
})

test("warning for one need keeps the other needs' flags", () => {
    var testState = createRunState(defs.needs);
    testState.resources.food = 10
    testState.warned.food = true
    var count = 0
    startWait(testState)
    while (testState.paused == false && count < 2000){
        stepGame(testState, defs)
        count += 1
    }
    assert.equal(testState.warned.water, true)    
    assert.equal(testState.warned.food, true)
})

test("a need that starts below its threshold still warns", () => {
    var testState = createRunState(defs.needs);
    testState.resources.water = 10
    startWait(testState)    
    stepGame(testState, defs)
    assert.equal(testState.paused, true)
    assert.equal(testState.pauseReason, "warning: water")
})

test("two needs low in the same step keep the first reason", () => {
    var testState = createRunState(defs.needs);
    testState.resources.water = 25.05
    testState.resources.food = 20
    startWait(testState)
    stepGame(testState,defs)
    assert.equal(testState.pauseReason, "warning: water")
    assert.equal(testState.warned.water, true)    
    assert.equal(testState.warned.food, true)
    assert.equal(testState.log[0].text, defs.needs.water.warningText)           
})