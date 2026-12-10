# Face Morphing Attack Detection, Photo-Swap Detection and Passport-to-Live Face Matching (state of the art, late 2026)

Research date: 2026-11-29. Scope: 2022–2026 work; older foundational work is marked [foundational]. Notes say plainly what was confirmed from primary sources (NIST PDF text, arXiv papers whose text was read) and what comes from secondary or aggregator sources.

Terms used throughout:
- **S-MAD** (single-image): looks only at the suspect document photo.
- **D-MAD** (differential): compares the suspect photo with a trusted live capture.
- **APCER**: share of morphs/attacks accepted as bona fide.
- **BPCER**: share of genuine images wrongly flagged.
- **EER**: the point where APCER = BPCER.
- **MMPMR**: Mated Morph Presentation Match Rate, i.e. how often a morph fools face recognition (FR) for both contributors.

---

## Q1. S-MAD vs D-MAD: which works better in practice, and what are the best 2022–2026 approaches with reported error rates?

### Takeaway
For a border check where a live capture exists, D-MAD (or simply a well-calibrated FR comparison of document photo vs live face, plus a D-MAD classifier on top) is the more robust choice. NIST finds D-MAD accuracy "more consistent across all morphing methods", while S-MAD collapses on unseen morph generators and on print-scanned photos. The strongest 2025–2026 research detectors are built on foundation models (CLIP, DINOv2/v3) with LoRA adapters, plus self-supervised artifact simulation (SelfMAD/SelfMAD++). Self-supervised S-MAD is the only S-MAD family that survived print-scan reasonably well in the 2026 benchmark.

### Cited Findings

**NIST's official position (primary source, NISTIR 8584, Aug 2025)**
- S-MAD algorithms "have been found to be effective on morphs from a particular morph generator, if they have been trained on examples from that generator. For not-previously-seen morph types, morph detection accuracy is often very poor." — [NIST IR 8584 (FATE MORPH Part 4B)](https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8584.pdf)
- D-MAD algorithms "have been found to be more generalizable in that accuracy is more consistent across all morphing methods tested, both public domain and sequestered methods." This is because they are "usually built on technology that is used for face recognition, often leveraging identity information between the photo in question and the live probe image rather than specific image artifacts." — [NIST IR 8584](https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8584.pdf)
- D-MAD is defined as operating on a suspect morph plus "a photo collected in an automated border control (ABC) gate or photo collected at primary immigration". This is exactly the border-check scenario. — [NIST IR 8584](https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8584.pdf)

