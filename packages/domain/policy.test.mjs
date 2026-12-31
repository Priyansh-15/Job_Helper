import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sameOpening, evaluate, shortlist, change, canSend, mayReserve } from './policy.ts';

const job = (id, patch = {}) => ({
  id, status: 'new', availability: 'open', family: 'target',
  evidence: { java: 'confirmed', recovery: 'transferable' },
  mandatory: ['meets'], preferred: ['unknown'], experience: 'preferred-gap',
  dueSoon: false, ...patch,
});
const open = { employer: 'example', namespace: 'corp-ats', requisition: '417' };

test('R09 / same verified requisition, different channel', () => {
  assert.ok(sameOpening({ ...open, channel: 'feed' }, { ...open, channel: 'link' }));
});

test('R09 / same title alone and missing identifiers never imply identity', () => {
  const edits = [{ employer: 'other' }, { namespace: 'other' }, { requisition: '418' }, { requisition: '' }];
  for (const edit of edits) assert.equal(sameOpening(open, { ...open, ...edit }), false);
});

test('R05 / an unknown mandatory value stays visible pending verification', () => {
  const result = evaluate(job('1', { mandatory: ['unknown'] }));
  assert.equal(result.reason, 'consider');
  assert.equal(result.needsCheck, true);
});

test('R05 / only a confirmed firm conflict filters a preference', () => {
  assert.equal(evaluate(job('1', { mandatory: ['conflict'] })).reason, 'firm-rule');
  assert.equal(evaluate(job('2', { preferred: ['conflict'] })).reason, 'consider');
});

test('R10 / preferred and required experience gaps stay visible with distinct risks', () => {
  for (const experience of ['required-gap', 'preferred-gap']) {
    const result = evaluate(job('417', { experience }));
    assert.ok(result.stretch);
    assert.equal(result.reason, 'consider');
    assert.equal(result.screeningRisk, experience === 'required-gap');
    assert.equal(result.score, 56);
  }
});

test('R08 / an unverified page and a closed role have different explanations', () => {
  const result = shortlist([job('a', { availability: 'uncertain' }), job('b', { availability: 'closed' })]);
  assert.deepEqual(result.today, []);
  assert.deepEqual(result.decisions.map(x => x.reason), ['verify', 'closed']);
});

test('R11 / an unverified detail and a confirmed gap remain distinguishable', () => {
  for (const kafka of ['unknown', 'gap']) {
    const row = job('x', { preferred: [], experience: 'met', evidence: { kafka } });
    assert.equal(evaluate(row).needsCheck, kafka === 'unknown');
  }
});

test('R10 / evidence under a different title can qualify a role', () => {
  const result = evaluate(job('x', {
    family: 'related', evidence: { java: 'confirmed', distributed: 'confirmed' },
  }));
  assert.ok(result.unexpected);
  assert.equal(result.reason, 'consider');
});

test('R10 / a near-tied stretch can earn fifth place and leave the displaced role accessible', () => {
  const rows = Array.from('abcde', id => job(id, { experience: 'met', preferred: ['meets'] }));
  const result = shortlist([...rows, job('z')]);
  assert.deepEqual(result.today, ['a', 'b', 'c', 'd', 'z']);
  assert.equal(result.qualifyingCount, 6);
  assert.equal(result.decisions.find(x => x.id === 'e').reason, 'consider');
});

test('R12 / behavior affects order only and can be reset', () => {
  const jobs = Array.from('abcdefg', id => job(id, { historyBoost: id === 'a' ? 0 : 2 }));
  const baseline = shortlist(jobs);
  const learned = shortlist(jobs, true);
  assert.notDeepEqual(baseline.today, learned.today);
  assert.deepEqual([...learned.today].sort(), baseline.today);
  assert.deepEqual(shortlist(jobs, false), baseline);
});

test('R13 / low-ranked roles remain inspectable without padding the shortlist', () => {
  const result = shortlist([job('1', { family: 'other', evidence: {} }), job('2')]);
  assert.deepEqual(result.today, ['2']);
  assert.equal(result.decisions[0].reason, 'discover');
});

test('R14 / an older mobile save cannot reverse desktop Applied', () => {
  const applied = change({ status: 'new', version: 2 }, 2, 'applied');
  assert.throws(() => change(applied, 2, 'saved'), /stale/);
  assert.throws(() => change(applied, 3, 'saved'), /undo/);
  assert.equal(change(applied, 3, 'saved', true).status, 'saved');
});

test('R14 / applied suppresses 417 and 418 survives', () => {
  const result = shortlist([job('417', { status: 'applied' }), job('418')]);
  assert.deepEqual(result.today, ['418']);
});

test('R16 / recheck application, consent, quiet hours and freshness before sending', () => {
  const alert = {
    permit: true, grantVersion: 4, queuedVersion: 4, suppressionCurrent: true,
    knownApplied: false, verified: true, quiet: false, sent: false,
  };
  const blockers = [
    { permit: false }, { grantVersion: 5 }, { knownApplied: true }, { suppressionCurrent: false },
    { verified: false }, { quiet: true }, { sent: true },
  ];
  assert.equal(canSend(alert), true);
  for (const blocker of blockers) assert.equal(canSend({ ...alert, ...blocker }), false);
});

test('R17 / AI metadata never controls eligibility or core ranking', () => {
  const rows = [job('a'), job('b', { family: 'other' })];
  for (const ai of ['disabled', 'local', 'paid', 'provider-down', 'budget-exhausted']) {
    assert.deepEqual(shortlist(rows.map(row => ({ ...row, ai }))), shortlist(rows));
  }
});

test('R17 / deny spend for absent grants, unknown cost or insufficient budget', () => {
  const approved = { grant: true, allowedFields: true, approvedProvider: true, remaining: 8, maxCost: 8 };
  const invalid = [
    { grant: false }, { approvedProvider: false }, { allowedFields: false }, { remaining: 0 },
    { remaining: 7 }, { maxCost: -1 }, { maxCost: NaN }, { maxCost: 0 },
  ];
  assert.ok(mayReserve(approved));
  for (const patch of invalid) assert.equal(mayReserve({ ...approved, ...patch }), false);
});

test('R09 / input order is immaterial and duplicate canonical IDs fail loudly', () => {
  const rows = Array.from('zabrplq', id => job(id));
  assert.deepEqual(shortlist(rows).today, shortlist([...rows].reverse()).today);
  assert.throws(() => shortlist([job('a'), job('a')]), /duplicate/);
});

test('R06 / an unfamiliar title and no pay can qualify on core duties alone', () => {
  const row = job('odd-title', {
    family: 'other', evidence: { recovery: 'confirmed', leases: 'confirmed' },
    preferred: ['unknown'], mandatory: ['unknown'],
  });
  const result = evaluate(row);
  assert.equal(result.score, 24);
  assert.equal(result.qualifiesOnEvidence, true);
  assert.deepEqual(shortlist([row]).today, ['odd-title']);
  assert.equal(evaluate({ ...row, mandatory: ['conflict'] }).reason, 'firm-rule');
  assert.equal(evaluate({ ...row, status: 'applied' }).reason, 'applied');
});
