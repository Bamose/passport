# Document-side and chip-side verification of passport photo genuineness (for a real-time border check)

Scope: techniques beyond face AI that show a passport portrait is genuine and unaltered (the eMRTD chip, physical/optical security features, digital seals and watermarks, enrolment trust), and how they fit into a fast border workflow. Research date: 29 Nov 2026. Context: Toppan Security Ethiopia challenge "Fake passport photos caught in real time".

## 1. ICAO Doc 9303 eMRTD chip: access, DG2, Passive Authentication, anti-cloning, three-way match, read times

### Takeaway
The chip is the strongest document-side check on a portrait. Access control (BAC/PACE, keyed from the MRZ) opens the chip. Passive Authentication (PA) proves the DG2 face image was signed by the issuer and has not changed. Active Authentication (AA) or Chip Authentication (CA) proves the chip is not a clone. Comparing DG2 to the live face is mandatory in Frontex practice. DG2-vs-printed-portrait is recommended to catch substituted data pages, at a cost of about 10% FRR. The new Ethiopian ePassport (Toppan Security Ethiopia, Feb 2025) supports BAC, PACE, EACv1, PA and AA, so all of these checks can run on it.

### Cited Findings
- **Ethiopian ePassport chip:** RFID chip in the back cover. Supports "BAC / EACv1 / PACE / PA & AA". Chip EAL 6+, OS EAL 4+ (BAC) / 5+ (SAC-EAC). Stores 2 fingerprints. Polycarbonate data page. ICAO Doc 9303 compliant. — [Toppan Security, ID4Africa 2025 presentation](https://www.id4africa.com/2025/files/PS4-1-Toppan-FINAL.pdf)
- **Ethiopian ePassport launch:** Launched and issued from Feb 2025, produced domestically by Ethiopian Investment Holdings and TOPPAN Security Ethiopia. The JV is 51% Toppan, 49% EIH. A US$55M plant at Bole Lemi Industrial Park prints the passports, and a second passport/ID factory (Bole Lemi II) was due for completion in early 2026. — [Biometric Update, Feb 2025](https://www.biometricupdate.com/202502/ethiopia-and-toppan-mark-official-launch-of-new-biometric-passport); [IDTechWire](https://idtechwire.com/ethiopia-launches-first-domestically-produced-electronic-passport-with-biometric-features/); [Biometric Update, Dec 2023 (original agreement, entity then called Toppan Gravity Ethiopia)](https://www.biometricupdate.com/202312/ethiopia-moves-closer-to-epassports-and-digital-id-with-toppan-agreement)
- **Data groups and protocols an e-gate must support (Frontex):** Read and decode EF.SOD, EF.COM, DG1, DG2, DG14 and DG15 (plus DG3 if fingerprints are used). Support PA, BAC, PACE, AA and CA (plus Terminal Authentication if fingerprints are used). BAC or PACE "MUST be performed prior to reading data groups". AA or CA "MUST be performed if supported". If both are supported, only CA is required. — [Frontex Best Practice Technical Guidelines for ABC Systems, Sept 2015 (v2.0, published 2016)](https://www.statewatch.org/media/2152/eu-frontex-abc-best-practice-guidelines-08-15.pdf)
- **Passive Authentication sub-steps (Frontex):**
  1. EF.SOD signature verification.
  2. DS certificate signature verification against the CSCA.
  3. Certificate validity period check.
  4. DS certificate revocation status.
  5. EF.SOD vs EF.COM comparison.
  6. Data-group hash integrity check, which is what proves DG2 is unaltered.

  Further checks are DG1 vs optical MRZ, and the issuing country in DG1 vs the country in the DS certificate. The result is not "Passed" if any sub-step fails. — [Frontex 2015](https://www.statewatch.org/media/2152/eu-frontex-abc-best-practice-guidelines-08-15.pdf)
- **PA trust anchors:** "If it cannot be verified that the DS certificate originates from a trusted source… the result of the entire e-Passport data verification process… is thus rendered useless." Systems must use a trusted certificate store, ideally centralised. The ICAO PKD and Master Lists published by national authorities may serve as external sources. Systems must handle an EF.SOD that carries zero or more DS certificates, and should be able to fetch a DS certificate from the PKD. — [Frontex 2015](https://www.statewatch.org/media/2152/eu-frontex-abc-best-practice-guidelines-08-15.pdf)
- **PA as the minimum check:** ICAO describes PA as confirming that chip data came from the issuing authority and was not altered. It is the minimum validation step. A separate process (AA/CA) shows the chip is not a clone. — [ICAO PKD ePassport Validation Roadmap](https://www.icao.int/icao-pkd/epassport-validation-roadmap-tool-system-requirements)
- **Where the specs live:** Doc 9303 Part 11 (8th ed., 2021) covers PA (sections 5.1 and 8.3), AA, PACE and Chip Authentication Mapping (PACE-CAM). ICAO's Supplemental Access Control TR (2014) folds in CA and CAM. — [ICAO Doc 9303 Part 11](https://www.icao.int/Security/FAL/TRIP/PublishingImages/Pages/Publications/Doc%209303%207th%20Part11.pdf); [ICAO TR Supplemental Access Control v1.1](https://www2023.icao.int/Security/FAL/TRIP/Documents/TR%20-%20Supplemental%20Access%20Control%20V1.1.pdf)
- **Clone detection logic (Inverid):** In AA and CA the chip proves it holds a private key that cannot be read out, so a copied chip fails. A clone with self-generated keys would pass the challenge but fail PA, because its public key in DG15/DG14 would not match the signed hashes. — [Inverid blog: cloning detection](https://www.inverid.com/blog/cloning-detection-epassports)
- **Three-way match (Frontex):** The face verification unit MUST compare the DG2 reference with the live image. It is RECOMMENDED also to compare DG2 with the portrait cropped from the data-page scan, to detect "forged data pages (substitution of printed face image)". Because of optical security features over the portrait, the DG2-vs-crop comparison "may result in a FRR of about 10 per cent", so it should alert an officer rather than reject the traveller. DG2 may be JPEG or JPEG2000. Face verification should run at FAR 0.001. — [Frontex 2015](https://www.statewatch.org/media/2152/eu-frontex-abc-best-practice-guidelines-08-15.pdf)
- **Colour portraits and the chip:** Toppan argues that a colour laser-engraved portrait (CHROMA) matches the colour DG2 image better, so officers and machines compare like with like. — [Biometric Update, Nov 2025](https://www.biometricupdate.com/202511/new-color-laser-engraving-tech-from-toppan-security-adds-realism-of-skin-tone)
- **Read-time benchmarks:**
  - Frontex target: optical images of the data page captured within 2 s on average.
  - Frontex target: chip read of at least EF.SOD, EF.COM, DG1 and DG2 from a typical first-generation e-passport "SHOULD NOT take more than 8 seconds".
  - Frontex target: one face verification attempt at most 1 s. Face capture including quality assessment at most 1 s per frame.
  - [Frontex 2015](https://www.statewatch.org/media/2152/eu-frontex-abc-best-practice-guidelines-08-15.pdf)
  - Inverid (mobile NFC, ReadID data): average successful chip read about 7.5 s. Passports (P/PE) about 6 to 7 s, ID cards about 8 to 9 s. By country, South Korean documents about 3 s, Swiss about 7 s. — [Inverid: how fast are document chips read](https://inverid.com/blog/how-fast-are-document-chips-read)

### Inferences
- **Most of the chip read time is DG2.** DG2 is usually the largest data group read (a JPEG/JPEG2000 face, typically tens of KB), and PACE adds key agreement. On a good desk reader the total chip step is typically a few seconds. Phone NFC is slower and more sensitive to antenna placement. This is background knowledge, consistent with the 6 to 8 s figures above but not separately sourced.
- **What a "photo swap" attack has to beat:**
  - Swapping the printed portrait on a polycarbonate data page does not change DG2. The DG2-vs-print comparison (plus optical checks) catches it.
  - Changing DG2 breaks the PA hash.
  - Cloning a lost or stolen genuine chip is caught by AA/CA.
  - The remaining hole is a morph that was enrolled at issuance and is therefore legitimately signed. No document check can catch that; it has to be stopped at issuance (Section 5) or at the border with morph-attack detection.
- **For Ethiopian passports, AA is the anti-clone check to run.** The Toppan slide lists AA and EACv1. It does not explicitly list CA, although EACv1 normally includes CA (inference, unverified).
- **Because the DG2-vs-print FRR is about 10%, a startup should treat it as a risk score.** It should send a traveller to an officer for a closer look, not reject them outright. Better cropping/normalisation, or comparing under IR, could lower that FRR.

### Gaps
- Exact DG2 size, image format and chip read time for the Ethiopian passport: not found.
- Whether Ethiopian chips implement CA or PACE-CAM in addition to AA: not confirmed.
- Whether Ethiopian chips store the colour (CHROMA) portrait: not confirmed. The CHROMA rollout is cited for Argentina, not for Ethiopia.
- I did not read the Doc 9303 Part 11 normative text directly. The protocol detail above comes from the Frontex guidelines and secondary sources.

## 2. Open-source and commercial tooling (readers, SDKs, PKI data) — licences and costs

### Takeaway
A low-cost pilot can be built on open-source libraries. JMRTD (Java/Android, LGPL) and NFCPassportReader (iOS) handle BAC/PACE, DG2 extraction, PA and AA, and an MRZ OCR step feeds the access keys. Commercial SDKs and readers (Regula, Inverid ReadID, IDEMIA, Thales, Veridos, Keesing) add optical authenticity databases and certified PKI handling. Their prices are not published. The trust data can be obtained cheaply: the ICAO PKD download and the ICAO and German Master Lists are free. Commercial use of ICAO data needs an agreement, through a private-sector pilot that becomes a paid programme in 2027.

### Cited Findings
- **JMRTD:** An "open source Java implementation of the MRTD standards as specified by ICAO". It supports Java and Android. — [JMRTD](https://jmrtd.org/); [JMRTD about](https://jmrtd.org/about.shtml)
- **tananaev/passport-reader:** An open-source Android NFC e-passport reader app built on JMRTD (LGPL 3.0 dependency). — [GitHub tananaev/passport-reader](https://www.github.com/tananaev/passport-reader). The search snippet did not confirm PA support; check the source.
- **Other open-source readers:**
  - RomainL972/passport-reader: an Android app that other apps can call through an intent. — [GitHub](https://www.github.com/RomainL972/passport-reader)
  - ajmrtd: an old Android client for JMRTD. — [SourceForge](https://sourceforge.net/projects/ajmrtd/)
  - AndyQ NFCPassportReader: iOS, supports Active and Passive Authentication. — [NFCPassportReader docs](https://docsearch.algolia.com/mcp/docs/repo/andyq/nfcpassportreader)
- **Inverid ReadID:** A commercial NFC verification product that runs PA plus AA/CA clone detection. It publishes read-time analytics (Section 1). — [Inverid](https://www.inverid.com/nfc-technology-identity-verification); [Inverid security mechanisms overview](https://inverid.com/blog/overview-security-mechanisms-epassports)
- **Regula Document Reader SDK:**
  - Checks image patterns in visible, IR and UV light.
  - "Photo embedding" check: verifies whether the portrait is glued or printed per its documents database. For non-luminescent photos it checks the photo area for substitution.
  - Checks for the presence of primary, secondary and ghost portraits.
  - Cross-checks portraits through Regula Face SDK, including portrait vs ghost portrait in MLI-type dynamic elements.
  - [Regula docs: authenticity](https://docs.regulaforensics.com/develop/doc-reader-sdk/overview/authenticity/); [Regula portrait cross-checks](https://regulaforensics.com/news/regula-enhances-authenticity-checks-with-portrait-cross-checks/); [Biometric Update 2023](https://www.biometricupdate.com/202306/regula-updates-id-document-scanning-to-detect-image-forgeries-snuff-out-ghost-images); [Regula photo substitution blog](https://regulaforensics.com/blog/photo-substitution-in-id-documents/)
- **Adaptive Recognition:** Passport-reader software with built-in digital decoding of Jura IPI. — [Adaptive Recognition PR](https://adaptiverecognition.com/app/uploads/2020/10/06082132/soft-PR-a4-201005.pdf)
- **ICAO PKD participation (for states, not startups):** One-time registration fee US$15,900. Annual fee US$20,795 in 2025. — [ICAO PKD 2025 fee schedule](https://www.icao.int/sites/default/files/2025-06/B-Fin-247-PKD-Fee-Schedule-2025.pdf); [ICAO PKD regulations](https://www.icao.int/Security/FAL/PKD/Documents/ProceduresandRegulationsfortheICAOPKD/ICAO%20PKD%20Regulations_Version_July2020.pdf)
- **Free PKD download and its terms:** Non-participants can download PKD contents free at download.pkd.icao.int. The ICAO Master List (CSCA certificates passed through diplomatic channels) is free to download. Its terms limit use to "personal/organizational non-commercial use". The latest version listed at search time was July 2024, with 450 certificates. — [ICAO Master List page](https://www.icao.int/icao-pkd/icao-master-list); [ICAO PKD FAQ](https://www.icao.int/icao-pkd/frequently-asked-questions)
- **ICAO PKD Private Sector Pilot:**
  - Started Dec 2021. About 50 companies participate.
  - Authorised entities may use the public PKD and Master List downloads to validate travel documents.
  - Signed enrolment agreements are due by 16 Aug 2026. A new PKD system launched in March 2026.
  - A full-scale, paid programme is expected in 2027. Contact: icao-pkd@icao.int.
  - [ICAO PKD private sector pilot](https://www.icao.int/icao-pkd-private-sector-pilot)
- **German Master List (BSI):** Downloadable as a DER-encoded ZIP. The German page says the July 2024 list holds 531 CSCA and link certificates from 108 countries; the English page gives 10 Apr 2024, 526 certificates, 109 countries. Commercial use is allowed under conditions: no advertising, and no implied cooperation with BSI. — [BSI German Master List](https://bsi.bund.de/SharedDocs/Downloads/DE/BSI/ElekAusweise/CSCA/GermanMasterList.html); [BSI CSCA (EN)](https://www.bsi.bund.de/EN/Themen/Oeffentliche-Verwaltung/Elektronische-Identitaeten/Public-Key-Infrastrukturen/CSCA/csca.html)
- **BSI guidance for inspection systems:** TR-03135 covers machine authentication of MRTDs for public-sector applications. TR-03105 covers test plans for inspection systems. — [BSI TR-03135](https://www.bsi.bund.de/EN/Themen/Unternehmen-und-Organisationen/Standards-und-Zertifizierung/Technische-Richtlinien/TR-nach-Thema-sortiert/tr03135/tr-03135.html); [BSI TR-03105](https://www.bsi.bund.de/dok/TR-03105-en)
- **Extended Access Control (fingerprints, DG3) needs state-issued terminal certificates.** Terminal Authentication requires card-verifiable certificates in a CVCA → Document Verifier → Inspection System chain, issued by the passport's issuing state (BSI TR-03110). A startup cannot get these without the issuing state. The face (DG2) does not need EAC. — [Frontex 2015](https://www.statewatch.org/media/2152/eu-frontex-abc-best-practice-guidelines-08-15.pdf)

### Inferences
- **Minimal pilot stack:**
  - Android phone or a USB PC/SC NFC reader.
  - MRZ OCR, for example an open-source OCR model or library, to derive BAC/PACE keys.
  - JMRTD for PACE/BAC, DG1/DG2/DG14/DG15, SOD parsing and AA.
  - Signature verification with standard crypto libraries (Bouncy Castle) against the Ethiopian CSCA.
  - A face matcher comparing DG2, the data-page crop and the live capture.
  - Licence note: LGPL lets you use JMRTD in a proprietary app if you link to it dynamically and preserve LGPL rights (general LGPL understanding, not legal advice).
- **Getting the Ethiopian CSCA:** The most direct route is to ask the sponsor (Toppan Security Ethiopia) and Ethiopia's Immigration and Citizenship Service (ICS) for the Ethiopian CSCA certificate, and DS certificates or a CRL if the SOD does not carry them. Ask also for specimen or test passports, possibly test-key-signed. That avoids dependence on PKD membership.
- **For foreign passports:** Use the free ICAO and German Master Lists for a non-commercial pilot, and enrol in the ICAO private-sector programme for commercial deployment.
- **Optical authenticity depends on reference data.** It needs a document template database: the Regula, Keesing and Thales/IDEMIA document libraries. For an Ethiopia-only pilot, the sponsor could supply reference images of the Ethiopian polycarbonate data page under white, UV and IR light. That data is what makes a pattern-check database possible.

### Gaps
- Pricing for Regula, Inverid ReadID, IDEMIA, Thales, Veridos and Keesing (Documentchecker / AuthentiScan): not public in anything I found. Ask the vendors for quotes.
- Whether Ethiopia is an ICAO PKD participant, and whether its CSCA is in the ICAO or German Master Lists: not confirmed. The participants page was only partly visible ([ICAO PKD participants](https://www.icao.int/icao-pkd/participants)).
- I did not verify pypassport's current maintenance status or licence.
- Hardware costs (desk readers, multispectral scanners): not found.

## 3. Physical and optical security features protecting the portrait, and machine verification

### Takeaway
The Ethiopian polycarbonate data page (Toppan) has an HRI hologram, OVM, IPI (Jura's Invisible Personal Information encoded in the portrait), a clear window, colour-switch features, microtext, guilloches and deliberate errors. Several of these bind the portrait to the document. A multispectral reader (white, UV-A and IR light, at 385 PPI or more) can check them automatically:
- MRZ IR visibility (B900 ink)
- UV brightness (no bright paper or glue)
- Pattern checks against a template database
- Ghost/secondary portrait vs main portrait
- Decoding of IPI data hidden in the portrait

Toppan's newest portrait technology is CHROMA, a full-colour laser engraving into polycarbonate launched in Nov 2025.

### Cited Findings
- **Ethiopian ePassport physical features (Toppan slides):**
  - Polycarbonate data page.
  - "First-of-its-kind Dynamic Gold Foil" on the cover, and a unique shifting image on the cover.
  - Colour switch and clear window on the PC data page and visa pages.
  - Inside front cover: "Three-Level Incode Image (0°/45°/90°)", OVI (gold/green), relief, line-width microtext, deliberate error, art screen, geometric background, microtext.
  - PC data page: IPI, art screen, HRI hologram, OVM, microtext, deliberate error, guilloches.
  - [Toppan ID4Africa 2025](https://www.id4africa.com/2025/files/PS4-1-Toppan-FINAL.pdf)
- **Jura IPI (Invisible Personal Information):** Encodes personal data inside the primary portrait, protecting the portrait and data against tampering and unauthorised personalisation. It is invisible to the naked eye and verified with a plastic decoder lens or software. E-IPI is a 2D-barcode variant readable by Jura software on a passport reader or by a smartphone app. D-IPI is a digital variant. Jura says several dozen countries use IPI. — [Jura Travel & ID](https://jura.hu/?p=297); [EUIPO encrypted images](https://euipo.europa.eu/anti-counterfeiting-and-anti-piracy-technology-guide/marking-technologies/encrypted-images)
- **Latent scrambled image:** Regula describes it as an image hidden in the background or portrait by strokes or raster elements. It is decoded with filters or software. — [Regula glossary](https://regulaforensics.com/glossary/documents/latent-scrambled-image-invisible-personal-information)
- **Toppan CHROMA:** "the world's first laser technology to deliver full-colour, photo-realistic, personalization" on polycarbonate. Photosensitive cyan, magenta and yellow dyes are fused into the polycarbonate with a single beam, and Toppan claims the result is durable and tamper-proof. Toppan announced it for Africa rollout in Nov 2025. It has been deployed in Argentina's new ePassport, which High Security Printing named Best New Passport 2026. — [Biometric Update, Nov 2025](https://www.biometricupdate.com/202511/new-color-laser-engraving-tech-from-toppan-security-adds-realism-of-skin-tone); [Biometric Update, Jul 2026](https://www.biometricupdate.com/202607/toppan-adds-to-award-collection-for-new-color-laser-id-printing-technology); [Identity Week](https://identityweek.net/toppan-security-launches-new-laser-colour-technology-for-id-documents-chroma); [Keesing Platform](https://platform.keesingtechnologies.com/chroma-toppan-securitys-unique-new-laser-colour-technology/)
- **MLI/CLI and covert encoded images:** HID describes CLI/MLI (changeable/multiple laser image), a lens-based feature that shows different images, such as a portrait and data, at different angles. It also describes a covert image in the data page that is revealed only from the IR scan with GSSC decoding software. GSSC worked with GET/Toppan on the eP600 passport printer. — [HID blog](https://blog.hidglobal.com/ko/node/32629)
- **Mandatory optical checks in Frontex e-gates:**
  - MRZ consistency via check digits.
  - B900 ink: the MRZ must be fully visible in the IR image.
  - UV-A brightness: no bright paper or glue remains visible.
- **Optional optical checks:** MRZ vs VIZ, and pattern checks (UV/IR/visible) against a database that is regularly updated and maintainable by the operator. Black-box databases are "NOT RECOMMENDED".
- **Reader hardware:** Must capture IR, UV-A and visible light at 385 PPI or more, with shielding from ambient light.
- Source for the Frontex points above: [Frontex 2015](https://www.statewatch.org/media/2152/eu-frontex-abc-best-practice-guidelines-08-15.pdf)
- **Regula automates parts of this:** portrait embedding and substitution checks, ghost/secondary portrait presence, cross-comparison of portraits including MLI ghost images, and IR/UV pattern checks. — [Regula docs](https://docs.regulaforensics.com/develop/doc-reader-sdk/overview/authenticity/); [Regula news 2023](https://regulaforensics.com/news/regula-enhances-authenticity-checks-with-portrait-cross-checks/)
- **IDEMIA:** LASINK is a laser-engraved colour portrait. IDEMIA argues that pairing two portrait technologies makes it very hard to tamper with both the main and secondary portraits. — [IDEMIA Securing ID credentials brochure 2022](https://www.idemia.com/wp-content/uploads/2022/09/securing-id-credentials-idemia-brochure-202209.pdf); [IDEMIA optical machine authentication brochure](https://www.idemia.com/wp-content/uploads/2021/02/optical-machine-authentication-idemia-brochure-201906.pdf)
- **G+D "Clip ID":** A digital-fingerprint approach to passport portrait security. Only the title was seen. — [G+D Clip ID](https://www.gi-de.com/en/spotlight/security-stories/clip-id-putting-passport-security-in-the-picture)
- **Feature reference:** The EU PRADO glossary is a reference for feature definitions (ghost image, MLI, IPI, OVD). — [PRADO glossary](https://www.consilium.europa.eu/prado/En/prado-glossary/prado-glossary.pdf)

### Inferences
- **Fastest automated portrait checks for an Ethiopian passport scan, in order:**
  1. UV-A: no bright substrate or glue around the portrait. A laser-engraved polycarbonate portrait cannot be "glued", so any glue fluorescence is a red flag.
  2. IR: MRZ visible. Laser-engraved carbon images normally show up in IR while many inks do not (background knowledge, not sourced).
  3. Pattern/template check of the data page.
  4. Ghost/secondary portrait vs main portrait (face match).
  5. IPI decode from the portrait (Jura software or an SDK) and compare it with the MRZ/DG1 data.
  6. Main portrait vs DG2.
- **Steps 4, 5 and 6 are portrait-specific.** Each ties the printed image to independent data. A forger who swaps or retouches the photo must defeat all three.
- **Why coaxial light matters:** Coaxial (retro-reflective) illumination is commonly used to reveal laminate and OVD overlays and surface relief over the portrait, which shows when a patch or relaminated area has been tampered with. This is background knowledge; I found no primary source in this session.
- **Toppan's own technologies are the sponsor's leverage.** IPI-in-portrait (Jura feature) and CHROMA colour engraving suit "photo genuineness in real time" well, provided Toppan shares decoder keys or SDKs and reference images.

### Gaps
- No primary source in this session for exactly how coaxial light is used in Regula/Keesing readers.
- No confirmation whether the Ethiopian data page includes a ghost/secondary portrait or MLI/CLI. The slide lists IPI, OVM, HRI hologram and others, but the ghost image is not explicitly named (the slide was text-only extraction).
- No public detail on IPI decoding keys or the licensing model for third-party readers. It likely requires Jura/Toppan cooperation.
- Tactile features and "photo-in-hologram" on the Ethiopian passport: not confirmed.
- I found no Toppan-specific digital watermark or steganography product for portraits, beyond IPI (a Jura feature appearing on the Toppan-produced page) and CHROMA.

## 4. Digital seals (ICAO VDS / VDS-NC, 2D barcodes with signed face data) and portrait watermarking

### Takeaway
The other way to bind a printed photo to the issuer is a signed 2D code, either ICAO VDS (Doc 9303 Part 13) or a vendor seal such as IDEMIA DocSeal. It carries a portrait descriptor or face image that a scanner re-computes and compares, or a digital watermark (Digimarc/Jura) embedded in the portrait. ICAO's 8th-edition VDS work adds a 2D face image kind restricted to MRTDs. This matters mostly for non-chip documents, or as an extra layer, because the eMRTD chip already provides signed DG2.

### Cited Findings
- **What a VDS is:** A cryptographically signed data structure of document features, printed as a 2D barcode (Doc 9303 Part 13). VDS-NC (non-constrained) includes the signer certificate in the barcode, which eases verification. Its main use has been health proofs. — [ICAO Doc 9303 Part 13](https://www.icao.int:443/publications/Documents/9303_p13_cons_en.pdf); [ICAO VDS-NC spec](https://icao.int/vdsnc-spec); [ICAO visible digital seals](https://www.icao.int/CDI/visible-digital-seals)
- **Face images in VDS (2023 ICAO TRIP deck):** Doc 9303 8th ed. adds a "2D Face Image Kind – restricted to MRTD", and a 3D shape representation must not be used. The deck also notes VDS has no privacy protection. — [ICAO TRIP 2023 presentation](https://www.icao.int:443/Meetings/TRIP-Symposium-2023/Documents/RAJESHKUMAR.pdf). This is a secondary slide deck; verify against the normative Part 13.
- **Conflicting statement on signatures:** The same deck says VDS-NC is "required to be human readable, with signature optional", which conflicts with the general description of VDS as signed. Check the current spec. — [ICAO TRIP 2023](https://www.icao.int:443/Meetings/TRIP-Symposium-2023/Documents/RAJESHKUMAR.pdf)
- **IDEMIA DocSeal:** A 2D code holding a portrait descriptor and biographical data. The scanner re-computes the descriptor from the printed portrait and compares, so "any alteration in the main portrait or personal data will be easily detected". — [IDEMIA brochure 2022](https://www.idemia.com/wp-content/uploads/2022/09/securing-id-credentials-idemia-brochure-202209.pdf)
- **Digimarc and Jura (2005):** Digital watermarks for travel documents that link printed text, artwork and portrait with chip data, including the stored face, to protect against photo substitution, data alteration and chip attacks. — [SecureIDNews](https://www.secureidnews.com/news-item/digimarc-and-jura-developing-digital-watermarks-for-travel-documents/); [The Paypers, Digimarc IDMarc](https://thepaypers.com/news/new-version-of-digimarc-idmarc-now-available--725854)
- **ICAO TAG-MRTD working paper:** States a requirement that watermark information must not be extractable from one photo and insertable into another. — [ICAO TAG-MRTD/16 WP008](https://www.icao.int:443/Meetings/TAG-MRTD/Documents/Tag-Mrtd-16/TagMrtd16_008_en.pdf)
- **Research direction (2025 survey):** Deep data hiding and watermarking for ICAO-compliant face images adds tamper evidence after capture, which presentation-attack detection alone does not give. — [arXiv 2508.19324](https://arxiv.org/abs/2508.19324v1); see also fragile watermarking via deep steganography, [arXiv 2504.13759](https://arxiv.org/abs/2504.13759v1)
- **Patent background:** Digital watermarking for identification documents. — [US8543823B2](https://patents.google.com/patent/US8543823)

### Inferences
- **For the Ethiopian ePassport, a VDS is redundant with the chip at the border.** It could still add value in two cases: offline or phone-camera checks when NFC fails, and for Ethiopian non-chip documents (older passports, visas, the Fayda national ID card), as a signed barcode with a compact face template.
- **A "signed face template" barcode is a natural issuer-side feature to pitch to Toppan.** Toppan could print it on future documents.
- **Watermarks embedded in the portrait (IPI-like or Digimarc-like) catch "photo-only" substitution.** They work with a phone camera, without NFC.

### Gaps
- Normative field-level detail of the Doc 9303 Part 13 face image feature: not retrieved.
- Current (2026) deployment of Digimarc or IDEMIA portrait watermarks in specific passports: not found.

## 5. Live-enrolment trust: Germany's 2025 digital-photo rule, the EU trend, relevance to Ethiopia

### Takeaway
Since 1 May 2025, Germany accepts only digitally captured biometric photos for passports and IDs. They are taken at the authority, or by certified photographers sending them over secure channels, to stop morphs entering at issuance. Bundesdruckerei's PointID terminals are deployed at more than 5,500 locations. Even so, Fraunhofer and IDEMIA warn that this is not complete protection.

The point for Ethiopia: a signed chip only guarantees whatever photo was enrolled. A morph accepted at issuance passes every document check, so live capture at ICS offices is the issuance-side complement to border checks.

### Cited Findings
- **The German rule:** From 1 May 2025 only digital biometric passport photos are permitted. The 2020 law required photos to be taken at an authority, or submitted digitally by a photographer over secure channels, to prevent multiple identities being attached to one document through morphing. — [German Federal Government](https://www.bundesregierung.de/breg-en/issues/pass-und-ausweiswesen-1757796); [Biometric Update 2020](https://www.biometricupdate.com/202006/germany-bans-passport-photo-morphing-to-prevent-biometric-spoofs-at-border-checks)
- **Rollout:** Bundesdruckerei's PointID live enrolment system is at more than 5,500 locations, offices or certified kiosks. This is a secondary source. — [IDTechWire](https://idtechwire.com/germany-deploys-live-enrollment-system-to-mitigate-passport-morphing-risk/)
- **Fraunhofer IGD's caveat:** Digital photos offer "better protection – but not complete security". Certified digital processes can still be undermined by human error at authorities or untrustworthy service providers. — [Fraunhofer IGD 2025](https://www.igd.fraunhofer.de/en/media-center/news-from-the-institute/2025/legal-amendment-on-biometric-passport-photos-effective-may-1-2025.html) (full article text not retrieved; caveat from search snippet)
- **IDEMIA's caveat:** The morphing ban is only a first step. Fraunhofer's view is that fraudsters can still use lost or stolen genuine documents of look-alikes (impostor fraud). — [IDEMIA 2020](https://www.idemia.com/news/german-passport-law-adjustments-ban-morphing-only-first-step-fight-against-fraudsters-2020-08-31)
- **Ethiopia's issuance chain (Toppan slides):** Online portal application, then biometric capture at an enrolment centre, then electronic storage, then issuance. ICS ePass Portal for applications and appointments. — [Toppan ID4Africa 2025](https://www.id4africa.com/2025/files/PS4-1-Toppan-FINAL.pdf)

### Inferences
- **Questions for the sponsor:** Does ICS capture photos live at enrolment, or accept uploaded or printed photos? Is morph-attack detection (single-image or differential MAD) run at issuance? Is there a 1:N de-duplication against the national or Fayda database? Each one changes how far a border check can trust DG2.
- **A pitch combining both sides is stronger than a border-only tool.** Issuance: live capture plus MAD. Border: chip PA/AA plus a three-way face match plus optical checks.

### Gaps
- No primary source on Ethiopian ICS photo-capture policy (live vs submitted photo).
- No EU-wide regulation on live enrolment confirmed in this session. I found Germany's rule only.
- No full text of the Fraunhofer 2025 article (page truncated).

## 6. End-to-end border workflow times and what "real time" means

### Takeaway
Frontex's component budgets fit a total of roughly 10 to 15 seconds:
- data-page optical capture at most 2 s
- chip read of EF.SOD/COM/DG1/DG2 at most 8 s
- face capture at most 1 s per frame
- face comparison at most 1 s

Measured e-gate transactions are typically 10 to 20 s per traveller, against about 60 s for a manual desk. "Real time" for this challenge therefore plausibly means returning a combined document, chip and portrait verdict within a few seconds of the chip read, inside a 10 to 20 s traveller transaction.

### Cited Findings
- **Frontex time budgets:** Optical capture of the data page within 2 s on average. Chip read (at least EF.SOD, EF.COM, DG1, DG2) at most 8 s. Face capture including quality assessment at most 1 s per frame. One face verification at most 1 s. Fingerprint capture and verification at most 1 s each. The guidelines also define logging metrics such as "total verification time" and "total access time". — [Frontex 2015](https://www.statewatch.org/media/2152/eu-frontex-abc-best-practice-guidelines-08-15.pdf)
- **Frontex on manual checks:** "In a matter of few seconds, border guards have the responsibility to verify" the document, identity, eligibility and threat. — [Frontex 2015](https://www.statewatch.org/media/2152/eu-frontex-abc-best-practice-guidelines-08-15.pdf)
- **G+D:** E-gates typically take 10 to 20 s per passenger, against about 60 s for manual inspection. — [G+D](https://www.gi-de.com/en/spotlight/identities/automation-reacting-to-rising-passenger-volumes)
- **Measured airport figures:**
  - Manila NAIA (78 e-gates, 2025): under 20 s per passenger. — [IDTechWire](https://idtechwire.com/naia-rolls-out-78-biometric-egates-to-speed-immigration-processing-in-manila/)
  - Kutaisi, Georgia: 18 to 20 s, down from 40 s manual. — [SITA](https://www.sita.aero/resources/customer-stories/kutaisi-international-airport-cuts-border-processing-time-in-half-to-keep-up-with-the-pace-of-growing-passenger-numbers/)
  - CBP at O'Hare: 60 s cut to 10 s. — [Passenger Terminal Today](https://www.passengerterminaltoday.com/news/biometrics/cbp-cuts-passenger-processing-time-with-new-technology-at-ohare.html)
- **Lower vendor and market claims (treat as marketing):** iProov says passengers are processed in under 3 s. — [iProov](https://www.iproov.com/blog/efficiency-without-overhauls-transform-airports-with-hardware-light-high-throughput-biometrics). A market report claims 1.8 s average transactions in 2026, which is questionable. — [Marketintelo](https://marketintelo.com/report/airport-e-gates-market)
- **EU smart-borders definition:** "End to end duration" runs from crossing the yellow line to completing the border crossing. — [eu-LISA Smart Borders technical annexes](https://www.eulisa.europa.eu/sites/default/files/documents/smart-borders-technical-annexes.pdf)

### Inferences
- **Proposed real-time workflow for an Ethiopian ePassport (about 8 to 12 s total, many steps in parallel):**
  1. Page on the multispectral reader: white, IR and UV images captured in about 1 to 2 s.
  2. MRZ OCR and check digits, then IR B900 check and UV brightness check. Under 0.5 s.
  3. In parallel, PACE (or BAC fallback) keyed from the MRZ. Read DG1, DG2, DG14/DG15 and SOD (about 3 to 8 s), then run AA (or CA) for anti-cloning.
  4. PA: SOD signature, then DS certificate, then Ethiopian CSCA (cached locally), validity and CRL, then DG hashes. Under 100 ms locally (inference).
  5. Portrait checks in parallel with the chip read: data-page portrait crop vs ghost/secondary image, IPI decode vs MRZ, and template/pattern checks.
  6. Three-way face match, about 1 s each and parallelisable: DG2 vs live, DG2 vs printed crop (soft alert, because of about 10% FRR), and printed crop vs live. Optionally add morph-attack detection on DG2 (differential MAD using the live image).
  7. Fuse into a single verdict for the officer: pass, refer for second-line, or reject. Give reason codes such as PA fail, clone, print-chip mismatch, UV anomaly or IPI mismatch.
- **What needs government or sponsor PKI or secrets:**
  - Ethiopian CSCA certificate and CRLs, which ICS/Toppan can supply. Foreign CSCAs come from the ICAO/German Master Lists, with a commercial agreement needed via the ICAO programme.
  - EAC terminal certificates for fingerprints (DG3), which only the issuing state can provide. Not needed for face.
  - IPI decoding keys and software (Jura/Toppan).
  - Reference images for the pattern database (Toppan).
  - Specimen or test passports, possibly signed with test keys, so the pilot is legal and repeatable.
- **Pilot workaround:** Run in a controlled sponsor environment, such as an ICS office or a Bole airport second-line desk. Use specimen documents plus a test CSCA from Toppan, and validate against the production Ethiopian CSCA only for consenting volunteers. Keep certificate stores on-device so every check works offline.

### Gaps
- No authoritative per-component timings from current (2025–2026) e-gate deployments. The Frontex guidance dates from 2015; I found no newer Frontex technical guideline in this session.
- No measured data for Bole International Airport (Addis Ababa) or Ethiopian border processing times.
