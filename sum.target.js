const test=require("node:test")
const assert=require("node:assert")
const add=require("./sum")

test('add two number',()=>{
    assert.strictEqual(add(2,3),5);
});