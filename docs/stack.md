# Technology decisions

**Status** — Selected for the v1 design. These are engineering choices, not claims about already deployed infrastructure. Pin patched versions in a lockfile when bootstrapping. Keep a software inventory, license and model review, dependency checks and a regular update schedule.

## Implementation baseline

| Layer | Selection | Reason |
| --- | --- | --- |
| Workspace | TypeScript strict, npm workspaces, Node.js 24 LTS, ESLint, Prettier | Share domain types, fixtures and ranking logic. Use the latest patched 24.x with 24.12 as the floor for the examples. |
| PWA | React 19, Vite, React Router, TanStack Query, CSS Modules and accessible Radix primitives | Responsive interactions on a phone, comparison on desktop. Build as static assets. Manage network freshness separately from local evidence. |
| Browser | Web Worker, Dexie over IndexedDB, PDF.js, Workbox service worker | Parse text PDFs and rank on a worker. Cache the shell and allowed catalog resources. No caching of private API responses by the service worker. |
| HTTP | Fastify 5, JSON Schema, OpenAPI 3.1.1 and generated TypeScript client types | Small plugin per module, versioned endpoints, runtime validation. Use the common supported subset of schema keywords and contract-test mappings. |
| Access | OpenID Connect via openid-client and a backend session. Keycloak for development and the pilot. GitHub App for selected repositories. | Anonymous local use first. Separate login identity from repository access. |
| Data | PostgreSQL 18, node-postgres, Kysely, SQL migrations, native full-text search with GIN | One durable store for relational identity, state, catalog search, queue and outbox. Explicit transactions for leases and consent changes. |
| Scheduling | Node worker with a PostgreSQL work table, leases, fencing and transactional outbox | Recoverable ingestion without a second queue in the pilot. Set independent concurrency and connection budgets for API and workers. |
| Matching | Pure TypeScript policy and versioned skill graph. Optional Transformers.js with ONNX Runtime Web and all-MiniLM-L6-v2 sentence embeddings. | Deterministic results on mobile and server. Supplementary semantic leads can run locally. Use field-sized chunks, not an entire job as a single input. |
| Assistant | Read-only TypeScript tools and templates. Opt-in local SmolLM2-360M-Instruct candidate. One external adapter using an explicitly selected provider and model via OpenRouter Chat Completions. | Local generation is capability-gated. Pin the model and allow only the approved provider. Explicitly disable provider fallback. Pin reviewed model artifacts for local use. If fixed routing, consent, quality or price controls cannot be enforced, disable that adapter. |
| Delivery | In-app, Web Push using web-push, opt-in email through Amazon SES. Mailpit locally. | Support background notifications via remote consent. If push is unavailable, offer email or in-app review. Never change channel silently. |
| Validation | Node test runner for domain code, Testing Library, Playwright, axe-core, Testcontainers for PostgreSQL, k6, Python 3 with pandas and scikit-learn for offline analysis only | Keep interactive runtime small. Compare relevance and missed jobs on labeled data. Use keyboard, screen reader and physical phone checks in addition to automation. |
| Operations | Docker Compose locally. GitHub Actions, OpenTelemetry, structured Pino logs, CloudWatch and Terraform for the hosted pilot. | Reproducible build and recovery. Redact by allowlist before export. Capture run IDs, latency, task age and counts. |

## Decision records

**ADR 01 · One scoring implementation.** A Java or Python service alone would require a remote profile, a portable runtime or another browser implementation. The shared TypeScript library keeps matching local and lets the worker use the same rules. Python stays useful for independent benchmarks and model experiments. A runtime benchmark or new team requirement can reopen this choice.

**ADR 02 · Scale workers independently.** Keep modular ownership and one release train. Task leases, idempotent ingestion, reverse merges and reliable consent withdrawal are the hard parts of this system. Dedicated services are justified only by demonstrated scaling, regulatory separation or independently deployed teams. Add a separate queue after measuring sustained contention after tuning. Consider a dedicated search engine only when indexed queries miss the measured latency target or require features PostgreSQL cannot supply.

