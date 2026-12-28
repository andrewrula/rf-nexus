import test from "node:test";
import assert from "node:assert/strict";
import {defs} from "../src/data/defs.js"
import {createRunState} from "../src/engine/state.js"
import { formatRunTime, getBarPercent } from "../src/ui/format.js";
import { isResourceLow } from "../src/ui/format.js";

function closeTo(a,b){
    if (Math.abs(a-b) < 0.000000001){
        return true
    }
    else return false
}

test("formatRunTime shows minutes and seconds, discards bad values", () => {
    assert.equal(formatRunTime(0),"0:00")
    assert.equal(formatRunTime(4200),"0:04")
    assert.equal(formatRunTime(59999),"0:59")
    assert.equal(formatRunTime(123000),"2:03")
    assert.equal(formatRunTime(3600000),"60:00")
    assert.throws(() => {formatRunTime(-1)})
    assert.throws(() => {formatRunTime(1.5)})
    assert.throws(() => {formatRunTime("5")})
})

test("getBarPercent works for normal values", () => {
    assert.ok(closeTo(getBarPercent(63,100),63))
    assert.ok(closeTo(getBarPercent(100,200),50))
})

test("getBarPercent is clamped to 0 and 100", () =>{
    assert.equal(getBarPercent(-5, 100), 0)
    assert.equal(getBarPercent(120, 100), 100)    
})

test("getBarPercent rejects a bad maximum", () =>{
    assert.throws(() => {getBarPercent(10,-5)    
    })
})

test("a full resource is not low", () => {
    var testState = createRunState(defs.needs)
    assert.equal(isResourceLow(testState,defs,"water"), false)
})

test("a resource at the threshold is low", () => {
    var testState = createRunState(defs.needs)
    testState.resources.water = 25
    assert.equal(isResourceLow(testState,defs,"water"), true)
    testState.resources.water = 25.5
    assert.equal(isResourceLow(testState,defs,"water"), false)
})

test("an unknown need throws", ()=>{
    var testState = createRunState(defs.needs)
    assert.throws(() => {isResourceLow(testState,defs,"self-actualization")})
})