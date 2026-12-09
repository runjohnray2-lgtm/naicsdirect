import test from "node:test"
import assert from "node:assert/strict"
import { estimateFinancing } from "../lib/contract-financing.mjs"
const base={value:100000,cost:70000,cash:0,rate:10,days:90,fees:0,contingency:0}
test("simple interest and profit",()=>{const r=estimateFinancing(base);assert.equal(r.principal,70000);assert.equal(r.interest,1726.03);assert.equal(r.profit,28273.97)})
test("cash reduces borrowing",()=>assert.equal(estimateFinancing({...base,cash:20000}).principal,50000))
test("no borrowing if fully funded",()=>assert.equal(estimateFinancing({...base,cash:100000}).interest,0))
test("fees and contingency are included",()=>{const r=estimateFinancing({...base,fees:500,contingency:10});assert.equal(r.principal,77500);assert.equal(r.buffer,7000)})
test("loss is not hidden",()=>assert.ok(estimateFinancing({...base,value:10000}).profit<0))
test("zero revenue margin is undefined",()=>assert.equal(estimateFinancing({...base,value:0}).margin,null))
test("reject invalid inputs",()=>{for(const invalid of [{days:-1},{rate:101},{cost:NaN},{contingency:101}])assert.throws(()=>estimateFinancing({...base,...invalid}),RangeError)})
