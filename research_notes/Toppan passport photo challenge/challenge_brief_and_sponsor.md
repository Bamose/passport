# TOPPAN Security Ethiopia, KAMA Challenge 03 "Fake passport photos caught in real time": challenge brief, programme rules and sponsor context

Research date: 2026-11-29. Primary sources: the public challenge page HTML at apply.kama.et, the Challenge 03 brief PDF (2 pages, downloaded through the page's own `/api/media` link), and the KAMA portal's public pages (home, How it works, FAQ, Application Clinic, Terms). Note: KAMA's Terms of Use (Section 5) forbid using "any robot, spider, scraper, automated script" on the Portal. Only the handful of public pages listed here were fetched, once each. The applicant should check details by hand in the portal.

## Q1. What does the Challenge 03 page and brief say, word for word?

### Takeaway
Challenge 03 asks for a real-time check at the border that the printed passport photo is genuine, has not been altered, morphed or swapped, and matches both the chip image and the live traveller. The officer always makes the decision. The work must be built only on specimens and synthetic attacks, with data and models kept in Ethiopia. The pilot measures three things: seconds per document check, altered specimen photos caught on test sets, and false alarms on genuine documents.

### Cited Findings

**Header and enterprise framing (challenge page)** — [KAMA: TOPPAN Security Ethiopia page](https://apply.kama.et/enterprises/toppan-security-ethiopia)
- Enterprise tagline: "The company that makes Ethiopia's e-passport at home: a joint venture of TOPPAN Security and EIH." Sector label: "Security Printing & Digital Identity".
- The page shows three key facts: "$55M — E-passport facility at Bole Lemi, 2024"; "1.4M — Passports issued by ICS (Ethiopia's Immigration and Citizenship Service) in 2024/25"; "Feb 2025 — Ethiopia's e-passport made at home since".
- The page lists 3 Track 1A challenges and offers a Track 1B option: "If your solution addresses an operational priority at TOPPAN Security Ethiopia outside these published challenges, you can submit an open proposal under Track 1B."

**Challenge 03 text, verbatim (challenge page)** — [KAMA: TOPPAN page](https://apply.kama.et/enterprises/toppan-security-ethiopia)
- Title: "Fake passport photos caught in real time"
- Question: "How can a border check confirm, in real time, that the passport photo is genuine and matches the traveller?"
- Summary: "Spot a fake, altered or swapped passport photo, in real time, at the border. The printed passport photo is where swaps and morphs (two faces blended into one) are attempted, and it must be checked in seconds."
- **Challenge Context & Problem:** "The printed passport photo is where swaps and morphs (two faces blended into one) are attempted, and it must be checked in seconds."
  - Key facts: "Under 40% of morphs detected when made with software the detector was not trained on; up to 100% when the software is known (NIST, 2025)". "72–90% detection when compared against a trusted photo (NIST, 2025)". "Nov 2024 Ethiopia joined the ICAO Public Key Directory, so chips can be checked".
  - Sources as printed: "NIST IR 8584, Aug 2025; ICAO PKD participants list."
  - Where it has been done: "Germany – Digital-only passport photos since May 2025, to stop morphing". "EU iMARS – Morph-detection tools for border guards, EU-funded".
  - Sources as printed: "City of Wiesbaden, 2025; CORDIS project 883356."
- **Expected Outcome & Pilot Measures:** "The officer gets a real-time check of the printed photo against the chip and the traveller, with the decision staying human."
  - "What the twelve-week pilot measures: • Seconds per document check • Altered specimen photos caught, on test sets • False alarms on genuine documents"
- **Key Requirements:**
  - "Scope: Built on specimens and synthetic attacks only; data and models stay in Ethiopia."
  - "Respond to this challenge only: one challenge per application (Track 1A)."
  - "Apply alone or as a team of up to three; every team member completes the short team assessment within 48 hours of submitting."
  - "Answer the Venture Blueprint (S1–S7) and the first-four-weeks plan (P1–P4), and point to evidence wherever you can."
- **Resources & Enterprise Support.** "What TOPPAN makes available:"
  - "Specimen e-passports, data page and chip image"
  - "ICAO Doc 9303 and portrait specifications"
  - "Genuine and altered specimen photo sets"
  - "TOPPAN document-security specialists"
- "What KAMA offers:"
  - "Immersion: four weeks inside TOPPAN in Addis Ababa, accommodation provided."
  - "Pilot: twelve weeks on real operations inside the enterprise, with pilot resource support."
  - "Commercialisation: three months of support and connections to growth capital."
  - "Terms: no fee and no equity. Pilot and intellectual-property terms are set out in the programme agreement on kama.et."
  - "Questions: info@kama.et"
- **Pilot Timeline:**
  - "Applications: open on kama.et until the close date published there."
  - "Selection: application review, then a short team assessment within 48 hours of submitting, then the Selection Committee."
  - "Immersion: four weeks inside TOPPAN in Addis Ababa."
  - "Pilot: twelve weeks on real operations."
  - "Commercialisation: three months of support after the pilot."

**Challenge Brief PDF (TOPPAN-03, 2 pages)** — [Brief PDF via KAMA media API](https://apply.kama.et/api/media?url=obs%3A%2F%2Fkama-applicant-uploads-prod%2Fproduction%2Fchallenge-briefs%2Fb317743e-66c5-4476-95e6-cac458d82ba3%2Fb317743e-66c5-4476-95e6-cac458d82ba3-1795655112204-sen82e-toppan-03-fake-passport-photos-caught-in-real-time)
- The underlying object is `obs://kama-applicant-uploads-prod/production/challenge-briefs/b317743e-…-1795655112204-sen82e-toppan-03-fake-passport-photos-caught-in-real-time`. It has no `.pdf` extension, but the server returns `application/pdf`, about 306 KB.
- Page 1 header: "OPEN INNOVATION CHALLENGE · COHORT 1 / TOPPAN SECURITY ETHIOPIA · CHALLENGE 03". Footer: "KAMA · Cohort 1 · Challenge brief TOPPAN-03".
- Page 1 sections, which match the web page: "THE MAIN ISSUE", the three key facts, "WHAT CHANGES IF IT IS SOLVED", "WHAT THE TWELVE-WEEK PILOT MEASURES", "WHAT TOPPAN MAKES AVAILABLE", "SCOPE", and "WHERE IT HAS BEEN DONE" (a table titled "Where / What was measured or done" with rows for Germany and EU iMARS). Then "RESPOND TO THIS CHALLENGE: Apply at kama.et · Track 1A · one challenge per application · Immersion 4 weeks · Pilot 12 weeks · No fee, no equity".
- Page 2 "How to respond to this challenge": "Choose this challenge, show how you would solve it, and build it with TOPPAN: four weeks of immersion in Addis Ababa, then a twelve-week pilot on real operations. Answer in your own words and point to evidence wherever you can. You may apply alone or as a team of up to three."
- Page 2 "HOW TO APPLY", 4 steps:
  1. "Go to kama.et and choose Apply now."
  2. "Register, complete your profile and at Stage 4 choose Track 1A: respond to an enterprise challenge."
  3. "Select TOPPAN Security Ethiopia, then Challenge 03: Fake passport photos caught in real time. One challenge per application."
  4. "Answer the Venture Blueprint (S1–S7) and the first-four-weeks plan (P1–P4), attach your evidence and submit before the close date on kama.et. You will then be asked to complete a short team assessment within 48 hours."
- Page 2 footer: "Figures as published by the enterprise and the sources named."

**The other TOPPAN challenges on the same page** — [KAMA: TOPPAN page](https://apply.kama.et/enterprises/toppan-security-ethiopia)
- **Challenge 01, "Clear risk signals for border officers".** "How can AI give border officers timely, explainable risk indicators, while a person always decides?"
  - Context: officers decide under time pressure, and today the indicators sit in separate systems.
  - Facts: "17.1M passengers carried by Ethiopian Airlines in 2023/24". "7.2M travellers served by ICS … in 2024/25". "2 hours → minutes visa-on-arrival processing at Bole after ICS reforms".
  - Precedents: EU ETIAS and the EU AI Act, which classes border risk assessment as high-risk.
  - Pilot measures: seconds per traveller at the counter, share of indicators an officer can explain, and officer override rate (logged).
  - Scope: "No emotion or lie detection; specimen and synthetic records; a test environment in Ethiopia; the decision stays with the officer."
  - TOPPAN provides: specimen and synthetic traveller records, the indicator rules officers already use, TOPPAN specialists, and a test environment in Ethiopia.
- **Challenge 02, "Accurate for every skin tone".** "How can face recognition work equally well for every traveller, whatever their skin tone?"
  - Context: "Image capture (camera, lighting and pose) matters as much as the matching software."
  - Facts: 34.7% vs 0.8% error rates (Gender Shades). 10–100× higher false positives for some groups, including people born in East Africa (NIST IR 8280). 9 vs 17 systems met the 95% target for darker vs lighter skin (DHS 2022).
  - The page says "No measured precedent is printed for this challenge."
  - Pilot measures: match accuracy by skin tone, the gap between groups before and after, and capture failures.
  - Scope: "consented or synthetic Ethiopian portrait sets; skin-tone scales, never race labels."
  - TOPPAN provides: portrait sets, specimen e-passports and ICAO portrait rules, capture equipment where available, and biometrics specialists.
- Brief PDFs exist for all three challenges. 01 and 02 end in `toppan-01-clear-risk-signals-for-border-officers.p…` and `toppan-02-accurate-for-every-skin-tone.pdf` under the same `challenge-briefs/b317743e…` folder. Only 03 was downloaded.

### Inferences
- The three TOPPAN challenges share themes: officer-in-the-loop decisions ("decision stays human"), specimen or synthetic data only, and in-country data residency. An application for 03 should state all three explicitly.
- The 03 metrics are latency, detection rate on altered specimens, and false alarms on genuine documents. These map directly to morph-attack detection error rates (APCER / BPCER in ISO/IEC 30107-3 terms) plus throughput. Proposing a baseline and target for each, and a test protocol built on TOPPAN's "genuine and altered specimen photo sets", fits the brief's emphasis on measurable pilot impact.
- The brief's facts frame the opportunity. Single-image morph detection fails on unseen morphing software (under 40%), while differential detection against a trusted photo does much better (72–90%). Ethiopia's PKD membership means the chip image can be cryptographically trusted. The implied design is a differential check: printed photo vs chip DG2 image vs live capture, with chip passive authentication through the PKD. This is my reading of the brief, not something the brief states.
- Challenge 02 (skin-tone fairness) is adjacent. Reporting performance by skin-tone group in 03 would likely resonate with the same TOPPAN reviewers.

### Gaps
- The exact Venture Blueprint prompts S1–S7 and P1–P4 are not on any public page. They appear to sit behind sign-in in the application form. See the conflict noted in Q2.
- The source claims in the brief (NIST IR 8584 figures, Wiesbaden digital-photo rule, CORDIS 883356 iMARS) were not independently checked here. They are recorded as printed in the brief.

## Q2. What is KAMA, how does applying work, how are applications scored, what do selected teams get, and what are the deadlines?

### Takeaway
KAMA is an equity-free, no-fee open-innovation and venture-building programme of Ethiopian Investment Holdings (EIH), delivered with ALX Ethiopia. The current cycle is "KAMA 2026 Round 1" (Cohort 1). It opened 26 November 2026 and closes 7 January 2027. Track 1A applications are scored 75% by double-blind committee rubric and 25% by a psychometric assessment. This is the first cohort, so there are no past winners to learn from.

### Cited Findings
- KAMA is "an open innovation and venture-building initiative by Ethiopian Investment Holdings (EIH), delivered with ALX Ethiopia." — [KAMA portal home](https://apply.kama.et/)
- KAMA.et describes itself as bridging "41+ public assets" and the startup ecosystem, turning SOEs into "Venture Clients", and claims "2,400+ High-Potential Founders to be Activated". — [kama.et](https://kama.et/)
- Cohort 1 at a glance: 8 partner enterprises, 21 challenges, a 12-week pilot, "Equity-free". — [KAMA portal home](https://apply.kama.et/)
  - The 8 enterprises are Ethiopian Airlines Group, Ethiopian Electric Utility, Development Bank of Ethiopia, Ethiopian Agricultural Business Corporation, Ethio Engineering Group, FaydaVerse Digital Solutions Enterprise, Ethiopian Tourist Trading Enterprise, and TOPPAN Security Ethiopia (3 challenges).
- Dates: "Applications open 26 November 2026 · Close 7 January 2027". The portal home says "KAMA 2026 Round 1 · Closes 7 January 2027". — [Application Clinic](https://apply.kama.et/clinic); [Portal home](https://apply.kama.et/)
- The journey has five steps: apply by 7 Jan 2027 → selection → 4-week immersion → 12-week pilot → 3-month commercialisation. — [Portal home](https://apply.kama.et/)
- Tracks — [FAQ](https://apply.kama.et/faq):
  - Track 1A: respond to a published enterprise challenge.
  - Track 1B: propose your own innovation to an enterprise.
  - Track 2: National Innovation & Venture Building.
  - "Each applicant or team may submit one application only per cohort."
- Eligibility — [Portal home](https://apply.kama.et/):
  - Applicants must be 18 or older.
  - Individuals must be Ethiopian citizens or legal residents. A team needs at least one Ethiopian citizen. A startup registered abroad needs at least one Ethiopian co-founder.
  - No registered company is needed. A registered startup must have operated for less than 5 years and must operate in Ethiopia.
  - The FAQ adds that registered startups should generally meet Startup Proclamation No. 1396/2025 criteria. — [FAQ](https://apply.kama.et/faq)
- Commitment — [Portal home](https://apply.kama.et/):
  - At least one member must commit 20 hours per week during immersion. The Track 1 card says "20 hrs. per week for the full programme, including full-time participation during immersion, piloting and commercialisation".
  - The 4-week immersion is in person in Addis Ababa, with accommodation for regional applicants.
  - Up to 3 members can attend immersion.
  - "If selected for a pilot phase, at least one founder must work on it full-time for 12 weeks."
- The application has 8 stages — [Portal home](https://apply.kama.et/):
  1. Registration and eligibility
  2. Founder and team profile
  3. Idea or startup profile
  4. Track selection
  5. Venture Blueprint ("problem, proposed solution, business model, and target market" plus "your plan for the first four weeks of the program Immersion session")
  6. Supporting information (optional demo links, decks, videos)
  7. Team psychometric assessment (timed, one sitting; "We recommend completing it within 48 hours … however, it remains available until the application deadline")
  8. Review and submission ("cannot be edited or withdrawn", and the assessment "cannot be retaken once started")
- Blueprint format conflict. The How it works page says "Answer 5 structured prompts with 150–250 words per response. An optional pitch deck (up to 12 pages) or document (up to 2 pages) may be uploaded." — [How it works](https://apply.kama.et/how-it-works). The challenge page and brief instead reference "Venture Blueprint (S1–S7) and the first-four-weeks plan (P1–P4)". — [TOPPAN page](https://apply.kama.et/enterprises/toppan-security-ethiopia)
- Uploads: "pitch deck (PDF, up to 12 slides) or supporting concept brief (PDF, up to 2 pages)". All Cohort 1 materials must be in English. — [FAQ](https://apply.kama.et/faq)
- The psychometric assessment covers "numerical reasoning, logical reasoning, situational judgement, and general knowledge", in a single sitting. — [FAQ](https://apply.kama.et/faq)
- Selection: "double-blind committee evaluation … Final selection scores weight committee evaluation at 75% and psychometric assessment at 25%." — [FAQ](https://apply.kama.et/faq)
- Track 1A rubric. Each criterion is scored 1–5. — [Application Clinic](https://apply.kama.et/clinic)

  | Criterion | Weight | What the rubric says |
  | --- | --- | --- |
  | Problem Understanding | 10% | "Clarity on the enterprise challenge root cause and operational constraints." |
  | Problem–Solution Fit and Value Proposition | 25% | "Direct alignment with brief requirements and measurable pilot impact." |
  | Innovation Novelty | 20% | "Technical differentiation and advantage over existing approaches." |
  | Business Model | 20% | "Clear revenue, pricing, and deployment sustainability beyond the pilot." |
  | Market Potential, Scalability and Commercial Viability | 25% | "Adoption readiness, team capability, and expansion potential." |

- What selected teams get — [FAQ](https://apply.kama.et/faq):
  - Access to pilot environments, expert mentorship, market access, and investor connections. Investors named are EIH and partner-enterprise CVC, angels, VCs, and the ESX crowdfunding platform.
  - The core programme runs "approximately 6–8 months": 4 weeks immersion, then "3 months" pilot, then 3 months commercialisation. Post-commercialisation support may last a further 3–12 months.
  - No fee and no equity.
  - "Completing a pilot does not automatically guarantee a contract."
  - IP: startups retain pre-existing IP. Co-development or licensing terms are agreed before pilot launch.
- Pilot support is "Data, sites, system sandboxes, and enterprise counterparts outlined in each challenge brief". — [Portal home](https://apply.kama.et/)
- Confidentiality conflict. The Terms say application materials "shall be deemed non-confidential". They advise applicants not to upload "raw source code, proprietary algorithms, unpatented technical blueprints, trade secrets", and reserve the host's right to pursue similar or competing ideas. Applicants waive related claims. Materials may be shared with SOEs, government institutions, corporate sponsors and VC partners. Terms also state no obligation to fund or procure. — [Terms](https://apply.kama.et/terms). Contrast the FAQ: "Submitted materials are protected under strict confidentiality protocols, evaluator non-disclosure agreements, and double-blind review". — [FAQ](https://apply.kama.et/faq)
- Application Clinic: sessions cover the programme, track choice, reading briefs, a portal walkthrough of Venture Blueprint prompts, and the psychometric test. In-person and online (Zoom/Telegram) dates were "to be posted shortly" when fetched, and no recordings were up yet. — [Application Clinic](https://apply.kama.et/clinic)
- Contact: info@kama.et, +251 (0)111 70 45 70, EIH Building 17th floor, Addis Ababa. — [kama.et](https://kama.et/)

### Inferences
- Problem–Solution Fit (25%) rewards "direct alignment with brief requirements and measurable pilot impact". Market Potential (25%) includes team capability. Together they are half the committee score. The application should restate the three pilot metrics with numeric targets and show that the team can deliver.
- The review is double-blind, so team names or PII probably should not appear in the Blueprint text. Evidence should be verifiable without identifying the team. This is inferred from the double-blind statement.
- Given the Terms' non-confidentiality clause, describe the method at the architecture level rather than disclosing model weights, code or novel algorithm details.
- The psychometric score is 25% of selection and cannot be retaken. Preparing for it is worthwhile.

### Gaps
- No past cohorts or winners exist; this is Cohort 1. No case studies of "what made winners win" are available.
- The S1–S7 and P1–P4 prompt wording, and the per-prompt word limits for the 7-prompt version, were not visible without signing in. They conflict with the "5 prompts, 150–250 words" description.
- The programme agreement with pilot and IP terms that the challenge page refers to was not found publicly.
- Whether pilots include cash grants or stipends beyond "pilot resource support" and accommodation is not stated anywhere I found. The Terms say there is no obligation to provide "seed capital, grant funding".
- Pilot length is stated two ways: 12 weeks (brief) and "3 months" (FAQ). These are roughly equivalent.

## Q3. Who is TOPPAN Security Ethiopia?

### Takeaway
TOPPAN Security Ethiopia S.C. is a 51/49 joint venture between Japan's TOPPAN group (TOPPAN Security, formerly reported as TOPPAN Gravity) and Ethiopian Investment Holdings. It holds the contract for Ethiopia's e-passport, which launched 21 February 2025. It is building a roughly $55M, 12,000 m² security-printing plant at Bole Lemi Industrial Park, expected to be operational by end-2026. TOPPAN's identity business also absorbed HID's Citizen Identity Solutions unit, announced October 2024. I found no evidence that TOPPAN Security derives from the Gemalto or Thales document business.

### Cited Findings
- Ownership is 51% TOPPAN Security and 49% EIH. The JV is the "technology partner" holding the ID-document contract. CEO Kalkidan Arega.
  - Launch 21 Feb 2025, attended by President Taye Atske Selassie. ICS CEO is Selamawit Dawit; EIH CEO is Dr. Brook Taye, who says the project addresses "the security printing gap".
  - The chip stores face, fingerprint or iris biometrics. About 1.5M booklets reported in stock. Nationwide issuance was expected from October 2025.
  - [Biometric Update, 24 Feb 2025](https://www.biometricupdate.com/202502/ethiopia-and-toppan-mark-official-launch-of-new-biometric-passport)
- Search results also report that EIH holds its stake through subsidiaries Berhanena Selam Printing Enterprise and the Educational Materials Production and Distribution Enterprise. The company was incorporated in 2023 and has also been named "Toppan Gravity Ethiopia (TGE)". The agreement was reportedly signed 14 Dec 2023. These come from search snippets only and the full articles were not read. — [Shega: $55M security printing](https://shega.co/news/ethiopia-invests-55-million-in-security-printing); [Fana BC: agreement](https://www.fanabc.com/english/landmark-agreement-inked-to-commence-E-passport-service-in-ethiopia/); [EIH: ICS–TOPPAN deal](https://eih.et/ics-toppan-reach-deal-on-new-ethiopian-e-passport/)
- Groundbreaking for the passport manufacturing and issuance plant was May 2024. The facility is 12,000 m² and will produce passports and other security documents, with design, printing and personalisation done locally. It is expected operational by end-2026.
  - The passport had not been updated since 2004. Features named: an embedded chip with fingerprints, UV-visible Ethiopian symbols on the back of the datapage, and heritage-themed visa pages. The article does not mention polycarbonate, laser engraving or a ghost image.
  - [Keesing Platform](https://platform.keesingtechnologies.com/ethiopias-new-epassport-is-domestically-designed-produced/)
- In April 2024 the JV was described as with "Toppan Gravity, a subsidiary of Japan's Toppan Inc." The article says e-passports would be imported from Toppan subsidiaries worldwide until the Bole Lemi plant is finished.
  - Local production was expected to cost about 7× the then import price of about $3 per passport. ICS had a backlog of 330,000 applications, and 44 employees were arrested over corruption allegations.
  - [Addis Fortune, 28 Apr 2024](https://addisfortune.news/?p=33958). The page header shows "Apr 19, 2026", but the body gives Vol 25 No 1252, 28 April 2024.
- Corporate structure: TOPPAN Holdings wholly owns TOPPAN NEXT, which wholly owns TOPPAN Gravity (President Jean-Pierre Ting). TOPPAN Holdings agreed to acquire HID Global's Citizen Identity Solutions (CID) business, which has 20+ years' experience and solutions in 50+ countries. Announced 18 Oct 2024. — [PR Newswire](https://www.prnewswire.com/news-releases/toppan-holdings-acquires-hid-citizen-identity-solutions-302280156.html)
- TOPPAN Security is described as "the international development arm of the TOPPAN Group in the security domain", a subsidiary of TOPPAN NEXT. It has integrated HID CID into its unified brand. A sponsored item says TOPPAN IDGATE rebranded as TOPPAN Security in February 2025. All three are from search snippets of sponsor or promotional material. — [Identity Week sponsor page](https://www.terrapinn.com/exhibition/identity-week/sponsor-toppan-security.stm); [Fintech News SG](https://fintechnews.sg/107944/regtech/toppan-security/)
- TOPPAN Gravity acquired South Africa's Face Technologies, a government identity provider, in 2021. — [Biometric Update, Sep 2021](https://www.biometricupdate.com/202109/toppan-strengthens-africa-biometrics-market-position-with-face-technologies-acquisition)
- The Reporter has an article titled "Ethiopia, Japan venture inches towards domestic currency printing". It was not read, so it is unverified whether this is the same JV. — [The Reporter](https://www.thereporterethiopia.com/37885/)
- INSA launched Ethiopia's Country Signing Certificate Authority (CSCA) service in 2025, on Ethiopia's first PKI data centre (established 2024). The CSCA was added to the ICAO PKD. Post dated 15 Aug 2025. — [INSA](https://www.insa.gov.et/blog/Ethiopian-e-Passport-Security-Gains-Global-Recognition)

### Inferences
- The relevant counterparts are three parties. TOPPAN Security Ethiopia makes and personalises the document. ICS issues it and runs border control. INSA runs the CSCA/PKI. A Challenge 03 solution that verifies the chip through the Ethiopian CSCA and PKD, and fits ICS counter workflows, aligns with all three.
- TOPPAN's group now spans document production through HID CID and Face Technologies. A solution that could later be embedded into TOPPAN's document-reader or border products, or exported to other TOPPAN passport countries, supports the "Market Potential / Scalability" criterion.

### Gaps
- The datapage substrate (polycarbonate or paper), laser engraving, ghost image or other portrait security features of the Ethiopian e-passport were not confirmed in any source read. TOPPAN's specimen documents will answer this.
- Whether the Bole Lemi plant is operational as of Nov 2026 is not confirmed. It was expected by end-2026.
- The KAMA page's tagline "made at home since Feb 2025" conflicts with reports that booklets were initially imported and stocked pending the Bole Lemi plant.
- No evidence links TOPPAN Security to the Gemalto or Thales document business. The prompt's hypothesis is unsupported; the documented lineage is TOPPAN Gravity, TOPPAN IDGATE and HID CID.
- TOPPAN Security Ethiopia's own website or product list was not found. The "View Enterprise Website" link target was not inspected.

## Q4. Ethiopian border context: e-passport, PKD, Bole border systems and fraud

### Takeaway
Ethiopia joined the ICAO PKD on 1 November 2024 (participant no. 100) and launched its e-passport on 21 February 2025. Volumes are large: 1.4M passports issued and 7.2M travellers served in EFY 2017 (2024/25). Document fraud is a documented, persistent problem, mostly around obtaining genuine passports with forged breeder documents and insider leaks. No reliable source shows e-gates at Bole.

### Cited Findings
- The ICAO PKD participants list shows "Ethiopia — 01/11/2024", entry #100, right after an entry dated 28/10/2024 and before Angola as #101. — [ICAO PKD participants](https://www.icao.int/icao-pkd-participants)
- Ethiopia received PKD membership; ICS head Selamawit Dawit linked it to modernisation and security. — [Prensa Latina](https://www.prensa-latina.cu/?p=1590096) (search snippet)
- In August 2024 ICS began e-passport pre-registration and engaged ICAO in Montreal on recognition. — [Biometric Update, Aug 2024](https://www.biometricupdate.com/202408/ethiopia-advances-towards-biometric-passport-launch-with-icao-engagement) (search snippet)
- ICS issued 1.4M passports, served 7.2M travellers and collected over 34 billion birr in EFY 2017. Reported by ENA, 14 July 2025, per search summary. — [ENA](https://www.ena.et/web/eng/w/eng_6952343)
- ICS unveiled a streamlined visa-on-arrival process at Bole ahead of the 39th AU Summit. — [ENA, Feb 2026](https://www.ena.et/web/eng/w/eng_8260298)
- Fraud evidence:
  - ICS reportedly recorded 3,868 arrests of people trying to obtain passports with forged documents in a year. — [AllAfrica, Jul 2025](https://allafrica.com/stories/202507160633.html). Search snippet only; the page returned 403.
  - Over 20,000 forged foreign residency permits were seized. — [The Reporter](https://www.thereporterethiopia.com/38190/)
  - Insiders leak documents to forgers, and genuine passports reportedly sell for up to 40,000 birr. Reported amid the national ID rollout. — [The Reporter](https://www.thereporterethiopia.com/42222/) (search snippet)
  - Ethiopian passports reportedly distributed illegally to non-citizens. — [Citizenship Rights Africa](https://citizenshiprightsafrica.org/en/ethiopian-passport-being-distributed-illegally-to-non-citizens/) (title only)
  - About 64,500 Ethiopians allegedly travelled on forged visas, with 13 charged in Oct 2026. — [Rio Times](https://www.riotimesonline.com/ethiopia-charges-13-overseas-jobs-fraud-2026/) (search snippet; secondary outlet)
- Bole e-gates: the only claim found was from an auto-generated wait-time site, flightqueue.com, which is unreliable. No official source confirms e-gates or automated border control at Bole. Regional comparisons: Ghana's Kotoka has e-gates — [Biometric Update](https://www.biometricupdate.com/202412/ghana-unveils-biometric-border-management-system-e-gates-at-main-airport); Entebbe has e-passport self-clearance — [New Vision](https://www.newvision.co.ug/articledetails/NV_181661).

### Inferences
- With PKD membership and an INSA-run CSCA, a border reader can do passive authentication of the chip and trust the DG2 portrait as the reference image. That makes the "72–90% with a trusted photo" differential-detection route feasible in Ethiopia.
- Older non-chip Ethiopian passports (pre-2025 design) will stay in circulation until they expire. A solution that also works on the printed photo alone (single-image morph or swap detection, plus face-to-live matching) covers that gap. This is inferred from the gradual rollout and the reported import and stock situation.
- Ethiopia's documented fraud is mostly fraudulently obtained genuine documents. That points to the value of logging and of cross-checking the printed photo against chip and live face, rather than relying on substrate forensics alone.

### Gaps
- No official data on morphing or photo-substitution incidents specifically at Ethiopian borders was found.
- The current border-control software or vendor at Bole, and whether it uses document readers that can read e-passport chips, is unknown.
- The share of Ethiopian passports in circulation that are e-passports is unknown.
