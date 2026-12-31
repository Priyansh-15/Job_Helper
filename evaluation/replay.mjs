import { pathToFileURL } from 'node:url';
import { reconcile } from '../apps/worker/reconcile.ts';
import { decisionCard } from '../apps/web/decision.ts';
import { change, shortlist } from '../packages/domain/policy.ts';

function listing(source, requisition, team) {
  return {
    source, requisition, team,
    employer: 'Example Labs',
    title: 'Developer Infrastructure Engineer',
    namespace: 'example-labs-careers',
    url: `https://${source}.example/jobs/${requisition}`,
    verifiedEmployerPage: source === 'careers',
  };
}

export const records = [
  listing('board-a', '417', 'Reliability'),
  listing('board-b', '417', 'Reliability'),
  listing('careers', '417', 'Reliability'),
  listing('careers', '418', 'Build systems'),
];

export function replay() {
  const openings = reconcile(records);
  // Both jobs explicitly match a full-time constraint. Pay is unknown.
  const candidates = openings.map(({ rows }) => {
    const id = rows[0].requisition;
    return {
      id, status: 'new', availability: 'open', family: 'target',
      evidence: id === '417'
        ? { Java: 'confirmed', recovery: 'transferable' }
        : { Java: 'confirmed' },
      mandatory: ['meets'], preferred: ['unknown'], dueSoon: false,
      experience: id === '417' ? 'preferred-gap' : 'met',
    };
  });
  const before = shortlist(candidates);
  const stretch = candidates.find(row => row.id === '417');
  const application = change({ status: 'new', version: 0 }, 0, 'applied');
  const updated = candidates.map(row =>
    row.id === stretch.id ? { ...row, status: application.status } : row
  );
  return { openings, before, card: decisionCard(stretch), after: shortlist(updated) };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { openings, before, card, after } = replay();
  console.log('LeapCue  /  Offline replay  /  Fictional data');
  console.log(`${records.length} listings  →  ${openings.length} openings\n`);
  for (const group of openings) {
    const { requisition, team } = group.rows[0];
    console.log(`#${requisition}  ${team}  ·  ${group.rows.length} source(s)  ·  ${group.officialUrl}`);
  }
  console.log(`\n#417  ${card.label}. ${card.warning}`);
  console.log(card.details.map(item => `${item.duty} (${item.value})`).join(' · '));
  console.log('3 years of experience, 5 preferred. Pay undisclosed.');
  console.log(`\nBefore applying   ${before.today.join(', ')}`);
  console.log(`After applying    ${after.today.join(', ')}`);
  console.log('Requisition 417 is suppressed across sources. The other team stays visible.');
}
