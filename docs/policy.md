# Decision policy v1

## Identity before matching

Store the employer, source namespace and stable external requisition ID as distinct fields. First resolve an exact employer-authorized URL or identifier after safe redirects and stripping only known tracking parameters. Preserve meaningful path and query IDs. Treat conflicting teams, changed identity or evidence of recycled IDs as a reason to review. Title similarity, text overlap and location are hints. Never collapse two openings on those hints alone. Keep every source alias and the basis of each merge. On split, attach the application to its recorded destination. Ask when that destination cannot be determined.

A material change is a confirmed alteration to availability, deadline, location, eligibility, compensation, title scope or qualification. A tracking parameter, formatting detail or cosmetic repost never qualifies. Keep the previous observation when a field disappears and label its current value unconfirmed. Recheck changes on both employer edits and user-confirmed profile updates.

## Inputs and evidence

Build one immutable snapshot per evaluation with catalog cursor, policy version, taxonomy version, profile version, preference version, consent version, as-of UTC time and the permitted action state. Pure evaluation consumes normalized data. Convert time zones and group equivalent requirements before calling it. UI results include a role label, positive reason, material concern, a link to evidence, last check and action. No claim about interview probability.

- Distinguish corroborated skill, transferable experience, unknown and confirmed shortfall. Keep a requirement's strength separate from the evidence state. Group alternatives such as Java OR Python once. Never count the same skill twice.
- Use an editable role and skill taxonomy. Reliability engineering, platform work and distributed processing can be related to Java backend work. A transfer edge must be reviewed, visible and versioned. A vector neighbor alone is insufficient proof.
- Use actual confirmed dates to compute non-overlapping experience. Keep work, personal projects and study separate. A user may provide new evidence and rerun all affected roles. Never interpret a repository's language statistics as proof of authorship or seniority.
- Required experience shortfalls carry a screening warning. Preferred shortfalls are stretches. Only an explicit user-defined mandatory conflict excludes on preference grounds. Unknown fields never equal conflicts. A work-eligibility issue must be visible and never misrepresented as confirmed eligibility.

## Deterministic baseline

For the same normalized inputs, AI off, local inference, an external provider, a zero cap and a provider outage return the same eligible set and core picks. User-approved facts can change those inputs. The pure policy is shared by device and worker. A smaller remote projection can reasonably produce different results, so label its scope and offer an on-device recheck.

1. Preserve every known listing in its appropriate view. Applied, passed, closed and confirmed firm conflicts leave recommendations for distinct, explainable reasons. Unverified openings await verification. Saved items stay in My Jobs and may return to Today only for material changes.
2. Use this pilot scoring proposal. The values are hypotheses for a labeled evaluation. Keep raw points out of job cards.

| Feature | Points | Meaning |
| --- | --- | --- |
| Role family | 36 / 22 / 0 | Target, related or other |
| Evidence | 12 confirmed, 8 transferable per distinct core duty, cap 36 | A missing claim earns no proof points. No negative weight for unknowns. |
| Positive preferences | 4 each, cap 8 | Flexible or unknown preferences do not subtract points |
| Verified deadline | 4 | A known future deadline within 48 hours, calculated before evaluation |

3. Send open, reviewable jobs scoring at least 44 overall **or at least 24 on core duties alone** to the shortlist candidate pool. Two directly evidenced duties or three separate transferable duties can qualify an unfamiliar title even with no disclosed pay. Exclude generic keyword matches from this evidence path. The backstop does not override confirmed conflicts, previous actions or verification status. Other jobs remain in Discover. Order by points descending, then stable ID ascending. Show at most five previously unreviewed or materially changed roles. Display the full count and make every remainder accessible. Never fill empty slots with low-scoring jobs.
4. If all five are conventional matches and a stretch or related discovery is within four points of fifth place, give it the fifth position. Keep the four strongest unchanged. Audit which role moved out. If this harms usefulness, adjust the policy on a held-out set before release.
5. When explicitly enabled, a small positive bonus of 0 to 2 can reorder only the chosen five. Record signal source, permit reset and re-run without history. An ignored card is neutral. No behavioral exclusion, future restriction or forced quota.
6. Generate template explanations from approved evidence. Resolve shortfalls and unknowns by category. A free local semantic model can suggest adjacent skills and surface extra Discover leads. It cannot silently modify evidence or displace the base picks. Users can confirm a suggested mapping.

