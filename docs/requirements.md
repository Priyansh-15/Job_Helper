# Requirements and acceptance criteria

**Release boundary** — v1 includes the complete personal job discovery loop. The first milestone proves a thin path through it. A capability marked optional is a v1 feature that a user may leave disabled. The roadmap separates delivery stages from feature availability.

Start with English-language software engineering jobs in India and roles explicitly open to India. Keep uncertain geography visible for review. Present these as launch defaults, with editable location, geography, employment type, role family and seniority. Other occupations and markets require evaluation before promising comparable quality.

## The everyday experience

1. Open without an account. Load a text-based PDF locally or type experience. Confirm suggested role families, location and any genuine deal-breakers. Show results before asking about integrations.
2. **Today** leads with up to five verified picks since the last review. Display counts for other strong matches, stretches, changes to saved openings and delayed sources. A quiet day is a valid outcome.
3. **Discover** provides all reviewable opportunities, a history-free view, an exclusions inspector and **Check a job link**. No unseen role expires at midnight. Unsupported sources are explicitly identified.
4. **My Jobs** preserves saved and confirmed applications. Revisit passed roles via a filter. A discreet profile menu contains privacy, check-ins, integrations, filters, delivery and AI controls.
5. Read the reason to apply, the strongest gap and the official source. Apply, save or pass. Optional follow-up questions and comparisons stay next to the job. The person always submits their own application.

## Requirements

| ID | Behavior | Acceptance example |
| --- | --- | --- |
| R01 | Allow local PDF extraction or equivalent manual input. Treat every inferred fact as editable. | A scanned, corrupt or oversized résumé offers text entry without a silent server upload. A candidate can start without a file. |
| R02 | Keep a profile of dated work, achievements, skills and projects with source, confirmation date and correction history if enabled. | Two overlapping roles do not double-count time. Personal projects support skill evidence without adding paid employment years. |
| R03 | Optional GitHub App, available now or later. Start with no selection. Accept only explicitly selected repositories. | Selecting A never imports B. Removing A stops new reads and withdraws its derived evidence unless the user separately reconfirms a fact. |
| R04 | Offer an optional weekly profile check-in with custom cadence, snooze and off. | A person can add one achievement in plain language, confirm its meaning and see previously weak matches reevaluated. |
| R05 | Preferences have mandatory, preferred and flexible levels. Default to preferred. | An undisclosed salary or uncertain remote eligibility stays visible. A confirmed internship conflicts with mandatory full-time work. Show the reason and allow an exception. |
| R06 | Watch priority employers more often and scan a broader authorized catalog. Include role families beyond literal titles. | A Java engineer can discover developer infrastructure and reliability roles at an unfamiliar company, even after ignoring earlier suggestions. |
| R07 | Support direct listings, user-selected alert imports, manual descriptions and links. Show the actual access mode per source. | LinkedIn, Indeed, Wellfound and Naukri can enter through permitted user-supplied material. An imported role remains private. A pasted link alone never proves full coverage. |
| R08 | Record source freshness and job history. Distinguish newly seen from posted, edited, stale, uncertain, closed and reopened. | A failed check preserves the last verified record. One broken feed cannot close an employer's inventory. Show last success and retry status. |
| R09 | Reconcile duplicates reversibly. Prefer an active verified employer or employer-authorized application page. | Three confirmed aliases produce one opening. Two teams with different IDs survive. A mistaken merge can be split without guessing which one was applied to. |
| R10 | Rank by fit evidence using the same base policy in every AI mode. Include stretches and surprising titles. | A role asking for five years can be visible to someone with three. Explain whether that number is required or preferred and give an evidence-based reason to try. |
| R11 | Label exact, transferable, unverified and confirmed missing evidence. Show the employer wording and corresponding approved experience. | Missing JavaScript tenure prompts a question, never an invented deficiency. An optional correction updates every affected live role. |
| R12 | Keep learning off initially. Opt-in weak signals can reorder within a fixed shortlist. Offer reset and a no-history view. | Switching learning off retains application state and restores the baseline order. No ignored role family is excluded. |
| R13 | Check an outside job against coverage, freshness, merges, exclusions, prior decisions and rank. | If supporting history is unavailable, explain that limitation, evaluate the job now and offer one corrective action. No retrospective reason is invented. |
| R14 | Track optionally. Open, save, pass, confirm applied, report an external application and undo. | Opening the form never implies submission. A confirmed application suppresses known copies. A stale device cannot reverse it through an ordinary save. |
| R15 | Compare roles and display source-backed employer application limits when applicable. | Show a dated rule and link. If the user has not recorded all applications, state that remaining capacity is unknown. Never enforce a guessed count. |
| R16 | Notify only on opt-in. Support a meaningful digest, rare priority alerts, quiet hours, caps, channel choice and pause. | Suppress cosmetic edits and duplicate alerts. A verified change to a saved deadline may qualify once. No external message on an empty digest. |
| R17 | Keep essential explanations, comparisons and missed-job checks free of paid inference. Add an optional conversational interface. | An unsupported device, model failure, absent credentials or exhausted budget retains the core list. Never fall back to a different provider without permission. |
| R18 | Separate retention, sync, background matching, optional learning, GitHub, alerts and AI sharing. No public profile. | Declining every optional permission still yields local recommendations from the supported catalog. The app asks before sending a new category of data. |
| R19 | Support inspection, correction, retention controls, export, consent withdrawal, disconnect and deletion. | A user can export their private records, revoke a pending action and remove local and account data. State backup expiry and limits on previously delivered third-party data. |
| R20 | Offer mobile and desktop through a responsive, installable PWA. Make sync optional. | A synced phone save appears on desktop. A private device clearly says its state stays there. All principal actions are usable without installation or push support. |
| R21 | Expose relevant changes after a long absence. | A person returning after a week sees missed items since the last acknowledged review, changed jobs and coverage interruptions. A crash cannot mark unseen jobs reviewed. |
| R22 | Keep untrusted content isolated. | An unverified destination never receives the official label. Suspicious links are withheld with a warning. Instructions embedded in job text cannot trigger an action or disclose a private fact. |

## What the user sees

**Illustrative job** — Developer Infrastructure Engineer, Bengaluru. Full-time. Employer page checked 18 minutes ago.

- **Worth a stretch.** Your work on retries and recovery fits the reliability problems described in this role.
- **Check before applying.** Five years is preferred. Your confirmed profile shows three. Compensation is undisclosed.
- **Actions** — Apply on company site · Save · Pass. Expand to inspect the matched requirement and supporting project.

Unknown facts stay unknown. Differentiate fixed compensation from total CTC, normalize only comparable periods and currencies, and separate employer headquarters from work location. Mark notice-period conflicts only when a deadline and an actual start constraint are known.

## First-release exclusions

No automatic applications, résumé rewriting, recruiter messaging, full mailbox access, interview preparation, ThenTree dependency, employer portal, native mobile build, deep source-code mining or career prediction. Do not require a hosted model, a GitHub account or a cloud profile. No advertising or training on user material. A future change in data use requires a separate product decision and consent.
