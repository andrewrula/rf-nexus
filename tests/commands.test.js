import test from "node:test";
import assert from "node:assert/strict";
import {defs} from "../src/data/defs.js"
import { createRunState } from "../src/engine/state.js";
import {stepGame} from "../src/engine/game.js"
import { handleActionClick, runCommand, handleWaitClick } from "../src/ui/commands.js";
import { startWait } from "../src/engine/wait.js";
import { startAction } from "../src/engine/actions.js";

test("togglePause command pauses and unpauses", () => {
    var testState = createRunState(defs.needs)
    runCommand(testState, "togglePause")
    assert.equal(testState.paused, true)
})

test("an unknown command throws", () => {
     var testState = createRunState(defs.needs)
    assert.throws(() => {runCommand(testState, "fakeSpellofDoom")})
})

test("clicking starts an action", () => {
     var testState = createRunState(defs.needs)
     handleActionClick(testState,defs,"drink_water")
     assert.equal(testState.current.actionId, "drink_water")
})

test("clicking the running action cancels it", () => {
     var testState = createRunState(defs.needs)
     handleActionClick(testState,defs,"drink_water")
     stepGame(testState,defs)
     stepGame(testState,defs)
     stepGame(testState,defs)
     handleActionClick(testState,defs,"drink_water")
     assert.equal(testState.current,null)
     assert.notEqual(testState.partialProgress.drink_water,0)
})

test("clicking during a Wait ends the Wait", () => {
     var testState = createRunState(defs.needs)
     startWait(testState)
     handleActionClick(testState,defs,"drink_water")
     assert.equal(testState.wait, null)
     assert.equal(testState.current.actionId, "drink_water")
})

test("clicking in a dead game does nothing", () => {
     var testState = createRunState(defs.needs)
     testState.status = "dead"
     handleActionClick(testState,defs,"drink_water")
     assert.equal(testState.current,null)          
})

test("clicking Wait starts and cancels waiting", () =>{
    var testState = createRunState(defs.needs)
    handleWaitClick(testState)
    assert.deepEqual(testState.wait, {elapsedMs: 0})
    handleWaitClick(testState)
    assert.equal(testState.wait,null)
})

test("clicking Wait does nothing while an action runs", () => {
    var testState = createRunState(defs.needs)
    startAction(testState,defs,"drink_water")
    handleWaitClick(testState)
    assert.equal(testState.wait, null)
    assert.notEqual(testState.current, null)        
})

test("clicking Wait in a dead game does nothing", () => {
    var testState = createRunState(defs.needs)
    testState.status = "dead"
    handleWaitClick(testState)
    assert.equal(testState.wait, null)    
})