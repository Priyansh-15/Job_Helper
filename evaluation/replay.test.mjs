import assert from 'node:assert/strict';
import test from 'node:test';
import { records, replay } from './replay.mjs';
import { reconcile } from '../apps/worker/reconcile.ts';
import { decisionCard } from '../apps/web/decision.ts';

test('R09 / four listings become two distinct openings with an employer link', () => {
  const { openings, before } = replay();
  assert.deepEqual(openings.map(group => group.rows.length), [3, 1]);
  assert.equal(openings[0].officialUrl, 'https://careers.example/jobs/417');
  assert.deepEqual(before.today, ['417', '418']);
});

test('R10 and R14 / the stretch is actionable and its sibling survives submission', () => {
  const { card, after } = replay();
  assert.equal(card.label, 'Worth a stretch');
  assert.equal(card.details[1].value, 'transferable');
  assert.ok(card.needsCheck);
  assert.deepEqual(after.today, ['418']);
  assert.equal(after.decisions.find(d => d.id === '417').reason, 'applied');
});

test('R09 / replaying a source is idempotent and a board link stays unverified', () => {
  const [group] = reconcile([records[0], records[0]]);
  assert.equal(group.rows.length, 1);
  assert.equal(group.officialUrl, undefined);
});

test('R09 / conflicting teams and unknown IDs stay separate', () => {
  const [a, b] = records;
  assert.equal(reconcile([a, { ...b, team: 'Other' }]).length, 2);
  assert.equal(reconcile([a, b].map(r => ({ ...r, requisition: ' ' }))).length, 2);
});

test('R22 / reject unsafe link forms before presenting a destination', () => {
  for (const url of ['http://board.example', 'https://x@y.example', 'data:text/plain,test']) {
    assert.throws(() => reconcile([{ ...records[0], url }]), /unsupported/);
  }
});

test('R11 / required experience and unproven skills are marked honestly', () => {
  const card = decisionCard({
    id: '419', availability: 'open', status: 'new', family: 'target',
    experience: 'required-gap', mandatory: [], preferred: [], dueSoon: false,
    evidence: { Java: 'confirmed', Go: 'unknown', Kafka: 'gap' },
  });
  assert.deepEqual(card.details, [{ duty: 'Java', value: 'confirmed' }]);
  assert.match(card.warning, /required/);
  assert.ok(card.needsCheck);
});
