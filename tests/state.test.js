import test from "node:test";
import assert from "node:assert/strict";
import { createRunState } from "../src/engine/state.js";
import { needs } from "../src/data/needs.js";

test("Newly created state has desired shape", () => {
    const testState = createRunState(needs)
    assert.equal(testState.clock.timeMs,0)
    assert.equal(testState.current,null)
    assert.deepEqual(testState.partialProgress,{})
    assert.deepEqual(testState.log,[])
    assert.equal(testState.status,"running")
    assert.equal(testState.resources.water,100)
    assert.equal(testState.paused, false)
    assert.deepEqual(testState.warned, {})
    assert.equal(testState.wait,null)
    assert.deepEqual(testState.inventory, {})
})

test("Two states do not share an inventory", () =>{
    const testState = createRunState(needs)
    const testState2 = createRunState(needs)
    testState.inventory.plate = 3
    assert.deepEqual(testState2.inventory,{})
    }) 

test("State is plain data with no functions", () => {
    const testState = createRunState(needs)
    var strungState = JSON.stringify(testState)
    var parsedStrungState = JSON.parse(strungState)
    assert.deepEqual(testState,parsedStrungState)
})

test("State is independent of other states", () => {
    var testState1 = createRunState(needs);
    var testState2 = createRunState(needs);
    testState2.resources.water = 5;
    testState2.log.push("NewLogTest")
    assert.equal(testState1.resources.water,100)
    assert.equal(testState2.resources.water,5)
    assert.deepEqual(testState1.log,[])
    assert.deepEqual(testState2.log,["NewLogTest"])
})