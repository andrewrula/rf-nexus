import test from "node:test";
import assert from "node:assert/strict";
import { createRunState } from "../src/engine/state.js";
import {defs} from "../src/data/defs.js"
import { getDeathSummary } from "../src/engine/summary.js";
import {stepGame} from "../src/engine/game.js"
import { startWait } from "../src/engine/wait.js";

test("no summary while alive", () => {
    var testState = createRunState(defs.needs)
    assert.equal(testState.death, null)
})

test("the summary describes the death", () => {
    var testState = createRunState(defs.needs)
    testState.clock.timeMs = 4100
    testState.resources.water = 0.05
    startWait(testState)
    stepGame(testState,defs)
    var deathSummary = getDeathSummary(testState, defs)
    assert.equal(deathSummary.runTimeMs, 4200)
    assert.equal(deathSummary.message, defs.deaths.thirst.message)
})