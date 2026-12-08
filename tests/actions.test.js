import test from "node:test";
import assert from "node:assert/strict";
import { actions } from "../src/data/actions.js";
import { createRunState } from "../src/engine/state.js";
import {defs} from "../src/data/defs.js"
import { startAction } from "../src/engine/actions.js";

test("Ensures Drink Water is well formed", () => {
    assert.equal(actions.drink_water.id,"drink_water")
    assert.equal(actions.drink_water.name,"Drink Water")
    assert.equal(actions.drink_water.durationSeconds,5)
    assert.deepEqual(actions.drink_water.effects,{resource:"water",amount:30})      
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

