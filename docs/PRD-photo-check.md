# Product requirements: Photo Check

**Status:** Draft for discussion; not yet approved by TOPPAN or an operating authority  
**Date:** 3 December 2026  
**Product:** Officer-assisted passport photo verification for TOPPAN Security Ethiopia's KAMA Challenge 03  
**Primary users:** Border officers and their supervisors  
**Scope:** Prototype and a proposed 12-week, specimen-based pilot

## 1. Product summary

Photo Check helps an officer assess whether the portrait printed on a passport is consistent with a trusted reference and with the traveller standing in front of them. The proposed primary flow reads an e-passport's chip, verifies the signed chip data where possible, captures the printed portrait and a live portrait, and presents the comparison results with their limitations. The officer remains responsible for the decision.

When a chip is unavailable or cannot be verified, the product must say so. A pilot demonstration can use a **simulated authorized record** as another reference; it must never imply that it is connected to a real immigration database. When no trusted reference is available, a printed-to-live comparison may assist the officer, but cannot establish that the printed portrait or passport is authentic.

This document describes the **intended product**, not a claim that it already works. Prototype capabilities and gaps are described in section 5.

## 2. Background and problem

The challenge brief asks for a real-time check of the printed portrait against the chip and the traveller, with the decision remaining human. It identifies three pilot measures: check duration, altered specimen photos detected, and false alarms on genuine documents. The research notes record the scope as specimens and synthetic attacks, with data and models kept in Ethiopia. See the [challenge research](../research_notes/Toppan%20passport%20photo%20challenge/challenge_brief_and_sponsor.md).

An officer may encounter a swapped or altered printed portrait, a person using someone else's passport, a morphed portrait, a chip that cannot be read or authenticated, or a non-chip passport. These situations have different evidence and cannot be reduced to one similarity score. A match does not establish that the entire document is genuine or that it was lawfully issued. A valid signed chip also does not by itself prove that the chip is original or uncloned.

The previous research suggests a chip-anchored comparison as the core pilot and an alternate reference as an extension. The product should be evaluated on the sponsor's actual specimens and operating conditions; the research is not proof of the product's accuracy or novelty. See [worldwide research and proposed plan](../reports/Passport%20photo%20checks%20worldwide.md).

## 3. Goals and non-goals

### Goals

1. Give officers a short, understandable comparison of the printed portrait, available reference and live face, including the trust status of each check.
2. Detect and explain photo inconsistencies and possible attacks on a defined specimen test set, without making an automatic border decision.
3. Preserve a clear fallback when a chip or other trusted reference is unavailable, including foreign passports whose issuer certificates are missing.
4. Measure end-to-end duration, detection and false alarms, and document failure and uncertainty rather than hiding them.
5. Support an Android-led, Ethiopia-hosted pilot with English and Amharic officer guidance and minimized data retention.

### Non-goals for this pilot

- Deciding admission, automatically refusing a traveller, or declaring a passport fully genuine.
- Accessing a real passport issuance, visa, Fayda, immigration, INTERPOL or international passport-number database without a separately approved integration.
- Proving a passport is not stolen, revoked, cloned, or fraudulently issued merely because a face matches or passive authentication succeeds.
- Full document security inspection, watch-list screening, identity deduplication, immigration risk scoring, or replacing the existing border workflow.
- Claiming production readiness, certified biometric performance, universal country coverage, or an unmeasured detection rate.
- Assuming that connectivity to a local server is the same as fully offline operation.

## 4. Users and use cases

| User | Need |
| --- | --- |
| Border officer | Complete a check quickly; understand each result and what was not checked; decide whether to admit or refer under existing procedures. |
| Supervisor | Review image-free pilot records, trends and errors; understand which versions and reference types produced them. |
| Pilot lead / evaluator | Configure an approved test protocol, record test conditions and measure performance without contaminating the held-out evaluation. |
| Authorized administrator | Manage devices, users, trust material, models and configuration under agreed controls. |
| Traveller | Receive a fair, respectful check with appropriate notice and handling of personal and biometric data, subject to the operator's legal basis and policy. |

