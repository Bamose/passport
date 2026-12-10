# Competitor products and gaps: passport photo verification at borders (MAD, portrait substitution, printed vs chip vs live, chip-reading document authentication)

Scope note: researched 2026-11-29 with about 25 search/fetch calls. Primary sources (NIST slides and NISTIR 8584, vendor pages) were preferred. Many vendors on the requested list could not be verified within the call budget. Their entries are kept, clearly labelled **UNVERIFIED (prior knowledge)**, in the Gaps and Inferences sections and must be checked before being quoted in a pitch.

## 1. Which products exist, what they do, how they are deployed, who buys them, and where they fall short

### Takeaway
The market splits into four groups. (a) Algorithm vendors that sell MAD as an SDK into larger systems: secunet, IDEMIA, Vision-Box, Neurotechnology and Mobai. (b) Document-reader and forensic hardware vendors that bundle chip reading, portrait cross-checks and, more recently, morph screening: Regula, Keesing, Thales, Adaptive Recognition and Inverid. (c) eGate and border-system integrators: secunet easygate, Vision-Box, Thales and IDEMIA. (d) KYC/onboarding players: Smile ID, Onfido/Entrust and iProov. Almost all are European, Israeli or US vendors. None publish prices. Their morph detection is either differential, which needs a live capture at an eGate, or hardware-bound forensic optics. No vendor was found that combines printed, chip and live portraits into one explainable, offline, low-cost lane check tuned for East African faces.

