import test from "node:test";
import assert from "node:assert/strict";
import {defs} from "../src/data/defs.js"
import { MAX_FRAME_MS, MAX_STEPS_PER_FRAME, DEBUG_SPEED } from "../src/engine/constants.js";
import { calculateSteps, runSteps, createTiming, resetTiming, runFrame } from "../src/ui/tick.js";
import { createRunState } from "../src/engine/state.js";
import { startWait } from "../src/engine/wait.js";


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
    startWait(testState)   
    var output = runSteps(testState,defs,5)
    assert.equal(output, 5)
    assert.equal(testState.clock.timeMs, 500)
})

test("runSteps stops when the game pauses mid-batch", ()=> {
    var testState = createRunState(defs.needs)
    testState.resources.water = 25.15
    startWait(testState)
    var output = runSteps(testState,defs,5)
    assert.equal(output, 2)
    assert.equal(testState.clock.timeMs, 200)
})

test("runSteps does nothing when already paused", ()=> {
    var testState = createRunState(defs.needs)
    testState.paused = true
    startWait(testState)
    var output = runSteps(testState,defs,5)
    assert.equal(output, 0)
    assert.equal(testState.clock.timeMs, 0)
})

test("runSteps does nothing when already dead", ()=> {
    var testState = createRunState(defs.needs)
    testState.resources.water = 0.15
    testState.warned.water = true
    startWait(testState)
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
    startWait(testState)
    var output = runFrame(testState,defs,testTiming,1000)
    var output2 = runFrame(testState, defs, testTiming, 1100)
    assert.equal(output2, 1)
    assert.equal(testState.clock.timeMs, 100)
})

test("small redraws add up", () => {
    var testState = createRunState(defs.needs)
    var testTiming = createTiming()
    startWait(testState)    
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
    startWait(testState)
    var output = runFrame(testState,defs,testTiming,61000)    
    assert.equal(output, 1)
})  

test("Wait speed runs more steps per redraw", ()=> {
    var testState = createRunState(defs.needs)
    var testTiming = createTiming()
    startWait(testState)
    testState.wait.elapsedMs = 5000;
    runFrame(testState,defs,testTiming, 1000)
    var output = runFrame(testState,defs,testTiming, 1100)
    assert.equal(output, 2)
    assert.equal(testState.clock.timeMs,200)
})// create a state, start waiting, and set state.wait.elapsedMs to 5000 (that is 2x). Call runFrame at 1000, then at 1100. Assert that it returned 2 on the second call and the clock reads 200.

test("a paused game never counts time", ()=> {
    var testState = createRunState(defs.needs)
    var testTiming = createTiming()
    testState.paused = true
    var output = runFrame(testState,defs,testTiming, 1000)
    var output2 = runFrame(testState,defs,testTiming, 9000)
    assert.equal(output, 0)
    assert.equal(output2, 0)
    assert.equal(testState.clock.timeMs,0)
    assert.deepEqual(testTiming, {lastTimestampMs: null, leftoverMs: 0})
}) //create a state and a record, set paused to true, and call runFrame at 1000 and at 9000. Assert that both returned 0, the clock reads 0, and the record is back to its empty state.

test("unpausing starts timing fresh", ()=> {
    var testState = createRunState(defs.needs)
    var testTiming = createTiming()
    testState.paused = true
    startWait(testState)
    var output = runFrame(testState,defs,testTiming, 1000)
    var output2 = runFrame(testState,defs,testTiming, 9000)
    testState.paused = false
    var output3 = runFrame(testState,defs,testTiming, 20000)
    assert.equal(output3, 0)
    assert.equal(testState.clock.timeMs,0)
    var output4 = runFrame(testState,defs,testTiming, 20100)
    assert.equal(output4, 1)
    assert.equal(testState.clock.timeMs,100)        
})//continue from test 2. Set paused to false. Call runFrame at 20000. Assert that it returned 0 and the clock still reads 0. Then call it at 20100 and assert that it returned 1 and time has moved 100ms.

test("a pause partway through a batch throws the leftover away", ()=> {
    var testState = createRunState(defs.needs)
    var testTiming = createTiming()
    testState.resources.water = 25.15
    testState.wait = {elapsedMs: 30000}
    runFrame(testState,defs,testTiming, 1000)
    var output = runFrame(testState,defs,testTiming, 1100)
    assert.equal(output,2)
    assert.equal(testState.paused,true)
    assert.deepEqual(testTiming, {lastTimestampMs: null, leftoverMs: 0})
}) //create a state, set water to 25.15, start waiting at 10x (set state.wait.elapsedMs to 30000). Call runFrame at 1000, then at 1100. Assert that it returned 2, paused is true, and the timing record is empty.