import test from "node:test";
import assert from "node:assert/strict";
import {defs} from "../src/data/defs.js"
import { MAX_FRAME_MS, MAX_STEPS_PER_FRAME, DEBUG_SPEED } from "../src/engine/constants.js";

test("the tick loop constants have the decided values", () => {
    assert.equal(MAX_FRAME_MS, 100)
    assert.equal(MAX_STEPS_PER_FRAME, 50)
    assert.equal(DEBUG_SPEED, 1)
})