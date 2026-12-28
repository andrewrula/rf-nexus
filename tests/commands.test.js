import test from "node:test";
import assert from "node:assert/strict";
import {defs} from "../src/data/defs.js"
import { createRunState } from "../src/engine/state.js";
import { runCommand } from "../src/ui/commands.js";

test("togglePause command pauses and unpauses", () => {
    var testState = createRunState(defs.needs)
    runCommand(testState, "togglePause")
    assert.equal(testState.paused, true)
})

test("an unknmown command throws", () => {
     var testState = createRunState(defs.needs)
    assert.throws(() => {runCommand(testState, "fakeSpellofDoom")})
})