## 5. Current baseline and gap

As documented in the [project README](../README.md) and inspected scaffold:

- Android mobile screens, a web supervisor interface, an API, shared result logic and mock scenarios exist.
- The API face engine returns deterministic **mock scores**, not actual face matching, liveness or morph detection.
- Chip reading and passive authentication code has been written but is not yet validated on a device. The trust store is empty; anti-clone authentication is not verified.
- Thresholds are placeholders, Amharic text is draft, and automatic MRZ OCR remains to be built. The scaffold has no authentication yet.
- The contracts name an issuer-record reference, but this PRD does not assume an implemented issuer-record lookup or real government connection.

A working demo of the current scaffold is not evidence of biometric accuracy, trustworthy chip validation, field readiness, security, or regulatory approval. Each claim requires its own validation.

## 6. Scope and release stages

| Stage | Intended outcome | Gate |
| --- | --- | --- |
| **A. Demonstration prototype** | Walk through all three reference scenarios using clearly marked simulations; capture images; run an initial real NFC read on a suitable Android device where available. | Every mock is conspicuously labelled; a demo cannot be mistaken for a live verification. |
| **B. Specimen pilot candidate** | Verify eligible chip specimens with approved trust material; run an evaluated face comparison; present missing/failed checks; record officer outcomes; include a simulated alternate-reference pathway. | TOPPAN and the responsible authority approve the data, device, model, security and test protocol before a controlled pilot. |
| **C. 12-week pilot** | Measure the product in an agreed controlled setting using approved specimens and synthetic attacks; investigate failures and usability. | Report results and limitations against the frozen protocol. Moving beyond the pilot needs a separate approval decision. |

**Scope decisions:** Morph detection and presentation-attack detection (liveness) are desired pilot capabilities, but their deployment depends on data, model rights and measured performance. They may be unavailable or run silently during evaluation; absence must be visible and must not become an implied pass. Active/Chip Authentication and a live official-record integration are conditional extensions, not assumed pilot deliverables.

## 7. Officer journey

1. **Start a check:** The officer starts a new session and sees whether the app is in demonstration or approved pilot mode.
2. **Identify the document:** Capture or enter the machine-readable zone (MRZ). Validate check digits and permit correction; do not claim the document is genuine because the MRZ is valid.
3. **Read the chip:** For an available chip, prompt the officer to position the passport. Read the relevant data and photo and attempt verification against the approved issuer trust store. Display reading and verification separately.
4. **Capture the images:** Guide the officer to capture the printed data-page portrait and a live face, with retakes for missing face, blur, glare or other quality problems.
5. **Select a reference:** Prefer a verified chip image. If unavailable, an authorized alternative may be used only when it is actually available and its provenance is shown. For the prototype the alternate reference is simulated. Otherwise proceed with no trusted reference.
6. **Evaluate and explain:** Present available comparisons, verification status, missing checks and concise reasons. If enabled, show liveness or morph signals in their configured mode and state their limitations.
7. **Officer decides:** The officer records an outcome under the agreed pilot workflow. The system may recommend review; it never makes the border decision.
8. **Finish and clear:** Save the minimum approved audit information, clear transient images according to policy, and reset the session before the next traveller.

## 8. Trust and result rules

