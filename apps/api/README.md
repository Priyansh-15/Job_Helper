# HTTP boundary

The [OpenAPI 3.1 contract](../../packages/contracts/openapi.json) is the starting point for the Fastify adapter. There is no listening server yet. Run `npm test` from the repository root to check the public and private route boundaries.

| Route | Purpose | Gate |
| --- | --- | --- |
| GET /v1/catalog/changes | Read a consistent catalog snapshot or the changes since a cursor | Anonymous, region and cursor only, plus a page size |
| GET /v1/catalog/sources | Separate a delayed check from an empty result | Anonymous, operational metadata only |
| GET /v1/me/actions | Pull saved, passed and applied state | Session and activity-sync grant |
| PUT /v1/me/actions/{openingId} | Update a user decision with optimistic concurrency | Session, activity-sync grant, CSRF protection and idempotency key |
| PUT /v1/me/grants/{purpose} | Change one data permission | Session, CSRF protection and idempotency key |

A catalog request never needs a private search string, employer history or profile. When a cursor expires, discard the incomplete snapshot and request a fresh one. Preserve local decisions.

For writes, resolve the owner from the session before checking the operation ledger. A matching key, target and body can replay its previous result. Reject a different payload for an existing key or a stale expectedVersion with 409. Never grant an operation because a client supplied its own account identifier. The [database invariants](../../packages/db/) must hold even if two workers race.
