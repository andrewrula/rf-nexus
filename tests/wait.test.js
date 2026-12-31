import test from "node:test";
import assert from "node:assert/strict";
import { wait } from "../src/data/wait.js";
import { createRunState } from "../src/engine/state.js";
import { defs } from "../src/data/defs.js";
import { startAction } from "../src/engine/actions.js";
import { startWait } from "../src/engine/wait.js";
import { cancelWait } from "../src/engine/wait.js";
import { getTimeScale } from "../src/engine/wait.js";
import { stepGame } from "../src/engine/game.js";
import { dangerPause } from "../src/engine/pause.js";

function closeTo(a,b){
    if (Math.abs(a-b) < 0.000000001){
        return true
    }
    else return false
}

function greaterThan(a,b){
    if (a-b > 0){
        return true
    }
    else return false
}

test("the wait ramp starts at normal speed and only speeds up", () => {
    var testRamp = wait.ramp;
    assert.deepEqual(testRamp[0], {afterSeconds:0, scale:1})
    var prevAfterSeconds = testRamp[0].afterSeconds
    var prevScale = testRamp[0].scale
    //Skip index 0 because we already checked that
    for (var i=1; i < testRamp.length; i++){
        console.log(testRamp[i].afterSeconds)
        console.log(prevAfterSeconds)
        console.log(testRamp[i].scale)
        console.log(prevScale)
        assert.ok(greaterThan(testRamp[i].afterSeconds, prevAfterSeconds))
        assert.ok(greaterThan(testRamp[i].scale, prevScale))
        prevAfterSeconds = testRamp[i].afterSeconds
        prevScale = testRamp[i].scale
    }
})

test("a new state has wait null", () => {
    var testState = createRunState(defs.needs)
    assert.equal(testState.wait, null)
})

test("after startWait, state.wait deep equals an object with elapsedMs: 0", () => {
     var testState = createRunState(defs.needs)
     startWait(testState)
     assert.deepEqual(testState.wait,{elapsedMs:0})    
})

test("after cancelWait, state.wait is null again", () => {
    var testState = createRunState(defs.needs)
    startWait(testState)
    cancelWait(testState)
    assert.equal(testState.wait, null)
})

test("start drink_water and assert that startWait throws", () => {
    var testState = createRunState(defs.needs)
    startAction(testState,defs, "drink_water")
    assert.throws(() => startWait(testState)) 
})

test("start waiting and assert that startWait throws", () => {
    var testState = createRunState(defs.needs)
    startWait(testState) 
    assert.throws(() => startWait(testState))      
})

test("start waiting and assert that startAction throws", () => {
    var testState = createRunState(defs.needs)
    startWait(testState) 
    assert.throws(() => startAction(testState,defs,"drink_water"))
})

test("getTimeScale returns 1 when not waiting", () => {
    var testState = createRunState(defs.needs)
    assert.equal(getTimeScale(testState,defs), 1)
})

test("getTimeScale follows ramp as time moves", () => {
    var testState = createRunState(defs.needs)
    startWait(testState)
    testState.wait.elapsedMs = 0
    assert.equal(getTimeScale(testState,defs), 1)
    testState.wait.elapsedMs = 4999
    assert.equal(getTimeScale(testState,defs), 1)
    testState.wait.elapsedMs = 5000
    assert.equal(getTimeScale(testState,defs), 2)
    testState.wait.elapsedMs = 15000
    assert.equal(getTimeScale(testState,defs), 5)
    testState.wait.elapsedMs = 30000
    assert.equal(getTimeScale(testState,defs), 10)
    testState.wait.elapsedMs = 60000
    assert.equal(getTimeScale(testState,defs), 10)
})

test("waiting advances the wait timer and water keeps draining", () => {
    var testState = createRunState(defs.needs)
    startWait(testState)
    for (var i=0; i<60; i++){
        stepGame(testState,defs)
    }
    assert.equal(testState.wait.elapsedMs, 6000)
    assert.equal(getTimeScale(testState,defs), 2)
    assert.ok(closeTo(testState.resources.water,94))
})

test("a warning ends the wait and pauses the game", () => {
    var testState = createRunState(defs.needs)
    startWait(testState)
    var count = 0
    while (testState.paused == false){
        stepGame(testState,defs)

    }
    assert.equal(testState.wait, null)
    assert.equal(testState.paused, true)
})

test("dangerPause ends any wait", () => {
    var testState = createRunState(defs.needs)
    startWait(testState)
    dangerPause(testState,"thirst")
    assert.equal(testState.wait, null)
    assert.equal(testState.paused, true)
})

test("ignored dangerPause leaves the wait alone", () => {
    var testState = createRunState(defs.needs)
    testState.paused = true
    startWait(testState)
    dangerPause(testState,"thirst")
    assert.deepEqual(testState.wait, {elapsedMs:0} )
})

test("a warning ends the wait through dangerPause", () => {
    var testState = createRunState(defs.needs)    
    startWait(testState)
    var count = 0
    while (testState.paused == false && count < 2000){
        stepGame(testState, defs)
        count += 1
    }
    assert.equal(testState.wait, null)
    assert.equal(testState.pauseReason, "warning: water")
})