| Reference or condition | What the app may show | Required overall handling |
| --- | --- | --- |
| Chip read and passive authentication succeeds using an approved trust chain | Chip reference verified; display available printed-to-chip and chip-to-live comparisons. | A clean advisory is possible only if all checks designated mandatory in the approved configuration completed and passed. Show any checks not performed. |
| Chip data read but issuer trust material is missing, expired, stale or otherwise inadequate | Chip read; **not verified**, with the reason. Comparisons can be shown only as untrusted evidence. | Review required; never label the reference verified. |
| Passive authentication fails or signed data integrity fails | Verification failed, with an actionable reason. | Review required; do not use the chip portrait as a trusted reference. |
| Chip unavailable, unreadable or absent; authorized reference available | Identify the reference source and verification/access status; compare available portraits. | Review or clean advisory according to a separately approved reference policy; do not imply chip verification. A mock reference can only demonstrate this pathway. |
| No verified reference | If usable, show printed-to-live comparison and explicitly say **photo authenticity unverified**. | Review required even if faces match. |
| Required comparison, quality check, model or service unavailable | Explain what failed or was not performed and allow retry or the approved fallback. | Review required; missing evidence is never treated as a pass. |
| Clone check unsupported or not performed | Show **not checked** or **not supported**. | Do not report a clone check as passed. Whether it prevents a clean advisory is an explicit pilot policy decision. |
| Suspected morph or presentation attack | Show the configured advisory when enabled, or log only in silent evaluation. | Officer follows the agreed review procedure; the app does not reject automatically. |

A successful passive-authentication result concerns the integrity and origin of the signed chip data under the configured trust policy; it is not proof of the traveller's identity, document status, or anti-cloning success. Face similarity and morph/liveness outputs are probabilistic signals. Color must never be the only way to convey their meaning.

## 9. Functional requirements

Priorities: **P0** = required for the specified stage; **P1** = conditional or proposed after the core path; **P2** = later. Each acceptance criterion is a proposed product requirement, not a statement of current implementation.

### Check initiation and capture

| ID | Priority | Requirement and acceptance criteria |
| --- | --- | --- |
| FR-01 | P0 | Start, cancel and reset a check. A new session starts without a previous traveller's images, MRZ or results; cancellation clears transient data under the retention policy. |
| FR-02 | P0 | Allow manual MRZ entry with format and check-digit validation and correction before chip access. A failed validation identifies the problem and does not assert document authenticity. |
| FR-03 | P1 | Provide camera-assisted MRZ capture. The officer can review and correct extracted fields; invalid or low-confidence reading falls back to manual entry. |
| FR-04 | P0 | Guide capture of the printed portrait and live face; allow retakes. Unusable or missing images produce an explicit failure or unavailable state, never a fabricated score. |
| FR-05 | P0 | Clearly label all simulated inputs, scores, references and mock engines throughout the demo, including stored records and exports. Pilot mode cannot silently fall back to a mock engine or trust source. |

### Chip and reference

| ID | Priority | Requirement and acceptance criteria |
| --- | --- | --- |
| FR-06 | P0 | On supported Android NFC hardware, attempt chip access using the supported document protocols. Report success, timeout, access failure and unreadable/unsupported cases distinctly, with retry and fallback. |
| FR-07 | P0 | Read the relevant chip portrait and signed information; verify the applicable data hashes and signature chain against an approved, versioned issuer trust store. Show verified, failed and unverified states distinctly. No certificate or invalid trust material never yields verified. |
| FR-08 | P0 | Support Ethiopian and foreign e-passports to the extent of configured protocol and issuer trust coverage. State when the issuing country's trusted material is not available; do not require a foreign passport database to describe chip verification. |
| FR-09 | P0 | Support a no-chip/no-trusted-reference flow. Display the limitation throughout the result and require officer review; a printed/live match cannot change that status. |
| FR-10 | P1 | Demonstrate alternate-reference lookup with a clearly marked, isolated specimen dataset. Show source, reference identity and status; missing record and lookup failure remain distinct. No real authority connection is implied. |
| FR-11 | P1 | Where supported and validated, perform Active Authentication or Chip Authentication and report passed, failed, unsupported and not checked separately. Passive authentication alone must not be described as a clone check. |

### Comparisons, results and decision

