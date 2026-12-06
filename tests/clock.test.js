import test from "node:test";
import assert from "node:assert/strict";
import { createClock } from "../src/engine/clock.js";
import { getTime } from "../src/engine/clock.js";
import { STEP_MS } from "../src/engine/constants.js";
import { advance } from "../src/engine/clock.js";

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
    assert.equal(getTime(testClock),500)
    advance(testClock, 250)
        assert.equal(getTime(testClock),750)
} )