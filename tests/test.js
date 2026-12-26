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
// Edge cases (25 Dec 2026): trailing date is not money; decimals kept; keyword without amount = 0.
assert.deepStrictEqual(C.ledgerTotals(['Flat 3 pledged 20000 on Dec 25','Ada paid 5,000.50']),{pledged:20000,paid:5000.5,outstanding:14999.5});
assert.deepStrictEqual(C.ledgerTotals(['School fees paid direct to school, receipt 123 kept']),{pledged:0,paid:0,outstanding:0});
assert.deepStrictEqual(C.ledgerTotals(null),{pledged:0,paid:0,outstanding:0});
assert.ok(/^[a-z]+-\d{2}$/.test(C.safeWord(null)));
// Edge cases (26 Dec 2026): missing/corrupt saved lists must not crash.
assert.deepStrictEqual(C.missedCheckins(null, []), []);
assert.deepStrictEqual(C.missedCheckins(['Mama', 'Papa'], null), ['Mama', 'Papa']);
assert.deepStrictEqual(C.missedCheckins(undefined, undefined), []);
console.log('ALL TESTS PASS (17 assertions)');
