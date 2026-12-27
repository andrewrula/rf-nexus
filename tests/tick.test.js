import test from "node:test";
import assert from "node:assert/strict";
import {defs} from "../src/data/defs.js"
import { MAX_FRAME_MS, MAX_STEPS_PER_FRAME, DEBUG_SPEED } from "../src/engine/constants.js";
import { calculateSteps, runSteps, createTiming, resetTiming, runFrame } from "../src/ui/tick.js";
import { createRunState } from "../src/engine/state.js";


function closeTo(a,b){
    if (Math.abs(a-b) < 0.000000001){
        return true
    }
    else return false
}

test("the tick loop constants have the decided values", () => {
    assert.equal(MAX_FRAME_MS, 100)
    assert.equal(MAX_STEPS_PER_FRAME, 50)
    assert.equal(DEBUG_SPEED, 1)
})


test("a short redraw runs no steps yet", () => {
    assert.equal(calculateSteps(16, 0, 1).steps, 0)
    assert.ok(closeTo(calculateSteps(16, 0, 1).leftoverMs, 16))
}) 

test("leftover time adds up to a step", () => {
    assert.equal(calculateSteps(16, 90, 1).steps, 1)
    assert.ok(closeTo(calculateSteps(16, 90, 1).leftoverMs, 6))
}) 

test("a long freeze is capped", () => {
    assert.equal(calculateSteps(60000, 0, 1).steps, 1)
    assert.ok(closeTo(calculateSteps(60000, 0, 1).leftoverMs, 0))
}) 

test("wait speed multiplies the steps", () => {
    assert.equal(calculateSteps(100, 0, 10).steps, 10)
    assert.ok(closeTo(calculateSteps(100, 0, 10).leftoverMs, 0))
}) 

test("the step limit throws the extra away", () => {
    assert.equal(calculateSteps(100, 0, 100).steps, 50)
    assert.ok(closeTo(calculateSteps(100, 0, 100).leftoverMs, 0))
}) 

test("negative elapsed time counts as nothing", () => {
    assert.equal(calculateSteps(-50, 20, 1).steps, 0)
    assert.ok(closeTo(calculateSteps(-50, 20, 1).leftoverMs, 20))
}) 

test("runSteps runs every step when nothing interrupts", ()=> {
    var testState = createRunState(defs.needs)
    var output = runSteps(testState,defs,5)
    assert.equal(output, 5)
    assert.equal(testState.clock.timeMs, 500)
})

test("runSteps stops when the game pauses mid-batch", ()=> {
    var testState = createRunState(defs.needs)
    testState.resources.water = 25.15
    var output = runSteps(testState,defs,5)
    assert.equal(output, 2)
    assert.equal(testState.clock.timeMs, 200)
})

test("runSteps does nothing when already paused", ()=> {
    var testState = createRunState(defs.needs)
    testState.paused = true
    var output = runSteps(testState,defs,5)
    assert.equal(output, 0)
    assert.equal(testState.clock.timeMs, 0)
})

test("runSteps does nothing when already paused", ()=> {
    var testState = createRunState(defs.needs)
    testState.resources.water = 0.15
    testState.warned.water = true
    var output = runSteps(testState,defs,5)
    assert.equal(output, 2)
    assert.equal(testState.status, "dead")
})

test("a new timing record is empty", ()=>{
    var testRecord = createTiming()
    assert.deepEqual(testRecord, {lastTimestampMs: null, leftoverMs:0})
})

test("resetTiming clears a used record", ()=>{
    var testRecord = createTiming()
    testRecord.lastTimestampMs = 5000
    testRecord.leftoverMs= 40
    resetTiming(testRecord)
    assert.deepEqual(testRecord, {lastTimestampMs: null, leftoverMs:0})
})

test("the first redraw only records the time", () => {
    var testState = createRunState(defs.needs)
    var testTiming = createTiming()
    var output = runFrame(testState,defs,testTiming,1000)
    assert.equal(output,0)
    assert.equal(testState.clock.timeMs, 0)
    assert.equal(testTiming.lastTimestampMs, 1000)
})

test("a normal redraw runs one step", () => {
    var testState = createRunState(defs.needs)
    var testTiming = createTiming()
    var output = runFrame(testState,defs,testTiming,1000)
    var output2 = runFrame(testState, defs, testTiming, 1100)
    assert.equal(output2, 1)
    assert.equal(testState.clock.timeMs, 100)
})

test("small redraws add up", () => {
    var testState = createRunState(defs.needs)
    var testTiming = createTiming()
    console.log(testState)
    console.log(testTiming)
    runFrame(testState,defs,testTiming,1000)
    runFrame(testState,defs,testTiming,1016)
    runFrame(testState,defs,testTiming,1032)
    runFrame(testState,defs,testTiming,1048)
    runFrame(testState,defs,testTiming,1064)
    runFrame(testState,defs,testTiming,1080)
    runFrame(testState,defs,testTiming,1096)
    assert.equal(testState.clock.timeMs, 0)
    runFrame(testState,defs,testTiming,1112)
    assert.equal(testState.clock.timeMs, 100)
})

test("a long freeze runs only one step", () => {
    var testState = createRunState(defs.needs)
    var testTiming = createTiming()
    runFrame(testState,defs,testTiming,1000)
    var output = runFrame(testState,defs,testTiming,61000)    
    assert.equal(output, 1)
})  