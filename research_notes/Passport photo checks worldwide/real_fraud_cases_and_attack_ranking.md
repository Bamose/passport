# Real passport photo fraud cases, what caught them, and attack ranking (Ethiopia / Horn of Africa focus)

Research date: 2026-11-29. Every statistic below carries its date. "UNVERIFIED" marks a claim seen only in a search snippet or secondary source that I could not open and confirm. Prior-knowledge claims (not confirmed by a source fetched in this session) are kept out of Cited Findings and listed in Inferences or Gaps.

## 1. Documented face-morphing cases and counts

### Takeaway
Morphing is real but documented mostly as a European problem, with roughly 1,000+ detected morph passports reported across Europe (as of 2023). All known cases are **morphs enrolled at issuance** (the passport is genuine and the chip holds the same morph), so a border "printed photo vs chip vs live face" check would not flag them through chip-vs-print mismatch. Only live-face vs chip matching at a tight threshold, or morph detection, can catch them. I found **no documented morph case in Ethiopia or East Africa**. The one African link is Mali, where nationals reportedly *buy* morphed European passports.

### Cited Findings
- **Peng! Collective "Mask ID" (Germany, 2018):** activists merged a photo of EU foreign-policy chief Federica Mogherini with a team member's photo using morphing software, applied for a German passport with it, and received a genuine German passport. A participant said officials never raised fraud. — [Vice/Motherboard, Oct 2018](https://www.vice.com/en/article/peng-collective-artists-hack-german-passport); [Slashdot summary, 2018-10-09](https://slashdot.mozz.us/stories/18/10/09/191207/?score=5)
- **Europe-wide count:** border inspectors in Europe "have found over 1,000 passports with morphed photos", and nobody knows how many went undetected (article dated 10 May 2023). NTNU researchers work with Norwegian and European police on detection. — [ScienceNorway, 2023-05-10](https://www.sciencenorway.no/criminality-fraud-security/manipulated-photos-enable-two-people-to-use-the-same-passport-this-is-how-such-fraud-can-be-stopped/2194329)
- **Slovenia/Albania scheme:** Albanian citizens can buy a package containing a genuine Slovenian passport with a morph of the buyer and the real holder, plus an itinerary to Canada via Vienna and Warsaw (no dates or counts in the article). — [ScienceNorway, 2023-05-10](https://www.sciencenorway.no/criminality-fraud-security/manipulated-photos-enable-two-people-to-use-the-same-passport-this-is-how-such-fraud-can-be-stopped/2194329)
- **UNVERIFIED: Slovenian police count.** A search snippet attributed to "a Slovenian Police report from September 2021" a figure of "more than 40 morphing cases" detected at Ljubljana Airport Police in the previous 12 months, tied to the same Albanian route to Canada. The snippet appeared next to a Christoph Busch MAD presentation (2023), which timed out when fetched, and a targeted search did not confirm it. — [Busch MAD slides (not fetched)](https://www.christoph-busch.de/files/Busch-MAD-230606.pdf)
- **UNVERIFIED: German count.** A search snippet said an expert survey found "at least 1,000 passports with morphed facial images" detected in Germany in five years, with many more likely undetected. Its likely source is the IS&T Electronic Imaging 2021 paper on training border inspectors to detect morphs; I did not open it. — [IS&T EI 2021, "Improving Detection of Manipulated Passport Photos"](https://library.imaging.org/ei/articles/33/3/art00018)
- **Mali (Africa link):** according to Prof. Christoph Busch, many people in Mali who want to reach Europe buy passports carrying a morph of themselves and a European citizen of similar age and skin colour (no counts or dates). — [ScienceNorway, 2023-05-10](https://www.sciencenorway.no/criminality-fraud-security/manipulated-photos-enable-two-people-to-use-the-same-passport-this-is-how-such-fraud-can-be-stopped/2194329)
- **Netherlands:** an ICAO TRIP 2019 presentation reportedly mentions a Dutch passport issued from a morphed image, and calls the problem "relatively new and under-documented" (seen in a search snippet, PDF not opened). — [ICAO TRIP 2019, State of the art of Morphing Detection](https://www.icao.int:443/Meetings/TRIP-Symposium-2019/PublishingImages/Pages/Presentations/State%20of%20the%20art%20of%20Morphing%20Detection.pdf). A Jan 2020 University of Twente article cites "one documented case" of a criminal crossing a border on a morphed passport, plus journalist stunts, without details. It also says good morphs pass manual checks and standard automated checks, and that town-hall clerks used to imperfect photo matches may not spot a morph. — [U-Today, 2020-01-09](https://www.utoday.nl/science/67770/morphing-helps-criminals-across-the-border)
- **How morphs are detected (research or deployment, not case-attributed):** sensor-noise (PRNU) mixing, skin texture and geometry, and eye-region artefacts. One unnamed company is reportedly integrating morph detection into eGates. — [ScienceNorway, 2023-05-10](https://www.sciencenorway.no/criminality-fraud-security/manipulated-photos-enable-two-people-to-use-the-same-passport-this-is-how-such-fraud-can-be-stopped/2194329)

### Inferences
- The morph attack works where applicants **submit their own printed or digital photo**. Its target is high-mobility passports (EU, Schengen). An Ethiopian passport (low visa-free access) is a less attractive morph target than an EU passport an Ethiopian or Eritrean migrant might *use* abroad.
- Prior knowledge, not verified this session: Germany responded with a law requiring passport photos from 1 May 2025 to be taken digitally at the authority or by a certified photographer and sent securely. Several Nordic countries already capture photos live at enrolment. Live capture at issuance is the main real-world countermeasure, not border detection.
- If ICS captures the photo live at the appointment (see section 3), the classic morph path into Ethiopian passports is largely closed. The remaining risk is an insider injecting an image into the issuance system, which the 2021 INVEA case shows is plausible.

### Gaps
- No official yearly Frontex or Europol count of *morphed* documents detected was found. The ~1,000 figures come from researchers and press, not official statistics.
- No documented morph case in Ethiopia, Kenya, Djibouti, Sudan, Somalia or Eritrea was found.
- I could not confirm the Slovenian "40 cases" police report, and the source of the German "1,000 in five years" figure is unconfirmed.

## 2. Impostors vs counterfeits vs forgeries vs fraudulently obtained genuine documents (Frontex/EU)

### Takeaway
EU detections run at roughly 22,000 fraudulent documents and 17,000 fraudsters a year (2023). Since at least 2012, Frontex has reported a structural shift **away from false documents toward abuse of genuine documents**: impostors (look-alikes) and fraudulently obtained genuine passports. The Council links this shift to biometric security features making counterfeits harder. I could not retrieve a clean recent percentage split.

### Cited Findings
- 2023: Member States and Schengen Associated Countries reported **17,424 fraudsters using or possessing 22,395 fraudulent documents** at EU external borders (Frontex release, 2024-03-05). No breakdown by fraud type in the release. Frontex points to FIELDS (Frontex-Interpol Electronic Library Document System) as a visual-reference tool for examiners. — [Frontex, 2024-03-05](https://frontex.europa.eu/media-centre/news/news-release/an-integrated-approach-to-combat-document-and-identity-fraud-29m6RJ); [Biometric Update, 2024-03-12](https://www.biometricupdate.com/202403/iceland-updates-id-cards-as-frontex-warns-of-document-fraud-in-eu)
- Frontex Annual Risk Analysis 2012: reports of "a widespread shift away from false documents towards genuine document abuse, which includes impersonation, fraudulently obtained documents and abuse of legal channels." — [Frontex ARA 2012](https://www.frontex.europa.eu/assets/Publications/Risk_Analysis/Annual_Risk_Analysis_2012.pdf)
- A Council of the EU document notes that as biometric security features become more common in travel documents, abuse by impostors grows (quoted in a search summary). — [Council doc 9359/10 via Statewatch](https://statewatch.org/wp-content/uploads/2026/04/eu-council-eurojust-europol-frontex-int-sec-9359-10.pdf)
- PRADO glossary definitions: an impostor uses an assumed identity and "impostors always use genuine documents". A fraudulently obtained document is an authentic document issued on fraudulent source (breeder) documents, or issued fraudulently. — [Council PRADO glossary](https://www.consilium.europa.eu/prado/en/prado-glossary/prado-glossary.pdf)
- 2015 Frontex analysis (Scribd copy, not official): "most impostors were using authentic EU passports." — [Scribd copy of Frontex 2015 report](https://www.scribd.com/document/263406688/Raporti-i-pare-i-FRONTEX-per-2015-n)
- A 2026 summary of Frontex's outlook expects networks to use "fake documents, fraudulently obtained documents or genuine documents used by impostors", and stresses that confirming a document belongs to its holder is hard. — [VisasNews, 2026](https://visasnews.com/en/fake-documents-visa-misuse-and-tighter-checks-what-frontex-expects-at-europes-borders/)
- A Frontex pilot analysis on fraudulently obtained *visas* (2026) found most cases linked to asylum requests, with source countries including Russia, Türkiye, **Kenya**, India, Iran and China. — [Frontex pilot via Statewatch, 2026](https://statewatch.org/wp-content/uploads/2026/06/4782-2026-Frontex-Fraudulent-Document-Pilot.pdf)
- In Sept 2025 Frontex upgraded the FADO image standards so that member states can share images of genuine and fraudulent documents. — [Biometric Update, 2025-09](https://www.biometricupdate.com/202509/frontex-updates-document-fraud-detection-system-with-new-technical-standards)

### Inferences
- Impostor (look-alike) use of a genuine passport is the attack a live-face vs chip-photo 1:1 match catches best. It is also the attack trained officers miss most, because the document passes every physical check.
- Counterfeits and forgeries are still large in absolute numbers, especially of older non-chip documents, but are falling as a share as documents add chips.

### Gaps
- No percentage split (counterfeit / forged / impostor / fraudulently obtained / stolen blank) for 2020–2026 could be extracted. The Frontex ARA 2023 PDF downloaded as binary and could not be parsed. The writer should treat the "share" question as unanswered with numbers.
- No Frontex figures for Ethiopian, Eritrean or Somali nationals using fraudulent documents were retrieved.

## 3. Ethiopia / East Africa: real cases, issuance process, Fayda, e-passport, old passports

### Takeaway
The documented Ethiopian problem is **not morphing**. It is (a) mass use of forged or counterfeit documents (4,450 Ethiopians and 433 foreigners arrested in FY2025/26), (b) **insider fraud at issuance**: staff reused existing biometric profiles to issue genuine passports to other people, (c) **brokers and officials helping ineligible labour migrants exit** through Bole, and (d) counterfeits of the old non-chip passport circulating in Somalia and Uganda. Live photo and fingerprint capture at ICS appointments and Fayda de-duplication target issuance-side fraud. The Feb 2025 TOPPAN Gravity e-passport targets counterfeiting.

### Cited Findings
**Enforcement statistics**
- ICS FY2025/26 (reported 2026-07-20): **4,450 Ethiopians and 433 foreign nationals arrested for using forged documents**, 21 illegal brokers detained, **174 people accused of fraud in the online emergency passport system**, 24 properties sealed. In the same year ICS issued 1.6M+ passports and processed 7.2M travellers at air and land borders. — [Ethiomonitor, 2026-07-20](https://www.ethiomonitor.net/en/26020/); [FSX Business (21 detained)](https://www.fsxbusiness.com/ethiopia-detains-21-3)
- Ethio Negari (2025-08-06) reported "400 foreigners" arrested for passport fraud. This is probably an earlier or rounded version of the same figure. — [Ethio Negari, 2025-08-06](https://ethionegari.com/2025/08/06/ethiopia-arrests-400-foreigners-for-passport-fraud/)

**Insider and issuance fraud**
- **INVEA, Oct 2021:** at least 10 agency employees were arrested in Addis Ababa, Adama, Bahir Dar, Hawassa and Dire Dawa, with 2 more at large. They "used the profiles of people who had already received passports to create passports for individuals, criminals, and foreigners who had not yet given their fingerprints." Bribes ran up to 80,000 Birr per person, and the state lost more than 1M Birr. **Detected by a four-month internal audit of system data**, which found discrepancies. — [Ethiopian Monitor, 2021-10-28](https://ethiopianmonitor.com/2021/10/28/police-arrest-10-employees-of-invea-for-issuing-passports-illegally/)
- **Bole exit-facilitation ring, Jan 2021:** Federal Police and NISS arrested Immigration officials (headlines say 21, the body says 6 officials plus 5 employment-agency staff). Bole immigration officers allegedly worked with licensed employment agencies to send abroad workers who did not meet the legal criteria. 37 passports and more than 1M Birr were recovered. NISS says it was **detected through intelligence and investigation** (house searches), not technology. These are NISS claims as reported by FBC. — [Borkena, 2021-01-04](https://borkena.com/2021/01/04/ethiopia-arrests-immigration-officials-allegedly-involved-in-scandal)

**Counterfeits of the old passport**
- Biometric Update (2025-02-18), reporting on the launch: "the current passport is easy to counterfeit", and forged copies have circulated in **Somalia and Uganda**. — [Biometric Update, 2025-02-18](https://www.biometricupdate.com/202502/ethiopia-plans-new-biometric-passport-digital-visa-launch-this-month)

**Regional cases**
- South Africa (Secunda, 2024-09-19): a fake Home Affairs official was arrested with two Ethiopian nationals for passport fraud and theft. — [IOL, 2024-09-19](https://iol.co.za/news/crime-and-courts/2024-09-19-bogus-home-affairs-official-and-two-ethiopian-nationals-arrested-for-passport-fraud/)
- Kenya (2014): 9 people, including 3 Ethiopians and 2 Somalis, were charged over fake passports and visas. Some were arrested at JKIA, with alleged help from immigration officials. — [Citizen Digital](https://www.citizen.digital/news/9-charged-over-fake-passports-visas-76191)
- Southern route (Ethiopia–Kenya–Tanzania–Mozambique–South Africa): police raids in Kenya seized fake visas, passports and ID papers. Smugglers forge South African travel and identity documents, and migrants in Tanzania get fake South African documents. Average fee Horn of Africa to South Africa is about US$3,500 (2019). — [ISS ENACT, 2019-07-30](https://issafrica.org/enactafrica/enact-observer/kenya-now-a-key-transit-point-for-south-bound-migrants)
- About two-thirds of irregular Ethiopian migrants are smuggled through Kenya (2024 study). — [Frontiers in Human Dynamics, 2024](https://www.frontiersin.org/articles/10.3389/fhumd.2024.1249805)
- Somali nationals were detained at Bole with forged US and UK passports, reportedly produced in Mogadishu, about two years ago (search-snippet summary; article returned HTTP 500 and is UNVERIFIED). — [Horn Observer](https://hornobserver.com/articles/3030/Somalia-Airport-Officials-Dismissed-Amid-Human-Trafficking-Terror-Allegations-Linked-to-Forged-US-and-UK-Passports)

**Issuance process, Fayda and e-passport**
- **e-passport:** launched Feb 2025 by TOPPAN Gravity Ethiopia (2023 agreement) and produced locally. The chip holds fingerprint and facial data and is described as ICAO-compliant. Fees: 5,000 ETB standard, 25,000 ETB for 2-day service (Feb 2025). — [Biometric Update, 2025-02-18](https://www.biometricupdate.com/202502/ethiopia-plans-new-biometric-passport-digital-visa-launch-this-month); [Ethiomonitor, 2026-07-20](https://www.ethiomonitor.net/en/26020/)
- **Photo capture:** third-party guides say the process starts online, followed by an in-person appointment where **ICS takes the photograph and fingerprints**. Some guides still list submitted passport-size photos for renewals. Sources conflict, and none is an official ICS page. — [ethiopianpassport.online FAQ](https://ethiopianpassport.online/ethiopian-passport-faq/); [visafoto guide](https://visafoto.com/ethiopia/passport-application-online)
- **Breeder documents:** guides list Kebele ID or national ID, a birth certificate (one says "authenticated" for under-40s, which is conflicting), and the old passport for renewals. ICS urgent service reportedly requires a Fayda ID. Third-party sources, UNVERIFIED. — [ethiopianpassport.online FAQ](https://ethiopianpassport.online/ethiopian-passport-faq/)
- **Fayda link:** ICS agreed to add Fayda verification to passport issuance from **1 June 2025**. — [Addis Insight, 2025-04-26](https://addisinsight.net/2025/04/26/ethiopia-passport-services-to-require-national-id-fayida-starting-june-1/). By June 2026, ICS said passport applications would be processed using NIDP-held biometrics and would move fully online, reducing in-person visits. Fayda had **46M+ enrolled**, a target of 60M by end-2026, and 13M+ cards printed. The article does not say whether the passport photo comes from Fayda or is captured live. — [Biometric Update, 2026-06-23](https://www.biometricupdate.com/202606/ethiopia-links-digital-id-with-passport-system-in-utility-first-adoption-push); [Frontier Africa Reports](https://news.frontierafricareports.com/article/ethiopia-to-introduce-digital-id-based-passport-service-reducing-need-for-in-person-applications)
- **Fayda de-duplication:** the 12-digit FIN is issued only after "technical completion of the necessary duplication process" ("One Person One Identity"). — [id.gov.et](https://id.gov.et/)
- **Old passports:** one guide says old laminated passports stay valid until Sene 2017 E.C. (about July 2025). Another says they stay valid to their printed expiry. **Unresolved.** — [ethiopianpassport.online](https://ethiopianpassport.online/ethiopias-2025-biometric-passport-visa-system/)

### Inferences
- The INVEA case is the most relevant Ethiopian precedent. It is a **photo or identity substitution at the issuance database**: genuine passports issued under existing profiles. The chip (if any) and the printed page would be consistent with each other, so a border check comparing printed photo with chip would **not** catch it. A live-face vs chip 1:1 match would catch it only if the traveller is not the person in the chip.
- Moving passport issuance onto Fayda biometrics shifts the attack upstream. Whoever gets a false identity into Fayda (fraudulent breeder documents at kebele level, or an insider) gets a genuine e-passport. Fayda's 1:N de-duplication blocks *second* identities for already-enrolled people but not a *first* enrolment under a false name.
- If passport photos are drawn from Fayda records rather than captured live at ICS, Fayda enrolment photo quality and integrity become the passport's weak point. This is unconfirmed.
- The 4,450 forged-document arrests suggest volume is dominated by **forged or counterfeit documents**, very likely including old-style passports and supporting documents (visas, work permits). This is an inference: the article does not split by document type.

### Gaps
- No official ICS statement on (a) whether photos are always captured live, (b) the end-of-validity date for old non-chip passports, or (c) how many non-chip passports remain in circulation.
- No Ethiopian case with a technical breakdown (photo substitution on a physical page vs counterfeit vs impostor) was found. Amharic-language sources (BBC Amharic, Fana, ENA) were not searched in depth.
- I found no reporting on fraud trends after the e-passport launch (no before/after statistics).

## 4. Interpol SLTD usage by Ethiopia and Africa

### Takeaway
SLTD is the global stolen, lost and revoked document check reached through I-24/7. It is historically under-used, and Africa has been a focus of Interpol "STOP" operations that extend I-24/7 to border points. I found nothing on Ethiopia's SLTD connectivity or contribution volume.

### Cited Findings
- SLTD holds records of stolen, lost, revoked, invalid and stolen-blank travel and identity documents, reached through I-24/7. In 2017 it held about 75M documents from 175 countries. — [Interpol SLTD page](https://www.interpol.int/How-we-work/Databases/Stolen-and-Lost-Travel-Documents-database); [Interpol I-Checkit brochure, Nov 2017](https://www.interpol.int/content/download/12474/file/I-CheckIt_Brochure_nov2017_EN_05_LR.pdf)
- Interpol, at ICAO MRTD Nairobi 2015: "not all countries systematically search the database." — [ICAO Nairobi 2015](https://www.icao.int:443/Meetings/mrtd-Nairobi-2015/Documents/12_am_8_Sekaganda.pdf)
- STOP operations in Africa (2023) aim to extend I-24/7 to strategic border points and generated more than 40 SLTD hits. — [Interpol, 2023](https://www.interpol.int/en/News-and-Events/News/2023/Border-security-threats-focus-of-STOP-operations-in-Africa)

### Inferences
- SLTD catches stolen blanks and passports reported lost or stolen that are then used by impostors or altered with a substituted photo. It is cheap to add and complements face matching. The INVEA-type insider passports would not be in SLTD unless they were revoked.

### Gaps
- No data on whether Ethiopian border points (Bole, Moyale, Galafi/Djibouti, Metema) query SLTD systematically, or how many Ethiopian passports Ethiopia has reported to SLTD.

## 5. What detection actually caught real cases, and implications for a "printed photo vs chip vs live face" system

### Takeaway
In the documented cases, fraud was caught by **back-office audits, intelligence and police investigations, and trained officers**, not by border face technology. The Peng! morph was never caught: it was disclosed by the activists. A 3-way border check (printed photo, chip photo, live face) closes the impostor and page-substitution gaps well. It is blind to genuine passports issued under false or reused identities and to morphs enrolled at issuance, and it cannot run its chip leg on old non-chip passports.

### Cited Findings (detection attribution)
- INVEA insider ring: **internal 4-month data audit**. — [Ethiopian Monitor, 2021-10-28](https://ethiopianmonitor.com/2021/10/28/police-arrest-10-employees-of-invea-for-issuing-passports-illegally/)
- Bole exit ring: **NISS intelligence and house searches**. — [Borkena, 2021-01-04](https://borkena.com/2021/01/04/ethiopia-arrests-immigration-officials-allegedly-involved-in-scandal)
- Peng! morph: **not detected**; issued without question and disclosed by the activists. — [Vice, 2018](https://www.vice.com/en/article/peng-collective-artists-hack-german-passport)
- European morphs (1,000+): detected by **border inspectors** (method not given). Good morphs pass manual and standard automated checks. — [ScienceNorway, 2023](https://www.sciencenorway.no/criminality-fraud-security/manipulated-photos-enable-two-people-to-use-the-same-passport-this-is-how-such-fraud-can-be-stopped/2194329); [U-Today, 2020](https://www.utoday.nl/science/67770/morphing-helps-criminals-across-the-border)
- Ljubljana 2018: an Albanian man was flagged by a "special algorithm" (risk profiling, not face analysis) and arrested at the border. — [Eticas Foundation](https://eticasfoundation.org/?p=3928)
- Africa STOP ops: **SLTD database hits** (40+). — [Interpol, 2023](https://www.interpol.int/en/News-and-Events/News/2023/Border-security-threats-focus-of-STOP-operations-in-Africa)
- Kenya southern route: **police raids** seized forged documents. — [ISS ENACT, 2019](https://issafrica.org/enactafrica/enact-observer/kenya-now-a-key-transit-point-for-south-bound-migrants)

### Inferences: attack ranking for the Ethiopian border context
The ranking below is my synthesis from the cited evidence. Frequency is ordinal, not measured.

| Rank | Attack | Real-world frequency (Ethiopia / Horn) | Harm | Evidence | Caught by 3-way check (print vs chip vs live)? | What closes the gap |
|---|---|---|---|---|---|---|
| 1 | Counterfeit or forged **old non-chip** Ethiopian passport (including photo substitution on the data page) | High: 4,450 forged-document arrests FY25/26; old passport "easy to counterfeit", copies in Somalia and Uganda | Medium–high (migration, trafficking, foreigners posing as Ethiopians) | Ethiomonitor 2026; Biometric Update 2025 | **Partly.** No chip, so only a print-vs-live comparison is possible | **Non-chip mode**: image forensics on the data-page photo (reprint, lamination tamper, halftone/screen artefacts), MRZ consistency, and a lookup of the passport number in the ICS issuance database to fetch the enrolled photo (best fix) |
| 2 | Genuine passport **fraudulently obtained** (false breeder documents, insider reuse of profiles, bribed issuance) | Medium; documented 2021 INVEA and Bole rings | High: document is fully genuine and chip-valid | Ethiopian Monitor 2021; Borkena 2021 | **No** if the bearer is the enrolled face. Print, chip and live all agree | Issuance-side: Fayda 1:N dedup, ICS 1:N face and fingerprint dedup across passport records, audit analytics (the INVEA catch), stronger breeder-document checks |
| 3 | **Impostor / look-alike** using someone else's genuine passport (sold, lent, or stolen) | Medium (EU trend; likely to grow as e-passports make counterfeiting harder) | High | Frontex ARA 2012; Council doc; VisasNews 2026 | **Yes**, the core strength. Live face vs chip photo 1:1 at a strict threshold | Pair with SLTD lookup for stolen or lost documents, and fingerprint check against the chip where possible |
| 4 | Photo substitution on an **e-passport** data page (chip left intact) | Low so far (new document) | Medium | Inferred | **Yes**: print-vs-chip mismatch, plus passive authentication of the chip | Passive authentication (CSCA/DS cert validation), chip clone detection (active or chip authentication) |
| 5 | Forged **foreign** passports transiting Bole (for example fake US or UK passports from Mogadishu) | Medium at a transit hub | High (onward travel to the West, security risk) | Horn Observer (UNVERIFIED); 433 foreigners arrested | Partly; works only if the foreign chip reads and its certificate validates | ICAO PKD or master-list access, SLTD, document library (FIELDS or iFADO-type references) |
| 6 | **Morph enrolled at issuance** | Very low in Ethiopia (no documented case); about 1,000+ in Europe | High per case (two people share one passport) | ScienceNorway 2023; Vice 2018 | **Mostly no.** The chip holds the morph. Live-vs-chip may fail for one of the two people at a strict threshold | Issuance-side single-image MAD on submitted photos; enforce live capture at ICS; differential MAD at the border (live vs chip) as an add-on |

**Implications for the TOPPAN Security Ethiopia challenge:**
- A "printed photo vs chip vs live face" system is well matched to attacks 3 and 4 and partly to 5. It misses attack 2 by design, and attack 1, the largest volume, unless it has a **non-chip fallback**.
- During the transition, the highest-value add-on is a **non-chip passport mode**. Read the MRZ, query the ICS issuance record for the enrolled photo, and match the live face against it, with photo-page forensics as a secondary signal. This turns the old passport's weakness (no chip) into an online check.
- **SLTD and national watch-list lookups** are cheap and catch stolen or lost passports used by impostors.
- **Issuance-side modules** (MAD on any submitted or uploaded photo, especially as applications move online; ICS–Fayda cross-dedup; anomaly audit) address the fraud Ethiopia has actually documented: insider and fraudulently obtained genuine passports. They fall outside a pure border product but can be pitched as an extension.
- Moving applications fully online (June 2026) raises the risk of **uploaded or manipulated photos**, which includes morphs, unless photos are taken from Fayda's live-captured enrolment or captured live at ICS.

### Gaps
- No measured split of attack types for Ethiopia exists in public sources. The ranking is an inference.
- No public data on how Ethiopian border officers detected the 4,450 forged-document cases (training, UV/IR document readers, database checks).
- Whether Ethiopian borders already run passive authentication or have ICAO PKD membership was not established in this session.
