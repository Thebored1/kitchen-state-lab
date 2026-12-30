'use strict';
const test = require('node:test'), assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
// Load the engine only: everything before the interface code.
const engine = script.slice(0, script.indexOf('function drawScenarios'));
const run = config => new Function('config', engine + `
  function render() {} function stop() {}
  cfg = clone({ ...base, ...config }); reset();
  while (state.t < 60) advance();
  return { state, inference: infer(state) };`)(config);

test('whole script parses', () => { new Function(script); });
test('runs are deterministic', () => {
  assert.deepEqual(run({}).state.history, run({}).state.history);
});
test('orders are conserved and stop at 60 minutes', () => {
  const { state: s } = run({ rate: 60 });
  assert.equal(s.t, 60);
  assert.equal(s.received, 12 + 60);
  assert.equal(s.orders.filter(o => o.completed).length, s.completed);
});
test('poorer coordination does not complete more orders', () => {
  assert.ok(run({ coord: 42 }).state.completed <= run({ coord: 88 }).state.completed);
});
test('activity rule ignores coordination', () => {
  assert.equal(run({ coord: 42 }).inference.models[0], run({ coord: 88 }).inference.models[0]);
});
test('no staff means no completions', () => {
  assert.equal(run({ staff: [0, 0, 0, 0] }).state.completed, 0);
});
