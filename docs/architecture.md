# Architecture and operational design

**Decision** — A modular monolith with one database, two backend process types and a browser client. The API and worker share a release and domain libraries. Scale polling without scaling the HTTP process. Every worker can be restarted. Use a single region in the pilot and keep transactions local to one PostgreSQL primary.

## Components and trust boundaries

```mermaid
flowchart TD
  A["Permitted sources"] --> B["Ingestion worker"]
  B --> C["Catalog schema"]
  C --> D["Catalog API"]
  D --> E["Browser worker"]
  F["Local profile"] --> E
  E --> G["Today and Discover"]
  G --> H["My Jobs"]
  H --> I["Sync API"]
  I --> J["Private schema"]
  J --> K["Alert worker"]
  C --> K
  K --> L["Push or email"]
  G --> M["Optional assistant"]
  M --> N["Local inference"]
  M --> O["Consent gateway"]
  O --> P["Selected provider"]
```

The two API labels are modules in one HTTP process. The worker labels are tasks in one worker image. The sync edge is optional. Approved background filters can be supplied through the private API even if full sync is off. An external assistant receives only a reviewed subset. It cannot change the shortlist or submit applications.

## Module boundaries

| Module | Owns | Allowed outputs |
| --- | --- | --- |
| Catalog | Employer registry, authorized connectors, source health, normalized jobs, identity and versions | Versioned public records and changes where redistribution is allowed |
| Personal | Local evidence, consented remote records, preferences and GitHub selection | User-approved feature snapshot with provenance |
| Decision | Pure policy, explanations, reason codes and shortlist | A decision for fixed inputs, with no I/O, provider or environment access |
| Activity | Saves, passes, applications, undo, version conflicts and review checkpoint | Idempotent state change plus outbox row |
| Delivery | Subscription, permitted filters, send windows and deduplication | Candidate digest, push or email after checks |
| Assistance | Intent routing, source selection, budgets and output validation | Read-only answers with evidence identifiers |
| Operations | Health, stale leases, dead letters and service metrics | Aggregate diagnostics with no sensitive content |

Private inputs and alert imports stay in the owner's partition. Only separately sourced, redistribution-approved records enter the shared catalog. Never promote a user's imported message or link to a public listing.

## How the system runs

**1. Collect and verify.** Maintain a registry with source owner, access method, permission basis, allowed hosts, storage rights, organization key, rate limits and current health. Start with authorized Greenhouse and Lever boards for selected employers. Default watch target every 60 minutes, broad sweep every six hours, subject to permission and rate budgets. The service schedules public sources independently of private watchlists. A local priority selection can only prioritize the catalog on that device. Faster remote polling for a new employer requires explicitly sharing its identifier and available capacity.

**2. Reserve and reconcile.** Atomically claim due tasks using a short PostgreSQL transaction and row locks with SKIP LOCKED. Record lease owner, expiry and a monotonically increasing fence. Perform network I/O outside the transaction. Only the current fence can commit results. Use retries with backoff, jitter, Retry-After support, bounded concurrency and per-source throttles. Route persistent failures to operator review. A crash after commit is safe to retry against observation and version uniqueness constraints.

**3. Publish safe changes.** Validate identity, parse fields with source references, attach a version and transactionally append a change event. A malformed snapshot, partial pagination, empty response after a known non-empty baseline or failed validation cannot trigger bulk disappearance. Quarantine anomalies and reconcile only complete snapshots. Dispatch after commit. The event key includes the monotonic revision, so a real A to B to A change is preserved.

**4. Match privately.** Download the supported market's permitted active records in bounded, compressed pages with versioned skill tags, short evidence excerpts and source links. A regional catalog request reveals the requested region and ordinary network metadata. It contains no résumé, private searches or individual work history. Keep role and skill filtering on the device. Track a consistent manifest, apply subsequent deltas and invalidate on schema changes. Never label an incomplete first load complete. When storage is declined, use memory only. If the dataset outgrows the pilot budget, offer an explicit scope selector and show the coverage it removes.

**5. Match in the background only by request.** Store the minimum approved rules in a separate alert subscription with a consent version. Compute against the same library and authorized inputs. A filter-only subscription is a broader lead service, not a claim to know undisclosed experience. Without a synced suppression list, offer generic new-catalog notices only. Do not send targeted job alerts if application suppression cannot be checked. A fully private client refreshes while open or when it next opens, with no promise of uninterrupted local processing.