| ID | Priority | Requirement and acceptance criteria |
| --- | --- | --- |
| FR-12 | P0 | Compare printed-to-reference, reference-to-live, and printed-to-live where inputs and an approved engine exist. Record each comparison's status, model version and approved threshold profile; unavailable inputs yield unavailable, not a pass. |
| FR-13 | P0 | Show the printed, reference and live images when available, with labels, reference provenance, individual check results, overall advisory and plain-language reasons. Show a text label or icon as well as color. |
| FR-14 | P0 | Apply the trust and result rules in section 8. Record the checks required by the active policy and their actual status. A missing mandatory check, missing trusted reference or failed chip verification cannot produce a clean advisory. |
| FR-15 | P1 | Support presentation-attack detection and differential morph detection when approved and evaluated. Each has off, unavailable and evaluated states; morph detection additionally supports silent and advisory modes. Silent results do not influence the displayed advisory unless explicitly included in an approved protocol. |
| FR-16 | P0 | Require an officer outcome using pilot-approved terminology, including review/referral where applicable, and record who made it. If the outcome differs from the advisory, require a reason selected from approved categories, with optional free text only if permitted by data policy. |
| FR-17 | P0 | Provide English and Amharic navigation, statuses and reasons. Language choice must not alter the underlying result; both translations require officer or native-speaker review before pilot use. |

### Audit, administration and operation

| ID | Priority | Requirement and acceptance criteria |
| --- | --- | --- |
| FR-18 | P0 | Create an image-free audit record of the permitted minimum: check ID, time, device and authorized operator, reference type and trust status, checks performed/unavailable, advisory, officer outcome and reason, elapsed time, and engine/policy versions. Scores are stored only if the approved protocol requires them. Avoid raw MRZ and document number by default. |
| FR-19 | P0 | If locally queued, sync records to an approved in-country service when connectivity returns. Use stable IDs and idempotent retry, expose pending/failed sync to authorized staff, and do not silently lose or duplicate a decision. Define queue limits and recovery before pilot. |
| FR-20 | P0 | Restrict pilot access to authorized users and devices. Supervisors can view permitted records and pilot metrics; only authorized administrators can change models, thresholds or trust material, with changes attributable and auditable. |
| FR-21 | P0 | Provide a way to detect audit-record changes and verify integrity, including a strategy for deletion, device loss and external checkpointing. A local hash chain alone is not proof that records cannot be altered or removed. |
| FR-22 | P1 | Export an approved, aggregate pilot report with denominators, reference type, attack category, error rates, timing and version information. Suppress small demographic groups where agreed to protect privacy. |

## 10. Non-functional requirements

| ID | Requirement | Proposed verification |
| --- | --- | --- |
| NFR-01 | **Performance:** Measure from officer start through result and separately record chip, capture, computation and retry time. Set p50/p95 objectives with TOPPAN after baseline; report failures and timeouts separately. | Timed, representative specimen checks on actual pilot devices and network. Earlier suggested 6–10-second goals are hypotheses, not commitments. |
| NFR-02 | **Availability and connectivity:** Product processing, data and models stay in the approved Ethiopian environment. Document which functions work with no internet, which require the local network, and the outcome when either fails. | Disconnect internet, then local network and services; confirm explicit degraded states and queued-record behavior. Fully offline face analysis is not assumed. |
| NFR-03 | **Privacy:** Process only approved specimen and synthetic data for the pilot; define capture notice, lawful basis, access, retention and deletion with the responsible authority. Avoid images in logs and error telemetry. | Inspect storage, logs and network flows; execute deletion and retention tests. Do not assume consent alone is the required legal basis for a border workflow. |
| NFR-04 | **Security:** Protect device and server storage, transport and credentials using approved controls; manage device enrollment, revocation, access, updates and backups. Document incident handling. | Security review and practical access, storage and transport checks before pilot. |
| NFR-05 | **Biometric quality:** Report false alarms, missed attacks, failures to acquire and subgroup performance where sample size and policy permit. Prevent poor capture or absent checks being silently excluded. | Frozen evaluation protocol, held-out tests, denominators and uncertainty intervals. |
| NFR-06 | **Accessibility and usability:** Use readable text, accessible contrast, labels beyond color, clear capture guidance and error recovery; minimize training burden. | Officer usability sessions in English and Amharic on target devices. |
| NFR-07 | **Traceability:** Record model, threshold, trust-store and policy versions for each applicable check; updates require authorization and audit. | Reconstruct the configuration used for a sampled result. |
| NFR-08 | **Licensing:** Check the license and data provenance of every model, weight, library, dataset and trust-list source for the intended demo and pilot. | Maintain a reviewed inventory before use; do not infer commercial rights from source-code licenses. |

