const assert=require('assert');const C=require('../core.js');
assert.deepStrictEqual(C.ledgerTotals(['Chidi pledged 20000','Ada paid 5000']),{pledged:20000,paid:5000,outstanding:15000});assert.strictEqual(C.safeWord('2026-12-23'),C.safeWord('2026-12-23'));assert.deepStrictEqual(C.missedCheckins(['Mama','Papa'],['Mama']),['Papa']);
// Edge cases (24 Dec 2026): flat/room numbers must not be read as money.
assert.deepStrictEqual(C.ledgerTotals(['Flat 3 pledged 20000','Flat 2 paid 5,000']),{pledged:20000,paid:5000,outstanding:15000});
assert.deepStrictEqual(C.ledgerTotals([]),{pledged:0,paid:0,outstanding:0});
assert.deepStrictEqual(C.ledgerTotals(['Ada pledged','Chidi PAID 1,250,000']),{pledged:0,paid:1250000,outstanding:0}); // overpay floors at 0, case-insensitive
assert.deepStrictEqual(C.missedCheckins(['Mama','Papa'],[]),['Mama','Papa']);
assert.deepStrictEqual(C.missedCheckins(['Mama'],['Mama','Papa']),[]);
assert.ok(/^[a-z]+-\d{2}$/.test(C.safeWord('2026-12-24')));
assert.ok(/^[a-z]+-\d{2}$/.test(C.safeWord('')));
console.log('ALL TESTS PASS (10 assertions)');
