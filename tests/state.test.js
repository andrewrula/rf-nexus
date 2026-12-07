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
})

test("State is plain data with no functions", () => {
    const testState = createRunState(needs)
    var strungState = JSON.stringify(testState)
    var parsedStrungState = JSON.parse(strungState)
    assert.deepEqual(testState,parsedStrungState)
})