**ADR 03 · No model in the decision path.** A private worker can run without a GPU or paid key. Start without a vector database. Compare a small set of local embeddings on demand. Evaluate pgvector only for an authorized server semantic index if a measured search bottleneck warrants it. Do not index cloud embeddings of private profiles by default.

**ADR 04 · Integrate within actual source rights.** Maintain direct feed, user-forwarded alert, private link/text import and unavailable modes. For Greenhouse and Lever, start only with employers and usage rights verified for the service. A readable endpoint does not confer redistribution rights. LinkedIn, Indeed, Naukri and Wellfound begin with their supported user-supplied alerts or descriptions. No credentialed crawling. If an official feed is later approved, add it via the same adapter. Ashby aggregation requires a suitable supported route. For a company like Google, support a user-selected saved-search alert until an approved direct path is established. Never invent a source success or promise exhaustive coverage.

**ADR 05 · Keep hosting spend separate from AI spend.** The reference tests run locally. The hosted pilot requires infrastructure, mail delivery and operational funding even when the AI budget is zero. Deploy in AWS Mumbai as a planning assumption, subject to account availability and residency requirements. This does not guarantee that an external provider processes data in the same region.

## Physical deployment

- Use one origin with TLS, CloudFront path routing to private S3 assets and an Application Load Balancer for API requests. Disable shared caching of all authenticated paths. Serve vetted static assets and self-hosted model files with an explicit download choice.
- Deploy a single application image on ECS Fargate with separate API and worker entry points. Run the OIDC identity service separately. Use RDS PostgreSQL 18, private networking, separate database credentials, a restore-tested backup policy, Secrets Manager and KMS. Limit worker egress to approved connectors. No public database endpoint.
- Inbound forwarded alerts are opt-in. Route each user's revocable address to an isolated parser with a size limit. Reject attachments, trackers, active content and unapproved link fetches. Keep incoming alerts private, delete raw bodies after processing and allow local link or text import for people who decline this route. Verify regional service availability before enabling inbound mail.
- CI gates cover static checks, type checks, migrations against disposable PostgreSQL, unit tests, browser flows, privacy fixtures and container scans. Publish immutable images after review. Apply additive migrations first, canary the worker, check queue age and error rates, then enable API traffic. Roll back by image digest. Defer destructive schema cleanup to a later compatible release.

## Trust and consent implementation

Use OIDC Authorization Code with PKCE, state and nonce checks, server-managed sessions, Secure HttpOnly SameSite cookies and CSRF validation on state changes. Never put tokens in URLs or durable browser storage. Do not store raw external AI keys in the profile, logs or sync. Show provider routing to the user. The provider credential is transmitted to the controlled relay only for the approved request and discarded after use.

Bind the selected GitHub installation to the authenticated user. Verify both installation access and the user's own access at each refresh. Intersect those sets with LeapCue's allowlist. Request only read-only metadata and any explicitly accepted content needed for README evidence. Use a narrowly scoped temporary installation token where supported. An empty selection performs zero repository reads. Reject modes that cannot enforce this scope. Revoke evidence on disconnect and ask before retaining independently confirmed facts.

Treat local storage as accessible to a person using the same browser profile. Offer session-only use, clear-on-device and a visible reminder to export. Validate sizes and types before PDF parsing. Serve sanitized, text-only job content. Do not execute external instructions. Restrict all network connectors to registered destinations and routes. Validate redirects, hosts and network destinations before each request. Reject internal destinations and unknown protocols. Never let source text drive an external call.

## Application layout

| Directory | Ownership |
| --- | --- |
| apps/web | PWA, workers, local storage and accessibility |
| apps/api | HTTP routes, sessions and authenticated consent gateway |
| apps/worker | Feed runs, data reconciliation, delivery and cleanup |
| packages/domain | Shared types, identity, policy and explanations |
| packages/connectors | Approved adapters, validation, provenance and rate policies |
| packages/db | Migrations, transaction wrappers and outbox |
| packages/contracts | Public and private API schemas, generated clients |
| evaluation | Synthetic fixtures, labeled cases, baselines and reports |
| infra | Compose, Terraform, dashboards and recovery procedures |

The workspace currently contains an offline replay, domain rules, contract checks and module plans. Hosted services and production infrastructure are future work.
