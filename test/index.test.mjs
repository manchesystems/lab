import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateCompatibility } from '../src/index.mjs';
test('changed return fails',()=>assert.equal(evaluateCompatibility({cases:[{id:'x',invariant:'same-return'}]},[{id:'x',ok:true,data:'0x01'}],[{id:'x',ok:true,data:'0x02'}]).status,'fail'));
test('missing data remains unknown',()=>assert.equal(evaluateCompatibility({cases:[{id:'x',invariant:'same-outcome'}]},[],[]).status,'unknown'));
