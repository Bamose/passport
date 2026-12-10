# Deployment, Market and Pitch Strategy: Real-Time Fake, Altered, Swapped or Morphed Passport Photo Detection (TOPPAN Security Ethiopia / KAMA, 2026)

Research date: 29 Nov 2026. Claims marked **[UNVERIFIED]** come from a single non-primary source, my own background knowledge, or could not be confirmed. Everything else has an inline source.

---

## 0. The challenge brief itself (primary source; read this first)

### Takeaway
The TOPPAN brief, "Fake passport photos caught in real time", asks for one thing: a real-time check of the **printed photo against the chip and against the traveller**, with a human making the final decision. It sets three pilot KPIs (seconds per check, altered specimens caught, false alarms on genuine documents) and two hard constraints: **specimens and synthetic attacks only**, and **data and models stay in Ethiopia**. Write the application around these exact words.

### Cited Findings
- Challenge question: "How can a border check confirm, in real time, that the passport photo is genuine and matches the traveller?" The brief describes the printed photo as the target for swaps and morphs, which must be checked within seconds. — [KAMA: TOPPAN Security Ethiopia enterprise page](https://apply.kama.et/enterprises/toppan-security-ethiopia)
- Context the brief cites:
  - Under 40% of morphs were detected when the morphing software was unknown to the detector, and up to 100% when it was known (NIST, 2025).
  - Detection against a trusted photo (differential detection) ranged from 72% to 90% (NIST, 2025).
  - Ethiopia joined the ICAO PKD in November 2024, so chips can be checked.
  - Germany has used digital-only passport photos since May 2025.
  - The EU's iMARS project provides morph detection tools for border guards.
  - Source: [KAMA TOPPAN page](https://apply.kama.et/enterprises/toppan-security-ethiopia)
- Expected outcome: "The officer gets a real-time check of the printed photo against the chip and the traveller. The human makes the final decision." — [KAMA TOPPAN page](https://apply.kama.et/enterprises/toppan-security-ethiopia)
- Provided resources:
  - specimen e-passports, including the data page and chip image
  - ICAO Doc 9303 and portrait specifications
  - genuine and altered specimen photo sets
  - TOPPAN document-security specialists
  - Source: [KAMA TOPPAN page](https://apply.kama.et/enterprises/toppan-security-ethiopia)
- 12-week pilot success metrics: seconds per document check; altered specimen photos caught on test sets; false alarms on genuine documents. — [KAMA TOPPAN page](https://apply.kama.et/enterprises/toppan-security-ethiopia)
- Constraints: build only on specimens and synthetic attacks; data and models must stay in Ethiopia; one challenge per application. — [KAMA TOPPAN page](https://apply.kama.et/enterprises/toppan-security-ethiopia)
- TOPPAN's two sibling challenges overlap with this one, so the applicant must pick only one:
  - "Clear risk signals for border officers": explainable risk indicators, logged overrides, and no emotion or lie detection.
  - "Accurate for every skin tone": accuracy by skin tone on Ethiopian faces, using skin-tone scales and never race labels.
  - Source: [KAMA TOPPAN page](https://apply.kama.et/enterprises/toppan-security-ethiopia)
- TOPPAN Security Ethiopia is 51% owned by TOPPAN Security and 49% by Ethiopian Investment Holdings (EIH). It makes Ethiopia's e-passport. The e-passport launched on 21 Feb 2025, and its chip holds face, fingerprint or iris biometrics. Nationwide issuance was expected from October 2025, from a local plant estimated at $55M. — [Biometric Update, Feb 2025](https://www.biometricupdate.com/202502/ethiopia-and-toppan-mark-official-launch-of-new-biometric-passport); [KAMA portal](https://apply.kama.et/)

### Inferences
- The brief describes a **three-way check**: printed data-page photo, chip DG2 image, and live capture of the traveller. Each of the attacks it names maps to a different comparison:
  - **Photo swap or alteration of the printed page.** Compare the printed photo with the chip image. The chip image is signed and verifiable through Passive Authentication against the PKD, so a mismatch is strong evidence.
  - **Morph inserted at enrolment.** A morph that got into the chip is also signed, so the chip check alone will not catch it. This needs differential MAD (D-MAD) between the chip or printed image and the live face, plus single-image MAD (S-MAD) on the chip image.
  - **Impostor using a genuine passport.** This is ordinary 1:1 face verification against the live capture.
  - Pitch the solution as "3 checks, 1 screen, under 10 s", with the human deciding.
- The brief quotes the low S-MAD figure (under 40% on unseen morphing software). This signals that TOPPAN knows S-MAD alone is weak. Lead with **chip-anchored D-MAD and PA**, and present S-MAD as a secondary signal. Do not over-claim S-MAD accuracy.
- "Data and models must stay in Ethiopia" rules out cloud API calls to foreign vendors such as hosted document-liveness SaaS. This is the natural opening for an on-premise or on-device local startup.

### Gaps
- No site is named in the brief: Bole, a land post, or only the TOPPAN lab and ICS sandbox. Ask at the Application Clinic or through info@kama.et.
- The specimen set size and composition are not stated: how many morph types, and whether print-and-scan versions are included.
- Pilot and IP terms sit in a "programme agreement" on kama.et that was not retrieved.

---

## 1. Competitive landscape: who already does this, how they sell, and where the gaps are

### Takeaway
Global incumbents (IDEMIA, Thales/Gemalto, Veridos, secunet, Vision-Box, Regula, ID R&D, Neurotechnology and others) already sell document readers, MAD algorithms and full border-management systems. They sell mainly through government tenders and integrator partnerships, and enterprise prices are not published. Toolkit-level pricing is accessible: document readers at about $1,850–1,900 and biometric SDKs from about €2,590 one-off. A local startup should therefore **not compete on core algorithms**. It should compete as the **Ethiopia-resident integration and operations layer**: offline-first, on-prem, Amharic UI, local support, aligned with the PDPP and INSA, tuned and measured on Ethiopian specimens, with the option to embed a licensed SDK where needed.

### Cited Findings
**Algorithms evaluated by NIST and EU research consortia**
- NIST has evaluated morph detectors since 2018 (FATE MORPH).
  - The FATE MORPH page's 2026-01-09 status note reports results added for a new **secunet** algorithm (secunet-004).
  - **Vision-Box** submitted an algorithm in July 2025 (visionbox-001).
  - Source: [NIST FATE MORPH](https://pages.nist.gov/frvt/html/frvt_morph.html)
- NIST IR 8584 (Aug 2025) gives operational guidance on where MAD fits (passport offices, border crossings) and what to do after a flag.
  - It separates S-MAD (questioned photo only) from D-MAD (questioned photo plus a trusted live capture, for example at a border checkpoint).
  - The best S-MAD reaches about 100% detection at a 1% false detection rate, but only when trained on the morphing software that made the morph.
  - Sources: [NIST news, Aug 2025](https://www.nist.gov/news-events/news/2025/08/nist-guidelines-can-help-organizations-detect-face-photo-morphs-deter); [Biometric Update](https://www.biometricupdate.com/202508/new-nist-guidelines-look-at-face-morph-attacks-and-how-to-stop-them); [NIST IR 8584 PDF](https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8584.pdf)
- NIST's stated best defence is to keep morphs out of operational systems in the first place, for example through trusted live capture. — [Biometric Update](https://www.biometricupdate.com/202508/new-nist-guidelines-look-at-face-morph-attacks-and-how-to-stop-them)
- The EU iMARS project (Horizon 2020, grant 883356) worked on S-MAD and D-MAD, mobile border tools, a MAD training programme for border guards, and a MAD testing platform.
  - Project-side sources say it met all its goals and that MAD is "close to be deployable".
  - No independent evaluation was found.
  - Sources: [CORDIS article](https://cordis.europa.eu/article/id/457716-combating-identity-fraud-at-europe-s-borders); [CORDIS results](https://cordis.europa.eu/project/id/883356/results)
- **Mobai AS (Norway)** took part in iMARS-era research. Where its morph tool is deployed is described as a "business secret". — [ScienceNorway](https://sciencenorway.no/criminality-fraud-security/manipulated-photos-enable-two-people-to-use-the-same-passport-this-is-how-such-fraud-can-be-stopped/2194329); [Busch iMARS slides](https://christoph-busch.de/files/Busch-iMARS-201124.pdf)

**Commercial products**
- **ID R&D IDLive Doc** is passive, single-image document liveness. It can be combined with face liveness and a document-to-selfie face comparison. — [Biometric Update, 2022](https://www.biometricupdate.com/202206/id-rd-innovates-again-this-time-with-document-liveness-detection-for-identity-verification)
- **Regula**
  - The Document Reader SDK detects printed-photo and screen-replay attacks.
  - Its blogs describe forensic morph cues, such as ink layering under oblique light.
  - Its Face SDK is claimed to strengthen resistance to morphing.
  - Sources: [Regula blog: ID photo morphing](https://regulaforensics.com/blog/id-photo-morphing/); [Regula blog: facial morphing](https://regulaforensics.com/blog/facial-morphing/)
- Regula's own article notes that in one tested scenario, specialised human training did not improve accuracy: humans performed at chance at spotting morphs. Use this to argue that **officers need machine support**. — [Regula blog](https://regulaforensics.com/blog/facial-morphing/)
- Older academic tests showed commercial face SDKs (Neurotechnology VeriLook, Luxand, FaceVACS) are vulnerable to morphs, and that blind detection on re-digitised passport images had error rates too high to rely on. — [Raghavendra/Ferrara et al. IEEE TIFS 2021 (Unibo)](https://cris.unibo.it/retrieve/handle/11585/797404/2bc4834c-bcd3-4e1d-8d26-0617762ca86c/Morphing_Attack_Detection-Database_Evaluation_Platform_and_Benchmarking.pdf)

**Pricing and sales model**
- **Regula** document readers, US-only list prices:
  - 7024M.111: $1,850. Full-page reader, multi-illumination, aimed at border control.
  - 7034M.111: $1,900. Adds RFID chip reading.
  - Both belong to the 70X4M family.
  - Sources: [Regula shop 7024M](https://regulaforensics.com/shop/id-passport-readers/document-readers-7024m/); [Regula shop 7034M](https://regulaforensics.com/shop/id-passport-readers/document-readers-7034m/); [70X4M page](https://regulaforensics.com/products/devices/desktop-document-readers/70x4m/)
- **Neurotechnology** list prices:
  - MegaMatcher 13.1 Standard SDK: €2,590. Extended SDK: €4,990. Both one-off.
  - Enterprise licences are priced by deployment size and user count, by quote.
  - A 30-day trial is available.
  - Sources: [Neurotechnology prices](https://neurotechnology.com/prices-megamatcher.html); [SourceForge](https://www.sourceforge.net/software/product/MegaMatcher-SDK)
- Full border-management systems in Africa are sold as government contracts, often through a local partner. One example: Gemalto (now Thales) with local partner SCINTL won Uganda's biometric border management system, with eKiosks at Entebbe; the value was not disclosed. — [Biometric Update, 2019](https://www.biometricupdate.com/201901/gemalto-wins-contract-for-biometric-border-management-system-in-uganda)
- Vision-Box (an Amadeus company) deploys e-gates at scale, for example in Indonesia, Bahrain and Qatar. — [Amadeus press release](https://amadeus.com/en/newsroom/press-releases/nationwide-biometric-rollout-vision-box-set-transform-indonesias-busiest-airports); [Biometric Update](https://www.biometricupdate.com/201409/vision-box-deploys-egates-at-hamad-airport)

**Systems already in place in Ethiopia**
- **IOM's MIDAS** is the system documented at Ethiopian borders.
  - MIDAS Phase II with ICS runs from 15 Oct 2025 to 30 Sep 2027 and expands infrastructure and capacity.
  - MIDAS captures biographic and biometric data at land, sea and air posts.
  - Reported features include forged-document detection and watch-list checks.
  - Sources: [ENA: MIDAS](https://www.ena.et/web/eng/w/eng_7852312); [ENA: IOM hails MIDAS upgrade](https://www.ena.et/web/eng/w/eng_7876125); [allAfrica](https://allafrica.com/stories/202512090039.html)
- **PISCES (US)** in Ethiopia was NOT verified. I found no source naming PISCES for Ethiopia, so treat it as **[UNVERIFIED]** and do not cite it in the pitch.
- An ICS Director-General was reported as saying the border control systems were "over two decades old" with several flaws. The article is undated in the search results. — [The Reporter](https://www.thereporterethiopia.com/39830/)
- Bole airport: SITA supplied self-service check-in and bag-drop (2021), and Honeywell supplied terminal building systems. I found **no source naming a Bole e-gate or immigration biometric vendor**. — [ID Tech Wire](https://idtechwire.com/ethiopias-bole-airport-installs-sita-self-service-tech-072804); [AviationPros](https://www.aviationpros.com/airport-business/airport-infrastructure-operations/press-release/12437897/honeywell-honeywells-smart-technologies-to-enhance-experience-and-operations-at-addias-ababa-bole-international-airport)

### Inferences
- **Gaps that leave room for a local startup:**
  1. **Data and model residency.** The brief and PDPP Art. 22 effectively exclude cloud-hosted foreign MAD and document-liveness APIs.
  2. **Offline operation at land posts** with weak or intermittent links.
  3. **Integration glue with MIDAS and ICS workflows.** Incumbents sell boxes. ICS needs something that drops into an existing counter workflow and its audit trail.
  4. **Amharic, and possibly Afaan Oromo and Somali, officer UI and training.**
  5. **Local evaluation on Ethiopian specimens and faces.** Vendors publish NIST results, not results on Ethiopian specimens.
  6. **Cost.** A $250–2,000 hardware kit per counter, against tender-scale systems.
  7. **Fast iteration and on-site support.**
- **Positioning.** Present the product as complementary to MIDAS and to TOPPAN's own document and PKI stack, not as a replacement. Call it "a MAD and photo-integrity module that plugs into the existing counter". Threatening the incumbent system or ICS's donors (IOM, EU/Germany) is a losing pitch.
- **Build versus buy.** Credibly offer both:
  - Option A: open-source baseline. JMRTD for the chip, an open face embedding, and a D-MAD model trained on synthetic morphs.
  - Option B: wrap a licensed SDK, for example Neurotechnology at about €2.6k, with explicit on-prem licensing.
  - This hedges technical risk and shows the judges commercial realism.
- TOPPAN Security is itself a global secure-document and ID company, so it may have its own MAD partners. **[UNVERIFIED]** whether TOPPAN group sells MAD. The startup's value to TOPPAN may be an **Ethiopia-localised product it can white-label to ICS**. KAMA explicitly lists white-labelling and licensing as commercialisation models ([KAMA How It Works](https://kama.et/HowItWorks.html)).

### Gaps
- No public pricing was found for MAD-specific SDKs (secunet, Mobai, ID R&D, IDEMIA, Thales, Veridos, Innovatrics, Paravision, BioID, Dermalog). All are quote-based.
- I could not confirm which vendors ship a commercial D-MAD product today, as opposed to research.
- Not verified: the vendor of Ethiopia's current border-control software beyond MIDAS, any e-gates at Bole, and whether TOPPAN supplied ICS readers or inspection systems.
- Access-IS / HID reader prices were not found.

---

## 2. Ethiopian regulatory and infrastructure context

### Takeaway
The main constraints are threefold.
- **PDPP 1321/2024** classes facial images and biometrics as sensitive data. It requires explicit consent, ECA registration, 72-hour breach notice, and **domestic storage** (Art. 22).
- **INSA's critical-infrastructure cybersecurity regime** points toward audit and certification before go-live, though its enactment status is contested.
- **The infrastructure gap between Bole and the land posts.**

Ethiopia's ICAO PKD membership (Nov 2024) makes chip Passive Authentication feasible. Fayda (about 50M registered) is technically a possible third reference for Ethiopian nationals only, but access is gated, and border use raises purpose-limitation issues. Keep it out of the pilot and present it as a roadmap item.

### Cited Findings
**PDPP 1321/2024**
- Adopted 4 Apr 2024, in force 24 Jul 2024. Some sources mis-cite it as 1324/2024. — [Digital Policy Alert](https://digitalpolicyalert.org/event/24916-implemented-personal-data-protection-proclamation-proclamation-no-13212024-including-data-transfer-regulation); [DLA Piper](https://www.dlapiperdataprotection.com/?c=ET&t=law)
- Definitions:
  - Art. 2(5): sensitive data includes genetic or biometric data.
  - Biometric data includes fingerprints, **facial photographs** and iris scans.
  - Source: [CIPIT/Strathmore](https://cipit.strathmore.edu/?p=4868)
- Obligations, as summarised by CIPIT:
  - Consent must be free, informed, specific and clear (Art. 8).
  - Data collected in Ethiopia must be stored domestically (Art. 22).
  - Cross-border transfer is allowed where the receiving country has adequate protection or with explicit consent (Art. 20).
  - Breach notice to the ECA and data subjects within 72 hours (Arts. 43–44).
  - Controllers and processors register with the **Ethiopian Communications Authority (ECA)**, the supervisory authority.
  - Source: [CIPIT/Strathmore](https://cipit.strathmore.edu/?p=4868)
- The PDPP applies to controllers and processors established in Ethiopia, wherever the processing physically takes place. — [Mondaq compliance guide](https://webiis08.mondaq.com/privacy-protection/1766200/ethiopian-personal-data-protection-law-proclamation-13212024-business-compliance-guide)
- National-security and law-enforcement exemptions, which matter for border use, were not covered in the summaries retrieved. Check the gazette text.

**INSA**
- INSA publicises a Critical Infrastructure Cybersecurity Proclamation whose obligations include cybersecurity audit certification. — [INSA blog](https://insa.gov.et/blog/Critical-Infrastructure-Cybersecurity-Proclamation-Marks-a-Major-Step-Toward-Safeguarding-Ethiopia%27s-Digital-Sovereignty-%E2%80%93-INSA-Director-General-Tigist-Hamid)
- A news explainer says the law sets 18 obligations, including certification and vetting software before it goes live. — [Kana TV](https://kanatelevision.com/news/ethiopia-s-new-cybersecurity-law-what-banks-hospitals-and-power-companies-now-have-to-do/)
- An earlier Reporter piece called it a draft, so the status is **conflicting**. — [The Reporter](https://www.thereporterethiopia.com/50524/)
- INSA's audit division publishes web-application and network security testing requirement documents. INSA also lists a "Secure Software Development and Management Standard" (not opened). — [INSA Web App Security Testing Requirements](https://cyberaudit.insa.gov.et/guidelines/Web_Application_Security_Testing_Requirements_Document_4_5.pdf); [INSA documents](https://insa.gov.et/web/en/documents)
- INSA restricts certain IT products unless they have INSA certification and approval. — [Addis Fortune](https://addisfortune.news/insa-restricts-certain-it-products-over-national-security-concerns)

**PKI and PKD**
- Ethiopia was the ICAO PKD's 100th participant, dated 01/11/2024. — [ICAO PKD participants](https://www.icao.int/icao-pkd-participants); [ICAO newsroom](https://icao.int/Newsroom/Pages/International-air-transport-community-calls-for-accelerated-progress-on-facilitation.aspx)
- INSA says Ethiopia's e-passport CSCA was added to the PKD, backed by a national PKI data centre set up in 2024. — [INSA blog](https://www.insa.gov.et/blog/Ethiopian-e-Passport-Security-Gains-Global-Recognition)

**Fayda (NIDP)**
- Fayda offers authentication APIs to registered relying parties (VeriFayda 2.0 and eSignet), including face and fingerprint modes. — [id.gov.et API](https://id.gov.et/api); [ID Tech Wire](https://idtechwire.com/?p=77848)
- Didit says there is **no public consumer API** for third-party integrators. — [Didit](https://didit.me/de/solutions/countries/ethiopia/)
- Fayda had about 50M users and was spun into a state-owned company (FaydaVerse) on 4 Aug 2026. The earlier target was 90M by 2027. — [Biometric Update, Aug 2026](https://www.biometricupdate.com/202608/faydaverse-officially-enters-africas-dpi-market); [ID Tech Wire](https://www.idtechwire.com/ethiopia-launches-fayda-digital-id-system-to-cover-90-million-citizens-by-2027/)
- Fayda is being extended to refugees. — [Biometric Update, Jul 2026](https://www.biometricupdate.com/202607/fayda-digital-id-critical-for-ethiopias-five-year-refugee-inclusion-strategy)
- Under Digital ID Proclamation 1284/2023, registration requires consent (Art. 17(1)), and data sharing across agencies is governed by Art. 17(2). — [CIPIT](https://cipit.strathmore.edu/?p=4868)

**Border posts and connectivity**
- **Moyale** became a one-stop border post (OSBP) in June 2021, with UK/TradeMark Africa funding for IBM systems ($1.65M).
  - TradeMark Africa reported interconnectivity "completed".
  - A Kenyan government statement listed Moyale fibre as still being completed, so the two accounts conflict.
  - The EU donated about KSh207M of connectivity equipment in 2024.
  - Sources: [TradeMark Africa](https://trademarkafrica.com/news/kenya-ethiopia-one-stop-border-post-at-moyale-opens); [The Star, Oct 2024](https://the-star.co.ke/news/2024-10-08-eu-donates-sh207-million-equipment-for-moyale-border-upgrade-1)
  - Note: these facts are largely about the Kenyan side.
- **Galafi:** state presence is described as mainly tax collection and transit monitoring. — via [IOM-related search results](https://www.iom.int/news/immigration-and-border-management-controls-enhanced-ethiopia-german-government-funding) **[UNVERIFIED attribution]**
- **Metema and Togochale (Tog Wochale)** are IOM flow-monitoring points (Sudan and Somaliland/Somalia borders). Metema saw heavy flows during the Sudan crisis, including "over 1,000 daily arrivals". — [ReliefWeb DTM Dec 2024](https://reliefweb.int/report/ethiopia/flow-monitoring-registry-dashboard-dtm-ethiopia-december-2024); [IOM](https://www.iom.int/news/over-1000-daily-arrivals-sudan-ethiopia-iom-data)
- A third entry point on the Ethiopia–Djibouti border was established with EU/Germany BMM support. — [EU Trust Fund](https://trust-fund-for-africa.europa.eu/news/eu-and-germany-support-establishment-third-point-entry-ethiopia-djibouti-border-through-bmm-2020-09-21_en)
- Kenya's Malaba border post went solar to cut power costs (2026). This suggests regional posts treat power as a live constraint. — [allAfrica](https://allafrica.com/stories/202604280108.html)
- Scale: ICS targeted 4M passport issuances in the fiscal year. — [allAfrica, Jul 2025](https://allafrica.com/stories/202507180551.html)
- In June 2026 the NISS chief called modernising border and airport security key to national interests. — [allAfrica, Jun 2026](https://allafrica.com/stories/202606290102.html)

### Inferences
- **Architecture implications**
  - Run all inference on-device or on an on-prem edge box. Store nothing biometric beyond what the audit trail needs.
  - Keep audit logs as hashes, decisions and scores, not images, unless ICS policy requires otherwise.
  - Host any central dashboard in an Ethiopian data centre, for example an INSA-approved or government DC.
  - Name a data-protection lead and draft a DPIA-style document even though the PDPP summaries do not explicitly require one. It signals maturity.
- **Legal role.** In a pilot, ICS or TOPPAN is the controller and the startup is the processor. The KAMA brief's specimen-only rule avoids most PDPP exposure during the pilot. Say this explicitly: "Zero real traveller data during the pilot; PDPP-ready design for production."
- **Plan for INSA review.** Budget for a security audit before any production deployment, and show threat-model, SBOM and secure-SDLC artefacts in the pitch.
- **Fayda.** Position it as an optional phase-3 "third reference" for Ethiopian nationals only, and only via an authorised relying-party arrangement with a legal basis from ICS. Foreign travellers and older passports are out of scope. Do not make Fayda a dependency of the pilot.
- **Passport mix.** Many travellers will still carry older Ethiopian passports without a usable chip, and foreign passports vary. The solution must degrade gracefully:
  - With a chip: Passive Authentication, printed-versus-chip comparison, D-MAD against the live face.
  - Without a chip: S-MAD on the printed photo, document forensics (UV/IR from a Regula-class reader), and printed-photo versus live-face comparison.
- **Bole versus land posts**
  - Bole: grid power with UPS, LAN, high throughput, desktop reader. Target under 5 s added time.
  - Land posts: intermittent power and connectivity, lower volume, mobile or tablet kit with a battery and store-and-forward sync of logs.
  - Pitch both, but pilot where TOPPAN and ICS can host: likely the TOPPAN lab plus one Bole counter or a test lane.

### Gaps
- The exact PDPP text on national-security exemptions, DPIA and penalties was not retrieved.
- Whether the INSA critical-infrastructure proclamation has been enacted, and whether ICS systems are designated critical infrastructure.
- No reliable data was found on power or connectivity at the Ethiopian side of Moyale, Metema, Togochale or Galafi.
- Not confirmed: which posts currently run MIDAS, and whether MIDAS exposes integration APIs.
- Whether older non-chip Ethiopian passports remain valid in 2026, and their share of travellers.

---

## 3. Hardware options, costs and architecture for the pilot

### Takeaway
A credible pilot kit costs **under about $3,000 per lane**:
- an NFC Android phone or tablet (chip read plus live capture), or
- a full-page reader (Regula 7034M, about $1,900, adds RFID) plus a webcam, and
- optionally a Jetson Orin Nano Super edge box (about $249 list).

Use offline-first, on-prem inference. A latency budget of **≤5 s added at the counter** is realistic: chip read about 2–5 s **[UNVERIFIED typical]**, face and MAD inference under 1 s on edge GPU **[UNVERIFIED; benchmark it]**.

### Cited Findings
- Regula 7034M.111: $1,900, full-page reader with RFID. 7024M.111: $1,850, without RFID. US prices. — [Regula 7034M](https://regulaforensics.com/shop/id-passport-readers/document-readers-7034m/); [Regula 7024M](https://regulaforensics.com/shop/id-passport-readers/document-readers-7024m/)
- The 70X4M captures images under multiple illuminations, reads RFID chips, and has no moving parts. — [Regula 70X4M](https://regulaforensics.com/products/devices/desktop-document-readers/70x4m/)
- NVIDIA Jetson Orin Nano Super Developer Kit: $249 list at launch, down from $499. Some retailers warn of tariff-related price changes and stock limits. — [NVIDIA blog](https://blogs.nvidia.com/?p=76556); [SparkFun](https://www.sparkfun.com/nvidia-jetson-orin-nano-developer-kit.html)
- **JMRTD** is an open-source (LGPL) Java implementation of ICAO MRTD standards and has been ported to Android. — [JMRTD](https://jmrtd.org/about.shtml)
- Android reference app: tananaev/passport-reader. — [GitHub](https://www.github.com/tananaev/passport-reader)
- A blog proof of concept notes that DG1 is read by default, that SpongyCastle is needed on Android, and that the DG2 photo needs extra handling. — [Bozho blog](https://techblog.bozho.net/how-to-read-your-passport-with-android/)
- iOS equivalent: NFCPassportReader supports DG2 and Passive Authentication. — [GitHub](https://www.GitHub.com/AndyQ/NFCPassportReader)
- Passive Authentication needs CSCA certificates, which in practice come from the ICAO PKD master list. Ethiopia's CSCA is in the PKD. — [JMRTD](https://jmrtd.org/about.shtml); [INSA](https://www.insa.gov.et/blog/Ethiopian-e-Passport-Security-Gains-Global-Recognition)

### Inferences
**Recommended pilot configurations**
1. **"Lane kit" for Bole**
   - Hardware: Regula 7034M-class reader (about $1,900) for data-page images under white, UV and IR light plus chip read; a 1080p webcam with controlled lighting; a counter PC or Jetson (about $249).
   - Software: Passive Authentication, printed-versus-chip comparison, D-MAD of chip against live face, S-MAD on the printed image, forensic UV/IR checks.
2. **"Mobile kit" for land posts**
   - Hardware: a mid-range NFC Android phone or rugged tablet (**[UNVERIFIED] about $200–600**), a power bank or solar pack, and a simple light ring.
   - Software: JMRTD chip read, MRZ OCR for BAC/PACE keys, live capture, on-device quantised models (TFLite/ONNX), and store-and-forward logs.
3. **Bring the reader TOPPAN already has.** Ask whether ICS or TOPPAN already owns readers, which would cut costs.

**Architecture**
- Edge inference only. Locally signed, append-only audit logs. Periodic encrypted sync to an Ethiopian server.
- No outbound internet dependency. The CSCA master list is updated offline by USB or a scheduled sync.
- Model updates are signed and versioned.

**Latency targets to publish**
- p50 of 3 s and p95 of 6 s added per document, measured from document placement to verdict on screen.
- Report chip-read failure rate separately, because NFC reads on phones vary.

**Print-and-scan domain gap.** The data-page photo is a print (laser-engraved or printed, depending on the passport) that is then re-captured. MAD models trained on digital morphs degrade on re-digitised images ([Unibo/TIFS](https://cris.unibo.it/retrieve/handle/11585/797404/2bc4834c-bcd3-4e1d-8d26-0617762ca86c/Morphing_Attack_Detection-Database_Evaluation_Platform_and_Benchmarking.pdf)). Plan to re-capture TOPPAN specimens on the actual pilot hardware to build a test set.

### Gaps
- Access-IS / HID ATOM reader prices were not found.
- Ethiopian import duties, availability and INSA restrictions on specific hardware (for example, whether Jetson or certain phones need approval) were not checked.
- No measured chip-read times or edge inference benchmarks were found for this use case. The applicant should measure their own.

---

## 4. Pilot design and KPIs that impress a corporate sponsor

### Takeaway
Report TOPPAN's three KPIs exactly, mapped to standard biometric metrics:
- altered specimens caught → **MACER / APCER-style attack miss rate**
- false alarms on genuine documents → **BPCER**
- seconds per check → **p50 and p95 latency**

Add face-verification **FNMR at a fixed FMR**, officer usability (SUS score, override rate), and a complete explainable audit log. Pre-register thresholds and split the test sets by **attack type, including unseen morph generators**, because that is where NIST shows S-MAD collapses.

### Cited Findings
- TOPPAN pilot KPIs: seconds per document check; altered specimens caught; false alarms on genuine documents. — [KAMA TOPPAN page](https://apply.kama.et/enterprises/toppan-security-ethiopia)
- The sibling challenge's KPIs show what TOPPAN values: seconds per traveller against baseline, the share of indicators an officer can explain, and the logged officer override rate. — [KAMA TOPPAN page](https://apply.kama.et/enterprises/toppan-security-ethiopia)
- NIST reports S-MAD at about 100% detection with 1% false detection when the morphing tool is known. The TOPPAN brief cites under 40% for unknown tools and 72–90% for D-MAD against a trusted photo. — [NIST news](https://www.nist.gov/news-events/news/2025/08/nist-guidelines-can-help-organizations-detect-face-photo-morphs-deter); [KAMA TOPPAN page](https://apply.kama.et/enterprises/toppan-security-ethiopia)
- NIST IR 8584 covers steps for investigators after a flag, which supports human-in-the-loop secondary inspection. — [Biometric Update](https://www.biometricupdate.com/202508/new-nist-guidelines-look-at-face-morph-attacks-and-how-to-stop-them)
- iMARS built a MAD training programme for border guards. When a morph warning appears, officers "take action", meaning secondary inspection. — [CORDIS](https://cordis.europa.eu/article/id/457716-combating-identity-fraud-at-europe-s-borders)
- Pilot-to-contract advice from practitioners:
  - Agree KPIs and internal alignment before the pilot to avoid the "pilot trap".
  - Have more than one internal sponsor.
  - Get embedded in daily use before the pilot ends.
  - Pre-agree the path from pilot to paid contract.
  - Document background IP.
  - Sources: [Mondaq](https://www.mondaq.com/france/contracts-and-commercial-law/1676172/how-to-scale-corporate-startup-collaboration-from-pilots-to-partnerships); [TechCrunch](https://techcrunch.com/2023/10/09/the-psychology-behind-startup-dealmaking-pitching-your-pilot-to-an-industry-goliath); [BuiltIn](https://builtin.com/articles/innovation-collaboration-startups)

### Inferences
**Pilot structure (12 weeks, Mar–May 2027 per the KAMA timeline)**
- **Weeks 1–3: lab baseline.**
  - Ingest TOPPAN specimens.
  - Re-capture them on the pilot hardware.
  - Generate synthetic attacks across at least 5 morph families (landmark, GAN, diffusion) plus photo-swap and print-overlay attacks.
  - Freeze held-out test sets, including at least one morph generator never seen in training.
- **Weeks 4–6: integration.**
  - Build the officer UI in Amharic and English.
  - Build the audit log.
  - Run a usability test with 5–10 officers or TOPPAN specialists.
- **Weeks 7–10: live or simulated lane trial.** Officers process specimen documents mixed into realistic queue conditions, timed against a manual baseline.
- **Weeks 11–12: report.**
  - Pre-registered metrics with 95% confidence intervals.
  - A failure-case gallery.
  - Cost per lane.
  - Rollout plan.

**KPI table to put in the application**

| TOPPAN KPI | Technical metric | Suggested target **[proposal, not sourced]** |
| --- | --- | --- |
| Altered specimens caught | Attack detection rate (1 − MACER/APCER), per attack type | Photo swap/alteration: ≥99% (chip-anchored). D-MAD morph: ≥85% at 1% BPCER. S-MAD unseen generator: report honestly. |
| False alarms on genuine docs | BPCER | ≤1–2% (each false alarm costs a secondary inspection) |
| Seconds per check | p50 / p95 end-to-end latency | p50 ≤3 s, p95 ≤6 s added. Total check under the manual baseline. |
| (add) Face verification | FNMR @ FMR 0.1%, by skin-tone band | Report by Monk or Fitzpatrick band |
| (add) Officer usability | SUS score, override rate, time to decision | SUS ≥75. Every override logged with a reason. |
| (add) Robustness | Chip-read failure rate, capture failure rate | Report |

**Explainability for officers**
- Show the three images side by side: printed, chip and live.
- Show a traffic-light per check: PA signature, printed versus chip, chip versus live, morph score.
- Show heatmaps or artefact overlays where the model localises them, for example around eyes and nose bridge, which are typical morph regions **[UNVERIFIED]**.
- Use plain-language reason codes in Amharic.
- **Never auto-reject.** The system recommends "refer to secondary" and the officer decides and logs the decision.

**Audit log contents**
- Timestamp, device ID, model version, scores, thresholds, officer decision and reason.
- The log is hash-chained, which gives TOPPAN "append-only" assurance.
- Image-free by default.

**Convertibility.** Close the pilot with a priced proposal, for example a per-lane annual licence plus support, and a white-label option for TOPPAN to resell to ICS.

### Gaps
- NIST IR 8584's exact recommended operating points and post-flag procedures could not be extracted. The PDF text was unreadable to the fetch tool, so read it directly.
- The exact ISO/IEC naming for morph metrics (MACER/BPCER; ISO/IEC 20059) is **[UNVERIFIED]**. Confirm before using it in the application.
- No public baseline was found for current manual inspection time at Ethiopian counters.

---

## 5. What wins corporate open-innovation and challenge applications, and what KAMA evaluates

### Takeaway
KAMA publishes **no scoring rubric**.
- The process: application review, then a timed psychometric or team assessment within 48 hours, then the Selection Committee.
- Implicit criteria: direct fit to the brief, demonstrated business value to the enterprise, team commitment (20 h/week, plus a full-time founder for the 12-week pilot), an Ethiopian citizen on the team, and a credible plan for the first four weeks.

Win by mirroring the brief's language and KPIs, showing a working demo on synthetic or specimen data, proving the core works elsewhere, and presenting a concrete pilot-to-commercialisation path that KAMA's IP models support.

### Cited Findings
**About KAMA**
- KAMA is run by EIH with ALX Ethiopia.
  - Eight SOEs and 21 challenges.
  - Round 1 closes **7 Jan 2027**.
  - Stages: 4-week immersion in Addis, then a 12-week pilot, then 3 months of commercialisation.
  - No fee and no equity taken by KAMA.
  - Introductions to EIH, corporate venture arms, VCs and ESX.
  - Source: [KAMA portal](https://apply.kama.et/)
- About $10M of EIH equity investment is available across the programme. — [Ethiopian Business Review](https://ethiopianbusinessreview.net/eih-to-invest-10-million-in-startups-that-solve-problems-at-state-enterprises/); [Launch Base Africa (not fetchable; search snippet)](https://launchbaseafrica.com/2026/11/26/ethiopia-kama/)
- Eligibility:
  - Age 18 or over.
  - Ethiopian citizen or legal resident, with at least one Ethiopian citizen on the team. Startups registered abroad need an Ethiopian co-founder.
  - Registered startups must be under 5 years old and operating in Ethiopia.
  - One application per team.
  - Up to 3 members attend immersion, with at least one at 20 h/week.
  - One founder full-time for the 12-week pilot.
  - Source: [KAMA portal](https://apply.kama.et/)
- Application components:
  - registration
  - team profile
  - idea or startup profile, including traction
  - track (1A here)
  - **Venture Blueprint** (problem, solution, business model, target market, first-4-weeks plan)
  - optional demo, deck or video
  - timed **psychometric assessment**, which cannot be retaken
  - submission is final, with no edits after submit
  - Source: [KAMA portal](https://apply.kama.et/)
- The TOPPAN page says applicants answer Venture Blueprint S1–S7 and a first-four-weeks plan P1–P4, should point to evidence, and must complete the team assessment within 48 h. A sibling brief notes that no measured precedent exists, so applicants "must show where their approach or its core has worked". — [KAMA TOPPAN page](https://apply.kama.et/enterprises/toppan-security-ethiopia)
- KAMA timeline:
  - Cohort selection: Dec 2026
  - Immersion: Jan 2027
  - Pilot readiness assessment: Feb 2027
  - Pilot: Mar–May 2027
  - Commercial readiness: May 2027
  - Commercialisation: Jun–Aug 2027
  - Demo Day: Sep 2027
  - Source: [KAMA How It Works](https://kama.et/HowItWorks.html)
- Commercialisation and IP models are co-branding (each side keeps pre-existing IP), licensing, technology sharing, and white-labelling. Investment routes are CVC, EIH direct, the KAMA Fund, and ESX crowdfunding. — [KAMA How It Works](https://kama.et/HowItWorks.html)
- Comparable corporate challenge: ABB's Startup Challenge offers a 6-month collaboration with startup-friendly IP terms and a customer-site pilot. — [ABB](https://www.abb.com/global/en/company/ventures/abb-startup-challenge-2026)

### Inferences
**Application playbook**
1. **Title and one-liner that echo the brief.** For example: "PhotoTrust ET: real-time printed-chip-live photo integrity check for Ethiopian border counters; officer decides."
2. **Venture Blueprint problem section.** Quote the brief's NIST numbers. Explain why S-MAD alone fails and why chip-anchored D-MAD plus PA is the right architecture now that Ethiopia is in the PKD.
3. **Solution section.** Show the 3-check diagram, the offline and on-prem design, the specimen-only pilot, and "data and models never leave Ethiopia".
4. **Evidence.** Include a 2–3 minute demo video:
   - reading a specimen or own e-passport chip with JMRTD on Android
   - running PA
   - comparing chip and live faces
   - flagging a synthetic morph made with open tools, with a heatmap and an Amharic reason code
   - Add benchmark numbers on public synthetic datasets (SYN-MAD 2022, SMDD, SynMorph), including an unseen-generator split.
5. **Business model.**
   - Per-lane annual licence plus hardware at cost.
   - A white-label or licence route through TOPPAN, which already supplies ICS.
   - Regional export, since TOPPAN Ethiopia positions itself as Africa's first high-tech secure-document facility.
6. **Team.**
   - ML or computer-vision lead with face or MAD experience.
   - Mobile or embedded engineer with NFC/ICAO 9303 experience.
   - Product or ops lead with government, security or legal (PDPP) experience.
   - Name an advisor from document security or border management if possible.
   - The Ethiopian-citizen and full-time-founder conditions must be explicit.
7. **First 4 weeks (P1–P4).**
   - Week 1: shadow TOPPAN specialists and map the counter workflow.
   - Week 2: ingest specimens and re-capture them on hardware.
   - Week 3: freeze the evaluation protocol and KPIs with TOPPAN.
   - Week 4: integrated prototype and usability walk-through.
8. **Ethics and bias statement.** See section 6.
9. **Prepare for the psychometric test.** It is individual, timed and one-shot, so take it rested, within 48 h.

**Mistakes to avoid**
- Claiming "99% morph detection" without saying how it was measured.
- Proposing emotion or lie detection, which is explicitly banned in the sibling brief.
- Relying on cloud APIs.
- Pitching a full border-management-system replacement.
- Applying to two TOPPAN challenges.
- Requiring real traveller data.

### Gaps
- No public scoring weights, Selection Committee composition or past-winner examples exist, because this is Round 1.
- The KAMA programme agreement (IP and pilot terms) was not retrieved.
- The Launch Base Africa article could not be fetched (DNS failure). Only the search snippet was used.

---

## 6. Ethics, bias and legal test-data generation

### Takeaway
NIST shows that less accurate face algorithms have **higher false-match rates for West and East African faces**, sometimes by 10–100×, while the most accurate algorithms show near-undetectable differentials. Algorithm choice and per-group measurement are therefore mandatory. For test data, follow the brief: TOPPAN specimens plus **synthetic morphs** generated with open landmark, GAN and diffusion tools. Measure by **skin-tone scale, not race labels**, and treat any local consented data collection as PDPP sensitive-data processing.

### Cited Findings
- NISTIR 8280 (2019): on application-quality photos, false positive rates were highest for West and East African and East Asian people and lowest for Eastern Europeans.
  - Differentials often ranged from 10× to beyond 100× for some algorithms.
  - The most accurate algorithms showed "undetectable" false positive differentials in some tests.
  - Sources: [NISTIR 8280](https://nvlpubs.nist.gov/nistpubs/ir/2019/NIST.IR.8280.pdf); [ASIS summary](https://www.asisonline.org/security-management-magazine/articles/2020/05/facial-recognition-error-rates-vary-by-demographic/)
- TOPPAN's sibling challenge says capture conditions (camera, lighting, pose) matter as much as software. It requires consented or synthetic Ethiopian portrait sets and skin-tone scales, never race labels. — [KAMA TOPPAN page](https://apply.kama.et/enterprises/toppan-security-ethiopia)
- The PDPP treats facial photographs as sensitive biometric data and requires specific, informed, active consent (Art. 8). Minors need guardian consent (Art. 11). Data is stored domestically (Art. 22). — [CIPIT](https://cipit.strathmore.edu/?p=4868)
- Synthetic and open morph resources:
  - **SYN-MAD 2022** benchmark: built on FRLL, with landmark-based morphs plus MIPGAN-I/II, and a GitHub repository. — [arXiv 2208.07337](https://arxiv.org/pdf/2208.07337)
  - **MorDIFF**: diffusion-autoencoder morphs, 1,000 attack images on SYN-MAD pairs. Release not confirmed. — [arXiv 2302.01843](https://arxiv.org/pdf/2302.01843)
  - **SMDD**: StyleGAN2-ADA synthetic faces, about 25k bona fide and 15k morphs. — [SynMorph paper](https://arxiv.org/html/2409.05595v2)
  - **SynMorph**: 2,450 synthetic identities and over 100k morphs, with mated samples for S-MAD and D-MAD. — [arXiv 2409.05595](https://arxiv.org/html/2409.05595v2)
  - **StableMorph** (NTNU, Stable Diffusion-based): releases morph datasets for FRLL. — [arXiv 2511.08090](https://arxiv.org/html/2511.08090v1)
  - **Fast-DiM**: fast diffusion morphs. — [arXiv 2310.09484](https://arxiv.org/pdf/2310.09484)
- iMARS produced a societal-acceptability report alongside its technical work. — [CORDIS results](https://cordis.europa.eu/project/id/883356/results)

### Inferences
**Bias plan for the application**
1. Choose base face-matching models with strong NIST FRTE results and low demographic differentials, or report that you tested this.
2. Measure FNMR, FMR, APCER and BPCER **by Monk Skin Tone or Fitzpatrick band**. Compare the TOPPAN specimen sets with synthetic darker-skin-tone sets.
3. Tune capture: lighting and exposure for darker skin tones, ICAO portrait quality checks before matching.
4. Report the gap before and after tuning. This also hooks into TOPPAN's skin-tone challenge as a future add-on, without applying to it.

**Synthetic data pipeline**
- Generate synthetic Ethiopian-looking identities with StyleGAN or diffusion **[ethics: no scraping of real Ethiopians' photos]**.
- Morph them with several families:
  - landmark-based: OpenCV/dlib Delaunay, FaceMorpher **[tool not separately verified]**
  - GAN: MIPGAN-style
  - diffusion: MorDIFF, StableMorph-style
- Print-and-scan or re-capture the morphs on TOPPAN specimen stock or a printer, if TOPPAN allows.
- Keep at least one generator family entirely held out for evaluation.

**Synthetic data caveats**
- GAN and diffusion faces may under-represent East African phenotypes. Validate realism with TOPPAN specialists.
- Treat generator licences carefully. Some, such as FFHQ-derived assets, carry non-commercial terms **[UNVERIFIED per asset]**.

**If real local faces are needed later**
- Recruit adults only, with written Amharic and English consent forms naming purpose, retention and withdrawal.
- Store data on Ethiopian infrastructure, register with the ECA as needed, and keep the 72-hour breach process.
- Obtain ethics review, for example from a university IRB such as AAU **[UNVERIFIED process]**.
- Prefer TOPPAN and ICS as controller.

**Ethics statement points**
- Human-in-the-loop with no automated refusal.
- No emotion, lie or ethnicity inference.
- Image-free audit logs.
- Published per-skin-tone performance.
- A process for officer override and traveller redress.
- No re-use of pilot data for training without consent.
- Dual-use awareness: morph generators are kept internal and never released.

### Gaps
- No NIST or independent data was found specifically on **Ethiopian** faces, or on MAD performance by skin tone.
- No Ethiopian guidance was found on ethics review for biometric research data, nor on synthetic data under the PDPP.
- The FaceMorpher and OpenCV morph tools were not individually verified for licence or maintenance status.
