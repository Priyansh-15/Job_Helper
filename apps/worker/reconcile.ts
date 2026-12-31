import { validateObservation, type Observation } from '../../packages/connectors/observation.ts';

export type Group = { identity: string; rows: Observation[]; officialUrl?: string };

// Batch example for trusted synthetic inputs. Production alias history belongs in PostgreSQL.
export function reconcile(input: Observation[]): Group[] {
  const groups = new Map<string, Group>();
  for (const raw of input) {
    const row = validateObservation(raw);
    // The fixture uses team as a conflict guard. Keep ambiguous pairs apart for review.
    const identity = JSON.stringify([
      row.employer, row.namespace, row.team,
      row.requisition ? ['req', row.requisition] : ['source', row.source, row.url],
    ]);
    const group: Group = groups.get(identity) ?? { identity, rows: [] };
    if (!group.rows.some(r => r.source === row.source && r.url === row.url)) {
      group.rows.push(row);
    }
    if (row.verifiedEmployerPage) group.officialUrl = row.url;
    groups.set(identity, group);
  }
  return [...groups.values()];
}