### Cited Findings
**secunet (DE): MAD, integrated into easygate**
- secunet's MAD is **differential**: it compares a possibly morphed passport image with a trusted second image, usually the live capture. In automated border control it plugs into **easygate**, which supplies the live reference. The page mentions no SDK, no easykiosk use, no customers and no certifications. — [secunet MAD page](https://www.secunet.com/en/morphing-attack-detection-by-secunet)
- Vendor-claimed NIST FATE MORPH results on high-quality manual morphs: **94% detected at about 4% false positives** and **82% at about 1% false positives**. Flagged false positives must be checked by hand. secunet calls this "suitable for operational border-control use". — [secunet MAD page](https://www.secunet.com/en/morphing-attack-detection-by-secunet)
- NIST independently shows secunet_003 (differential) as the best algorithm on the "Manual" morph dataset: MACER 0.281 at BPCER 0.01, so it **misses about 28% of manual morphs at a 1% false-alarm rate**. — [NIST IFPC 2025 slides, Ngan](https://pages.nist.gov/ifpc/2025/presentations/28.pdf)
- NIST's change log shows secunet-003 added in July 2025 and **secunet-004 added 2026-01-09** (reported via search summary of the NIST page, which was too large to fetch directly). — [NIST FATE MORPH](https://pages.nist.gov/frvt/html/frvt_morph.html)

**IDEMIA (FR)**
- IDEMIA's PaXpress traveller/enrolment platform brochure (Sept 2025) lists **Morphing Attack Detection** and Presentation Attack Detection. It names no African customers. — [IDEMIA PaXpress brochure](https://www.idemia.com/wp-content/uploads/2025/09/paxpress-brochure-idemia-092025.pdf)
- In NIST testing, idemia_004 (single-image) is the strongest S-MAD entry shown, with MACER 0.375 at BPCER 0.01 on manual morphs. Other entries: idemia_001 diff 0.448, idemia_002 diff 0.463, idemia_003 single 0.659 and diff 0.699. — [NIST IFPC 2025 slides](https://pages.nist.gov/ifpc/2025/presentations/28.pdf)
- IDEMIA's African footprint found here is national ID/AFIS, not passport MAD: Nigeria ABIS upgrade and the Botswana multi-biometric platform (2017, as Morpho South Africa). — [IDEMIA Botswana PR](https://www.idemia.com/press-release/government-botswana-selects-morpho-south-africa-provide-single-multi-biometric-platform-all-identification-requirements-various-government-departments-2017-05-02/)

**Vision-Box (PT, owned by Amadeus)**
- A NIST FATE MORPH participant. On manual morphs at BPCER 0.01, visionbox_000 has MACER 0.994 (single) and 0.997 (diff), so it **misses nearly all manual morphs** at that operating point. NIST also plots visionbox_000 as a face-recognition algorithm with "low error rate, high morph vulnerability". — [NIST IFPC 2025 slides](https://pages.nist.gov/ifpc/2025/presentations/28.pdf)
- Recent eGate contracts: Milan SEA airports, €6.9M for eGates and a biometric corridor trial (Dec 2025–May 2030, sole bidder, negotiated procedure). Also a Portuguese Foreign Ministry contract of about €744k for mobile biometric stations. — [IDTechWire](https://idtechwire.com/milan-airports-award-vision-box-e6-9-million-for-new-border-egates-and-a-biometric-corridor-trial/); [Biometric Update](https://www.biometricupdate.com/202503/vision-box-wins-portuguese-tender-collins-aerospace-makes-deal-with-manila-airport)
- In Africa: deployed at Tanzanian airports (Kilimanjaro, Julius Nyerere) since 2018. — [Biometric Update 2018](https://www.biometricupdate.com/201801/tanzania-airports-deploy-vision-box-technology-for-border-control)

**Thales (FR, incl. Gemalto)**
- Won the UK Home Office **Future eGates** contract: 5 years from 1 March 2025, £54.2M, covering design, build, support and maintenance. — [UK Find a Tender 011294-2025](https://www.find-tender.service.gov.uk/Notice/011294-2025)
- Thales also sells a "manual border control" solution line. Its detail was not retrieved. — [Thales catalogue](https://www.thalesgroup.com/en/solutions-catalogue/thales-gemalto-manual-border-control)

**Neurotechnology (LT) and Kempelen Institute (SK)**
- Both are listed by NIST as recent commercial FATE MORPH participants. — [NIST IFPC 2025 slides](https://pages.nist.gov/ifpc/2025/presentations/28.pdf). Their per-algorithm scores were not identifiable from the extracted slide text. The "visteam_00x" entries (MACER 0.87–0.95) belong to a participant whose identity I could not map, so this is unverified.

**Regula (LV/US): Document Reader SDK and forensic devices**
- The Document Reader SDK reads RFID chips (ISO/IEC 14443) and runs passive, active, chip and terminal authentication. Comparing VIZ portrait, chip (DG2) portrait and selfie is an **optional, on-request** feature. — [Regula Document Reader SDK](https://regulaforensics.com/products/document-reader-sdk/) (via search summary)
- Pricing is an **annual licence sized by number of document and face verifications**, quote-only. A perpetual Basic SDK licence is free with Regula's own readers. Third-party readers are priced separately. — [Regula support: SDK licensing models](https://support.regulaforensics.com/hc/en-us/articles/360036943712-Pricing-SDK-Licensing-Models)
- **Regula 4166** (June 2025) is a pen-sized optical device. Special lighting and a fixed camera angle produce a 3D surface view that shows overprinting traces, pigment clusters and paint droplets "typical of morphing". It ships with real-time MAD software and Regula Forensic Studio. No price is published. It targets border officers and forensic examiners. — [Biometric Update, Jun 2025](https://www.biometricupdate.com/202506/regula-launches-dedicated-biometric-morph-attack-detector)
- Early 2025: a handheld mobile ID scanner for border officers that can flag morphed images, plus the ForensicScope Regula 4125 (250x magnification camera at 45°). — [Biometric Update, Jan 2025](https://www.biometricupdate.com/202501/mobile-regula-id-document-scanner-launched-to-detect-face-morphing)

**Mobai (NO): NTNU / Norwegian Biometrics Lab spin-off**
- The current site lists face verification, identity proofing (remote and physical document authentication), liveness and customer-record verification. iOS, Android and React Native SDKs are offered as SaaS or on-prem. Named customers are Norwegian banks (SpareBank 1 Østlandet, Bulder, Eika), Oslo Kommune, **Keesing Technologies** and Risk Information Group. Mobai says it has been "tested on NIST" and certified by the Swiss Center for Biometrics, without detail. **The homepage does not mention morph detection or SALT.** — [mobai.bio](https://www.mobai.bio/)

**Keesing Technologies (NL)**
- AuthentiScan / document checks analyse security features in images from passport scanners or phone cameras. They cover more than 6,500 ID documents from over 200 issuers. A web API adds face match and liveness. No evidence was found that AuthentiScan reads chips. — [Keesing document verification](https://www.keesingtechnologies.com/technologies/document-verification/); [Keesing ePassport blog](https://www.keesingtechnologies.com/blog/id-documents/what-is-an-epassport/)
- Keesing is a listed Mobai customer, a likely source of face/MAD components (inference). — [mobai.bio](https://www.mobai.bio/)
- Keesing's platform covered Ethiopia's ePassport launch. — [Keesing Platform](https://platform.keesingtechnologies.com/ethiopias-new-epassport-is-domestically-designed-produced/)

**Inverid ReadID (NL, now part of Signicat)**
- Verifies ICAO 9303 ePassports and ID cards over NFC, checking chip data signatures (Passive Authentication and related checks). Can be combined with OCR and face verification. Sold as a product inside Signicat identity proofing. A May 2025 coverage document has a section on African passports, but the country list could not be retrieved. — [Inverid ReadID whitepaper](https://www.inverid.com/hubfs/Documents/Whitepapers%20and%20Reports/ReadID%20Whitepaper%20%7C%20ReadID%20documents%20summary.pdf); [Signicat ReadID](https://www.signicat.com/products/identity-proofing/readid); [UK G-Cloud listing](https://www.applytosupply.digitalmarketplace.service.gov.uk/g-cloud/services/275785064788228)

**Smile ID (Africa KYC)**
- Claims passport verification in all 54 African countries through Biometric KYC or Document Verification. Its blog describes NFC chip reading as the more secure method. — [Smile ID blog](https://usesmileid.com/blog/how-to-verify-passport-online)
- More than 300M identities verified across Africa. Connects to national ID databases in 10 countries (Mastercard feature, Oct 2025). — [Mastercard](https://www.mastercard.com/mea/en/news-and-trends/stories/2025/digital-identity-africa-smile-id.html)
- No evidence was found of a Smile ID border product or MAD capability.

**EU research pipelines (future competitors or partners)**
- **EINSTEIN** (Horizon Europe, Univ. of Reading): D-MAD fusion model against Beier-Neely, FaceMorpher, StyleGAN2 and landmark morphs. Includes ICAO headshot quality checks and a "demorphing slider" for explainability. Demo passport-renewal app at TRL 6. Funding ends late 2026. — [Biometric Update, May 2026](https://www.biometricupdate.com/202605/eu-research-projects-target-face-morph-attacks-threatening-border-identity-systems)
- **SafeTravellers** (AIT-led): S-MAD and D-MAD, including FusionMAD (CLIP-based, dual-branch). Piloted at land, sea, air and rail borders. — [same](https://www.biometricupdate.com/202605/eu-research-projects-target-face-morph-attacks-threatening-border-identity-systems)

### Inferences
- The products split along the capture point. **Issuance-time** checks are single-image MAD on a submitted photo (IDEMIA, Mobai/Keesing). **Border-time** checks are differential MAD against a live capture (secunet easygate, EINSTEIN). **Forensic** checks are optical inspection of the printed portrait (Regula 4125/4166). No vendor found explicitly sells a three-way **printed portrait vs chip DG2 vs live face** consistency check as a single verdict. Regula comes closest (VIZ vs RFID vs selfie), but that is a KYC-style optional feature, not a border-lane MAD product.
- Every major product is closed and quote-priced. Regula's model is per-verification annual licensing, which scales cost with lane throughput and works against low-budget African agencies.
- Vision-Box has an African eGate footprint (Tanzania), but its NIST MAD results are weak. That opens a credible "MAD add-on for existing gates" pitch.

### Gaps
- **UNVERIFIED (prior knowledge, not checked this session).** Verify each item before use.
  - **Veridos** (Giesecke+Devrient / Bundesdruckerei JV) sells VeriGO document verification and border solutions and has strong African issuance contracts.
  - **Dermalog** (DE) has many African ABIS and border deals.
  - **Laxton** (ex-Laxton/IN-Groupe) sells enrolment kits in Africa.
  - **SITA** sells border management (iBorders) to African states.
  - **Cognitec**, **Herta**, **Innovatrics**, **Paravision** and **ID R&D** sell face SDKs. ID R&D's IDLive Doc and Face handle document and face liveness. Innovatrics and Paravision rank highly in NIST FRTE. None confirmed with commercial MAD products.
  - **Jura** (HU) sells IPI decoders.
  - **Adaptive Recognition** (HU) sells OSMIUM passport readers.
  - **iProov** sells liveness (Genuine Presence Assurance) to border agencies.
  - **Onfido/Entrust** sells KYC document and biometric checks with NFC.
  - **Face Technologies / Toppan FaceTech** (ZA) sells enrolment and card solutions.
- No public pricing was found for any vendor's MAD or eGate product per lane.
- iBeta / ISO 30107-3 and BSI certifications per vendor were not verified. Mobai says only "Swiss Center for Biometrics" certification.
- No 2024–2026 MAD-specific startup launches were found beyond Regula devices and EU research projects. A deeper search of Biometric Update's morphing tag is needed.

## 2. NIST FATE MORPH: who submitted, and how did they rank?

### Takeaway
Commercial participants named by NIST (Apr 2025) are IDEMIA, Neurotechnology, Vision-Box, secunet and Kempelen Institute. Academic participants are NTNU, Fraunhofer HHI, Coimbra, WVU, Bologna and Hochschule Darmstadt. On the hardest "Manual" morph set at a 1% bona fide error rate, secunet_003 (differential) leads, missing 28.1% of morphs. idemia_004 is the best single-image entry, missing 37.5%. Most other entries miss 87–100%. Single-image detectors do not generalise to unseen morphing tools. Differential detection generalises better. secunet-004 was added in January 2026. Its score was not retrieved.

### Cited Findings
- FATE MORPH has run since 2018. It is an independent, sequestered black-box evaluation with S-MAD, D-MAD, 1:1 morph-resistance and demorphing tracks. The report and leaderboard were last updated February 2025 at the time of the April 2025 talk. — [NIST IFPC 2025 slides](https://pages.nist.gov/ifpc/2025/presentations/28.pdf)
- Participants: commercial IDEMIA (FR), Neurotechnology (LT), Vision-Box (PT), secunet (DE) and Kempelen Institute of Intelligent Technologies (SK). Academic NTNU, Fraunhofer HHI, Coimbra, West Virginia University, Bologna and Hochschule Darmstadt. — [NIST IFPC 2025 slides](https://pages.nist.gov/ifpc/2025/presentations/28.pdf)
- Manual morph dataset, MACER (morph miss rate) at BPCER = 0.01:
  - secunet_003 diff 0.281
  - secunet_002 diff 0.357
  - idemia_004 single 0.375
  - idemia_001 diff 0.448
  - idemia_002 diff 0.463
  - idemia_003 single 0.659 / diff 0.699
  - visteam_003 diff 0.872
  - visteam_004 diff 0.911
  - visteam_003 single 0.926
  - visteam_004 single 0.932
  - visteam_002 single 0.950
  - wvudiff_001 0.989
  - wvusingle_001 0.991
  - ntnucan_000 diff 0.992
  - visionbox_000 single 0.994 / diff 0.997
  - hda* entries 1.000

  — [NIST IFPC 2025 slides](https://pages.nist.gov/ifpc/2025/presentations/28.pdf)
- On high-quality or sequestered morph methods at a 1% false detection rate, the best algorithms miss **10–28%** of morphs. NIST's stated conclusions: "Single-image morph detectors do not generalize across unseen morphing methods"; "differential morph detection appears to be more generalizable"; capability is "close to valuable"; recommends "run silent pilots". — [NIST IFPC 2025 slides](https://pages.nist.gov/ifpc/2025/presentations/28.pdf)
- The test datasets include a **Print+Scanned** category and a **Visa-Border** category, both directly relevant to scanned passport portraits. — [NIST IFPC 2025 slides](https://pages.nist.gov/ifpc/2025/presentations/28.pdf)
- NISTIR 8584 (Aug 2025, "Considerations for Implementing Morph Detection in Operations"): single-image detection reaches up to 100% at 1% false detection **only when trained on the morphing software used**. Otherwise accuracy can fall below 40%. A secondary source reports differential detection at 72–90% across tools. — [NIST news Aug 2025](https://www.nist.gov/news-events/news/2025/08/nist-guidelines-can-help-organizations-detect-face-photo-morphs-deter); [NISTIR 8584](https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8584.pdf); [Help Net Security](https://www.helpnetsecurity.com/2025/08/18/nist-guide-detect-morphed-images/)
- NIST notes that every modern face recognition algorithm it has tested is vulnerable to morphs. It cites more than 1,000 EU morph cases (Busch, IFPC 2020) and more than 40 cases detected in Slovenia since 2020. — [NIST IFPC 2025 slides](https://pages.nist.gov/ifpc/2025/presentations/28.pdf)
- May 2026: NIST's Mei Ngan said the best MAD systems are "very close" to operational value, citing a leading D-MAD algorithm. She pointed to trusted capture and multimodal checks (such as Changi Airport) as long-term fixes. — [Biometric Update, May 2026](https://www.biometricupdate.com/202605/nist-sees-biometrics-developers-closing-in-on-operational-morph-detection)

### Inferences
- **No African vendor has submitted to FATE MORPH** among the named participants. A credible submission, even a mid-table one, would be a differentiator in African tenders. NIST evaluation is free.
- Mobai is not in NIST's April 2025 participant list, despite NTNU's academic entries (ntnucan_000). Its "tested on NIST" claim may refer to another track, such as FRTE or PAD. This is unverified.
- Because border use is differential (live face available), a startup should compete in the **D-MAD track**, where secunet leads and generalisation is better. It should avoid S-MAD, where IDEMIA has a lead and models overfit.

### Gaps
- The full live leaderboard (2025–2026 entries, including secunet-004 numbers and any newer IDEMIA/Neurotechnology versions) could not be fetched. The NIST page exceeds 10MB.
- Mapping of "visteam" to a company is unknown.
- No demographic breakdown of MAD performance (for example on African subjects) was found in FATE MORPH material.

## 3. TOPPAN group's own portfolio, and what TOPPAN may want to build vs buy

### Takeaway
TOPPAN is a document maker and personaliser, not a border-verification software vendor. Its portfolio: TOPPAN Security Ethiopia JV (51% TOPPAN), Toppan FaceTech in South Africa (ex-Face Technologies, enrolment and cards), HID's Citizen Identity Solutions business (ex-De La Rue, over 50 countries), CHROMA colour laser portraits, and Toppan iDGate (face recognition, top-20 in NIST 1:1). No TOPPAN product was found that does real-time morph or portrait-substitution detection at the border. The challenge therefore likely targets a verification layer that raises the value of TOPPAN's documents, especially CHROMA and IPI-type features. A startup should build that verifier as a complement to TOPPAN, not a rival enrolment, card or face-matching stack.

### Cited Findings
- TOPPAN Security Ethiopia is 51% Toppan Security and 49% Ethiopian Investment Holdings. The supply deal was signed late 2023. The ePassport launched 21 Feb 2025, with a local plant of about $55M and around 1.5M booklets in stock. Nationwide issuance was expected from October 2025. The chip stores face and fingerprint or iris data. — [Biometric Update, Feb 2025](https://www.biometricupdate.com/202502/ethiopia-and-toppan-mark-official-launch-of-new-biometric-passport)
- Ethiopia ICS launched a modernised registration and issuance system for visas, IDs and permits with anti-fraud safeguards, alongside a digital visa system. — [Biometric Update, Feb 2025](https://www.biometricupdate.com/202502/ethiopia-plans-new-biometric-passport-digital-visa-launch-this-month)
- TOPPAN Holdings acquired HID Global's Citizen Identity Solutions business (Oct 2024), which has served over 50 countries for more than 20 years. It came from HID's 2019 purchase of De La Rue's citizen identity business. The deal was run through Toppan Gravity (president Jean-Pierre Ting). — [PR Newswire](https://www.newswire.ca/news-releases/toppan-holdings-acquires-hid-citizen-identity-solutions-831298276.html); [Biometric Update](https://www.biometricupdate.com/202410/toppan-gravity-to-acquire-hids-citizen-identity-business-insider)
- Toppan acquired Face Technologies (Sep 2021), renamed Toppan FaceTech, based in Irene, South Africa, focused on Africa. — [Biometric Update, Sep 2021](https://www.biometricupdate.com/202109/toppan-strengthens-africa-biometrics-market-position-with-face-technologies-acquisition)
- **CHROMA** (Nov 2025): Toppan Security's full-colour laser engraving into polycarbonate (CMY photosensitive dyes plus a single beam), billed as a "world's first". Toppan's verification argument is that the printed colour portrait should match the colour chip image and the live traveller. No anti-morph claim, verification tool or partner is named. No country rollout is stated in that article. — [Biometric Update, Nov 2025](https://www.biometricupdate.com/202511/new-color-laser-engraving-tech-from-toppan-security-adds-realism-of-skin-tone). A Creamer Media headline describes CHROMA "for rollout in Africa". — [Creamer Media](https://newsletter.en.creamermedia.com/article/toppan-security-launches-new-laser-colour-technology-for-id-documents-chroma-for-rollout-in-africa-2025-11-06); [Identity Week](https://identityweek.net/toppan-security-launches-new-laser-colour-technology-for-id-documents-chroma)
- Toppan iDGate ranks among the top 20 most accurate in NIST FRVT 1:1 (visa, border and mugshot images). — [MarketScreener / TOPPAN](https://in.marketscreener.com/quote/stock/TOPPAN-INC-6491936/news/Toppan-iDGate-Ranks-among-the-Top-20-Most-Accurate-in-the-Latest-NIST-1-1-Face-Recognition-Vendor-Te-37048580/)
- No Toppan Gravity border-control or passport-inspection product was found. — [search summary; CB Insights page unreliable](https://www.cbinsights.com/company/toppan-gravity/financials)

### Inferences
- **What TOPPAN likely won't buy, because it already owns it:** passport and ID manufacturing, personalisation (including CHROMA laser), enrolment kits and card systems (FaceTech, HID CID), and 1:1 face matching (iDGate).
- **What TOPPAN may want to buy or partner for:** a verifier that "reads" its own security features in real time. That means checking that the CHROMA colour portrait matches chip DG2 and the live face, decoding any IPI/hidden ghost-image feature, and flagging morphs. TOPPAN gains a selling point ("our documents are verifiable at every Ethiopian lane") without building border software. It also avoids conflict with integrators such as Vision-Box and secunet, who are its customers' suppliers.
- **No competitor found advertises CHROMA-aware verification.** CHROMA launched Nov 2025, so this is plausibly unclaimed. Regula's and Keesing's template databases would need updating to add it.
- How to avoid competing with the sponsor: position as a white-label or co-branded verification SDK that TOPPAN can bundle with Ethiopian (and FaceTech/HID CID African) document contracts. Use iDGate as the face-matching engine if TOPPAN prefers, and confine the startup's IP to MAD, substitution forensics, the Ethiopian-document template knowledge base, and offline lane orchestration.

### Gaps
- Whether the Ethiopian ePassport uses CHROMA, polycarbonate, IPI or other ghost-image features was not confirmed. The Feb 2025 coverage does not say.
- Whether TOPPAN Security Ethiopia's challenge brief names preferred engines, partners or IP terms. The challenge page itself was not found by search.
- Who supplies Ethiopia's border-control or eGate systems at Bole: no tender or vendor was found.
- Whether Jura or another IPI-decoder vendor already supports TOPPAN documents: unverified.

## 4. Common weaknesses across competitors

### Takeaway
The repeated weaknesses: (1) MAD is still error-prone. The best system misses about 28% of manual morphs at 1% false alarms, and single-image MAD collapses on unseen tools. (2) Products are tied to eGates or to proprietary optical hardware. (3) Licensing is opaque and per-verification or per-lane. (4) Verdicts are black boxes with no explanation, though NIST and EU projects push for review workflows and demorphing visualisations. (5) Performance on African faces is a documented risk. (6) No Amharic or Ethiopian-workflow localisation was found in any product.

### Cited Findings
- Best MAD still misses 10–28% of high-quality morphs at a 1% false detection rate. Single-image MAD does not generalise. — [NIST IFPC 2025 slides](https://pages.nist.gov/ifpc/2025/presentations/28.pdf)
- secunet admits that at its 94% operating point about 4% of travellers are falsely flagged and need manual checks. — [secunet MAD page](https://www.secunet.com/en/morphing-attack-detection-by-secunet)
- secunet MAD needs a live reference from its own easygate ABC system, a hardware and integration dependency. — [secunet MAD page](https://www.secunet.com/en/morphing-attack-detection-by-secunet)
- Regula's morph screening is hardware: the 4166 device and the ForensicScope 4125. VIZ-chip-selfie comparison is an optional SDK add-on. Licences scale with verification volume and are quote-only. — [Biometric Update](https://www.biometricupdate.com/202506/regula-launches-dedicated-biometric-morph-attack-detector); [Regula licensing](https://support.regulaforensics.com/hc/en-us/articles/360036943712-Pricing-SDK-Licensing-Models)
- Demographic risk: NIST FRVT Part 3 (2019) found false positive rates highest for West and East African and East Asian people on application photos, with 1:1 differentials often 10–100x depending on the algorithm. — [NISTIR 8280](https://nvlpubs.nist.gov/nistpubs/ir/2019/NIST.IR.8280.pdf); [ASIS summary](https://www.asisonline.org/security-management-magazine/articles/2020/05/facial-recognition-error-rates-vary-by-demographic/)
- NIST recommends silent pilots and operational review procedures after a MAD flag. This implies vendors must supply human-in-the-loop tooling, not just scores. — [NIST IFPC 2025 slides](https://pages.nist.gov/ifpc/2025/presentations/28.pdf); [NIST news Aug 2025](https://www.nist.gov/news-events/news/2025/08/nist-guidelines-can-help-organizations-detect-face-photo-morphs-deter)
- Explainability is an open research feature (EINSTEIN's demorphing slider), not a shipped product norm. — [Biometric Update, May 2026](https://www.biometricupdate.com/202605/eu-research-projects-target-face-morph-attacks-threatening-border-identity-systems)
- Smile ID covers African passports but is a remote-KYC product. No border or MAD capability was found. — [Smile ID blog](https://usesmileid.com/blog/how-to-verify-passport-online)

### Inferences
- **Cloud dependence:** Mobai offers SaaS or on-prem, and Smile ID and Onfido are cloud KYC. Border lanes at Ethiopian land crossings (Moyale, Metema, Galafi, Togochale) likely have weak connectivity, so offline-first edge inference matters. This is an inference. Connectivity data was not researched.
- **Demographics:** No MAD vendor publishes performance on East African or Ethiopian faces. FATE MORPH has no demographic breakdown in the material found. The FRVT 2019 data showing elevated false positives for East Africans is directly relevant, because morph acceptance rides on face-matcher false matches.
- **No Amharic:** none of the products reviewed advertise Amharic (Ge'ez script) UI or MRZ/VIZ handling of Amharic fields. This is an absence of evidence, not a confirmed absence.

### Gaps
- No public per-lane price for any eGate/MAD product. The UK Future eGates figure (£54.2M over 5 years) is a programme total, not per lane. — [UK Find a Tender](https://www.find-tender.service.gov.uk/Notice/011294-2025)
- No vendor-specific evidence on Amharic support or African-face MAD accuracy was found.

## 5. White space a local Ethiopian startup can credibly own

### Takeaway
The credible white space is an **offline, explainable, three-way portrait consistency check (printed/CHROMA VIZ portrait vs chip DG2 vs live face), plus differential MAD, tuned and validated on Ethiopian and East African faces**. It would run on commodity readers and cameras at manual counters and border posts, delivered as a TOPPAN-bundled SDK with Amharic officer UI and a reviewable evidence trail. This complements TOPPAN (documents, enrolment, iDGate) instead of competing with it. It also avoids head-on competition with secunet, Vision-Box and Thales eGates, which mostly lack strong MAD or are not deployed in Ethiopia.

### Cited Findings
- Differential MAD (with a live image) generalises better than single-image MAD and is the border use case. — [NIST IFPC 2025 slides](https://pages.nist.gov/ifpc/2025/presentations/28.pdf)
- Toppan's own CHROMA pitch is that the printed portrait, the chip image and the live traveller should match in colour, but it names no verification tool. — [Biometric Update, Nov 2025](https://www.biometricupdate.com/202511/new-color-laser-engraving-tech-from-toppan-security-adds-realism-of-skin-tone)
- FATE MORPH accepts ongoing submissions. It is free and independent. — [NIST IFPC 2025 slides](https://pages.nist.gov/ifpc/2025/presentations/28.pdf)
- About 1.5M Ethiopian ePassports stocked for rollout from Oct 2025, all made locally by the TOPPAN JV. — [Biometric Update, Feb 2025](https://www.biometricupdate.com/202502/ethiopia-and-toppan-mark-official-launch-of-new-biometric-passport)
- Ethiopia's ID ecosystem (Fayda national ID, 20M-card tender Dec 2025) is creating more face-reference data and verification touchpoints. — [Biometric Update, Dec 2025](https://www.biometricupdate.com/202512/ethiopia-looking-for-contractor-to-supply-20m-pre-personalized-resident-id-cards)

### Inferences
1. **Document-aware substitution forensics for TOPPAN Ethiopian documents.** Check VIZ portrait against chip DG2 against live face, and check CHROMA colour/texture signatures against the expected laser-engraving physics. That detects portrait substitution, overlays and reprints. The startup would have privileged access to genuine specimens via the sponsor, which global vendors lack. Its moat is a template and feature knowledge base for Ethiopian documents.
2. **Edge-first, offline lane box.** Commodity NFC reader (BAC/PACE plus Passive Authentication against the ICAO PKD or Ethiopia CSCA) with a USB camera and a mini-PC or Android tablet. Should work without the cloud and sync audit logs later. Fits land borders and regional ICS offices where eGates won't be deployed.
3. **Explainable verdicts for officers.** Show a heatmap or demorphing view, the three-way similarity triangle, and the chip signature status. Include an Amharic and English UI and a structured referral workflow, as NIST recommends for review after a flag.
4. **East African demographic validation as a sales asset.** Publish error rates on consented Ethiopian data, and submit a D-MAD algorithm to NIST FATE MORPH to become the first African participant.
5. **Issuance-side morph screening** at ICS photo intake, if user-submitted or studio photos are accepted. This also fits TOPPAN's issuance pipeline. Ask whether ICS captures live at enrolment first: if so, issuance MAD matters less.
6. **Avoid:** building enrolment kits, card personalisation or general face recognition (TOPPAN owns those via FaceTech, HID CID and iDGate). Also avoid full eGates (secunet, Vision-Box and Thales have scale). Price per site or per device, flat, to contrast with per-verification licensing such as Regula's.

### Gaps
- Whether Ethiopian ICS accepts user-submitted photos or only live-captures at enrolment. This determines the value of issuance-side MAD.
- Whether the Ethiopian CSCA is in the ICAO PKD, which determines offline Passive Authentication feasibility. Not checked here.
- Challenge terms (IP ownership, data access to genuine specimens, pilot sites) were not found.
- Realistic budget per border post for Ethiopian ICS is unknown.
