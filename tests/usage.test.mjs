import test from 'node:test';
import assert from 'node:assert/strict';
import { __test as T } from '../index.js';

const DAY = '2026-12-17'; // Thursday
const offPeakNoon = `${DAY}T12:30:00+08:00`;
const peakMorning = `${DAY}T10:00:00+08:00`;
const peakAfternoon = `${DAY}T16:30:00+08:00`;

function usage(inputTokens = 0, outputTokens = 0, cacheReadTokens = 0, cacheWriteTokens = 0, extra = {}) {
  return { inputTokens, outputTokens, cacheReadTokens, cacheWriteTokens, ...extra };
}

function message(time, data = {}) {
  return {
    type: 'assistant/message',
    time: Date.parse(time),
    data: {
      turn: data.turn ?? 1, step: data.step ?? 1,
      usage: data.usage ?? usage(100),
      message: { source: { kind: 'model', model: data.model ?? 'deepseek-flash' } },
    },
  };
}

function fold(events) {
  const state = T.createUsageState();
  for (const event of events) T.applyUsageEvent(state, event);
  return T.serializeUsage(state);
}

test('normalizes disjoint token buckets and never double-counts reasoning', () => {
  const u = T.normalizeUsage(usage(1000, 200, 3000, 500, { reasoningTokens: 120, totalTokens: 999999 }));
  assert.deepEqual(u, { totalTokens: 4700, inputTokens: 1000, outputTokens: 200, cacheReadTokens: 3000, cacheWriteTokens: 500, reasoningTokens: 120 });
  assert.equal(T.normalizeUsage(usage(0, 0, 0, 0)), null);
  assert.equal(T.normalizeUsage(null), null);
});

test('peak/off-peak windows use Beijing time, weekends and statutory holidays', () => {
  const at = (iso) => T.isPeakAt(Date.parse(iso));
  assert.equal(at(peakMorning), true);
  assert.equal(at(peakAfternoon), true);
  assert.equal(at(offPeakNoon), false);
  assert.equal(at(`${DAY}T09:00:00+08:00`), true);
  assert.equal(at(`${DAY}T12:00:00+08:00`), false);
  assert.equal(at(`${DAY}T14:00:00+08:00`), true);
  assert.equal(at(`${DAY}T18:00:00+08:00`), false);
  assert.equal(at('2026-12-19T10:00:00+08:00'), false); // Saturday
  assert.equal(at('2026-10-01T10:00:00+08:00'), false); // National Day
  assert.equal(at('2027-06-09T10:00:00+08:00'), false); // Dragon Boat Festival
  assert.equal(at('2027-06-10T10:00:00+08:00'), true); // ordinary Thursday
});

test('Flash and Pro prices are applied separately for peak and off-peak', () => {
  const both = usage(1000000, 1000000, 1000000, 1000000, { reasoningTokens: 500000 });
  const flashOff = fold([message(offPeakNoon, { usage: both })]);
  assert.equal(flashOff.totals.totalTokens, 4000000);
  assert.equal(flashOff.totals.reasoningTokens, 500000);
  assert.equal(flashOff.costCny, 6.02);
  assert.equal(flashOff.offPeak.costCny, 6.02);
  assert.equal(flashOff.peak.costCny, 0);

  const flashPeak = fold([message(peakMorning, { usage: both, turn: 1, step: 1 })]);
  assert.equal(flashPeak.costCny, 12.04);
  assert.equal(flashPeak.peak.costCny, 12.04);
  assert.equal(flashPeak.offPeak.costCny, 0);
  assert.equal(flashPeak.offPeak.requests, 0);

  const proPeak = fold([message(peakAfternoon, { usage: both, model: 'deepseek-v4-pro' })]);
  assert.equal(proPeak.costCny, (0.3 + 9 + 9 + 27));
  assert.equal(proPeak.groups[0].id, 'deepseek-v4-pro');

  const aliased = fold([message(peakMorning, { usage: both, model: 'deepseek-account/deepseek-v4-flash-vision-exp' })]);
  assert.equal(aliased.costCny, 12.04);
  assert.equal(aliased.groups[0].id, 'deepseek-flash');
});

test('retried and repeated readings follow the Harness turn/step projection', () => {
  const first = message(offPeakNoon, { usage: usage(100) });
  const duplicate = structuredClone(first);
  const corrected = message(offPeakNoon, { usage: usage(200) });
  const one = fold([first, duplicate, corrected]);
  assert.equal(one.requests, 1);
  assert.equal(one.totals.totalTokens, 200);
  assert.equal(one.totals.inputTokens, 200);

  const request = { type: 'request/context', time: Date.parse(offPeakNoon), data: { provider: 'deepseek-account', model: 'deepseek-flash' } };
  const headerConfigRequest = { type: 'request/header', time: Date.parse(offPeakNoon), data: { header: { config: { provider: 'deepseek-account', model: 'deepseek-v4-pro' } } } };
  const attempt = (inputs, time = offPeakNoon) => ({
    type: 'assistant/attempt', time: Date.parse(time),
    data: { turn: 3, step: 2, stream: [{ type: 'chunk', chunk: { type: 'usage', usage: usage(inputs) } }] },
  });
  // Streaming attempt, then final message with a larger usage for the same slot: replace, don't add.
  const streamed = fold([request, attempt(100), message(offPeakNoon, { turn: 3, step: 2, usage: usage(250) })]);
  assert.equal(streamed.requests, 1);
  assert.equal(streamed.totals.totalTokens, 250);

  // A retry clears that slot, so both attempts are billed as separate model calls.
  const retry = { type: 'llm/retry-started', time: Date.parse(offPeakNoon), data: { turn: 3, step: 2 } };
  const retried = fold([request, attempt(100), retry, attempt(100), retry, attempt(100)]);
  assert.equal(retried.requests, 3);
  assert.equal(retried.totals.totalTokens, 300);

  // Real session request headers nest the model under header.config.
  const headerPriced = fold([headerConfigRequest, attempt(100)]);
  assert.equal(headerPriced.groups[0].id, 'deepseek-v4-pro');
  assert.equal(headerPriced.costCny, 0.00045); // 100 uncached input tokens * ¥4.50 / 1M at off-peak
});

test('aggregates peak and off-peak amounts and exposes unpriced models honestly', () => {
  const events = [
    message(peakMorning, { turn: 1, step: 1, usage: usage(1000000, 1000000, 0, 0) }), // ¥10 Flash peak
    message(offPeakNoon, { turn: 2, step: 1, usage: usage(1000000, 0, 0, 0) }), // ¥1 Flash off-peak
    message(offPeakNoon, { turn: 3, step: 1, usage: usage(2000000), model: 'my-custom-model' }),
  ];
  const result = fold(events);
  assert.equal(result.requests, 3);
  assert.equal(result.totals.totalTokens, 5000000);
  assert.equal(result.peak.tokens.totalTokens, 2000000);
  assert.equal(result.offPeak.tokens.totalTokens, 3000000);
  assert.equal(result.peak.requests, 1);
  assert.equal(result.offPeak.requests, 2);
  assert.equal(result.costCny, 11);
  assert.equal(result.unpricedTokens, 2000000);
  assert.equal(result.groups.length, 2);
  assert.equal(result.groups[0].priced, true);
  assert.equal(result.groups[1].priced, false);
  assert.equal(result.groups[1].label, 'my-custom-model');
  assert.equal(result.groups[1].costCny, 0);
  assert.equal(result.lastModel, 'my-custom-model');
  assert.equal('last' in result, false);
  const json = JSON.parse(JSON.stringify(result));
  assert.equal(json.costCny, 11);
});
