![LeapCue — Your cue to make the next move. Three listings for role 417 resolve to one opening while role 418 stays separate.](docs/assets/leapcue.svg)

# LeapCue

[![LeapCue checks](https://github.com/Priyansh-15/LeapCue/actions/workflows/check.yml/badge.svg?branch=master)](https://github.com/Priyansh-15/LeapCue/actions/workflows/check.yml)

[Start here](START_HERE.md) · [Architecture](docs/architecture.md) · [Roadmap](ROADMAP.md) · [Contributing](CONTRIBUTING.md)

**Private-by-default job discovery for engineers.** Find openings worth a closer look, see which parts of your experience support a match, and understand what could hold you back.

[Run the demo](#run-the-demo) · [Matching rules](docs/policy.md) · [API contract](packages/contracts/openapi.json)

**Status** — The TypeScript decision engine, synthetic replay and API contract checks run locally. Live job feeds, the installable web app and account sync are on the [roadmap](ROADMAP.md).

## Four listings. Two openings. One application.

A company posts **Developer Infrastructure Engineer** twice. Its Reliability team advertises the same opening on two job boards. Its Build Systems team uses the same title for a different role.

| Opening | What LeapCue sees | After applying to 417 |
| --- | --- | --- |
| **417** · Reliability | One employer link and two board copies | All three copies leave the shortlist |
| **418** · Build Systems | Same title, distinct requisition | Stays visible |

The candidate has three years of experience. The Reliability team prefers five. LeapCue can still explain why the role is worth considering.

> **Worth a stretch**
>
> Your Java work matches the language requirement. Your experience with retries and recovery is relevant to the team's reliability work. Five years is preferred. Compensation is undisclosed.

## Run the demo

Use **Node.js 24.12 or newer on the 24.x line**. The demo uses fictional records. It needs no install, account, database, network connection or AI key after cloning.

```sh
git clone https://github.com/Priyansh-15/LeapCue.git
cd LeapCue
npm run demo
npm run check
```

The replay starts with 417 and 418, confirms an application for 417 in memory and ends with 418. Inspect the [fixture](evaluation/replay.mjs), [grouping logic](apps/worker/reconcile.ts), [policy](packages/domain/policy.ts) and [tests](evaluation/replay.test.mjs). Nothing is submitted to an employer.

## What makes a role worth showing?

- **Evidence can outweigh the title.** Two confirmed core duties can qualify a role even when the title is unfamiliar and salary is missing.
- **Unknown stays unknown.** A missing fact cannot establish a conflict with a firm preference. A shortfall in required experience adds a screening warning.
- **Learning cannot shrink the shortlist.** Optional history reorders the chosen five. Turning it off restores the base order.
- **The core ranking needs no paid model.** Models can assist with explanations and discovery. They have no vote in the base decision.

The [ranking policy](docs/policy.md) explains the initial weights, examples and limitations. The [evaluation plan](docs/validation.md) defines how to test them against a keyword baseline.

## Product design

| View | Question |
| --- | --- |
| **Today** | What changed since I last checked, and which roles deserve my time? |
| **Discover** | What else is available? Why did a job I found elsewhere miss the shortlist? |
| **My Jobs** | What have I saved or already applied to? |

The first release targets engineering roles in India. It will prioritize employer application pages, show which sources were checked and distinguish an outage from a quiet day. Users can start with a local profile and choose what to sync, which GitHub repositories to include and whether to share anything with an AI provider.

## Architecture

One TypeScript library makes decisions on a device or in a worker. A device can use the full private profile. A background subscription sees only the fields approved for that purpose.

```mermaid
flowchart TD
    Sources["Approved employer feeds"] --> Worker["Ingestion worker"]
    Worker --> Catalog["PostgreSQL catalog"]
    Catalog --> API["Catalog API"]
    API --> Local["Browser matching"]
    Profile["Private profile"] --> Local
    Local --> Today["Today and Discover"]
    Catalog --> Alerts["Background matching"]
    Filters["Opt-in filters"] --> Alerts
    Alerts --> Digest["Digest or priority alert"]
```

This is the target architecture. The current replay exercises the domain rules with in-memory data.

| Directory | Responsibility |
| --- | --- |
| [apps/web](apps/web/) | Evidence and warning text for a decision card |
| [apps/api](apps/api/) | API boundary and executable contract checks |
| [apps/worker](apps/worker/) | Reconciliation of synthetic observations |
| [packages/domain](packages/domain/) | Eligibility, ranking, action state, delivery and spend guards |
| [packages/connectors](packages/connectors/) | Normalized observation type and validation |
| [packages/contracts](packages/contracts/) | OpenAPI 3.1 specification |
| [packages/db](packages/db/) | Transaction boundaries and planned concurrency tests |
| [evaluation](evaluation/) | Reproducible replay and expected outcomes |
| [infra](infra/) | Environment plan, release order and operating signals |

## Engineering notes

[Requirements](docs/requirements.md) · [System design](docs/architecture.md) · [Technology decisions](docs/stack.md) · [Validation](docs/validation.md) · [Technical references](docs/references.md) · [Build order](ROADMAP.md)

**Next milestone** — [Connect one authorized employer feed](START_HERE.md) to a local profile, explain a stretch role and preserve a confirmed application across restarts.
