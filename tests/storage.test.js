import test from "node:test";
import assert from "node:assert/strict";
import {defs} from "../src/data/defs.js"
import { createStorage } from "../src/storage/storage.js";


function createFakeBackend() { 
    return {
        getItem(key){
            return this[key]
        },
        setItem(key, value){
            this[key] = value
        },

        removeItem(key){
            delete this[key]
    }
}}

test("tests reading and writing a value to fake storage", ()=> {
    var fakeBackEnd = createFakeBackend()
    var storage = createStorage(fakeBackEnd).write("foo","bar")
    console.log(fakeBackEnd)
    console.log(storage)
    assert.equal(createStorage(fakeBackEnd).read("foo"), "bar")
})

test("tests writing and removing a value from fake storage", ()=> {
    var fakeBackEnd = createFakeBackend()
    createStorage(fakeBackEnd).write("foo","bar")
    createStorage(fakeBackEnd).remove("foo")
    console.log(fakeBackEnd)
    assert.equal(createStorage(fakeBackEnd).read("foo"), undefined)
})