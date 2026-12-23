const assert=require('assert');const C=require('../core.js');
assert.deepStrictEqual(C.ledgerTotals(['Chidi pledged 20000','Ada paid 5000']),{pledged:20000,paid:5000,outstanding:15000});assert.strictEqual(C.safeWord('2026-12-23'),C.safeWord('2026-12-23'));assert.deepStrictEqual(C.missedCheckins(['Mama','Papa'],['Mama']),['Papa']);
console.log('ALL TESTS PASS');
