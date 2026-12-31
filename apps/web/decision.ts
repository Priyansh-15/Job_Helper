import { evaluate, type Candidate } from '../../packages/domain/policy.ts';

// Plain view data that both the offline demo and the planned UI can consume.
export function decisionCard(job: Candidate) {
  const result = evaluate(job);
  const reasons = {
    applied: 'Already applied',
    passed: 'Passed',
    closed: 'Closed',
    'firm-rule': 'Conflicts with a mandatory preference',
    verify: 'Waiting for verification',
    discover: 'Available in Discover',
    consider: result.stretch ? 'Worth a stretch' : 'Worth reviewing',
  };
  const details = Object.entries(job.evidence)
    .filter(([, value]) => value === 'confirmed' || value === 'transferable')
    .map(([duty, value]) => ({ duty, value }));
  return {
    label: reasons[result.reason],
    details,
    warning: result.screeningRisk ? 'Check the required experience before applying.'
      : result.stretch ? 'Below the preferred experience level.' : undefined,
    needsCheck: result.needsCheck,
  };
}
