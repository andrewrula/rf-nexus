import test from "node:test";
import assert from "node:assert/strict";
import { defs } from "../src/data/defs.js";
import { addLog } from "../src/engine/log.js";
import { createRunState } from "../src/engine/state.js";
import { MAX_LOG_ENTRIES } from "../src/engine/constants.js";
import { startAction } from "../src/engine/actions.js";
import {stepGame} from "../src/engine/game.js"
import { startWait } from "../src/engine/wait.js";

test("addLog records the game time and the text", () => {
    var testState = createRunState(defs.needs)
    testState.clock.timeMs = 3000
    addLog(testState,"Hello")
    assert.deepEqual(testState.log, [{timeMs: 3000, text:"Hello", kind: "warning"}])
})

test("the log keeps only the newest entries", () => {
    var testState = createRunState(defs.needs)
    for (var i=0; i < 250; i++){
        var text = "line " + i
        addLog(testState, text)
    }
    assert.equal(testState.log.length,MAX_LOG_ENTRIES)
    assert.equal(testState.log[0].text,"line 50")
})

test("finishing Drink water adds its log line", () => {
    var testState = createRunState(defs.needs)
    startAction(testState,defs,"drink_water")
    for (var i=0; i < 50; i++){
        stepGame(testState,defs)
    }
    assert.equal(testState.log.length,1)
    assert.equal(testState.log[0].text, defs.actions.drink_water.completeText)
})

test("the warning adds the need's warning text once", ()=> {
    var testState = createRunState(defs.needs)
    var count = 0
    startWait(testState)
    while (testState.paused == false && count < 2000){
        stepGame(testState, defs)
        count++
    }
    var logs = testState.log
    var matchedLogs = logs.filter(log => log.text.includes(defs.needs.water.warningText))
    assert.equal(matchedLogs.length,1)
})