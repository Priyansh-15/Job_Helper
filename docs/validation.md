# Delivery and release evidence

## Implementation order

| Milestone | Demonstration required to exit | Requirements touched |
| --- | --- | --- |
| 1. Private first shortlist | One permitted employer feed plus a second fixture alias. Local profile, evidence-based five, official link, confirm applied, second role preserved. No account or AI key. | R01, R02, R05, R06, R09, R10, R11, R14, R18, R20 |
| 2. Coverage and recovery | Greenhouse and Lever adapters for approved employers. Import selected board alerts, explore changes, diagnose a missing job and replay failures without false closure. | R06 to R09, R13, R21, R22 |
| 3. Sync and delivery | Opt-in account, consent dashboard, GitHub selection, account deletion, check-ins, employer rules, action conflicts, digest and priority alerts. | R02 to R04, R14 to R16, R18 to R21 |
| 4. Assistance and evaluation | Optional cross-role comparison, explanations, questions, behavioral ordering, local model, external cost controls, relevance evaluation and privacy review. | R10 to R13, R15, R17 to R19, R22 |
| 5. Pilot and public demo | All 22 requirements traced to browser and integration tests. Show the reproducible replay, pilot limitations, operating costs and outstanding defects. | R01 to R22 |

## Reproducible portfolio replay

Use a synthetic three-year Java engineer with production retry and checkpoint experience. Create one fictional employer with two distinct teams, even though both openings share a title. Use a fixed clock.

| Event | Required observation |
| --- | --- |
| Employer feed and two job boards refer to requisition 417 | One card with three aliases and a verified company link |
| Another team posts 418 with the same title | Two openings. No silent merge. |
| 417 prefers five years and omits pay | Stretch visible with evidence. Required wording instead adds a screening warning. |
| Phone opens form, desktop confirms application, stale mobile save arrives | An open alone has no effect. Applied survives stale write. |
| Employer times out, a delayed page returns and worker retries | Last known state retained. A fenced-out worker cannot overwrite the current run. |
| 417 returns with a new tracking URL | Applied stays suppressed. No fresh notification. |
| 418 receives an earlier verified deadline | One eligible change within notification controls. No duplicate send on ambiguous receipt. |
| User removes the relevant repository and disables AI | Recompute with remaining evidence. No disabled service should be called. |
| A new role was missed | Explain the actual cause or acknowledge unavailable history. Expose one correction without changing unrelated settings. |

The [offline replay](../evaluation/replay.mjs) covers synthetic listings and one confirmed application. The database, browser, live ingestion, consent and provider scenarios below remain implementation work.

## Non-functional targets

These are proposed acceptance targets, not observed performance or uptime claims.

| Area | Test and release target |
| --- | --- |
| Usability | Median first useful shortlist under 2 minutes and median daily review under 5 minutes, excluding application time. Measure on a phone and desktop with consent. |
| Accessibility | Target WCAG 2.2 AA for principal flows. Test a 360 px viewport, keyboard, focus, large text, reduced motion and screen reader announcements. Confirm all core actions work in a browser tab. |
| API | Seed 10,000 live records, 100 simulated accounts and 20 concurrent readers. Target p95 below 400 ms server time for indexed 50-row reads over 10 minutes. Record region, hardware, cold and warm results. |
| Local | Pilot market of 10,000 compact records. Target at most 5 MB compressed for initial data excluding optional models. First warm shortlist in under 2 seconds on a named mid-range Android device. Measure cold load and data use separately. |
| Recovery | Stop a worker mid-run. Reclaim work within two lease intervals. No duplicate material effects in the replay. Restore an isolated backup and reapply deletion markers. Pilot recovery objectives are one hour of data loss at most and four hours to restore. |
| Privacy | Zero forbidden fields across recorded test requests and logs. Zero cross-owner reads. Test guest mode, withdrawal mid-task, stale device replay, export, purge and backup restoration. |
| AI spend | Concurrent calls cannot oversubscribe a cap. Zero outbound model calls with AI off or external budget zero. Provider failure never alters core picks for identical input. |
| Delivery | Zero known applied re-alerts or false merges in the controlled corpus. Monitor sent versus acknowledged separately. Display any delivery uncertainty. |

## Fourteen-day pilot

1. Select ten employers hiring engineers in India whose openings can be checked independently. Include different source types. Review the employer pages independently each day. Capture reference IDs, first-seen times, locations, availability, updates and outages. Keep board-only leads separate.
2. Before seeing the ranking, label roles irrelevant (0), useful stretch (1) or strong (2). Include nearby titles, rejected candidates, uncertain availability, missed deadlines, false merges and roles outside the first five. Reserve evaluation days and employers before tuning. Prevent reposts leaking between training and evaluation examples.
3. Compare keyword alerts, the deterministic baseline, optional learning and model-assisted discovery on the same snapshots. Track coverage and relevance separately. When any method skips a result, trace collection, identity, eligibility, rank and delivery in that order.
4. Publish per-day and aggregate counts with denominators, uncertainty and exact definitions. Use anonymized or synthetic examples. A ten-employer pilot cannot support claims about all employers.

| Metric | Definition and target |
| --- | --- |
| Discovery recall at 24 hours | Independently worthwhile openings found within 24 hours divided by all worthwhile reference openings with a complete observation window. Target at least 95%. Report late discoveries separately. |
| Shortlist recall | Distinct worthwhile collected roles surfaced on Today while open divided by worthwhile collected roles. Report stretches separately and include below-cutoff cases. |
| Precision@5 | Relevant picks in the first five divided by five, counting empty slots as zero. Also report precision among shown items and fill rate to avoid rewarding filler. |
| NDCG@5 | Use graded labels, gain 2^label minus 1 and log2(position plus 1) discount. Normalize to the ideal ordering. Report days without a relevant candidate separately. Target improvement over keyword alerts on held-out days. |
| Behavior impact | Compare the set in Today with learning on and off for identical inputs. No membership difference. Compare order and usefulness separately. |
| Alert quality | Repeated notifications, applied re-alerts, time to alert, expired links, unverified coverage and user-rated unwanted interruptions. Investigate every failure. |

Do not claim an engineering win from tiny samples. Publish a short failure analysis, the exact test configuration, the observed AI and hosting costs separately, and a clear boundary between a passing fixture and real-world performance.
