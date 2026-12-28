import test from "node:test";
import assert from "node:assert/strict";
import { formatRunTime } from "../src/ui/format.js";

test("formatRunTime shows minutes and seconds", () => {
    assert.equal(formatRunTime(0),"0:00")
    assert.equal(formatRunTime(4200),"0:04")
    assert.equal(formatRunTime(59999),"0:59")
    assert.equal(formatRunTime(123000),"2:03")
    assert.equal(formatRunTime(3600000),"60:00")
    assert.throws(() => {formatRunTime(-1)})
    assert.throws(() => {formatRunTime(1.5)})
    assert.throws(() => {formatRunTime("5")})
})
