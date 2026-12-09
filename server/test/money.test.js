import test from'node:test';
import assert from'node:assert/strict';
import{calculateTotals,toPaise}from'../src/utils/money.js';
test('converts rupees to integer paise',()=>{assert.equal(toPaise(12.5),1250);assert.equal(toPaise(0),0);});
test('rejects invalid values',()=>{assert.throws(()=>toPaise(-1));assert.throws(()=>toPaise('invalid'));});
test('calculates tax and clamps discount',()=>{assert.deepEqual(calculateTotals([{unitPricePaise:10000,quantity:2,taxRate:5},{unitPricePaise:5000,quantity:1,taxRate:12}],1000),{subtotalPaise:25000,taxPaise:1600,discountPaise:1000,totalPaise:25600});});