**6. Synchronize and recover.** Local changes enter an on-device mutation queue only when storage is allowed. Use a client-generated operation ID, expected server version and payload fingerprint. A repeat of the same command returns the prior result. Reusing its ID with a different payload is a conflict. For concurrent edits, reject stale writes, refresh and let the person resolve conflicts. Confirmed Applied takes precedence over stale Save or Pass. Only an explicit undo against the current version can reverse it. Distinguish last downloaded position from last review acknowledgment.

## Logical storage contract

Fields below specify identities and invariants. Use PostgreSQL migrations to implement them. Mirror only enabled private collections in IndexedDB. Include owner in private foreign keys and uniqueness constraints.

| Schema and records | Identity and durable rule |
| --- | --- |
| catalog.employer, source, source_run | Site and external employer mapping, access mode, run ID, complete flag, last success and retry time. Keep operational state distinct from business closure. |
| catalog.observation | Unique source, source listing ID and source revision. Preserve time, validated URL, material fields and permitted provenance. |
| catalog.opening, alias, revision | Stable internal ID, immutable ordered versions and reversible links to observations. Scope requisition IDs by employer and source namespace. One active mapping per source listing. |
| catalog.change | Committed ordered feed position and opening revision. Publish via a serialized per-market cursor in the same transaction. Avoid cursors based on uncommitted sequences. |
| private.account, grant, evidence | Owner, collection, purpose, version, retention, source, confirmation, revocation and extraction provenance. New consent cannot retroactively authorize old queued data. |
| private.intent, action, operation | Owner, opening and revision. Append accepted operation and update current state atomically. Unique owner and operation ID. Keep applied tombstones only while tracking is permitted. |
| private.alert, delivery, budget | Minimal owner-approved rules, last successful review, suppression, optional push endpoint and spend reservation. Unique owner, opening, material revision, notification purpose and channel. |
| ops.work, outbox | Job ID, idempotency key, next attempt, owner, fencing token, expiry, attempts and last error class. Outbox events carry references instead of profile payloads. |

Source data and private data use separate privileges. A browser never receives database credentials. Use distinct database roles, forced row-level policies on remote private tables and a non-owner application role without bypass. Set the validated account context inside each transaction. Scope background tasks to one owner and purpose through a narrow claim path. Test denial with missing identity and pooled connections. A public connector has no access to user evidence.

## Failure and delivery contract

- Use at-least-once processing with idempotent business effects. The same material change cannot enqueue two identical notices. Provider delivery is not an exactly-once guarantee.
- Before dispatch, lock the delivery intent, recheck consent, current action, freshness, quiet hours, deadlines, frequency caps and budget. Mark claimed, then release the lock before network calls. If the result is ambiguous, reconcile a provider receipt or stop and flag it. Never blindly retry a possibly delivered message. A message already handed off cannot be recalled.
- Record the last known good snapshot. A single timeout or a redirect to a search landing page means unresolved. A verified employer expiry or explicit closure wins. Otherwise require two complete successful snapshots at least six hours apart plus failed direct verification before closing. Contradictory evidence stays reviewable. Recheck possible reopenings without clearing Applied.
- Public browse keeps working during an AI outage. If sync is down, keep pending local changes visible. Show which device holds them. A background service cannot know about an application still offline. Suppress queued messages as soon as it arrives. An account deletion takes priority over replay of older mutations.
- UI states include loading with coverage, no changes, partial results, no sources configured, offline snapshot with age, sync conflict, permission revoked, unsupported PDF and AI unavailable. Always provide a useful next action.

## API boundary

[The first-slice contract](../packages/contracts/openapi.json) covers the public feed and health, synced actions and remote grant updates. Local matching and local-only actions do not call a profile endpoint. All private calls derive the owner from the session. Read-only job checks should start by looking up the supplied link in locally cached aliases.

Planned extensions use the same API conventions. Add GitHub selection and revocation, private import, sync deltas and export/delete, employer-policy lookup, subscriptions and one-shot assistant requests as those modules ship. Never make an HTTP request to an arbitrary pasted destination from the server. Unsupported links fall back to pasted text. No application-submission endpoint exists.