## 11. Pilot measures and evaluation

These measures are proposed for agreement with TOPPAN. Do not present targets from earlier research as achieved or sponsor-approved.

| Measure | Definition and reporting |
| --- | --- |
| Check duration | Start-to-result duration, p50/p95 and sample size; separately report capture, chip and processing time, retries, timeouts and failed checks. |
| Altered specimen detection | For each defined attack class, detected altered checks / total eligible altered checks, with numerator, denominator and confidence interval. Include swaps, morph families and chip-integrity test cases where available. |
| False alarms | Genuine checks flagged for review / eligible genuine checks; separately report acquisition failures, missing trust and operator referrals so causes are not conflated. |
| Matching errors | False matches and false non-matches for each comparison under a specified threshold and dataset; distinguish pair-level metrics from whole-check outcomes. |
| Coverage and reliability | Percent of attempts by verified chip, unverified chip, mock reference and no reference; chip read, capture, processing and sync failure rates. |
| Officer experience | Task completion, review/override frequency and reasons, observed usability problems, and time spent in secondary review where measurable. |
| Equity and robustness | Where lawful and sample sizes permit, report results by documented demographic and capture conditions with denominators and uncertainty; do not infer performance for groups with insufficient data. |

Before evaluation, document datasets, permitted use and consent/authority where applicable; define genuine and attack cases, device/lighting conditions, reference status, denominators, exclusion and retry rules, thresholds, and pass criteria. Separate development, calibration and held-out test subjects; keep at least one attack-generation method unseen during training and tuning where feasible. Freeze the protocol and model/threshold versions before the held-out test. Report missing results, confidence intervals and limitations; a tiny test set cannot establish production-grade performance. Record baseline manual workflow time and review capacity so any targets are operationally meaningful.

## 12. Proposed delivery and pilot plan

Timing is relative; no sponsor start date is assumed.

| Stage | Focus | Evidence of completion |
| --- | --- | --- |
| Prototype | Validate Android capture and chip access; show verified/unverified/no-reference and mock-reference journeys; replace simulated scoring only when a model is ready. | Recorded demonstration labelled by simulation status; documented device and known limitations. |
| Pilot preparation | Confirm permissions, specimen availability, trust materials, model licenses, data handling, devices, security and test protocol with TOPPAN and the responsible authority. | Written approvals, baseline and frozen evaluation plan. |
| Pilot weeks 1–2 | Establish baseline on genuine and altered specimens; record failures and current officer workflow time. | Baseline report with denominators. |
| Weeks 3–4 | Improve capture and calibrate on development data; demonstrate the alternate-reference and no-reference paths. | Versioned configuration; untouched held-out set. |
| Weeks 5–6 | Officer usability and operational readiness; review security, language and fallback behavior. | Issues resolved or accepted by pilot owners. |
| Weeks 7–10 | Controlled specimen exercises; morph detection silent first if approved, then advisory only if evidence and the protocol support it. | Timings, errors, referrals and officer observations. |
| Weeks 11–12 | Evaluate held-out and adverse cases; produce a results and limitations report and proposed next steps. | Sponsor review against pre-agreed pilot criteria. |

## 13. Dependencies, risks and unresolved decisions

