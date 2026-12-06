import test from "node:test";
import assert from "node:assert/strict";
import { createClock } from "../src/engine/clock.js";
import { getTime } from "../src/engine/clock.js";
import { STEP_MS } from "../src/engine/constants.js";

test("Creates a clock and checks its default time", () => {
    var testClock = createClock()
    var testClockTime = getTime(testClock)
    assert.equal(testClockTime,0);
})

test("Checks that STEP_MS is 100", () => {
    assert.equal(STEP_MS,100)
} )