// No I/O, clocks, model decisions or randomness. Input is one normalized row per opening.
export type Status = 'new' | 'saved' | 'passed' | 'applied';
export type Fact = 'meets' | 'unknown' | 'conflict';
export type Evidence = 'confirmed' | 'transferable' | 'unknown' | 'gap';

export type Candidate = {
  id: string;
  status: Status;
  availability: 'open' | 'uncertain' | 'closed';
  family: 'target' | 'related' | 'other';
  evidence: Record<string, Evidence>;
  mandatory: Fact[];
  preferred: Fact[];
  experience: 'met' | 'unknown' | 'preferred-gap' | 'required-gap';
  dueSoon: boolean;
  historyBoost?: number;
};

export type Identity = { employer: string; namespace: string; requisition?: string };

// Call only with employer-resolved IDs that have passed the conflict and reuse checks.
export function sameOpening(a: Identity, b: Identity) {
  return Boolean(
    a.employer && a.namespace && a.requisition &&
    a.employer === b.employer && a.namespace === b.namespace &&
    a.requisition === b.requisition
  );
}

const familyPoints = { target: 36, related: 22, other: 0 };
const proofPoints = { confirmed: 12, transferable: 8, unknown: 0, gap: 0 };

function disposition(job: Candidate, qualifies: boolean) {
  if (job.status === 'applied' || job.status === 'passed') return job.status;
  if (job.availability === 'closed') return 'closed';
  if (job.mandatory.includes('conflict')) return 'firm-rule';
  if (job.availability === 'uncertain') return 'verify';
  return qualifies ? 'consider' : 'discover';
}

export function evaluate(job: Candidate) {
  // Evidence keys group distinct duties. An alternative like Java OR Go counts once.
  const evidence = Object.values(job.evidence);
  const proof = evidence.reduce((sum, value) => sum + proofPoints[value], 0);
  const points = {
    family: familyPoints[job.family],
    skills: Math.min(36, proof),
    preference: Math.min(8, 4 * job.preferred.filter(item => item === 'meets').length),
    deadline: job.dueSoon && job.availability === 'open' ? 4 : 0,
  };
  const score = Object.values(points).reduce((sum, value) => sum + value, 0);
  // Strong work evidence is an independent route into the candidate pool.
  const qualifiesOnEvidence = points.skills >= 24;
  const screeningRisk = job.experience === 'required-gap';
  return {
    id: job.id,
    points,
    score,
    qualifiesOnEvidence,
    reason: disposition(job, score >= 44 || qualifiesOnEvidence),
    stretch: screeningRisk || job.experience === 'preferred-gap',
    screeningRisk,
    unexpected: job.family !== 'target',
    needsCheck: job.mandatory.includes('unknown') || job.preferred.includes('unknown') ||
      job.experience === 'unknown' || evidence.includes('unknown'),
    historyBoost: Math.min(2, Math.max(0, job.historyBoost ?? 0)),
  };
}

type Decision = ReturnType<typeof evaluate>;
const byId = (a: Decision, b: Decision) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
const alternative = (row: Decision) => row.stretch || row.unexpected;

export function shortlist(unseen: Candidate[], learning = false) {
  // Caller selects unreviewed items and materially changed openings, including changed saves.
  const decisions = unseen.map(evaluate);
  if (new Set(decisions.map(d => d.id)).size !== decisions.length) {
    throw new Error('duplicate canonical ID');
  }
  const eligible = decisions.filter(d => d.reason === 'consider')
    .sort((a, b) => b.score - a.score || byId(a, b));
  const picks = eligible.slice(0, 5);
  // Preserve the first four. Allow a near-tied stretch to take fifth position.
  if (picks.length === 5 && !picks.some(alternative)) {
    const cutoff = picks[4].score - 4;
    const challenger = eligible.slice(5).find(row => alternative(row) && row.score >= cutoff);
    if (challenger) picks[4] = challenger;
  }
  if (learning) {
    const adjusted = (d: Decision) => d.score + d.historyBoost;
    picks.sort((a, b) => adjusted(b) - adjusted(a) || byId(a, b));
  }
  return { today: picks.map(row => row.id), decisions, qualifyingCount: eligible.length };
}

type State = { status: Status; version: number };

export function change(current: State, expected: number, next: Status, undo = false): State {
  if (current.version !== expected) throw new Error('stale version');
  if (current.status === 'applied' && next !== 'applied' && !undo) {
    throw new Error('explicit undo required');
  }
  return { status: next, version: current.version + 1 };
}

type Alert = {
  permit: boolean;
  grantVersion: number;
  queuedVersion: number;
  suppressionCurrent: boolean;
  knownApplied: boolean;
  verified: boolean;
  quiet: boolean;
  sent: boolean;
};

// Pure preflight only. The delivery worker must also enforce caps and recheck before sending.
export function canSend(alert: Alert) {
  return alert.permit && alert.grantVersion === alert.queuedVersion &&
    alert.suppressionCurrent && !alert.knownApplied && alert.verified &&
    !alert.quiet && !alert.sent;
}

type Budget = {
  grant: boolean;
  allowedFields: boolean;
  approvedProvider: boolean;
  remaining: number;
  maxCost: number;
};

// Amounts are integer minor units. The hosted version must reserve atomically.
export function mayReserve(budget: Budget) {
  return budget.grant && budget.allowedFields && budget.approvedProvider &&
    Number.isSafeInteger(budget.remaining) && Number.isSafeInteger(budget.maxCost) &&
    budget.remaining > 0 && budget.maxCost > 0 && budget.maxCost <= budget.remaining;
}
