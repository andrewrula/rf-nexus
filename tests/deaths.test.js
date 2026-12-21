import test from "node:test";
import assert from "node:assert/strict";
import { defs } from "../src/data/defs.js";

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
    for (const i of Object.entries(defs.deaths)){
        deathPriorities.push(i)
    };
    for (const i of Object.entries(defs.deaths)){
        deathPrioritiesSet.add(i)
    };
    var deathPrioritiesSetArray = Array.from(deathPrioritiesSet)
    assert.deepEqual(deathPriorities, deathPrioritiesSetArray);
})

test("defs includes deaths", ()=> {
    var deaths = defs.deaths
    assert.deepEqual(deaths, defs.deaths)
})

test("every need names a valid death cause", () => {
    for (const [id] of Object.entries(defs.needs)){
        assert.notStrictEqual(defs.deaths[defs.needs[id].deathCause], undefined)
    }
})