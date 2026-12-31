// An adapter must establish the employer and the issuer of a requisition ID.
// A board's own listing ID cannot stand in for an employer's requisition ID.
export type Observation = {
  source: string;
  employer: string;
  namespace: string;
  requisition?: string;
  title: string;
  team: string;
  url: string;
  verifiedEmployerPage: boolean;
};

export function validateObservation(row: Observation) {
  for (const field of [row.source, row.employer, row.namespace, row.title, row.team]) {
    if (!field.trim()) throw new Error('missing listing field');
  }
  const url = new URL(row.url);
  if (url.protocol !== 'https:' || url.username || url.password) {
    throw new Error('unsupported listing URL');
  }
  return { ...row, requisition: row.requisition?.trim() || undefined };
}
