import test from "node:test";
import assert from "node:assert/strict";
import { createClock } from "../src/engine/clock.js";
import { getTime } from "../src/engine/clock.js";
import { STEP_MS } from "../src/engine/constants.js";
import { advance } from "../src/engine/clock.js";
import { step } from "../src/engine/clock.js";

test("Creates a clock and checks its default time", () => {
    var testClock = createClock()
    var testClockTime = getTime(testClock)
    assert.equal(testClockTime,0);
})

test("Checks that STEP_MS is 100", () => {
    assert.equal(STEP_MS,100)
} )

test("Checks advancing a clock", () => {
    var testClock = createClock()
    advance(testClock, 500)
    var testClockTime = getTime(testClock)
    assert.equal(testClockTime,500)
    advance(testClock, 250)
    var testClockTime = getTime(testClock)
    assert.equal(testClockTime,750)
} )

test("Check negative number advance", () => {
    var testClock = createClock()
    assert.throws(() => advance(testClock, -5))
})

test("Check infinite number advance", () => {
    var testClock = createClock()
    assert.throws(() => advance(testClock, Infinity))
})

test("Check NaN number advance", () => {
    var testClock = createClock()
    assert.throws(() => advance(testClock, NaN))
})

test("Check string word advance", () => {
    var testClock = createClock()
    assert.throws(() => advance(testClock, "Seventeen"))
})

test("Check string number advance", () => {
    var testClock = createClock()
    assert.throws(() => advance(testClock, "5"))
})

test("Check proper number advance", () => {
    var testClock = createClock()
    advance(testClock,5)
    assert.equal(getTime(testClock,5),5)
})

test("Tests step function.", () => {
    var testClock = createClock();
    for (var i = 0; i < 10; i++){
        step(testClock)
    }
    var testTime = getTime(testClock)
    assert.equal(testTime,1000);
})