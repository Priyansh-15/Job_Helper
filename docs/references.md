# Technical reference register

Reviewed 31 December 2026. Links support the feasibility checks behind this design. Product choices, scoring weights, retention windows, pilot sizing and launch targets are design decisions. Documentation does not establish access rights, deployment compatibility or a benchmark result. Recheck provider terms, security patches and regional availability at implementation.

## Browser, runtime and API

- [Node.js release schedule](https://nodejs.org/en/about/previous-releases)
- [Running TypeScript source in Node 24](https://nodejs.org/docs/latest-v24.x/api/typescript.html)
- [React releases](https://react.dev/versions)
- [Vite setup and runtime requirements](https://vite.dev/guide/)
- [Fastify support policy](https://fastify.dev/docs/latest/Reference/LTS/)
- [Fastify 5 requirements](https://fastify.dev/docs/latest/Guides/Migration-Guide-V5/)
- [OpenAPI 3.1.1](https://spec.openapis.org/oas/v3.1.1.html)
- [Web Workers](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API)
- [IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API)
- [Storage quotas and eviction](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria)
- [Background Sync availability](https://developer.mozilla.org/en-US/docs/Web/API/Background_Synchronization_API)
- [PWA install behavior](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Installing)
- [WebKit home-screen push](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/)
- [Push API](https://developer.mozilla.org/en-US/docs/Web/API/Push_API)
- [PDF.js browser examples](https://mozilla.github.io/pdf.js/examples/)
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## Data, worker and deployment

- [PostgreSQL release support](https://www.postgresql.org/support/versioning/)
- [PostgreSQL 18 locking clauses and SKIP LOCKED](https://www.postgresql.org/docs/18/sql-select.html)
- [PostgreSQL GIN full-text indexes](https://www.postgresql.org/docs/18/textsearch-indexes.html)
- [PostgreSQL row security and exceptions](https://www.postgresql.org/docs/18/ddl-rowsecurity.html)
- [node-postgres transaction ownership](https://node-postgres.com/features/transactions)
- [Kysely SQL builder](https://kysely.dev/)
- [Disposable PostgreSQL for Node tests](https://node.testcontainers.org/modules/postgresql/)
- [OpenTelemetry JavaScript](https://opentelemetry.io/docs/languages/js/)
- [Amazon ECS](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html)
- [RDS PostgreSQL lifecycle](https://docs.aws.amazon.com/AmazonRDS/latest/PostgreSQLReleaseNotes/postgresql-release-calendar.html)
- [SES region considerations](https://docs.aws.amazon.com/ses/latest/dg/regions.html)

## Source and identity checks

- [Greenhouse Job Board API](https://developers.greenhouse.io/job-board.html)
- [Lever Postings API](https://github.com/lever/postings-api)
- [Ashby integration guidance](https://developers.ashbyhq.com/docs/integration-partners)
- [LinkedIn Job Posting API](https://learn.microsoft.com/en-us/linkedin/talent/job-postings/api/overview)
- [Indeed Job Sync](https://docs.indeed.com/job-sync-api/)
- [Wellfound saved search alerts](https://help.wellfound.com/article/782-saved-searches)
- [LinkedIn alerts](https://www.linkedin.com/help/linkedin/answer/a511279/job-alerts-on-linkedin?lang=en)
- [Google Careers alerts](https://support.google.com/googlecareers/answer/6095419?hl=en)
- [Google application limits, an example of a rule requiring refresh](https://support.google.com/googlecareers/answer/6095391)
- [GitHub App installation selection](https://docs.github.com/en/apps/using-github-apps/installing-a-github-app-from-a-third-party)
- [Installation token scoping](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/generating-an-installation-access-token-for-a-github-app)
- [User authorization for GitHub Apps](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/authenticating-with-a-github-app-on-behalf-of-a-user)
- [openid-client](https://github.com/panva/openid-client)
- [OAuth safeguards](https://cheatsheetseries.owasp.org/cheatsheets/OAuth2_Cheat_Sheet.html)
- [Sessions](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)
- [Restricting requests to approved destinations](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html)

## Optional models and provider controls

- [Transformers.js](https://huggingface.co/docs/transformers.js/en/index)
- [Local resources and remote model controls](https://huggingface.co/docs/transformers.js/en/custom_usage)
- [ONNX Runtime Web](https://onnxruntime.ai/docs/get-started/with-javascript/web.html)
- [MiniLM sentence encoder model card](https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2)
- [SmolLM2 candidate model card](https://huggingface.co/HuggingFaceTB/SmolLM2-360M-Instruct)
- [External API surface](https://openrouter.ai/docs/api/reference/overview)
- [Provider routing and fallback controls](https://openrouter.ai/docs/guides/routing/provider-selection)
- [Provider data retention limits](https://openrouter.ai/docs/guides/features/zdr)

## Operational consequences

- Browser-only matching can refresh when the client runs. Always provide a manual refresh and an in-app result screen. Device storage can be lost, so support export. Request push permission only in context.
- SKIP LOCKED is reserved for independent work claims. It does not provide a consistent catalog snapshot. Use ordered committed deltas for the catalog.
- Posting APIs are not blanket discovery licenses. Keep employer-specific permission records and health indicators. Use a user-supplied link or text where automatic access is unavailable.
- Treat the GitHub App installation selection as an outer limit. Enforce the user's account access and LeapCue selection as separate checks.
- Disable automatic provider fallback and routing substitutions. Require a permitted destination, a reviewed field set and an enforceable spending bound for each external request. Provider retention settings alone are insufficient consent.
