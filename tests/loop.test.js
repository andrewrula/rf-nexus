import test from "node:test";
import assert from "node:assert/strict";
import {defs} from "../src/data/defs.js"
import { createRunState } from "../src/engine/state.js";
import { startNewLoop } from "../src/engine/loop.js";
import {stepGame} from "../src/engine/game.js";
import { startWait } from "../src/engine/wait.js";

test("a new loop starts fresh", () => {
    var testState = createRunState(defs.needs)
    testState.resources.water = .05
    startWait(testState)
    stepGame(testState, defs)
    var newLoop = startNewLoop(defs)
    assert.equal(newLoop.status, "running")
    assert.equal(newLoop.death, null)
    assert.equal(newLoop.paused, false)
    assert.equal(newLoop.clock.timeMs, 0)
    assert.equal(newLoop.resources.water, defs.needs.water.max)
})

test("the old state is left alone", () => {
    var testState = createRunState(defs.needs)
    testState.resources.water = .05
    startWait(testState)
    stepGame(testState, defs)
    var newLoop = startNewLoop(defs) 
    assert.equal(testState.status, "dead")    
})