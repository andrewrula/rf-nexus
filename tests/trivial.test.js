import test from "node:test";
import assert from "node:assert/strict";
import {add} from "../src/engine/engine.js"

test("Add returns the sum of two numbers", () => {
    assert.equal(add(3,9), 11)
})