const test = require('node:test');
const assert = require('node:assert/strict');
const { formatDate } = require('../src');

test('formatDate returns a YYYY-MM-DD date', () => {
  assert.equal(formatDate('2024-01-02T03:04:05Z'), '2024-01-02');
});
