# Deployed systems worldwide that verify passport photos (morphs, photo substitution, printed vs chip vs live face): cases, outcomes, lessons

Research date: 2026-11-29. Scope note: about 22 search/fetch calls. Items marked **[snippet]** come from search-result summaries, not a full read of the page. Items marked **[unverified]** are background knowledge I could not source in this pass. They belong in Gaps and must not be stated as fact in the final report.

Status legend: **DEPLOYED** (in operational use), **PILOT** (trial or limited test), **RESEARCH** (lab, benchmark or project output).

---

## 1. Europe: Germany, Netherlands, Norway, Slovenia, Estonia, Frontex, iMARS, EES

### Takeaway
Europe's one confirmed, large-scale anti-morph measure is on the **issuance side**. Since May 2025 Germany requires live or securely transmitted photo capture, with Bundesdruckerei PointID at about 5,500 sites. The EU iMARS project (2020-2024) moved morph attack detection (MAD) "close to deployable", but CORDIS reports **no border field trial results**. Border-side MAD is integrated into vendor e-gates such as secunet easygate. I found no public deployment metrics for it, and no public evidence that EES (live since 12 Oct 2025, fully operational since 10 Apr 2026) runs morph detection.

### Cited Findings

**Germany: issuance (DEPLOYED)**
- BSI states that scanning of paper passport photos for ID document applications is abolished from May 2025 and replaced by live enrolment. The stated purpose is to block morphing. — [BSI TR-03170](https://bsi.bund.de/dok/TR-03170en) **[snippet]**
- Applicants can either have the photo taken at the authority or use an accredited photographer who sends the image digitally over a secure connection. — [Bundesregierung](https://www.bundesregierung.de/breg-en/service/archive/pass-und-ausweiswesen-1757796) **[snippet]**; [Fraunhofer IGD](https://www.igd.fraunhofer.de/en/media-center/news/passport-photos-in-germany-only-digital.html) **[snippet]**
- Bundesdruckerei PointID is rolled out at about 5,500 locations. It picks the best image from a one-second video of up to 30 frames. Passport, ID card and immigration authorities get it free of charge on a loan-for-use basis. — [Bundesdruckerei PointID](https://www.bundesdruckerei-gmbh.de/en/solutions/pointid) **[snippet]**
- PointID terminals include presentation attack detection (PAD) for face and fingerprints, automatic background removal, and ICAO-compliant image selection. BSI issued new technical guidelines and is certifying devices from several vendors. The article reports no outcome data or caught cases. Officials acknowledge that a uniform enrolment requirement is organisationally hard across Germany's decentralised states (article dated 3 Oct 2025). — [ID Tech Wire, 2025-10-03](https://idtechwire.com/germany-deploys-live-enrollment-system-to-mitigate-passport-morphing-risk/)
- The same article: "even a 30 percent morph can successfully match against different people". — [ID Tech Wire](https://idtechwire.com/germany-deploys-live-enrollment-system-to-mitigate-passport-morphing-risk/)
- Critiques:
  - IDEMIA (2020) argued the law will not fully prevent morphing fraud. Fraudsters can still use lost or stolen look-alike documents.
  - Live enrolment has been available in Germany since 2012 but was not mandatory (per Speed Biometrics).
  - — [IDEMIA 2020](https://www.idemia.com/news/german-passport-law-adjustments-ban-morphing-only-first-step-fight-against-fraudsters-2020-08-31) **[snippet]**; [Biometric Update, Oct 2025](https://www.biometricupdate.com/202510/eab-examines-biometric-enrollment-integrity-protections-against-face-morphing) **[snippet]**
- The BMI presented the German approach at the ICAO TRIP Symposium 2025 (Session 4, König). — [ICAO TRIP 2025](https://www.icao.int/sites/default/files/Meetings/TRIP-Symposium-2025/Presentations/SESSION4/KONIG.pdf) (not read in full)

**Germany and EU: border-side MAD (vendor-integrated; deployment evidence weak)**
- secunet says its MAD algorithm is integrated into easygate and reports about 94% detection, or about 82% at about 1% false positive rate, in NIST FATE-MORPH. These figures are the vendor's own claims. — [secunet MAD](https://www.secunet.com/en/morphing-attack-detection-by-secunet)
- secunet's MAD is differential: it compares the document image against a second, usually live-captured image. It was demonstrated live at Passenger Terminal Expo. — [Passenger Terminal Today](https://www.passengerterminaltoday.com/news/expo/ptx-day-2-secunet-live-demos-its-morphing-attack-algorithm-for-border-control-security.html)
- The easygate product page says the gate includes MAD and is "used at many European borders". It does not say MAD is switched on operationally for the Bundespolizei. — [secunet easygate](https://www.secunet.com/en/products-consulting/easygate)
- Historical context: a Bundesdruckerei and secunet consortium was to install 90 e-gates at Frankfurt, Munich, Düsseldorf and Hamburg by end of 2014 (EasyPASS). — [CIO.de](https://www.cio.de/article/3667796/flughaefen-bekommen-e-gates.html)
- The Bundespolizei procured new biometric control technology (easyKIOSK, self-service) for EES. — [netzpolitik.org](https://netzpolitik.org/tag/easykiosk/) **[snippet]**
- Elsewhere in Europe: Lithuania and Poland deployed secunet border control tech (2019). — [Biometric Update 2019](https://www.biometricupdate.com/201901/lithuania-and-poland-deploy-secunets-biometric-border-control-technology)

**Netherlands, Norway, Slovenia (case evidence; older)**
- Slovenia:
  - "Since 2020, over 40 morphing cases were detected in Slovenia." A 2021 Slovenian police report describes a morph used to obtain a genuine German passport.
  - More than 40 morphing cases were detected at Ljubljana airport police in 12 months.
  - — [Busch, MAD slides 2023](https://www.christoph-busch.de/files/Busch-MAD-230606.pdf) **[snippet; dated 2021-2022]**
- Norway:
  - As of May 2023, border inspectors across Europe had found more than 1,000 passports with morphed photos. "No one knows how many have slipped through."
  - An unnamed company was integrating NTNU's MAD tool into eGates. Its name and the locations are "business secrets".
  - Busch: both a border inspector and an electronic system could be deceived.
  - — [Science Norway, 2023-05-10](https://www.sciencenorway.no/criminality-fraud-security/manipulated-photos-enable-two-people-to-use-the-same-passport-this-is-how-such-fraud-can-be-stopped/2194329)
- Netherlands:
  - One documented case of a criminal crossing a border with a morphed passport photo.
  - The Netherlands and Germany raised morphing with the European Commission.
  - — [U-Today (Univ. Twente)](https://www.utoday.nl/science/67770/morphing-helps-criminals-across-the-border) **[snippet; undated, likely about 2018-2020]**
- Norway (Frøy Løvåsdal, National Police Directorate) is a key iMARS contributor. In one iMARS human-examiner experiment with 700+ participants (D-MAD 469, S-MAD 410), untrained staff performed about as well as third-line forensic examiners. — [NIST IFPC 2022, Løvåsdal](https://pages.nist.gov/ifpc/2022/presentations/30a_NIST_IFPC_iMARS_Morphing_FL.pdf) **[snippet]**
- Human detection of morphs is poor. Morphed images were often accepted as bona fide. — [arXiv 2202.12426](https://arxiv.org/html/2202.12426v1) **[snippet]**

**EU iMARS (H2020 grant 883356): RESEARCH with operational data collection, no reported border field trial**
- Basics:
  - Ran 1 Sep 2020 to 30 Nov 2024 with €6.99M of EU funding, coordinated by IN Smart Identity France (IDEMIA).
  - Deliverables: MAD methods, presentation attack detection methods, document validation and fraud detection (DVFD) tools, mobile border-check tools ("near completion"), an open MAD testing platform, an e-learning platform for visual morph detection open to agencies worldwide, a legal, ethical and societal framework (updated for the EU AI Act), a description of secure enrolment practices, new standards on morphing and face-image quality, 60+ papers, and a Washington DC EU-US conference.
  - — [CORDIS reporting](https://cordis.europa.eu/project/id/883356/reporting)
- **CORDIS gives no numerical MAD accuracy and no field-trial results.** It says only that the tools are robust enough for an operational trial in Europe, which would measure how often criminals use morphing, and that trial had not yet happened. — [CORDIS reporting](https://cordis.europa.eu/project/id/883356/reporting)
- The iMARS-MQ dataset was collected at six sites, including Lisbon and Athens airports, using operational ABC gates under real border conditions. — [CORDIS project page](https://cordis.europa.eu/project/id/883356) **[snippet]**
- iMARS 2024 survey of 20 agencies in 19 countries:
  - About half had never detected a morph. The other half had each found 1-5 cases.
  - Most cases were found manually by humans.
  - Some agencies logged more than 100 cases of other image manipulation.
  - 15 of 19 said yes or maybe to testing iMARS algorithms.
  - iMARS was examining integration with EES. 10-year passport validity makes ageing hard to separate from morphing.
  - — [Biometric Update, 2024-04-08](https://www.biometricupdate.com/202404/imars-workshop-reveals-progress-and-incident-growth-in-face-image-morphing)
- iMARS overview slides. — [Frontex iMARS presentation](https://www.frontex.europa.eu/assets/EUresearchprojects/News/iMARS.pdf) (not read in full)

**EU Entry/Exit System (DEPLOYED)**
- Progressive start on 12 Oct 2025, fully operational on 10 Apr 2026. EES replaces passport stamps with digital records, including a facial image and fingerprints, for short-stay non-EU travellers. — [European Commission DG HOME, 2026-03-30](https://home-affairs.ec.europa.eu/news/entryexit-system-will-become-fully-operational-10-april-2026-2026-03-30_en)
- Rollout path (secondary source): 10% of crossing points in Oct 2025, 35% by Jan 2026, 50% by Mar 2026, 100% in Apr 2026. — [eesqueue.com](https://eesqueue.com/ees-start-date) **[secondary]**
- Operational pain:
  - Reports of 2-4 hour queues on day one of full operation, and queues of up to 2 hours at Frankfurt, Amsterdam and Munich in summer 2026.
  - Lisbon reportedly suspended EES in Dec 2025 and again on 11 Apr 2026.
  - Record counts conflict between secondary sources: more than 52M versus 145M.
  - — [VisaVerge](https://www.visaverge.com/news/eu-entryexit-system-glitch-slows-schengen-travelers-sparks-calls-for-flexibility/); [europe-visa.eu](https://europe-visa.eu/blog/ees-border-queues-what-to-expect/) **[secondary; unverified]**
- Frontex ran an Industry Day (2024) for EES pre-registration solutions. It asked for EES-compliant face capture with presentation attack detection, and morph detection was not mentioned. — [Frontex](https://www.frontex.europa.eu/innovation/announcements/industry-day-pre-registration-solutions-for-the-entry-exit-system-0oRbZt) **[snippet]**
- FG 2026 research notes that EES enrolment at border crossings cannot guarantee controlled backgrounds. Face-segmentation background removal systematically changes MAD performance. — [arXiv 2604.20585](https://arxiv.org/abs/2604.20585) **[snippet]**
- EINSTEIN project (Univ. of Reading) held a joint workshop with Frontex in Dec 2025 and presented to eu-LISA, which runs EES. — [EINSTEIN related projects](https://research.reading.ac.uk/einstein/related-projects-2/) **[snippet]**
- Frontex (older) notes the specifications do not say what should happen when a country signing certificate is missing from the PKD. — [Frontex, Operational and Technical Security of Electronic Passports](https://www.frontex.europa.eu/assets/Publications/Research/Operational_and_Technical_Security_of_Electronic_Pasports.pdf) **[snippet; c.2011]**

### Inferences
- The strongest European signal is policy. Germany chose to secure the photo capture chain at issuance rather than rely on border MAD. This happened after years of vendor MAD availability, which suggests decision-makers did not consider border MAD sufficient on its own.
- Each EES enrolment produces a trusted live face of the traveller. That is exactly the "second, trusted image" differential MAD needs. EES is therefore the natural hook for future border D-MAD in Europe, but I found no evidence it is enabled.
- Reported morph counts in the low thousands EU-wide, found mostly manually, are almost certainly undercounts (Science Norway; iMARS survey).

### Gaps
- No public confirmation that the Bundespolizei runs secunet MAD operationally in EasyPASS or easygate, and no case counts.
- Not found this pass:
  - Netherlands RvIG issuance-side measures (live capture at municipalities or photo-booth rules, and any MAD at application).
  - KMar border MAD.
  - Estonia (PPA), whose photo-capture policy is understood to require office or kiosk capture **[unverified]**.
  - Norway's move to live enrolment at police offices, mentioned in a search snippet but not sourced.
- No iMARS final-conference metrics found (Nov 2024). CORDIS lists qualitative outcomes only.
- No Frontex or eu-LISA requirement found for MAD in EES.

---

## 2. Rest of world: US, Australia, Singapore, UAE, India, Africa

### Takeaway
Outside Europe, deployed systems focus on **1:1 live-face to document or gallery matching** for throughput and impostor detection, not explicit morph detection. US CBP reports about 2,300 impostors caught over roughly 7 years. Singapore clears departures passport-free in about 10 s using face and iris. In Africa, deployments are newer (Ghana Dec 2024, Nigeria 2024, Kigali testing). They read the chip image and compare it with the live face, but public data on vendors, passive authentication or results is thin.

### Cited Findings

**United States: CBP (DEPLOYED)**
- CBP:
  - Says facial biometrics have verified more than 1 billion travellers.
  - Since 2018 it has identified more than 600,000 overstays and **more than 2,300 impostors**.
  - — [ID Tech Wire](https://idtechwire.com/cbp-says-facial-biometrics-have-verified-more-than-1-billion-travelers/) **[undated cumulative CBP claim]**
- Earlier CBP figure: over 697M travellers processed. — [CBP locations](https://cbp.gov/travel/biometrics/locations) **[snippet]**
- CBP's 99% match rate figure is from about 2018 at Dulles and may be outdated. — [HSToday](https://www.hstoday.us/cbp/second-impostor-in-three-weeks-caught-by-cbp-biometric-verification-technology-at-dulles/) **[snippet]**
- DHS OIG audit (OIG-22-48, covering May 2019 to Sep 2021):
  - CBP followed its procedures for resolving facial discrepancies.
  - Among the impostors caught, 6 had criminal records and 3 were accepted for prosecution.
  - — [DHS OIG-22-48](https://www.oversight.gov/sites/default/files/oig-reports/DHS/OIG-22-48-July22.pdf) **[snippet]**
- Final rule (Federal Register, 27 Oct 2025, docket USCBP-2025-0033) codifies facial-comparison entry-exit and no-match procedures. — [Federal Register 2025-19655](https://www.govinfo.gov/content/pkg/FR-2025-10-27/html/2025-19655.htm) **[snippet]**
- The One Big Beautiful Bill Act (Jul 2025) gave CBP $673M to expand biometric entry-exit. — per search summary **[snippet; verify]**
- Example impostor case: two Cameroonians detected by facial biometrics. — [CBP release](https://www.cbp.gov/newsroom/local-media-release/cbp-officers-facial-biometrics-detect-two-cameroon-impostors-us)

**Singapore: ICA (DEPLOYED)**
- Passport-less departure clearance was fully rolled out at all four Changi terminals on 30 Sep 2024. By 15 Oct 2024 about 1.5M travellers had cleared without a passport.
- Average clearance is about 10 s, down from about 25 s.
- Iris plus face is primary, with fingerprint fallback. Arrivals still present a passport.
- IDEMIA supplies the lanes (Augmented Borders, ID-Look).
- — [Biometric Update, Oct 2024](https://www.biometricupdate.com/202410/singapore-airport-goes-fully-passport-free-with-biometric-clearance); [Fortune 2024-10-25](https://fortune.com/2024/10/25/singapore-airport-immigration-tech-facial-recognition-iris-biometrics/); [ICA](https://www.ica.gov.sg/about-ica/news-and-publications/media-room/passport-less-clearance-fully-rolled-out-at-changi-airport)
- All automated and manual lanes at land, sea and air checkpoints have had iris and face scanners since July 2020. — [ICA advisory](https://www.ica.gov.sg/about-ica/news-and-publications/media-room/use-of-iris-and-facial-biometrics-as-the-primary-biometric-identifiers-for-immigration-clearance-at-all-checkpoints)
- NIST (May 2026) cites Changi's multimodal verification (face plus iris) as a mitigation against morphs. A morph defeats face but not iris enrolled by the state. — [Biometric Update, 2026-05-27](https://www.biometricupdate.com/202605/nist-sees-biometrics-developers-closing-in-on-operational-morph-detection)

**Australia (issuance-side face matching, DEPLOYED for a long time)**
- ANAO 2011-12: DFAT is "a pioneer in the use of facial recognition matching in the passport assessment process". Detected passport fraud cases rose from 178 (2003-04) to 849 (2010-11), partly because more passports were issued. — [ANAO Audit Report No.33 2011-12](https://www.anao.gov.au/sites/default/files/201112%20Audit%20Report%20No%2033.pdf) **[snippet]**
- 2015 UNSW study: Australian Passport Office face-matching experts were about 20% more accurate than average people at judging the software's candidate matches. APO began recruiting naturally strong face recognisers. — [UNSW 2015](https://www.unsw.edu.au/newsroom/news/2015/10/passport-officers-using-face-recognition-technology-better-at-de)
- Training significantly improves human morph detection, from a poor baseline. — [Robertson et al. 2018, Warwick](https://wrap.warwick.ac.uk/id/eprint/102019/7/WRAP-detecting-morphed-passport-photos-training-approach-Watson-2018.pdf) **[snippet]**

**Africa**
- **Ghana (DEPLOYED, Dec 2024):**
  - Digital Border Control System and e-gates at Kotoka International Airport (KIA) Terminal 3.
  - The gates read the travel document, including the Ghana Card (chip national ID used as a travel document), to open the first doors, then do a biometric match to open the second.
  - Margins Group (maker of the Ghana Card) is the contracted party. Gemalto/Thales installed earlier KIA biometric gates in 2018 under an $18M contract.
  - A new chip passport launched in early Dec 2024. Expansion is planned to Kumasi and Tamale.
  - No throughput or result numbers were published.
  - — [Biometric Update, 2024-12-09](https://www.biometricupdate.com/202412/ghana-unveils-biometric-border-management-system-e-gates-at-main-airport); [Citi Newsroom](https://citinewsroom.com/2024/12/bawumia-launches-digital-border-control-system-and-e-gates-at-kia/)
- **Nigeria (DEPLOYED and rolling out, 2024):**
  - Planned gate counts: 10 at Abuja, 17 at Lagos, 5 at Kano, 4 each at Enugu and Port Harcourt.
  - User acceptance test of the first 8 gates at Lagos Terminal 2 in May 2024.
  - The gates scan the passport, capture the face and compare it to the **chip image**.
  - NIS is training officers on the e-gates and MIDAS, the IOM-backed border system.
  - The vendor is not named in the coverage found.
  - — [Passenger Terminal Today](https://www.passengerterminaltoday.com/news/security/e-gates-to-be-installed-at-all-international-airports-in-nigeria.html); [BusinessDay](https://businessday.ng/aviation/article/fg-installs-egates-at-lagos-airport-gives-timeline-for-other-airports); [ID Tech Wire](https://idtechwire.com/nigeria-immigration-service-begins-biometric-airport-overhaul/)
- Nigeria also began rolling out the chip-based ECOWAS National Biometric Identity Card (ENBIC) in Nov 2025. Its security features are meant to catch alterations to chip data. — [MSME Africa](https://msmeafricaonline.com/ecowas-rolls-out-biometric-card-to-ease-cross-border-trade-help-west-african-businesses-access-regional-markets/) **[snippet]**
- **Rwanda (PILOT):** Two Automated Passenger Clearance System (APCS) e-gates were installed at Kigali International Airport, with about three weeks of testing before use. The article is undated in the snippet, and I found no confirmed full launch. Rwanda has issued EAC ePassports since June 2019. — [The New Times](https://www.newtimes.co.rw/article/68080/National/kigali-airport-gets-ultra-modern-electronic-gates); [Wikipedia: Rwandan passport](https://en.wikipedia.org/wiki/Rwandan_passport)
- **Kenya:** A travel-guide site (weak source) claims JKIA has e-gates for eligible ePassport holders. Not verified. — [nomadlawyer.org](https://www.nomadlawyer.org/african-smart-aviation-technology-biometrics-ai-airports-guide-2026) **[weak]**

### Inferences
- In every deployment found, e-gates compare the **chip image to the live face**. This defeats printed-photo substitution if the chip itself is genuine, but it does not detect a morph that was enrolled into a genuine chip at issuance.
- Africa has the hardware (gates reading chips and matching faces). Public evidence of PKD-backed passive authentication or MAD is absent. This is an obvious gap a local solution could address. Ghana's choice to make the national ID card the travel credential shows that linkage between the national ID and the travel document is a live design pattern in Africa.
- The CBP impostor figures (about 2,300 in about 7 years against more than 1B verifications) show that true lookalike or impostor fraud at borders is rare per traveller. Value comes from deterrence and from flagging a small number of cases for humans.

### Gaps
- **UAE/Dubai** smart gates and **Australia SmartGate** (Vision-Box / DHA) were not covered by sources this pass. Commonly cited claims, such as Dubai's "seconds" clearance and SmartGate volumes, are **[unverified]**.
- **India** (DigiYatra is domestic. Immigration e-gates, the FTI-TTP launched in 2024, is an enrolled trusted-traveller programme) **[unverified]**.
- **Kenya, Uganda, Djibouti, Egypt, South Africa**: no sourced e-gate or border-system details found. Known background, not verified here:
  - Uganda's ePassport launched about 2019-2020.
  - Kenya's ePassport was produced by IDEMIA under the Kenya-France deal.
  - South Africa's Border Management Authority has e-gate plans.
  - Many African states use IOM's MIDAS for border management.
  - Re-search with vendor names (IDEMIA, Thales, Vision-Box, SITA, Veridos, Dermalog, Margins) and "BMA e-gates".
- Vendors for Nigeria's e-gates and for Ghana's 2024 gates were not identified.
- No African deployment publishes false reject rates, chip-read failure rates or fraud-caught numbers.

---

## 3. Issuance-side defenses: live capture, 1:N de-duplication, MAD at application. Is issuance more effective than the border?

### Takeaway
The evidence and expert consensus (NIST, BSI/Germany, iMARS, academic MAD researchers) favour **securing capture at issuance**, with live, supervised or certified capture and PAD, plus **1:N searches against existing passport and ID galleries**. Border differential MAD should be a backstop with human review. No source gives a head-to-head quantitative comparison, though. The case for issuance-side defense rests on structural arguments and on Germany's policy choice.

### Cited Findings
- NIST's May 2026 operational recommendations:
  - Deploy MAD "behind the scenes" and review flagged cases retrospectively.
  - Use multimodal biometrics (e.g., Changi face plus iris).
  - At passport renewal, run **1:N facial search** to flag morphs when **multiple subjects return high scores**.
  - Over the long term, adopt more trusted capture processes.
  - — [Biometric Update, 2026-05-27](https://www.biometricupdate.com/202605/nist-sees-biometrics-developers-closing-in-on-operational-morph-detection)
- NIST published a method for detecting morphs using **1:N face recognition algorithms**, offered as a licensable technology (Sep 2025). — [NIST TPO marketing sheet](https://www.nist.gov/system/files/documents/2025/09/25/A%20Methodology%20for%20Detecting%20Face%20Morphing%20Using%20One-To-Many%20Face%20Recognition%20Algorithms%20Marketing%20Sheet%20Packet.pdf) **[snippet]**
- NISTIR 8584 ("FATE MORPH Part 4B: Considerations for Implementing Morph Detection in Operations", 18 Aug 2025) is lay-language guidance for operations. — [NIST news, Aug 2025](https://www.nist.gov/news-events/news/2025/08/nist-guidelines-can-help-organizations-detect-face-photo-morphs-deter); [NIST.IR.8584](https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8584.pdf)
- Germany's live enrolment law and PointID deployment are the main example of issuance-side prevention. "Securing the initial point of capture is the most critical step in the identity chain" (experts quoted). — [ID Tech Wire](https://idtechwire.com/germany-deploys-live-enrollment-system-to-mitigate-passport-morphing-risk/)
- iMARS delivered a "description of secure enrolment practices" as a ready-to-exploit output. — [CORDIS](https://cordis.europa.eu/project/id/883356/reporting)
- Luuk Spreeuwers (Univ. Twente) favours supervised, in-person digital enrolment plus forensic analysis. — [Biometric Update 2024](https://www.biometricupdate.com/202404/imars-workshop-reveals-progress-and-incident-growth-in-face-image-morphing)
- Thales argues for secure biometric enrolment in the deepfake era. — [Thales insight](https://www.thalesgroup.com/en/news-centre/insights/public-security/civil-identity/protecting-citizen-identity-why-secure) **[snippet]**
- Australia's passport office has run facial recognition fraud screening on applications since at least the 2000s, with rising detected fraud (178 to 849 cases per year by 2010-11). — [ANAO 2011-12](https://www.anao.gov.au/sites/default/files/201112%20Audit%20Report%20No%2033.pdf) **[snippet]**
- Limits of issuance-only defense:
  - Lookalike use of genuine stolen or lost documents bypasses it. — [IDEMIA 2020](https://www.idemia.com/news/german-passport-law-adjustments-ban-morphing-only-first-step-fight-against-fraudsters-2020-08-31) **[snippet]**
  - Document holders with 10-year validity complicate ageing versus morph decisions. — [Biometric Update 2024](https://www.biometricupdate.com/202404/imars-workshop-reveals-progress-and-incident-growth-in-face-image-morphing)

### Inferences
- **Why issuance wins structurally:**
  - A morph that is never enrolled cannot reach any border.
  - At issuance the agency has trusted references (previous passport photos, national ID enrolment), which allow 1:N and differential checks against the person's own history.
  - Issuance is not time-critical. Minutes or days for review are acceptable, versus seconds at a gate.
  - Border D-MAD at about 72% detection and 1% false positives would flag about 1 in 100 genuine travellers. That is workable only as a background or retrospective signal at scale.
- **For Ethiopia (TOPPAN Security Ethiopia context):** the highest-leverage product is probably an **issuance-side pipeline**:
  1. Live capture with ISO 30107-style PAD.
  2. ICAO quality checks.
  3. S-MAD on any externally submitted photo.
  4. 1:N against previous passport photos and against the Fayda national ID gallery, if legally accessible.
  5. D-MAD against the live capture.
  6. Human review queue.
  The border-side product (chip read, passive authentication, chip-image vs live-face, D-MAD) is then the second layer.

### Gaps
- No public study compares morphs stopped at issuance versus at the border quantitatively.
- Not found:
  - New Zealand DIA morph detection on online renewal photos.
  - Australian Passport Office current MAD.
  - Netherlands MAD at application.
- No source confirms whether Ethiopia's Fayda ID gallery can be used for passport 1:N (legal and technical access). Researchers covering Ethiopia should check.

---

## 4. Metrics reported by deployments (throughput, false rejects, detections, fraud caught)

### Takeaway
Deployments publish **throughput and volume** (Singapore about 10 s, CBP more than 1B verifications) and **cumulative impostor counts** (CBP about 2,300). They almost never publish false reject rates, chip-read failure rates or morph detection counts. MAD performance numbers come from **NIST lab benchmarks**: the best D-MAD catches about 72% of morphs at about 1% false positives, and S-MAD works well only on morph generators it was trained on.

### Cited Findings
- NIST FATE MORPH:
  - Differential MAD accuracy is 72-90% in best cases across open and closed-source morphing tools.
  - Single-image MAD can reach 100% at 1% false detection **only when trained on the same morphing software**, and degrades on unseen tools.
  - — [NIST news, Aug 2025](https://www.nist.gov/news-events/news/2025/08/nist-guidelines-can-help-organizations-detect-face-photo-morphs-deter); [Help Net Security](https://www.helpnetsecurity.com/2025/08/18/nist-guide-detect-morphed-images/)
- Leading D-MAD (May 2026): about 1 false positive per 100 checks while catching about 72% of morphs. NIST added two diffusion-based morph methods to its dataset. Generalising to new morph types remains a challenge.
  - Five face recognition developers (Cognitec, Idemia, Innovatrics, Neurotechnology, ROC) were compared over seven years. NIST believes solving the twins problem could naturally reduce the morphing problem.
  - — [Biometric Update, 2026-05-27](https://www.biometricupdate.com/202605/nist-sees-biometrics-developers-closing-in-on-operational-morph-detection)
- FATE MORPH 2025 leaderboard updates:
  - Fraunhofer HHI added on 24 Jan 2025, with secunet and Vision-Box added later.
  - A secunet entry was updated on 9 Jan 2026.
  - — [NIST FATE MORPH page](https://pages.nist.gov/frvt/html/frvt_morph.html) **[snippet]**
- secunet vendor claim: about 94% detection, or about 82% at about 1% false positive rate. — [secunet](https://www.secunet.com/en/morphing-attack-detection-by-secunet)
- Singapore: about 10 s average clearance (previously about 25 s), and 1.5M passport-less clearances in the first two weeks after full rollout. — [Biometric Update](https://www.biometricupdate.com/202410/singapore-airport-goes-fully-passport-free-with-biometric-clearance); [Fortune](https://fortune.com/2024/10/25/singapore-airport-immigration-tech-facial-recognition-iris-biometrics/)
- CBP: more than 1B verified, more than 2,300 impostors and more than 600k overstays since 2018. The 99% match rate figure dates from about 2018. — [ID Tech Wire](https://idtechwire.com/cbp-says-facial-biometrics-have-verified-more-than-1-billion-travelers/); [HSToday](https://www.hstoday.us/cbp/second-impostor-in-three-weeks-caught-by-cbp-biometric-verification-technology-at-dulles/) **[snippet]**
- Morph case counts:
  - More than 1,000 morphed passports found in Europe (as of 2023). — [Science Norway](https://www.sciencenorway.no/criminality-fraud-security/manipulated-photos-enable-two-people-to-use-the-same-passport-this-is-how-such-fraud-can-be-stopped/2194329)
  - More than 40 in Slovenia (2020-2021). — [Busch 2023](https://www.christoph-busch.de/files/Busch-MAD-230606.pdf) **[snippet]**
  - iMARS survey: agencies report 0 or 1-5 cases each, mostly found manually. — [Biometric Update 2024](https://www.biometricupdate.com/202404/imars-workshop-reveals-progress-and-incident-growth-in-face-image-morphing)
- Human examiners (iMARS, 700+ participants): untrained staff about equal to forensic examiners on morph detection. Both are weak. — [NIST IFPC 2022](https://pages.nist.gov/ifpc/2022/presentations/30a_NIST_IFPC_iMARS_Morphing_FL.pdf) **[snippet]**
- Australia: detected passport fraud cases rose from 178 to 849 per year (2003-04 to 2010-11). — [ANAO](https://www.anao.gov.au/sites/default/files/201112%20Audit%20Report%20No%2033.pdf) **[snippet]**

### Inferences
- A 1% false positive rate is unusable as a hard gate at border volumes. Germany's 5,500 issuance sites or Addis Ababa's Bole airport would generate hundreds of daily false flags. MAD output should be a risk score routed to review, matching NIST's "behind the scenes" advice.
- A startup should report metrics that deployments typically hide: false reject rate per document type, chip-read failure rate, passive authentication failure reasons, and MAD flag rate with confirmed-case rate. This is a differentiator with government buyers.

### Gaps
- No deployment-published e-gate false reject rates found (e.g., EasyPASS, SmartGate, Kotoka, Lagos).
- No deployment-published chip-read failure statistics found.
- Dubai and Australia throughput figures were not sourced.

---

## 5. Lessons learned and failures: e-gate false rejects, chip-read failures, PKD and passive authentication gaps, over-reliance on automation

### Takeaway
The largest systemic weakness is that **many inspection systems do not actually validate chip signatures (passive authentication)**. About 150 states issue ePassports, but about 107 participate in the ICAO PKD (end 2025). ICAO's own guidance tolerates skipping passive authentication when certificates are missing, which turns the chip into an unverified data store. Other recurring lessons:
- Morphs fool both humans and automated face matching.
- Rollouts like EES cause queues and suspensions.
- Vendors and agencies keep deployment details secret, which hinders learning.

### Cited Findings
- **PKD gap:**
  - 107 PKD participants at end of 2025, after 6 joined in 2025 (Jordan, San Marino, Guyana, Malawi, Dominican Republic, Brunei). — [ICAO PKD Board Annual Report 2025, B-Pub-79](https://www.icao.int/sites/default/files/2026-05/B-Pub-79_AR_2025.pdf) **[snippet; the PDF text could not be extracted]**
  - 104 participants in mid-2025. — [ICAO A42-WP/15](https://www.icao.int/sites/default/files/Meetings/a42/Documents/WP/wp_015_en.pdf) **[snippet]**
- 2016: "a significant gap between the number of ePassport-issuing States and the number of ICAO PKD participants and users". More than half a billion ePassports had been issued by over 110 states. — [ICAO A39-WP/19 (2016)](https://www.icao.int/sites/default/files/Security/FAL/wp_019_en.pdf) **[snippet]**
- Secondary estimate (2026): about 91 states upload to the PKD, about 130 download, and about 150 issue ePassports. — [aviationsecurityexplained.com](https://aviationsecurityexplained.com/systems/icao-pkd/) **[secondary; approximate]**
- ICAO guidance:
  - If the inspecting state lacks the issuer's CSCA certificate or CRLs, the inspection system "could be programmed to not even attempt Passive Authentication".
  - Without the ability to validate the signature, an ePassport is treated as a passport without a chip.
  - — [ICAO ePassport validation roadmap tool](https://www.icao.int/icao-pkd/epassport-validation-roadmap-tool-domestic-policy-operational-procedures) **[snippet]**
- Doc 9303 Part 12 says inspection systems perform passive authentication to ensure data integrity and authenticity. Passive authentication works offline except for fetching updated CRLs. — [ICAO Doc 9303 Part 12](https://www.icao.int/sites/default/files/publications/DocSeries/9303_p12_cons_en.pdf); [arXiv 1011.2946](https://arxiv.org/pdf/1011.2946) **[snippet]**
- Frontex: the specifications do not make clear what to do when certificates cannot be found. — [Frontex ePassport security study](https://www.frontex.europa.eu/assets/Publications/Research/Operational_and_Technical_Security_of_Electronic_Pasports.pdf) **[snippet; c.2011]**
- **Morphs fool everything downstream:**
  - "A border inspector and an electronic system could both be deceived." — [Science Norway](https://www.sciencenorway.no/criminality-fraud-security/manipulated-photos-enable-two-people-to-use-the-same-passport-this-is-how-such-fraud-can-be-stopped/2194329)
  - A 30% morph can match multiple people. — [ID Tech Wire](https://idtechwire.com/germany-deploys-live-enrollment-system-to-mitigate-passport-morphing-risk/)
- **Humans are weak and need training:** baseline human morph detection is poor and training helps. Untrained staff do about as well as forensic experts. — [Robertson et al. 2018](https://wrap.warwick.ac.uk/id/eprint/102019/7/WRAP-detecting-morphed-passport-photos-training-approach-Watson-2018.pdf); [NIST IFPC 2022](https://pages.nist.gov/ifpc/2022/presentations/30a_NIST_IFPC_iMARS_Morphing_FL.pdf) **[snippets]**
- **Human-plus-machine teaming beats either alone:** APO experts were 20% more accurate than lay people at adjudicating face recognition candidates. — [UNSW 2015](https://www.unsw.edu.au/newsroom/news/2015/10/passport-officers-using-face-recognition-technology-better-at-de)
- **Rollout pain:** EES saw 2-4 hour queues and airport suspensions (Lisbon). — [VisaVerge](https://www.visaverge.com/news/eu-entryexit-system-glitch-slows-schengen-travelers-sparks-calls-for-flexibility/) **[secondary]**
- **Decentralised rollout difficulty:** Germany's federal and state structure complicates uniform enrolment. — [ID Tech Wire](https://idtechwire.com/germany-deploys-live-enrollment-system-to-mitigate-passport-morphing-risk/)
- **Secrecy:** Norway's eGate MAD integrator and locations are business secrets. — [Science Norway](https://www.sciencenorway.no/criminality-fraud-security/manipulated-photos-enable-two-people-to-use-the-same-passport-this-is-how-such-fraud-can-be-stopped/2194329)
- **Generalisation:** S-MAD fails on unseen morph generators. Diffusion-based morphs are a new challenge. — [NIST Aug 2025](https://www.nist.gov/news-events/news/2025/08/nist-guidelines-can-help-organizations-detect-face-photo-morphs-deter); [Biometric Update 2026](https://www.biometricupdate.com/202605/nist-sees-biometrics-developers-closing-in-on-operational-morph-detection)
- **Oversight and regulation:** iMARS's legal work was updated for the EU AI Act. KU Leuven recommended applying high-risk-system standards and meaningful human oversight. — [CORDIS](https://cordis.europa.eu/project/id/883356/reporting); [Biometric Update 2024](https://www.biometricupdate.com/202404/imars-workshop-reveals-progress-and-incident-growth-in-face-image-morphing)

### Inferences (lessons for an Ethiopian startup serving TOPPAN Security Ethiopia)
- **Copy:**
  1. Secure capture at issuance (Germany PointID model): live capture, PAD, certified devices, signed transmission from any accredited photographer.
  2. 1:N de-duplication against prior passport photos and the national ID gallery at issuance (Australia; NIST's 1:N morph method).
  3. Always do **passive authentication** with a maintained trust store. Use the ICAO PKD or master lists plus bilateral CSCA exchange. Do not adopt the ICAO-tolerated "skip passive authentication if no certificate" behaviour silently. Surface it as an explicit "chip unverifiable" status.
  4. Compare live face with **chip** image, and printed portrait with chip image. The second check catches printed-photo substitution even when the chip is genuine.
  5. Run D-MAD as a background risk score with human review, not a hard gate (NIST).
  6. Train officers on morph recognition. Use iMARS's free e-learning platform.
  7. Publish operating metrics.
- **Avoid:**
  - Hard-blocking on MAD scores at a 1% false positive rate.
  - Relying on S-MAD trained on a few morph tools.
  - Treating an unverified chip as trustworthy.
  - Launching gates without fallback lanes and queue planning (EES).
  - Assuming officer review compensates for weak automation. Humans are weak at morphs unless trained.
- **Checks for Ethiopia** (verify rather than assume):
  - Whether Ethiopia is an ICAO PKD participant. It was not in the 2025 new-joiner list, and full membership could not be checked.
  - Whether its ePassport (issued by ICS, Immigration and Citizenship Service) is uploaded to the PKD.
  - If it is not, other states' gates may skip passive authentication on Ethiopian passports. Lobbying for or supporting PKD participation is a concrete, high-value recommendation.

### Gaps
- No quantitative survey found of what fraction of border inspection systems actually perform passive authentication. Evidence is structural (participation gaps) plus ICAO guidance language.
- The ICAO PKD 2025 annual report PDF text could not be extracted. The list of African PKD participants and Ethiopia's status are unconfirmed.
- No published e-gate false reject rate or chip-read failure statistics were found for any named deployment.
- No published post-mortems found on officer over-reliance on automation at e-gates. The DHS OIG audit (OIG-22-48) on CBP no-match handling is the closest and was not read in full.
