# Roadmap

**Current stage · Foundation**

[First adapter task](START_HERE.md) · [System design](docs/architecture.md) · [Acceptance criteria](docs/requirements.md) · [Contribution guide](CONTRIBUTING.md)

The first milestone is a private shortlist driven by one permitted employer feed. Each stage below has a demonstration that can fail. Dates will follow source-access and implementation decisions.

## 0 · Reproducible foundation

- [x] Define [22 requirements](docs/requirements.md) and the [system boundaries](docs/architecture.md).
- [x] Publish a five-operation [OpenAPI contract](packages/contracts/openapi.json).
- [x] Exercise ranking, application state, identity, budget and alert guards in a shared TypeScript package.
- [x] Replay two openings with the same title, duplicate sources and an application. Run `npm run demo`.

## 1 · Private first shortlist

- [ ] Register a permitted employer source. Normalize real records and preserve links and verification times.
- [ ] Build the React PWA with a local text-PDF reader, profile confirmation and manual entry.
- [ ] Connect Today, Discover and My Jobs to the shared policy. Explain the first recommendation with requirement evidence.
- [ ] Keep local saves and application decisions across restarts when the user opts in.

**Exit test** — Without an account or paid model, find a stretch role, inspect its evidence and open the verified employer link. Confirm Applied and restart. The second team’s role is still visible.

## 2 · Reliable discovery

- [ ] Add more authorized employer adapters, private alert imports and broad discovery across role families.
- [ ] Implement version history, reversible merges, deadlines, source health, leases and retry handling.
- [ ] Add “Check a job link” with explanations for coverage gaps, duplicate groups and filtering decisions.

**Exit test** — Replay an outage, a partial snapshot and a late worker. Preserve the last verified catalog and explain the missing opening.

## 3 · Optional sync and alerts

- [ ] Implement private accounts, collection-specific consent, revocation, export and deletion.
- [ ] Support selected GitHub projects and optional profile check-ins.
- [ ] Resolve cross-device action conflicts. Add employer limits with dated sources, quiet hours, caps and a digest.

**Exit test** — Apply on desktop, reconnect a stale phone and withdraw alert consent with a send queued. The application survives and the obsolete send is suppressed.

## 4 · Assistance and evaluation

- [ ] Add side-by-side comparisons and a resettable, bounded learning option.
- [ ] Test local semantic leads and opt-in assistant answers grounded in approved evidence.
- [ ] Enforce provider selection, field permissions and atomic spend limits. Start at zero.

**Exit test** — Compare the same profile and openings with models off, local, unavailable and out of budget. The baseline picks remain identical.

## 5 · Pilot and release

- [ ] Run a 14-day independent review across ten employers hiring engineers in India.
- [ ] Measure discovery recall, stretch visibility, Precision@5, NDCG@5, duplicate alerts and daily review time.
- [ ] Publish reproducible, anonymized counts, missed cases, costs and limitations. Review all release gates.

**Exit test** — A reviewer can reproduce the evaluation and trace a missed job to collection, identity, filtering, ranking or delivery. See [validation definitions](docs/validation.md).

## Outside v1

Résumé rewriting, automated applications, full mailbox access, recruiter outreach, deep repository mining, interview preparation, ThenTree integration and native mobile clients are deferred.