| Topic | Decision or dependency | Owner / status |
| --- | --- | --- |
| Specimens and test data | Which genuine, altered, foreign and non-chip specimens and simulated records will be supplied, and under what conditions? | TOPPAN / pilot authority — open |
| Chip trust | Which issuers, certificate sources, update cadence, revocation information and validation policy are approved? Who operates the trust store? | TOPPAN / issuing authorities — open |
| Hardware | Which NFC Android devices, camera quality, local server and network are available? | Pilot operator — open |
| Biometrics | Which face, liveness and morph models can be licensed, evaluated and hosted in Ethiopia? What happens if a model is not ready? | Product and biometric leads — open |
| Operational thresholds | What false-alarm capacity, latency targets, mandatory checks and officer escalation rules are acceptable? | Pilot operator and TOPPAN — open |
| Other trusted references | Is an authorized reference available and appropriate for this use? Does it include suitable photos, and what are the access and retention rules? | Responsible authority — open; mock only in prototype |
| Security and privacy | What legal basis, notices, retention, access controls, assessment and approvals apply? Can any live travellers be included beyond the specimen-only pilot? | Responsible authority / privacy lead — open; do not assume |
| Audit | Which identifiers and scores are necessary, how long are they kept, and how are integrity checkpoints and device-loss recovery managed? | Pilot operator / security lead — open |
| Localization | Who approves Amharic terminology and the officer review procedure? | TOPPAN / officer representatives — open |
| Commercial and deployment | Who pays for devices, model rights, certificate access, maintenance and operations; what is required to proceed beyond pilot? | Product owner / TOPPAN — open |

**Key risks:** capture glare or NFC unreliability can make a check unavailable; unverified or stale trust material can be mistaken for verified; biometric models can fail on unseen attacks or different populations; unprotected images or logs can expose sensitive data; and operational staff can over-trust a green result. The requirements above address these through explicit statuses, controlled evaluation, security review, training and a human decision.

## 14. Pilot acceptance scenarios

1. **Verified chip, clean comparisons:** Given approved trust material and usable images, when every mandatory check passes, the app displays each result and a clean advisory, with the officer still choosing the outcome.
2. **Unknown issuer:** Given a readable foreign chip without the issuer's approved trust material, the app labels the chip unverified, reports the limitation and requires review; it never labels the document genuine.
3. **Tampered signed data:** Given a specimen whose signed data integrity fails, the app displays verification failure and requires review, regardless of face scores.
4. **No chip:** Given no readable chip and no authorized reference, a printed/live match is shown only as a match, alongside photo authenticity unverified and review required.
5. **Simulated record:** Given a matching specimen in the demonstration reference store, the app labels it simulated and displays comparisons without implying a live government connection. A missing record is handled explicitly.
6. **Unusable image or model outage:** Given a missing portrait, poor capture or unavailable engine, the relevant comparison says unavailable; the app allows retry or approved fallback and cannot produce a clean advisory if the check is mandatory.
7. **No clone check:** Given clone authentication is unsupported or not run, the app says so; passive-authentication success does not change that status.
8. **Silent morph evaluation:** Given silent mode, a morph result is recorded only as permitted by the protocol and does not appear as an officer warning or change the advisory.
9. **Offline sync:** Given an approved local check and lost server connectivity after an outcome, the record remains visibly pending and is uploaded exactly once logically after reconnection, or an explicit recovery error is shown.
10. **Demo isolation:** Given a simulated engine or reference, every result and export identifies the simulation, and the approved pilot mode refuses to use it as a real verification.

## 15. Source material and document decisions

- [Challenge brief and sponsor research](../research_notes/Toppan%20passport%20photo%20challenge/challenge_brief_and_sponsor.md): prior capture of the Challenge 03 requirements; confirm directly with TOPPAN before committing to pilot scope.
- [Original challenge report](../reports/Toppan%20passport%20photo%20challenge.md) and [worldwide research and improved plan](../reports/Passport%20photo%20checks%20worldwide.md): research and proposed technical and pilot approaches. Performance numbers and uniqueness claims in those reports are not product claims.
- [Project README](../README.md): scaffold and known implementation limitations.
- Earlier project discussions: the three-photo check, foreign and non-chip fallback, simulated official record, officer decision and implementation order.

**Approval needed before this becomes a delivery commitment:** product scope, responsible pilot authority, data and trust sources, mandatory checks, performance targets, operational policy, security/privacy arrangements and pilot acceptance criteria. The draft uses proposed requirements to make these decisions reviewable.
