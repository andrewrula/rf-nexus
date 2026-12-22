import test from "node:test";
import assert from "node:assert/strict";
import {defs} from "../src/data/defs.js"
import { getCommand } from "../src/engine/input.js";

test("a bound key returns its command", () => {
    var command = getCommand("Space",defs.keys)
    assert.equal(command, "togglePause")
})

test("unboundkeys return null", () => {
    var command = getCommand("This Doesn't Exist",defs.keys)
    assert.equal(command, null)
    var command = getCommand("KeyQ", defs.keys)
    assert.equal(command, null)
    var command = getCommand("constructor", defs.keys)
    assert.equal(command, null)
})