import test from "node:test";
import assert from "node:assert/strict";
import { needs } from "../src/data/needs.js";

test("Check shape of water need object", () => {
    assert.equal(needs.water.id,"water")
    assert.equal(needs.water.name,"Water")
    assert.equal(needs.water.max,100)
    assert.equal(needs.water.drainPerSecond,1)
    assert.equal(needs.water.warningThreshold,25)
    assert.equal(needs.water.deathMessage,"You collapsed from thirst and have died.")
})

test("Check shape of food need object", () => {
    assert.equal(needs.food.id,"food")
    assert.equal(needs.food.name,"Food")
    assert.equal(needs.food.max,200)
    assert.equal(needs.food.drainPerSecond,1)
    assert.equal(needs.food.warningThreshold,25)
    assert.equal(needs.food.deathMessage,"You collapsed from hunger and have died.")
})