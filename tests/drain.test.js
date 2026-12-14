import test from "node:test";
import assert from "node:assert/strict";
import { defs } from "../src/data/defs.js";
import { createRunState } from "../src/engine/state.js";
import { drainResources } from "../src/engine/drain.js";

function closeTo(a,b){
    if (Math.abs(a-b) < 0.000000001){
        return true
    }
    else return false
}

test("ten steps of drain remove 1 water",() => {
    var testState = createRunState(defs.needs);
    assert.equal(testState.resources.water, 100)
    for (var i=0; i < 10; i++){
        drainResources(testState, defs)  
    }
    assert.ok(closeTo(testState.resources.water, 99))
})

test("Water never goes below 0", () => {
    var testState = createRunState(defs.needs);
    testState.resources["water"] = 5
    for (var i=0; i < 200; i++){
        drainResources(testState, defs) 
    }
    assert.equal(testState.resources.water, 0)
})  