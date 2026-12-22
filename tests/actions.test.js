import test from "node:test";
import assert from "node:assert/strict";
import {defs} from "../src/data/defs.js"
import { createRunState } from "../src/engine/state.js";
import { actions } from "../src/data/actions.js";
import { startAction } from "../src/engine/actions.js";
import { stepAction } from "../src/engine/actions.js";
import { cancelAction } from "../src/engine/actions.js";

function closeTo(a,b){
    if (Math.abs(a-b) < 0.000000001){
        return true
    }
    else return false
}

test("Ensures Drink Water is well formed", () => {
    assert.equal(actions.drink_water.id,"drink_water")
    assert.equal(actions.drink_water.name,"Drink Water")
    assert.equal(actions.drink_water.durationSeconds,5)
    assert.deepEqual(actions.drink_water.effects,[{amount:30, resource:"water",type:"restore"}])      
})

test("Tests starting an action", () => {
    var testState = createRunState(defs.needs)
    startAction(testState, defs, "drink_water")
    assert.deepEqual(testState.current, {actionId:"drink_water", progress:0})
})

test("Tests starting a second action, which should fail", () => {
    var testState = createRunState(defs.needs)
    startAction(testState, defs, "drink_water")
    assert.throws(() => startAction(testState, defs, "drink_water"))
})

test("Tests starting an invalid action", () => {
    var testState = createRunState(defs.needs)
    assert.throws(() => startAction(testState, defs, "do_something_fake"))
})

test("stepAction advances progress", () => {
    var testState = createRunState(defs.needs)
    startAction(testState, defs, "drink_water")
    for (var i = 0; i < 25; i++){
        stepAction(testState,defs)
    }
    assert.ok(closeTo(testState.current.progress, 0.5))
    for (var i = 0; i < 24; i++){
        stepAction(testState,defs)
    }
    assert.ok(closeTo(testState.current.progress, 0.98))
    assert.notEqual(testState.current.actionId, null) 
})

test("Cancel keeps progress and starting again resumes it", () => {
    var testState = createRunState(defs.needs);
    startAction(testState, defs, "drink_water");
    for (var i = 0; i < 25; i++){
        stepAction(testState,defs)
    };
    cancelAction(testState);
    assert.equal(testState.current,null)
    assert.ok(closeTo(testState.partialProgress["drink_water"],0.5))
    startAction(testState, defs, "drink_water");
    assert.ok(closeTo(testState.current.progress,0.5))
    assert.equal(testState.current.actionId,"drink_water")
    assert.strictEqual(testState.partialProgress["drink_water"], undefined)
})

test("Cancel does not remove other action partial progress", () => {
    var testState = createRunState(defs.needs);
    testState.partialProgress.other_action = 0.3
    startAction(testState, defs, "drink_water");
    for (var i = 0; i < 25; i++){
        stepAction(testState,defs)
    };
    cancelAction(testState);
    assert.equal(testState.current,null)
    assert.ok(closeTo(testState.partialProgress["drink_water"],0.5))
    assert.ok(closeTo(testState.partialProgress["other_action"],0.3))
})

test ("drink_water completes on step 50 and restores water", () => {
    var testState = createRunState(defs.needs);
    testState.resources.water = 40
    startAction(testState, defs, "drink_water")
    for (var i = 0; i < 49; i++){
        stepAction(testState,defs)}
    assert.equal(testState.current.actionId,"drink_water")
    assert.equal(testState.resources.water, 40)
    stepAction(testState,defs)
    assert.equal(testState.current,null)
    assert.equal(testState.resources.water, 70)
})

test("drink water can not go above maximum", () => {
    var testState = createRunState(defs.needs);
    testState.resources["water"] = 90
    startAction(testState, defs, "drink_water")
    for (var i = 0; i < 50; i++){
        stepAction(testState,defs)}
    assert.equal(testState.current,null)
    assert.equal(testState.resources.water, 100)
})