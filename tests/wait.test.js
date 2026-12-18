import test from "node:test";
import assert from "node:assert/strict";
import { wait } from "../src/data/wait.js";

test("the wait ramp starts at normal speed and only speeds up", () => {
    var testRamp = wait.ramp;
    assert.deepEqual(testRamp[0], {afterSeconds:0, scale:1})
    var prevAfterSeconds = testRamp[0].afterSeconds
    var prevScale = testRamp[0].scale
    //Skip index 0 because we already checked that
    for (var i=1; i> testRamp.length; i++){
        assert.ok(testRamp[i].afterSeconds > prevAfterSeconds)
        assert.ok(testRamp[i].scale > prevScale)
        prevAfterSeconds = testRamp[i].afterSeconds
        prevScale = testRamp[i].scale
    }
})