**Cold start** — With no skills, show an honest role and location search. A matching family with two known preferred matches already reaches 44. Offer a skippable question only when the answer could change a decision. Avoid reporting low confidence as a lack of ability.

## Explain a missed opportunity

Parse a pasted link locally and look up aliases. With a permitted adapter, cross-check the original record. Otherwise accept pasted text and state what could not be verified. Check collection delay, identity, closure, application, pass, firm rule, qualification, rank cutoff and history in order. Explain the first relevant cause and allow inspection of other evidence. A one-time preference exception never rewrites the global rule. If history was not stored, evaluate now and state that the previous cause is unknown.

## Permissions and data lifetime

The following are proposed v1 defaults. Permission is separate by purpose, collection, provider and destination. A new provider, extra field or changed purpose requires a new grant.

| Data | Default | Optional route and expiry |
| --- | --- | --- |
| Résumé, private description, GitHub response | Parse in memory and discard raw data after review | Reimport when needed. Do not retain raw files on the server. |
| Confirmed profile and preferences | Device only if Remember on this device is chosen, otherwise session only | Selected fields sync by opt-in until deletion. Export before clearing browser storage. |
| Tracking and evidence | Ask on first save. Local by default once enabled. | Sync authorized collections. Keep Applied until undo or clearing tracking. Clearing also ends reliable suppression. |
| Behavioral history | Off | Configurable 7, 30 or 90 days. Default 30 after opt-in. Clear raw events and learned features on reset. |
| Alert subscription | Off | Store minimum filters, endpoint and optional suppression set while enabled. Remove delivery queue and subscription on withdrawal. |
| Assistant | Local decision templates. No retained chat, external sharing or spend. | Session-only provider keys and reviewed fields. Opt-in chat history has its own retention and sync permissions. |
| Operations | Aggregate counts and error classes | Proposed ceiling 14 days for restricted diagnostics. No raw requests, prompt bodies, user URLs, credentials or private facts in logs. |

Clearing the local store cannot immediately erase an offline second device. On reconnection, apply account tombstones before accepting stale writes. Deletion stops processing immediately, invalidates active credentials and purges active remote copies within 24 hours. Set a 30-day maximum backup rotation and replay deletion markers before a restore serves traffic. Disclose provider retention and already-sent data before external processing. No exporting or syncing provider keys.

## Assistant, spending and safety

Route common questions about fit, comparisons, profile evidence and missed jobs to deterministic queries first. Optional local generation runs on supported devices only after consent to a model download. External inference accepts a reviewed minimum payload through an authenticated, explicitly selected provider. Provider adapters are read-only. Never pass GitHub tokens, raw repositories, unnecessary contact information, whole profiles by default or a user's entire job history.

Set the monthly limit to zero. Before an external call, confirm consent, exact field allowance and provider. Require a bounded input, maximum output and known price ceiling. Atomically reserve the upper cost against the user's remaining balance in integer minor units, including pending reservations. Reject unknown pricing, ambiguous currencies, unexpected tools or unbounded billing. Reconcile against usage. On timeout hold the reservation until resolved. Do not retry billable calls automatically. The cap applies to activity initiated by LeapCue, not outside use of the same key.

The assistant must tie claims to valid evidence identifiers. Reject unsupported statements, never let provider output alter a job state and fall back to templates. Treat remote content as untrusted data. Local mode does not authorize an external fallback. If the user wants no AI, keep both local model downloads and external calls off.

## Delivery defaults

In-app results always work. No notification permission prompt until the user requests alerts. Offer one daily digest when there is news, timed in the user's chosen time zone. Priority push is off initially. If enabled, start with one interruption per day, quiet hours from 21:00 to 08:00 local time, and no company names in previews. Allow channel, time, threshold, mute and off controls. Verify deadlines and source status before sending. Coalesce repeated changes and omit expired events. A sent priority event may appear in Today without triggering another digest item for the same change.
