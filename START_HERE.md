# Bring one employer feed into the shortlist

[LeapCue](README.md) · [Requirements](docs/requirements.md) · [Architecture](docs/architecture.md) · [Roadmap](ROADMAP.md)

**Next change** — Translate one permitted employer response into a tested set of observations. Keep every interaction with a real provider outside the offline tests. The goal is a traceable reason for showing an opening, including when a job board has already shown a copy.

## Reproduce the control

From the repository root with Node.js 24.12 or later in the 24.x line, run

```sh
npm run check
npm run demo
```

The [replay](evaluation/replay.mjs) transforms four fictional listings into two openings. A confirmed application removes 417 and all its aliases while 418 survives. Both share a title. The fixture knows the issuer of each ID and hard-codes the verification status. A live adapter must establish both.

## First pull request

1. **Choose one source.** Start with an employer that permits the intended feed access. Record the allowed endpoint, attribution, polling limits and removal policy. Until access is established, use fictional responses with the same shape.
2. **Test the boundary.** Add a successful response, malformed record, incomplete page and timeout as synthetic fixtures under `evaluation/`. Write failing tests against a pure adapter in `packages/connectors/`. Keep transport, credentials and timers outside parsing.
3. **Preserve provenance.** Map the employer, requisition issuer, ID, original link and team to [Observation](packages/connectors/observation.ts). Carry verification time and snapshot completeness in a batch envelope. Only an independently checked employer destination may become the official link.
4. **Exercise the pipeline.** Pass normalized rows to [reconcile](apps/worker/reconcile.ts). Test both arrival orders and duplicate delivery. Derive stored application keys from a stable canonical opening identity. The demo's bare ID is safe only inside its single fictional employer.
5. **Make failure visible.** Mark a failed or incomplete poll as stale, keep the last verified openings and record why the update failed. Do not infer closure from absence in a partial response.

## Acceptance cases

| Input | Expected outcome |
| --- | --- |
| Employer 417 and two board aliases, any order | One group with the employer destination |
| Another issuer reuses 417 | A distinct opening. No inherited application status. |
| Unknown requisition and equal title | Separate candidates until verified |
| New tracking URL and an already applied canonical role | No fresh recommendation for that user |
| Timeout or incomplete page | Existing entries remain visible with a source warning |
| External model and account both disabled | Same baseline decisions, no external AI request |

**First review boundary** — Demonstrate normalization, grouping, an incomplete snapshot and safe destinations using local fixtures. Separate subsequent persistence tests from that review. Then build the local profile and mobile shortlist. Confirm Applied, reload and prove that the second team stays visible. That is the [first milestone](ROADMAP.md), with [release checks](docs/validation.md) for later stages.
