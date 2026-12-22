import test from "node:test";
import assert from "node:assert/strict";
import {defs} from "../src/data/defs.js"
import { keys } from "../src/data/keys.js";

test("space is bound to togglePause", () => {
    assert.equal(keys.Space, "togglePause")
    for(const i of Object.values(keys)){
    assert.strictEqual(typeof i, 'string')
    assert.notEqual(i.length, 0)
    }
})