**Headline FATE MORPH numbers (secondary summaries of the NIST report, not verified from NIST tables)**
- S-MAD can reach "up to 100%" detection at a 1% false detection rate, but only when trained on the generating software. Otherwise it can fall below 40%. D-MAD accuracy is reported as 72%–90%. — [Paubox summary](https://www.paubox.com/blog/nist-releases-new-guidelines-for-detecting-face-morphing-attacks); [CADE summary](https://cadeproject.org/updates/nist-issues-guidelines-to-detect-fake-face-photos-and-prevent-identity-fraud/); [NIST IFPC 2025 slides, M. Ngan](https://pages.nist.gov/ifpc/2025/presentations/28.pdf) (could not be fetched; connection reset)

**DifFoundMAD (arXiv 2604.17961, 2026): foundation-model D-MAD**
- Method: two untied frozen foundation-model encoders, one for the document image and one for the live image. Encoders tested: CLIP ViT-L/14, DINOv2 ViT-L/14, DINOv3 ViT-L/16 and AIMv2. Each encoder is adapted with rank-stabilised LoRA on the Q and V projections. A small classification head runs on the embedding difference (live minus morph), trained with Focal Loss. — [DifFoundMAD](https://arxiv.org/html/2604.17961v2)
- Protocol: cross-database (FERET→FRGCv2 and FRGCv2→FERET).
  - Landmark morphs: FaceFusion, FaceMorpher, OpenCV and UBO-Morpher.
  - Diffusion morphs: LADIMO, StableMorph and Greedy-DiM. — [DifFoundMAD](https://arxiv.org/html/2604.17961v2)
- Average D-EER results:

  | Method | Avg D-EER | Error at the 1% high-security point (BSCER100) |
  |---|---|---|
  | DifFoundMAD (DINOv2) | 1.34% | 2.25% |
  | DifFoundMAD (DINOv3) | 1.42% | 2.17% |
  | DifFoundMAD (CLIP) | 2.09% | 5.52% |
  | MagFace+SVM | 2.33% | 6.16% |
  | ArcFace+SVM | 3.41% | 10.79% |
  | COTS (Eyedea)+SVM | 9.61% | 37.06% |
  | FaceNet+SVM | 17.75% | 64.99% |

  — [DifFoundMAD](https://arxiv.org/html/2604.17961v2)
- Limits on generalisation:
  - StableMorph morphs are poorly detected when the model was trained only on landmark morphs (D-EER 9.68% and 29.55%).
  - Diffusion-trained StableMorph shows 0.56% FRGC→FERET but 29.31% FERET→FRGC.
  - DINOv3 with the differential setup was the only configuration where both error types stayed below 20%.
  — [DifFoundMAD](https://arxiv.org/html/2604.17961v2)
- Code: https://github.com/ljsoler/DifFoundMAD — [DifFoundMAD](https://arxiv.org/html/2604.17961v2)

**Classic D-MAD baseline that is easy to build:** an ArcFace or MagFace embedding difference fed into an SVM (Scherhag et al. [foundational]; Kessler et al.). MagFace+SVM is "more stable across conditions but less sensitive to subtle artefacts." — [DifFoundMAD](https://arxiv.org/html/2604.17961v2)

**FR vs D-MAD (Kelly, Spreeuwers, Veldhuis, arXiv 2604.14734, Apr 2026)**
- The authors argue that FR and D-MAD "perform very similar tasks". They propose reusing deployed FR systems for morph detection, with a new threshold that "guarantees an upper limit to the vulnerability to morphing attacks." No numbers were retrievable from the abstract. — [Find the Differences: D-MAD vs Face Recognition](https://arxiv.org/abs/2604.14734)

**Other 2024–2026 D-MAD directions (titles/abstracts only; numbers not retrieved)**
- Face Re-morphing (arXiv 2608.13858, 2026): applies an extra morph step between the document and live images and tracks the change in cosine similarity. — [Face Re-morphing](https://arxiv.org/html/2608.13858)
- PoolAtnRes (WACV 2025): generalisable D-MAD. Listed in the [search results](https://arxiv.org/pdf/2604.17961) bibliography.
- Triplet-metric-learning D-MAD (Liu et al., BIOSIG 2024); subject-similarity D-MAD (Di Domenico et al., arXiv 2404.07667); multispectral D-MAD (WACV 2024). — cited in [DifFoundMAD](https://arxiv.org/html/2604.17961v2) and [MADPromptS](https://arxiv.org/html/2508.08939)
- Zero-shot D-MAD with multimodal LLMs (ChatGPT-4o, Gemini): the authors see "potential" but "significant limitations persist." — [arXiv 2505.15332](https://arxiv.org/pdf/2505.15332)
- Validation-guided prompt selection for D-MAD (arXiv 2611.17176, Nov 2026): title only. — [arXiv 2611.17176](https://arxiv.org/pdf/2611.17176)

**S-MAD: MADation (WACV 2025 Workshops, arXiv 2501.03800)**
- Method: CLIP image encoder with LoRA plus a binary head.
- ViT-L reduced average EER by 16.93 pp vs a ViT trained from scratch and by 8.10 pp vs a frozen feature extractor. — [MADation arXiv](https://arxiv.org/html/2501.03800v1); [WACVW paper](https://openaccess.thecvf.com/content/WACV2025W/MAPA/papers/Caldeira_MADation_Face_Morphing_Attack_Detection_with_Foundation_Models_WACVW_2025_paper.pdf)
- Example numbers (search summary of the arXiv table):
  - ViT-L, FaceMorph: EER 0.40, APCER 0.40% at 1% BPCER.
  - ViT-L, MIPGAN-I: EER 20.32.
  - The GitHub README and arXiv tables differ slightly.
  — [MADation GitHub](https://github.com/gurayozgur/madation); [arXiv](https://arxiv.org/html/2501.03800.pdf)

**S-MAD: SelfMAD (FG 2025, arXiv 2504.05504)**
- Method: self-supervised. It trains on bona fide images only, from the SMDD synthetic set (25,000 bona fide), with simulated morph artifacts:
  - pixel-level warping/blending using SegFormer face-parsing masks;
  - frequency-domain artifacts that mimic GAN/diffusion fingerprints.
- Backbone: HRNet-W18 at 384×384, trained with SGD+SAM.
— [SelfMAD](https://arxiv.org/html/2504.05504v1)
- Average results over FRGC/FERET/FRLL-Morphs, Morph-PIPE, Greedy-DiM and MorCode (EER / BPCER@APCER 5% / BPCER@APCER 10%):

  | Method | EER | BPCER@APCER 5% | BPCER@APCER 10% |
  |---|---|---|---|
  | SelfMAD | 5.63% | 12.93% | 7.46% |
  | SPL-MAD | 15.75% | 30.24% | 23.56% |
  | SBI | 27.55% | 64.89% | 54.99% |
  | MAD-DDPM | 23.80% | 95.16% | 90.13% |

  MixFaceNet averaged 28.46% EER. — [SelfMAD](https://arxiv.org/html/2504.05504v1)
- Code: https://github.com/LeonTodorov/SelfMAD. The paper states no code licence. — [SelfMAD](https://arxiv.org/html/2504.05504v1)

**S-MAD: SelfMAD++ (CLIP + LoRA + self-supervised artifact augmentation)**
- Best S-MAD in the 2026 print-scan benchmark: EER 1.06% digital → 7.27% at 600 DPI and 8.41% at 300 DPI. — [Paulo, Proença, Neves, arXiv 2610.35682](https://arxiv.org/pdf/2610.35682)
- Its own paper and numbers were not found (see Gaps).

**Other recent S-MAD work (titles only):** R-FLoRA (arXiv 2604.17321), XSA-MAD cross-modal semantic alignment (arXiv 2608.13861), MADPromptS zero-shot CLIP prompt aggregation (arXiv 2508.08939), and a 2026 survey of foundation/multimodal LLMs for PAD and MAD (arXiv 2608.29802). — [R-FLoRA](https://arxiv.org/pdf/2604.17321); [XSA-MAD](https://arxiv.org/pdf/2608.13861); [MADPromptS](https://arxiv.org/html/2508.08939); [FM/MLLM survey](https://arxiv.org/pdf/2608.29802)

### Inferences
- At a border, the live capture is always available. D-MAD should therefore be the primary signal and S-MAD a secondary signal.
- The cheapest D-MAD baseline is to reuse the FR embeddings already computed for 1:1 matching: ArcFace/MagFace document embedding minus live embedding, fed into an SVM or small MLP. It gives about 2–3.5% D-EER on FERET/FRGC landmark morphs.
- DINOv2 + LoRA D-MAD, with public code, is the research upgrade path. It is a ViT-L, so it needs a GPU (Jetson Orin class or better) for real-time use.
- D-MAD results are mostly on digital FERET/FRGC. Robustness of D-MAD to a passport photo re-captured by a phone camera is not established by these papers.

### Gaps
- Exact NIST FATE MORPH per-algorithm APCER at BPCER = 0.01/0.1 for the D-MAD and print-scan tiers. The live leaderboard page exceeded the 10 MB fetch limit and the IFPC 2025 slides failed to download. The 72–90% D-MAD figure is from secondary summaries.
- SelfMAD++ original paper (venue, arXiv ID, licence) not found.
- No numeric comparison retrieved from Kelly et al. (FR thresholding vs D-MAD), Face Re-morphing, or PoolAtnRes.

---

## Q2. NIST FATE MORPH: latest results, top algorithms/vendors, and realistic accuracy on print-scanned morphs

### Takeaway
NIST runs FATE MORPH continuously. Key milestones:
- NISTIR 8292 report updated 29 July 2025, adding a new, larger Print+Scanned dataset;
- NISTIR 8584 (Part 4B) operational guidance, August 2025;
- a further update on 9 January 2026, adding secunet-004.

Commercial participants named in coverage include secunet and Vision-Box. Realistic expectations:
- S-MAD on print-scanned or unseen-generator morphs is unreliable (often around 40% EER-class performance in academic tests).
- D-MAD with a live capture is the dependable path.
- Print-scanning does not weaken the morph's ability to fool FR.

### Cited Findings
- NIST released NISTIR 8584, *FATE MORPH Part 4B: Considerations for Implementing Morph Detection in Operations* (Ngan & Grother), in August 2025. — [NIST IR 8584](https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8584.pdf)
- The FATE MORPH report was updated 29 July 2025. The changelog notes a "new, larger Print + Scanned dataset has been added... (and replaces the old Print + Scanned dataset)" and timing durations were added to the leaderboard. — [FATE MORPH report](https://pages.nist.gov/frvt/reports/morph/frvt_morph_report.pdf) (via search snippet)
- An updated report on 2026-01-09 added one new algorithm from secunet (secunet-004). Earlier 2025 updates added Vision-Box and secunet algorithms. — [search summary of NIST FATE MORPH page](https://pages.nist.gov/frvt/html/frvt_morph.html) (page itself too large to fetch, so not verified directly)
- The FATE MORPH benchmark "includes morph datasets of escalating difficulty, ranging from rudimentary morphs with clearly visible morphing artifacts to high quality morphs where little to no traces of manipulation are visible." It uses public-domain and sequestered morphing methods on sequestered data, with results published since 2019. — [NIST IR 8584](https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8584.pdf)
- NIST also points to UNIBO's BOEP (Bologna Online Evaluation Platform) as a second external benchmark. — [NIST IR 8584](https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8584.pdf)
- The primary operating point in FATE MORPH is APCER at BPCER = 0.01. This comes from a third-party summary. — [Facia](https://facia.ai/knowledgebase/what-is-apcer-attack-presentation-classification-error-rate/)
- secunet claims its FATE-MORPH results show morph detection "has reached a performance level that enables operational use in border control". This is a vendor claim, not a NIST conclusion. — [secunet](https://www.secunet.com/en/morphing-attack-detection-by-secunet)

**NIST's recommended operational workflow (primary source)**
- **ABC gates:** adding MAD increases false rejects. NIST suggests loosening the FR threshold slightly, or skipping MAD for passports from countries with live attended enrolment. — [NIST IR 8584](https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8584.pdf)
- **After a D-MAD alert:**
  1. Send the traveller to secondary inspection.
  2. Inspect the document photo for artifacts (iris, nostrils, lips, eyebrows, skin texture).
  3. Check for missing permanent features (scars, moles, ear shape).
  4. Run S-MAD.
  5. Capture a new pristine live photo Y and compute D-MAD(M,Y).
  6. Compute FR scores S_MX, S_MY and S_XY. NIST expects S_MX < S_MY < S_XY; an S_MY far below normal same-person scores on a passport less than 10 years old suggests a morph.
  — [NIST IR 8584](https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8584.pdf)
- **Other signals:** a second biometric (fingerprint or iris on chip) and 1:N searches. NIST IR 8430 (Part 4A) covers using 1:N FR for morph detection. — [NIST IR 8584](https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8584.pdf)
- **Prevention is the strongest defence:** attended live enrolment, or trusted capture with PAD and cryptographic integrity. — [NIST IR 8584](https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8584.pdf)
- **Human examiner training:** the Norwegian ID Centre has developed training on morph detection, available to government entities. — [NIST IR 8584](https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8584.pdf)

**Print-scan reality (primary source: Paulo, Proença, Neves, arXiv 2610.35682, 26 Oct 2026, CC BY 4.0)**
- **Dataset:** MAD22-PS, a print-scan version of SYN-MAD22. Every image (204 bona fide, 5,483 morphs) was printed on a laser printer at 70×100 mm and re-scanned at 300 and 600 DPI on two Konica Minolta bizhub scanners (C250i, C450i). — [arXiv 2610.35682](https://arxiv.org/pdf/2610.35682)
- **Detectors:** eight S-MAD models, all trained only on digital SMDD. Average EER rose from **11.00% (digital) to 41.85% (PS600) / 41.72% (PS300)**. Scanner C450i gave 39.78% / 38.96%. — [arXiv 2610.35682](https://arxiv.org/pdf/2610.35682)
- **Per-detector average EER, digital → PS600:**

  | Detector | Digital | PS600 |
  |---|---|---|
  | SelfMAD++ | 1.06% | 7.27% |
  | OrthoMAD | 8.70% | 32.78% |
  | Inception-MAD | 9.66% | 31.25% |
  | MixFaceNet-MAD | 12.83% | 36.83% |
  | MADation ViT-B | 11.89% | 53.56% |
  | MADation ViT-L | 11.95% | 35.59% |
  | PCA-MAD | 26.82% | 60.03% |
  | FD-MAD (Fourier features) | 5.10% | 77.51% |

  — [arXiv 2610.35682](https://arxiv.org/pdf/2610.35682)
- **By morph type:** MorDIFF (diffusion) morphs averaged 5.78% EER digital vs 60.73% EER at PS600. MIPGAN-I averaged 18.11% vs 53.33%. — [arXiv 2610.35682](https://arxiv.org/pdf/2610.35682)
- **Resolution barely matters:** a 0.13 pp difference between 300 and 600 DPI. The degradation comes from halftoning, dot gain and paper scatter. — [arXiv 2610.35682](https://arxiv.org/pdf/2610.35682)
- **Print-scanned morphs still fool FR:** MMPMR@FMR 0.1% stays high. For example, ArcFace on OpenCV morphs scores 0.956 digital vs 0.988 at PS600; on MorDIFF 0.923 vs 0.961. CurricularFace, ElasticFace and MagFace are similar. — [arXiv 2610.35682](https://arxiv.org/pdf/2610.35682)
- Previous print-scan resources "are private or sequestered". MAD22-PS data and code are promised "upon acceptance". — [arXiv 2610.35682](https://arxiv.org/pdf/2610.35682)

### Inferences
- A phone or webcam picture of a printed datapage photo adds even more degradation than a flatbed scan: perspective, glare, laminate reflections, security overprints and holograms. Expect S-MAD to perform at or below the ~40% EER seen for flatbed print-scan unless it is trained on that domain.
- For a hackathon, S-MAD on a camera-captured datapage should be a weak "advisory" signal. The decisive signals should be: (a) chip DG2 vs live (cryptographically authenticated image), (b) printed photo vs DG2 vs live consistency, and (c) D-MAD on DG2 vs live.
- If the chip is read, run D-MAD on the clean DG2 JPEG/JPEG2000 rather than the camera crop. Digital-domain detectors are far more accurate there, though DG2 is itself compressed (about 15 KB per the ViT S-MAD paper).

### Gaps
- Top FATE MORPH algorithm names and their exact APCER@BPCER 0.01 on the Print+Scanned and differential tiers were not retrieved. The engineer should read https://pages.nist.gov/frvt/html/frvt_morph.html and the report PDF directly in a browser.
- No source found for the accuracy of camera re-capture (not flatbed) of a laminated passport datapage.

---

## Q3. Key datasets for training/evaluation, and licence/access conditions

### Takeaway
The practical open stack is:
- **training:** SMDD (synthetic, StyleGAN2-ADA) or bona fide-only self-supervised training (SelfMAD), plus FRLL-based morphs;
- **evaluation:** SYN-MAD 2022 (MAD22) and MorDIFF, plus FRGC/FERET-Morphs.

All are research-licence datasets and several require requests or agreements. Nearly all print-scan datasets are private. For a commercial Ethiopian product, plan on generating your own morphs from consented local faces.

### Cited Findings
- **SMDD (Damer et al., CVPRW 2022):** 30,000 attack and 50,000 bona fide synthetic samples, "publicly available for research purposes". Built from StyleGAN2-ADA trained on FFHQ. The SYN-MAD page says SMDD "can be requested". — [SMDD paper](https://ar5iv.labs.arxiv.org/html/2203.06691); [SYN-MAD 2022 GitHub](https://www.github.com/marcohuber/SYN-MAD-2022); [SynMorph](https://arxiv.org/html/2409.05595v2)
- **SYN-MAD 2022 (IJCB 2022 competition):** the MAD22 evaluation benchmark has 4,483 morphs and 204 bona fide images from FRLL. Competitors were limited to SMDD for training. — [SYN-MAD 2022 paper](https://arxiv.org/pdf/2208.07337); [GitHub](https://www.github.com/marcohuber/SYN-MAD-2022)
- **FRLL (Face Research Lab London):** source images under CC BY 4.0, with subjects consenting to research use. — [SYN-MAD 2022 paper](https://ar5iv.labs.arxiv.org/html/2208.07337)
- **MorDIFF (2023):** diffusion-autoencoder morphs. It extends SYN-MAD 2022 with the same FRLL morph pairs. No explicit licence was found. — [SDeMorph / related](https://arxiv.org/html/2403.09380v2)
- **SynMorph (2024):** synthetic morph dataset with mated samples, enabling D-MAD training on synthetic data. — [SynMorph](https://arxiv.org/html/2409.05595v2)
- **FRGC-Morphs, FERET-Morphs, FRLL-Morphs, Morph-PIPE, Greedy-DiM, MorCode:** used as SelfMAD test sets. The paper states all used datasets are publicly available, without access details. — [SelfMAD](https://arxiv.org/html/2504.05504v1)
- **DifFoundMAD counts:** FERET 5,024 images (1,321 bona fide, 3,703 morphs); FRGCv2 9,458 images (2,710 bona fide, 6,748 morphs). Morph types: FaceFusion, FaceMorpher, OpenCV, UBO-Morpher, LADIMO, StableMorph and Greedy-DiM. — [DifFoundMAD](https://arxiv.org/html/2604.17961v2)

**Print-scan datasets**
- FRGC-V2-based digital plus DNP and Canon print-scan morphs, 10,710 images (Singh, Venkatesh, Ramachandra). — [arXiv 2305.03264](https://arxiv.org/pdf/2305.03264)
- ICAO 9303-conformant print-scan at 300 dpi on a Canon scanner, plus a "print-scan-compressed" version limited to 15 KB to mimic e-passport storage. — [arXiv 2501.09817](https://arxiv.org/pdf/2501.09817)
- SCFace-Morph, digital plus print-scan. — [arXiv 2209.15474](https://www.arxiv.org/pdf/2209.15474)
- MAD22-PS, the public test-only print-scan benchmark (pending release). — [arXiv 2610.35682](https://arxiv.org/pdf/2610.35682)
- An earlier survey notes many morph datasets are private. — [Venkatesh et al. survey, arXiv 2011.02045](https://arxiv.org/pdf/2011.02045) [foundational, 2020]

**Survey references**
- *Face Morphing Attack Generation & Detection: A Comprehensive Survey* (Venkatesh, Ramachandra, Raja, Busch) [foundational, 2020/2021]. — [arXiv 2011.02045](https://arxiv.org/pdf/2011.02045)
- Scherhag et al., vulnerability of FR to morphing [foundational, IWBF 2017]. — [PDF](https://christoph-busch.de/files/Scherhag-VulnerabilityFaceMorphing-IWBF-2017.pdf)

### Inferences
- **Licensing:** FERET and FRGC need licence agreements with NIST/the University of Notre Dame and are research-only (background knowledge, not verified here). SMDD is "research purposes". FFHQ-derived data inherits NVIDIA's FFHQ terms. None of these is a clean basis for a commercial product in Ethiopia. Use them for prototyping and benchmarking. For a deployable model, generate morphs from consented local volunteers using open tools (OpenCV/FaceMorpher, diffusion morphers) and train on those, or use the bona fide-only self-supervised approach (SelfMAD-style), which needs no third-party morphs.
- **Demographic gap:** FRLL, FERET and FRGC are predominantly non-African. African and Ethiopian representation is likely low, so local bona fide data is needed to calibrate BPCER.

### Gaps
- Exact licence text for MorDIFF, FRLL-Morphs, Greedy-DiM and MorCode was not retrieved.
- iMARS (EU H2020) datasets and Frontex reports were not reached in this session.

---

## Q4. Face recognition for passport-photo ↔ live-face matching: open-source options, licensing, edge models, thresholds, demographic bias

### Takeaway
Technically, ArcFace-family models (InsightFace buffalo_l / antelopev2, AdaFace, CurricularFace, MagFace) are the open-source standard. Their pretrained weights, however, are almost all non-commercial because they were trained on MS1M/WebFace/Glint data. That blocks commercial use in Ethiopia without a paid licence.

The only commonly cited permissively licensed option is OpenCV Zoo's SFace (Apache-2.0), and even it has unresolved training-data provenance. NIST's demographic studies show false-match rates highest for West and East African faces across many algorithms. Ethiopian deployments must therefore calibrate thresholds on local data.

### Cited Findings

**InsightFace**
- Code is MIT ("no limitation for both academic and commercial usage"). However, "the training data containing the annotation (and the models trained with these data) are available for non-commercial research purposes only." Auto-downloaded models fall under the same policy. — [InsightFace GitHub](https://github.com/deepinsight/insightface)
- The website states: "Pre-trained models are for non-commercial research only — contact us for commercial model licensing." — [insightface.ai](https://www.insightface.ai/)
- The default `buffalo_l` pack, loaded by `FaceAnalysis()`, falls under the non-commercial licence. — [Hysen Labs review](https://hysenlabs.com/projects/deepinsight-insightface)

**AdaFace, LVFace, EdgeFace**
- **AdaFace:** code MIT. Weights (IR-101 on WebFace12M etc.) are listed as non-commercial research by one project. A community ONNX port lists MIT, while noting that the underlying training sets restrict use. — [UniFace licence page](https://yakhyo.github.io/uniface/license-attribution/); [Hailo community](https://community.hailo.ai/t/face-recognition-without-using-insightface-models/2504)
- **LVFace (ByteDance):** tagged MIT on Hugging Face, but the README says downloaded models are "for non-commercial research purposes only". — [LVFace README](https://huggingface.co/bytedance-research/LVFace/raw/main/README.md)
- **EdgeFace (Idiap, an edge-efficient FR model):** weights reported as CC-BY-NC-SA-4.0 (non-commercial). One source lists BSD-3, so the sources conflict. — [facet THIRD_PARTY_MODELS](https://github.com/ncoevoet/facet/blob/master/docs/THIRD_PARTY_MODELS.md); contradicted by [UniFace licence page](https://yakhyo.github.io/uniface/license-attribution/)

**SFace (OpenCV Zoo)**
- Listed as Apache-2.0. An open issue asks OpenCV to confirm that commercial use and the training data are covered by that licence; it is unresolved. — [opencv_zoo issue #313](https://github.com/opencv/opencv_zoo/issues/313); [lookalike-app compliance issue](https://github.com/Gerardoicu/lookalike-app/issues/11)

**MobileFaceNet**
- Licence "varies by distribution (verify before use)". — [search summary of a GitHub comparison table](https://github.com/wahihi/facekit)

**Morph vulnerability of FR**
- Morphs fool FR at very high rates. For ArcFace, CurricularFace, ElasticFace and MagFace, MMPMR at FMR 0.1% is about 0.71–0.99 depending on the morph type, and stays as high after print-scan. — [arXiv 2610.35682](https://arxiv.org/pdf/2610.35682)

**Demographic bias**
- NISTIR 8280 (Dec 2019) [foundational]: with high-quality application photos, false positive rates are "highest in West and East African and East Asian people" and lowest in Eastern Europeans. False positive rates "often vary by factors of 10 to beyond 100 times", while false negatives vary "often by factors below 3." — [NISTIR 8280](https://nvlpubs.nist.gov/nistpubs/ir/2019/NIST.IR.8280.pdf)
- NISTIR 8429 (July 2022) summarises demographic differentials. The FRTE demographics page false-positive table was last updated 2025-03-05 and covers 1:1 algorithms. — [NIST FRTE Demographics](https://pages.nist.gov/frvt/html/frvt_demographics.html)

### Inferences
- **Threshold calibration:** a global threshold chosen on Western benchmarks will produce higher false matches for Ethiopian travellers. An impostor accepted at the border is the security-critical error. Calibrate the 1:1 threshold on a local impostor set to the target FMR (for example 1e-3 or 1e-4) rather than using defaults.
- **Prototype stack:** InsightFace `buffalo_l` (SCRFD detector + ArcFace R50) or AdaFace IR-50 ONNX is fine for a hackathon or pilot. Document clearly that commercial deployment needs either (a) an InsightFace commercial licence, (b) a commercial SDK such as Paravision, Neurotechnology, Innovatrics or IDEMIA, or (c) a model retrained on licensable data, for example synthetic-data FR models.
- **Edge use:** MobileFaceNet, EdgeFace or SFace (all under about 5M parameters) run on CPU or mobile. Verify the weight licence for each.

### Gaps
- No 2024–2026 NIST FRTE result isolating Ethiopian or Horn-of-Africa faces was found. The 1:1 demographics page should be checked directly for per-algorithm FMR by country of birth.
- No verified permissive commercial FR weights with strong accuracy were confirmed.
- Specific FRTE 1:1 accuracy figures for the open models were not retrieved.

---

## Q5. Detecting photo substitution/tampering on a physical datapage from a camera image (forensics, print-scan artifacts, printed photo vs ghost image vs chip photo)

### Takeaway
The robust approach is cross-consistency, not single-image forensics. The ePassport chip's DG2 face image is cryptographically signed (passive authentication). Compare, with an FR model:
- DG2 ↔ live face,
- printed portrait ↔ DG2,
- ghost image ↔ printed portrait.

A substituted printed photo then shows up as a mismatch with the chip. A morph enrolled at issuance is consistent across all three, so it needs MAD/D-MAD instead.

### Cited Findings
- DG2 holds the digital facial image. Chip access typically requires first reading the printed page (MRZ for BAC/PACE keys). — [Microblink, Passport Chip](https://microblink.com/?p=41745); [Didit, ICAO 9303 data groups](https://didit.me/blog/icao-9303-data-groups-epassports/)
- A verified chip does not prove the holder is the right person. That question is answered by liveness detection and matching a live face against the DG2 image. — [Microblink](https://microblink.com/?p=41745)
- Many IDs carry several portraits: the primary photo, the chip portrait, and a secondary or "ghost" image (MLI, hologram, or visible under special light). Comparing them can expose a swap. — [Regula, photo substitution](https://regulaforensics.com/blog/photo-substitution-in-id-documents/)
- Physical cues of substitution and morphing:
  - misaligned or missing seams of stamps or overprints across the photo edge;
  - under oblique light or UV, ink layering can appear as a matte spot over the photo and security features;
  - a photo applied on top of the laminate film.
  — [Regula, photo substitution](https://regulaforensics.com/blog/photo-substitution-in-id-documents/); [Regula, how border officers check passports](https://regulaforensics.com/blog/how-border-control-officers-check-passports/); [Regula, ID photo morphing](https://regulaforensics.com/blog/id-photo-morphing/)
- NIST lists EXIF metadata inspection as an investigative technique for digitally submitted photos. It warns that "a high-effort attacker would be expected to edit the EXIF header." — [NIST IR 8584](https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8584.pdf)
- Print-scan halftoning and resampling destroy the mid/high-frequency cues that Fourier-based detectors rely on. FD-MAD rose to 77.51% EER after print-scan. — [arXiv 2610.35682](https://arxiv.org/pdf/2610.35682)
- An academic alternative is encoding the facial image into a high-capacity color 2D code on the passport for offline verification. — [arXiv 2203.15738](https://arxiv.org/pdf/2203.15738)

### Inferences
- **Prototype pipeline for the datapage:**
  1. Detect the document and correct perspective (OpenCV, quadrilateral detection).
  2. OCR the MRZ (for example PassportEye/Tesseract) and verify check digits.
  3. Read the chip over NFC with BAC/PACE, extract DG2, and verify the SOD signature (passive authentication against the CSCA certificate).
  4. Crop the printed portrait and the ghost portrait.
  5. Compute FR similarity for printed↔DG2, ghost↔printed and DG2↔live.
  6. Flag printed↔DG2 below threshold as "photo substitution".
  7. Run D-MAD on DG2↔live and S-MAD on DG2.
- Ghost images are low-contrast, often laser-engraved or monochrome, and can be partly transparent. Expect lower FR similarity than for normal photos, and calibrate a separate threshold for ghost↔printed comparisons.
- Chip reading needs an NFC reader or phone. Open-source libraries such as JMRTD (Java) exist (background knowledge, not verified this session).

### Gaps
- No published benchmark found for automated printed-portrait vs ghost-image vs DG2 comparison accuracy.
- No open-source datapage tampering dataset found.
- Ethiopian passport-specific security features (ghost image presence, MLI) were not researched.

---

## Q6. Presentation attack detection/liveness for the live capture (ISO/IEC 30107-3) and lightweight passive liveness models

### Takeaway
For the live capture at the border (attended), passive RGB PAD is enough for a prototype. MiniFASNet (Silent-Face-Anti-Spoofing) is the standard tiny model: about 1–2 MB, 80×80 or 128×128 input, ONNX/TFLite ports available. It covers print and screen-replay attacks and is weak against 3D masks. None of the open models are ISO/IEC 30107-3 or iBeta certified. NIST evaluated passive software PAD in FATE Part 10 (NISTIR 8491, 2023).

### Cited Findings
- **Silent-Face-Anti-Spoofing (Minivision):** MiniFASNet uses Fourier-spectrum auxiliary supervision for RGB-only silent liveness. Performance varies with camera and scene. — [Clarifai/Minivision model card](https://clarifai.com/minivision-ai/silent-face-anti-spoofing/models/silent-face-anti-spoofing)
- **suriAI/facenox face-antispoof-onnx:** Apache-2.0. Size about 1.82 MB float, about 600 KB INT8, 128×128 input, MiniFASNetV2-SE. Self-reported about 98% accuracy on 70k+ samples. — [face-antispoof-onnx](https://github.com/suriAI/face-antispoof-onnx); [architecture doc](https://raw.githubusercontent.com/facenox/face-antispoof-onnx/main/docs/ARCHITECTURE.md)
- **UniFace:** ships MiniFASNet V1SE/V2 weights at about 1.2 MB each. Coverage is strong for printed photos and screen replay; 3D masks are rated "Limited". — [UniFace spoofing module](https://yakhyo.github.io/uniface/modules/spoofing)
- **On-device Android FR app:** documents converting MiniFASNet from PyTorch to ONNX to TFLite and notes the models' limitations. — [OnDevice-Face-Recognition-Android docs](https://www.mintlify.com/shubham0204/OnDevice-Face-Recognition-Android/advanced/face-spoof-detection)
- **NIST FATE Part 10 (NISTIR 8491, 2023):** evaluates passive, software-based PAD algorithms. — [NISTIR 8491](https://nvlpubs.nist.gov/nistpubs/ir/2023/NIST.IR.8491.pdf); [Paravision explainer](https://www.paravision.ai/news/understanding-nist-fate-presentation-attack-detection-pad/)
- **PAD at capture time:** NIST says unattended photo capture can only be trusted with adequate PAD, for example to prevent replay of a morph on a tablet display. — [NIST IR 8584](https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8584.pdf)

### Inferences
- **Attended border capture:** an officer is present, so PAD mainly guards against unattended e-gate or kiosk use. Combine MiniFASNet with simple active checks (blink/head-turn) or multi-frame consistency for a demo.
- **Licensing:** the original Minivision repo licence was not verified (background knowledge says Apache-2.0). The suriAI port is explicitly Apache-2.0.
- **Certification:** ISO/IEC 30107-3 conformance requires accredited lab testing, for example by iBeta or BixeLab. For a pilot, report APCER/BPCER on your own attack set using 30107-3 metric definitions, and do not claim certification.

### Gaps
- NISTIR 8491 headline error rates were not extracted.
- No source confirmed ISO 30107-3 or iBeta results for any open-source passive liveness model.

---

## Q7. Practical tips for a hackathon/pilot prototype: what is buildable in weeks, latency on CPU/mobile/Jetson, pitfalls

### Takeaway
In 2–4 weeks a team can build the following with off-the-shelf open models:
- capture: document capture → MRZ OCR → optional NFC DG2 read;
- face pipeline: face detection on all portraits → ArcFace/AdaFace embeddings → three-way consistency (printed/ghost/chip vs live);
- morph check: a D-MAD classifier on embedding differences (SVM over ArcFace/MagFace features, or DifFoundMAD/DINOv2-LoRA if a GPU is available);
- S-MAD: SelfMAD as an advisory score;
- liveness: MiniFASNet.

The biggest pitfalls:
- trusting S-MAD scores on camera-captured printed photos (EER around 40% after print-scan);
- using non-commercial weights in a commercial pitch;
- using Western-calibrated FR thresholds on Ethiopian faces.

### Cited Findings
- SelfMAD uses HRNet-W18 at 384×384 input and was trained on one RTX 4090. HRNet-W18 is a relatively small CNN, so it can run on a CPU or Jetson. — [SelfMAD](https://arxiv.org/html/2504.05504v1)
- DifFoundMAD, MADation ViT-L and SelfMAD++ use ViT-L backbones (CLIP/DINO) with LoRA. These are heavy models best suited to a GPU. DifFoundMAD's DINOv2 variant was the most accurate D-MAD (1.34% D-EER). — [DifFoundMAD](https://arxiv.org/html/2604.17961v2); [MADation](https://github.com/gurayozgur/madation)
- MiniFASNet liveness is about 600 KB–1.8 MB at 128×128 and is built for edge devices. — [face-antispoof-onnx](https://github.com/suriAI/face-antispoof-onnx)
- NIST added algorithm timing durations to the FATE MORPH leaderboard (July 2025). That is the place to compare commercial MAD latency. — [FATE MORPH report](https://pages.nist.gov/frvt/reports/morph/frvt_morph_report.pdf)
- **Threshold choice:** set it by risk and by investigative capacity, i.e. the number of false detections per day kept within the maximum daily review capacity. Combining MAD with FR at ABC gates raises false rejects. — [NIST IR 8584](https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8584.pdf)
- **Morph realism:** print-scanned morphs keep fooling FR (MMPMR largely unchanged), so FR alone cannot reject them. — [arXiv 2610.35682](https://arxiv.org/pdf/2610.35682)
- **Generalisation:** detectors trained on one morph family fail on others. DifFoundMAD's StableMorph D-EER reached 29.55% when trained on landmark morphs only. — [DifFoundMAD](https://arxiv.org/html/2604.17961v2)
- **Ready-made code for the prototype:**
  - SelfMAD: https://github.com/LeonTodorov/SelfMAD
  - MADation: https://github.com/gurayozgur/madation
  - DifFoundMAD: https://github.com/ljsoler/DifFoundMAD
  - SYN-MAD 2022 benchmark and SMDD request: https://github.com/marcohuber/SYN-MAD-2022
  - Liveness: https://github.com/suriAI/face-antispoof-onnx
  - FR: https://github.com/deepinsight/insightface (research weights)

  — [SelfMAD](https://arxiv.org/html/2504.05504v1); [MADation GitHub](https://github.com/gurayozgur/madation); [DifFoundMAD](https://arxiv.org/html/2604.17961v2); [SYN-MAD GitHub](https://www.github.com/marcohuber/SYN-MAD-2022); [InsightFace](https://github.com/deepinsight/insightface)

### Inferences

**Suggested architecture**

*Capture*
1. A document camera or phone captures the datapage. Correct perspective, then crop the portrait and ghost image.
2. OCR the MRZ.
3. Read the chip over NFC and run passive authentication.
4. A live camera captures the traveller. Check quality and pose (ICAO-like), then run MiniFASNet PAD.

*Matching and morph checks*

5. Run SCRFD/RetinaFace detection and alignment on all faces. Compute ArcFace or AdaFace embeddings.
6. Make the decisions:
   - DG2↔live 1:1 match;
   - printed↔DG2 substitution check;
   - ghost↔printed check;
   - D-MAD score on (DG2, live);
   - SelfMAD S-MAD score on DG2 (advisory).

*Officer output*

7. Show a traffic-light verdict, with reasons, on the officer UI.

**Expected latency (rough engineering estimates, not measured in sources)**
- SCRFD-500M plus a MobileFaceNet-class embedding runs in tens of milliseconds per face on a laptop CPU.
- ArcFace R50 runs in about 50–150 ms on CPU.
- ViT-L foundation-model D-MAD probably needs a GPU or Jetson Orin with TensorRT/FP16 to stay well under 1 s.
- The whole pipeline should fit in about 1–2 s on a laptop with an entry GPU.

Measure on target hardware, since none of the sources reported these numbers.

**Pitfalls**
- Digital-benchmark EERs (often below 5%) do not carry over to camera-captured prints.
- Do not tune thresholds on the test set. MAD22-PS explicitly forbids it.
- Diffusion morphs (MorDIFF, StableMorph, Greedy-DiM) defeat landmark-trained detectors.
- Demographic mismatch in training data.
- Licence contamination of commercial deliverables: InsightFace, AdaFace, LVFace and EdgeFace weights are non-commercial; SMDD, FERET and FRGC are research-only.
- DG2 images are small and compressed, which affects S-MAD.
- Ageing: NIST warns that D-MAD and FR scores drop when photos are about 10 years apart.

**Ethiopia commercial-licensing summary**
- Usable with care: code under MIT/Apache (InsightFace code, SelfMAD/MADation code if licensed, MiniFASNet ONNX port Apache-2.0, OpenCV SFace Apache-2.0 pending confirmation).
- Blocked without a commercial licence: InsightFace model zoo weights, AdaFace weights trained on WebFace/MS1M, LVFace, EdgeFace (CC-BY-NC-SA) and research-only datasets.
- Mitigation: buy a commercial FR/MAD SDK (vendors listed on NIST FATE MORPH/FRTE), or retrain on licensable or own-consented data.

### Gaps
- No measured CPU, mobile or Jetson inference latencies for the MAD models were found in the sources. The FATE MORPH leaderboard has timing, but it was not retrievable.
- Licences of the SelfMAD, MADation and DifFoundMAD repositories were not confirmed. Check each repo's LICENSE file.
- The EU iMARS project outputs and Frontex guidance were not reached in this session's tool budget.
