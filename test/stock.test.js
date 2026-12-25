const test = require('node:test');
const assert = require('node:assert');
const { calculateRemaining } = require('../stock');

test('valid case: returns quantity minus sold', () => {
  assert.strictEqual(calculateRemaining(100, 30), 75);
});

test('invalid case: rejects sold greater than quantity', () => {
  assert.throws(() => calculateRemaining(10, 20), /sold cannot exceed quantity/);
});
