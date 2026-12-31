import test from "node:test";
import assert from "node:assert/strict";
import { defs } from "../src/data/defs.js";
import { createRunState } from "../src/engine/state.js";
import { killPlayer } from "../src/engine/death.js";
import { checkDeath } from "../src/engine/death.js";
import { stepGame } from "../src/engine/game.js";
import { deaths } from "../src/data/deaths.js";
import { startWait } from "../src/engine/wait.js";

const isNonEmptyString = (val) => typeof val === 'string' && val.trim().length > 0;

test("every death cause is well formed", () => {
    for (var i of Object.entries(defs.deaths)){
        var tar = i[0]
        assert.equal(i[0],defs.deaths[tar].id)
        var tarPrio = defs.deaths[tar].priority
        assert.strictEqual(typeof tarPrio, 'number')
        var tarMess = defs.deaths[tar].message
        assert.ok(isNonEmptyString(tarMess))
    }
})

test("death priorities are all different", () => {
    var deathPriorities = [];    
    var deathPrioritiesSet = new Set();
    for (const i of Object.values(defs.deaths)){
        deathPriorities.push(i.priority)
    };
    for (const i of Object.values(defs.deaths)){
        deathPrioritiesSet.add(i.priority)
    };
    var deathPrioritiesSetArray = Array.from(deathPrioritiesSet)
    assert.deepEqual(deathPriorities, deathPrioritiesSetArray);
})

test("defs includes deaths", ()=> {
    assert.deepEqual(deaths, defs.deaths)
})

test("every need names a valid death cause", () => {
    for (const [id] of Object.entries(defs.needs)){
        assert.notStrictEqual(defs.deaths[defs.needs[id].deathCause], undefined)
    }
})

test("killPlayer ends the loop and records the death", () => {
    var testState = createRunState(defs.needs)
    testState.clock.timeMs = 4200
    killPlayer(testState, defs, "thirst")
    assert.equal(testState.status, "dead")
    assert.deepEqual(testState.death, {causeId: "thirst", timeMs: 4200}) 
})

test("an unknown death cause throws", () => {
    var testState = createRunState(defs.needs)
    testState.clock.timeMs = 4200
    assert.throws(() => killPlayer(testState, defs, "no good reason really"))
})

test("the first death wins", () => {
    var testState = createRunState(defs.needs)
    testState.clock.timeMs = 4200
    killPlayer(testState, defs,"thirst")
    testState.clock.timeMs = 5800
    killPlayer(testState, defs, "hunger")
    assert.equal(testState.death.causeId, "thirst")
})

test("a need hitting 0 kills the player", () => {
    var testState = createRunState(defs.needs)
    testState.resources.water = .05
    startWait(testState)
    stepGame(testState,defs)
    assert.equal(testState.status, "dead")
    assert.equal(testState.death.causeId, "thirst")
    assert.equal(testState.death.timeMs, 100)
})

test("lowest priority number wins a tie if multiple deaths happen", () => {
    var testState = createRunState(defs.needs)
    testState.resources.water = 0
    testState.resources.food = 0
    checkDeath(testState, defs)
    assert.equal(testState.death.causeId, "thirst")
})

test("a healthy game is not killed", () => {
    var testState = createRunState(defs.needs)    
    startWait(testState)
    stepGame(testState,defs)
    assert.equal(testState.status, "running")
    assert.equal(testState.death, null)    
})

test("a dead game stays frozen", () => {
    var testState = createRunState(defs.needs)
    testState.resources.water = .05
    startWait(testState)    
    stepGame(testState,defs)
    stepGame(testState,defs)
    stepGame(testState,defs)
    stepGame(testState,defs)
    stepGame(testState,defs)
    stepGame(testState,defs)    
    assert.equal(testState.clock.timeMs, 100)
})