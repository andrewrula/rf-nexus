import test from "node:test";
import assert from "node:assert/strict";
import { actions } from "../src/data/actions.js";

test("Ensures Drink Water is well formed", () => {
    assert.equal(actions.drink_water.id,"drink_water")
    assert.equal(actions.drink_water.name,"Drink Water")
    assert.equal(actions.drink_water.durationSeconds,5)
    assert.deepEqual(actions.drink_water.effects,{resource:"water",amount:30})
        
})