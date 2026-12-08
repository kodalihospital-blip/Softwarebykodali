# 🏥 KODALI HOSPITAL (కొడాలి హాస్పిటల్) — TENALI
## CLINICAL STUDY, OPERATIONAL EXCELLENCE & MASTER EHR MANUAL
### For Chief Consultant: Dr. KODALI DASARADHA BABU, M.D. (Internal Medicine), FCR & FID
**APMC Medical Council Registration No: 103415**  
**Hospital Address:** Door No. 22-7-34, Opp. Pemmasani Theatre, In Dr. Gogineni Uma Hospital, Kothapeta, Tenali - 522201, Guntur District, Andhra Pradesh  
**Official Helplines:** +91 99662 72746 | Landline: 08644-224466 | Emergency: +91 99662 72746  
**PhonePe / Digital UPI:** `9966272746` | `9966272746@ybl`  
**Partner Diagnostic Lab:** Sri Krishna Diagnostics (Phone: 9440781602)  

---

## 📑 TABLE OF CONTENTS

1. [Executive Doctor Briefing & Clinical Philosophy](#1-executive-doctor-briefing--clinical-philosophy)
2. [Consultation Desk & 7-Station Role Architecture](#2-consultation-desk--7-station-role-architecture)
3. [Step-by-Step Clinical OPD Workflow (Intake to Discharge)](#3-step-by-step-clinical-opd-workflow-intake-to-discharge)
4. [Interactive 3D WebGL 28-Joint Homunculus & DAS28 Engine](#4-interactive-3d-webgl-28-joint-homunculus--das28-engine)
5. [Specialized Rheumatology Protocols & Drug Compendium (71+ Drugs)](#5-specialized-rheumatology-protocols--drug-compendium-71-drugs)
6. [Internal Medicine, Metabolic & Chronic Disease Protocols](#6-internal-medicine-metabolic--chronic-disease-protocols)
7. [Clinical Decision Support System (CDSS) & Safety Guardrails](#7-clinical-decision-support-system-cdss--safety-guardrails)
8. [In-House ECG & Sri Krishna Diagnostics Integration](#8-in-house-ecg--sri-krishna-diagnostics-integration)
9. [Bilingual Telugu Voice Synthesizer & Patient Communication](#9-bilingual-telugu-voice-synthesizer--patient-communication)
10. [High-Fidelity Official A4 Letterhead Printing & Pharmacy Gate](#10-high-fidelity-official-a4-letterhead-printing--pharmacy-gate)
11. [Consultation Fee Matrix & PhonePe Payment Engine](#11-consultation-fee-matrix--phonepe-payment-engine)
12. [Hospital LAN Architecture, Offline Zero-Downtime & Backups](#12-hospital-lan-architecture-offline-zero-downtime--backups)
13. [Doctor Rapid Cheat-Sheet & Keyboard Shortcuts](#13-doctor-rapid-cheat-sheet--keyboard-shortcuts)

---

## 1. Executive Doctor Briefing & Clinical Philosophy

This software is an advanced, high-performance Clinical Electronic Health Record (EHR) and Hospital Management System custom-engineered for **Dr. Kodali Dasaradha Babu**. It seamlessly blends:

* **Evidence-Based Rheumatology Practice:** Standardized 28-joint assessments (EULAR/ACR), computerized Disease Activity Score (DAS28), biologic safety screening, and longitudinal joint heatmaps.
* **Internal Medicine & General Practice:** Cardio-metabolic risk tracking, renal dosage titration via automated eGFR (CKD-EPI), hypertensive staging, and glycemic target management.
* **APMC Regulatory Compliance:** Strict audit trails, tamper-evident digital HMAC-SHA256 letterheads, and mandatory 14-day revisit tracking.
* **Patient-Centric Telugu Bilingualism:** Instant voice synthesis in spoken Telugu for geriatric and semi-literate patients, Telugu print scripts, and WhatsApp prescription dispatch.

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                    KODALI HOSPITAL MASTER PATIENT JOURNEY                    │
│                                                                              │
│   [ RECEPTION ]          [ DOCTOR CABIN ]                [ PHARMACY ]        │
│   • Token Stamped        • 3D Joint Homunculus (DAS28)   • Non-tamper View   │
│   • Vitals (BP/BMI) ───► • CDSS Drug Safety Alert  ────► • A4 Letterhead     │
│   • Fee Collected        • WhatsApp Rx Sent              • Stock Deducted    │
│   (₹400/₹300/₹600)       • Lab Requisitions Stamped      • Cash / PhonePe    │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Consultation Desk & 7-Station Role Architecture

The software operates across 7 dedicated stations. As Chief Consultant, Dr. Kodali holds unrestricted master authority.

| Station / Role | PIN | Access Level | Primary Focus |
| :--- | :---: | :--- | :--- |
| **Doctor / Master Admin** | `1234` | **Full Master Authority** | Clinical Examination, 3D Joints, Prescriptions, Formulary, CDSS, Analytics |
| **Reception Desk 1** | `1111` | Intake & Queue | Patient Registration, Demographics, Initial Fee Collection, Token Dispatch |
| **Reception Desk 2** | `2222` | Triage & Queue | Vitals (BP, Pulse, SPO2, Temp, BMI), Revisit Check, Priority Tagging |
| **Pharmacy Station 1** | `3333` | Strict Dispense | Letterhead Printing, Medication Dispensing, Stock Deduction |
| **Pharmacy Station 2** | `4444` | Billing & Stock | Pharmacy Invoicing, PhonePe Digital Collections, Stock Restocking |
| **Sri Krishna Lab** | `5555` | Diagnostics Requisition | External Lab Specimen Tracking, Phlebotomy Orders, In-House ECG |
| **Billing & Invoices** | `6666` | Accounts & Taxes | A4 Tax Invoices, Daily Cash Register, PhonePe Reconciliation |

> **Doctor Access Tip:** From any browser on your cabin PC, laptop, or iPad, open:  
> `http://localhost:3000/#doctor` or enter your master PIN `1234`.

---

## 3. Step-by-Step Clinical OPD Workflow (Intake to Discharge)

### Step 1: Patient Selection & Triage Verification
1. In the **Doctor Consultation Desk** (`#doctor`), the left sidebar displays the real-time queue.
2. Patients are color-coded by urgency:
   * **🔴 VIP / EMERGENCY (₹600):** Displayed at the very top with pulsating red borders. Requires immediate triage.
   * **🔵 RHEUMATOLOGY INITIAL (₹400):** New comprehensive patient case sheet.
   * **🟢 REVISIT / FOLLOW-UP (₹300 / Free within 14 days):** Displays past consultation history and previous 3D joint maps.
   * **🟣 GENERAL MEDICINE (₹300 / ₹200):** Acute infections, hypertension, diabetes follow-ups.
3. Click on the patient card to load their authoritative digital case sheet.

### Step 2: Vitals & Cardio-Metabolic Assessment
Upon patient selection, the upper clinical banner immediately displays:
* **Blood Pressure (mmHg):** Visual staging (Normal `<120/80`, Pre-HTN `120-139/80-89`, Stage 1 `140-159/90-99`, Stage 2 `≥160/≥100`, Crisis `>180/>120`).
* **Pulse / Heart Rate:** Normal `60–100 bpm`, Tachycardia `>100 bpm`, Bradycardia `<60 bpm`.
* **SPO2 (%):** Normal `95–100%`, Hypoxia `<94%`.
* **Temperature:** °F / °C with fever chips.
* **Auto BMI Calculator:** Displays exact BMI value and color badge:
  * Blue: Underweight (`<18.5`)
  * Emerald: Normal (`18.5 – 24.9`)
  * Amber: Overweight (`25.0 – 29.9`)
  * Red: Obese (`≥30.0`)

### Step 3: VAS Pain Scale (Visual Analog Scale)
* Use the slider (`0 to 10`) to quantify pain severity:
  * `0`: No Pain (సమస్య లేదు)
  * `1 – 3`: Mild (తేలికపాటి నొప్పి)
  * `4 – 6`: Moderate (మధ్యస్థ నొప్పి - daily activities impaired)
  * `7 – 8`: Severe (తీవ్రమైన నొప్పి)
  * `9 – 10`: Extreme / Unbearable (భరించలేని బాధ)
* The VAS score automatically integrates into the patient's DAS28 index and longitudinal trend graphs.

### Step 4: Rapid Clinical Notes & Symptom Chips
* **Chief Complaints:** Click symptom chips to auto-insert standard clinical Telugu/English phrases:
  * *Rheumatology:* Morning Stiffness >1hr, Symmetrical Small Joint Swelling, Inflammatory Back Pain (better with activity, worse at rest), Malar Rash, Photosensitivity, Dry Eyes/Mouth (Sicca), Raynaud's Phenomenon.
  * *General:* High Fever with Chills, Productive Cough, Burning Micturition, Polyuria & Polydipsia, Exertional Dyspnea, Bilateral Pedal Edema.
* **Clinical History & Physical Findings:** Free-text auto-expanding areas for past comorbidities, medication history, and systemic examination.

---

## 4. Interactive 3D WebGL 28-Joint Homunculus & DAS28 Engine

Kodali Hospital Software includes an industry-leading, full-body **3D WebGL Humanoid Homunculus** (`joint3d.js`) featuring **70+ anatomical zones** and strict **DAS28 Mathematical Isolation**.

```
                           3D 28-JOINT HOMUNCULUS
                         [ Dr. Kodali Executive Desk ]
                                   
                                   ( O )  Cranium / TMJ
                                  /  |  \
                 Shoulders [2]   O===|===O   Shoulders [2]
                                 |   |   |
                    Elbows [2]   O   |   O   Elbows [2]
                                 |   |   |
                    Wrists [2]   O   |   O   Wrists [2]
                                / \  |  / \
               MCP 1-5 & PIP 1-5  O  |  O  MCP 1-5 & PIP 1-5
               [10 Joints Right]     |     [10 Joints Left]
                                    / \
                     Knees [2]     O   O     Knees [2]
                                   |   |
                                   |   |
                                  === ===
             Total DAS28 Evaluated Joints: Exactly 28 Core Zones
```

### 4.1 How to Operate the 3D Anatomical Mannequin
1. **Camera Controls:**
   * **Left-Click + Drag:** Orbit rotate around the patient in 360°.
   * **Right-Click + Drag:** Pan up/down/left/right.
   * **Mouse Scroll Wheel / Pinch:** Zoom into specific hands, feet, spine, or joints.
2. **Cinematic Camera Presets:** Click the quick view buttons above the 3D canvas:
   * `Front` | `Back` | `Hands Close-Up` | `Feet Close-Up` | `Spine & SI` | `Knees` | `Reset`
3. **Joint Tagging:**
   * Click any joint node (sphere). A floating clinical drawer opens.
   * Toggle **Tender (నొప్పి)** or **Swollen (వాపు)**.
   * Select severity: `Mild`, `Moderate`, `Severe`, or `Crepitus`.
   * Add clinical findings (e.g., "Bouchard's node", "Boutonniere deformity", "Baker cyst").
   * Click **Save Joint Assessment**.
   * The joint lights up with a glowing aura: **Red = Swollen**, **Orange = Tender**, **Purple = Both Tender & Swollen**, **Green = Normal / Improved**.

### 4.2 DAS28 Mathematical Scoring & Staging
The system automatically isolates exactly the **28 standard joints**:
* **Shoulders:** Right & Left (2)
* **Elbows:** Right & Left (2)
* **Wrists:** Right & Left (2)
* **Metacarpophalangeal (MCP):** 1, 2, 3, 4, 5 Bilateral (10)
* **Proximal Interphalangeal (PIP):** 1, 2, 3, 4, 5 Bilateral (10)
* **Knees:** Right & Left (2)
* *(Note: DIP joints, hips, ankles, and MTPs are documentable on the 3D canvas for OA and Spondyloarthritis without inflating the DAS28 formula).*

$$\text{DAS28-ESR} = 0.56 \times \sqrt{\text{TJC28}} + 0.28 \times \sqrt{\text{SJC28}} + 0.70 \times \ln(\text{ESR}) + 0.014 \times \text{PtGA}$$

| DAS28 Score | Clinical Status | Suggested Action Protocol |
| :---: | :--- | :--- |
| **< 2.6** | **Clinical Remission** | Maintain current DMARD; consider tapering steroids to zero. |
| **2.6 – 3.2** | **Low Disease Activity** | Target achieved; monitor every 3 to 6 months. |
| **3.2 – 5.1** | **Moderate Disease Activity** | Escalate conventional synthetic DMARDs (csDMARDs) or add second agent. |
| **> 5.1** | **High Disease Activity** | Urgent escalation: Triple csDMARD therapy or initiate Biologic/JAK inhibitor. |

---

## 5. Specialized Rheumatology Protocols & Drug Compendium (71+ Drugs)

The software includes 71+ pre-seeded, evidence-based medications with dosage schedules, food timing, contraindications, and Telugu instructions.

### 5.1 Conventional Synthetic DMARDs (csDMARDs)

#### 1. Methotrexate (Folitrax / Oncotrex) — 7.5mg, 10mg, 15mg, 20mg, 25mg
* **Indications:** First-line anchor drug for Rheumatoid Arthritis, Psoriatic Arthritis, Juvenile Idiopathic Arthritis.
* **Dosing Rule:** **STRICTLY ONCE WEEKLY (వారానికి ఒకసారి మాత్రమే)** on a designated day (e.g., every Sunday morning).
* **Mandatory Co-Prescription:** **Folic Acid 5mg (Tab. Folvite)** given on a non-Methotrexate day (e.g., Tuesday or 5mg weekly except Sunday) to prevent stomatitis, alopecia, and cytopenias.
* **Monitoring:** Baseline CBC, LFT, Serum Creatinine, HBsAg, HCV, Chest X-Ray. Re-check CBC & LFT every 8–12 weeks.
* **CDSS Hard Stop:** Never combine with daily high-dose Co-Trimoxazole (fatal bone marrow aplasia). Strictly contraindicated in pregnancy/planning pregnancy (teratogenic).

#### 2. Hydroxychloroquine (HCQS) — 200mg, 300mg, 400mg
* **Indications:** Systemic Lupus Erythematosus (all patients unless contraindicated), Mild RA, Sjögren's Syndrome.
* **Dosing Rule:** Maximum **≤ 5.0 mg/kg/day** actual body weight (usually 200mg daily to 400mg daily).
* **Monitoring:** Baseline ophthalmological screening (fundus & visual fields / OCT) within 1 year of initiation, then annually after 5 years of therapy (earlier if renal impairment or concomitant tamoxifen).

#### 3. Leflunomide (Lefno / Arava) — 10mg, 20mg
* **Indications:** Rheumatoid Arthritis active disease, Psoriatic Arthritis.
* **Dosing Rule:** 10mg to 20mg once daily after food. (Loading doses omitted in routine OPD to prevent acute diarrhea).
* **Monitoring:** Monthly BP check (known to cause hypertension) and ALT/AST monitoring. Washout with Cholestyramine 8g TID x 11 days if emergency clearance required.

#### 4. Sulfasalazine (Saaz / Salazopyrin) — 500mg, 1000mg
* **Indications:** Peripheral Spondyloarthritis, Ankylosing Spondylitis with peripheral joints, Rheumatoid Arthritis, IBD-associated arthritis.
* **Dosing Rule:** Start low at 500mg OD for 1 week, escalate by 500mg weekly to target 1000mg BD (2g/day) with food to prevent gastric intolerance.
* **Monitoring:** CBC with differential at baseline and every 4 weeks for first 3 months (leukopenia risk).

---

### 5.2 Targeted Synthetic DMARDs (tsDMARDs) & Biologics

#### 1. JAK Inhibitors (Tofacitinib 5mg BD / 11mg XR; Baricitinib 2mg/4mg; Upadacitinib 15mg)
* **Indications:** Moderate-to-severe RA, Psoriatic Arthritis, Ankylosing Spondylitis with inadequate response to csDMARDs.
* **Mandatory Pre-Screening Checklist:**
  1. Latent TB Screening: Mantoux Test / IGRA (QuantiFERON-TB Gold) + Chest X-ray.
  2. Viral Hepatitis: HBsAg, Anti-HBc total, Anti-HCV.
  3. Complete Lipid Profile (JAK inhibitors elevate LDL/HDL).
  4. Herpes Zoster history (consider Shingrix vaccine).
* **Precautions:** Hold therapy during acute severe infections, active deep vein thrombosis (DVT), or absolute neutrophil count (ANC) `<1000/mm³`.

---

### 5.3 Corticosteroid Protocols & Bridging Strategies

* **Tab. Prednisolone (Wysolone 5mg, 10mg, 20mg) / Deflazacort (Defcort 6mg, 12mg):**
  * *Purpose:* Rapid bridging anti-inflammatory while awaiting csDMARD clinical onset (4–8 weeks).
  * *Rule:* Prescribe the lowest effective dose for the shortest duration. Taper by 2.5mg–5mg every 2–4 weeks.
  * *Mandatory Bone Shield:* Co-prescribe **Calcium Carbonate 500mg + Vitamin D3 (Tab. Shelcal 500)** daily + **Cholecalciferol 60,000 IU** weekly for 8 weeks.
  * *Gastric Protection:* Co-prescribe **Pantoprazole 40mg (Tab. Pan 40)** 30 minutes before breakfast.

---

### 5.4 Gout & Hyperuricemia Clinical Pathway

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                         GOUT CLINICAL MANAGEMENT                             │
├──────────────────────────────────────┬───────────────────────────────────────┤
│         PHASE 1: ACUTE ATTACK        │      PHASE 2: CHRONIC URATE REDUCTION │
├──────────────────────────────────────┼───────────────────────────────────────┤
│ • Tab. Colchicine 0.5mg BD           │ • Tab. Febuxostat 40mg OD (or 80mg)   │
│ • Tab. Etoricoxib 90mg / Naproxen    │ • Prophylaxis: Colchicine 0.5mg OD    │
│ • DO NOT start Febuxostat during     │ • Target Serum Uric Acid:             │
│   acute flare (will worsen flare)    │   < 6.0 mg/dL (< 5.0 in tophi)        │
│ • Rest, ice, hydration              │ • Long-term compliance mandatory      │
└──────────────────────────────────────┴───────────────────────────────────────┘
```

---

## 6. Internal Medicine, Metabolic & Chronic Disease Protocols

As an M.D. in Internal Medicine, Dr. Kodali manages complex adult multisystem conditions. The software streamlines chronic disease management:

### 6.1 Type 2 Diabetes Mellitus
* **First-line:** Metformin 500mg / 1000mg SR after meals (check eGFR; hold if eGFR `<30 mL/min`).
* **SGLT2 Inhibitors:** Dapagliflozin 10mg / Empagliflozin 10mg/25mg (cardio-renal protection; counsel female patients on genital mycotic hygiene).
* **DPP-4 Inhibitors:** Teneligliptin 20mg / Linagliptin 5mg (safe in renal impairment without dose adjustment).
* **Target:** HbA1c `<7.0%` for young adults; `<7.5–8.0%` for elderly patients with hypoglycemia unawareness.

### 6.2 Hypertension & Cardiovascular Risk
* **First-line:** Telmisartan 40mg / 80mg OD (especially with microalbuminuria or diabetic kidney disease).
* **CCBs:** Amlodipine 5mg or Cilnidipine 10mg (preferred in bilateral pedal edema or sympathetic overactivity).
* **Target:** `<130/80 mmHg` in diabetic and chronic kidney disease patients.

### 6.3 Dyslipidemia & Atherosclerosis Prevention
* **Atorvastatin 10mg / 20mg / 40mg** or **Rosuvastatin 10mg / 20mg** at bedtime.
* Co-administer at bedtime; check baseline ALT/AST.

---

## 7. Clinical Decision Support System (CDSS) & Safety Guardrails

The software features an autonomous background CDSS engine (`clinical-enhanced.js`) that monitors every drug addition in real time:

1. **Methotrexate + NSAID High-Risk Interaction Alert:**
   * *Mechanism:* High-dose NSAIDs reduce renal tubular clearance of Methotrexate, causing toxic accumulation.
   * *CDSS Action:* Flashes an Amber Alert: *"Recommend lowest dose NSAID with renal function monitoring or substituting with Paracetamol 650mg."*
2. **Methotrexate Without Folic Acid Hard Alert:**
   * *CDSS Action:* Red Banner: *"Methotrexate prescribed without Folic Acid supplementation. Risk of stomatitis and cytopenias. 1-Click Add Folvite 5mg."*
3. **NSAID / Steroid Gastroprotection Trigger:**
   * *CDSS Action:* Prompts 1-click addition of Tab. Pantoprazole 40mg Before Food.
4. **Automated eGFR Renal Staging (CKD-EPI Formula):**
   * Enter Patient Age, Gender, and Serum Creatinine (mg/dL).
   * Calculates exact eGFR (mL/min/1.73m²) and flags drug adjustments:
     * *Stage 3b (eGFR 30–44):* Reduce Methotrexate by 50%.
     * *Stage 4 (eGFR 15–29):* Discontinue Methotrexate & SGLT2i; adjust Colchicine to 0.5mg every alternate day.
     * *Stage 5 (eGFR <15):* Contraindicated for NSAIDs, Metformin, Methotrexate.

---

## 8. In-House ECG & Sri Krishna Diagnostics Integration

Kodali Hospital operates a streamlined diagnostic partnership:
* **In-House Diagnostic Capability:** **12-Lead Electrocardiogram (ECG) — ₹300**.
  * Recorded in the clinic by nursing staff.
  * Instant review by Dr. Kodali Dasaradha Babu for ischemic changes, QT prolongation (crucial before HCQ), or arrhythmias.
* **External Diagnostic Partner:** **Sri Krishna Diagnostics**
  * **Helpline / Lab Agent:** **9440781602**
  * **Location:** Near Kodali Hospital, Tenali
  * All clinical pathology, biochemistry, immunological assays, and radiology are dispatched directly to Sri Krishna Diagnostics.
  * Requisition slips include patient ID, fasting requirements, and outside lab dispatch barcodes.

### Standard Lab Panels in Software (1-Click Order):
1. **Rheumatology Baseline Panel:** CBC, ESR, CRP, RA Factor (Turbidimetry), Anti-CCP, Serum Uric Acid, Urine Complete.
2. **Autoimmune Workup Panel:** ANA by Immunofluorescence (ANA-IFA), ANA Profile (Blot 16 antigens), HLA-B27 by PCR, Anti-dsDNA, C3 & C4 Complement.
3. **Diabetic & Renal Panel:** Fasting & Postprandial Blood Glucose, HbA1c, Serum Creatinine, Blood Urea, Serum Electrolytes, Urine Microalbumin/Creatinine Ratio (UACR).
4. **Pre-Biologic Screening Panel:** Mantoux / QuantiFERON-TB Gold, HBsAg, Anti-HCV, HIV 1 & 2, Chest X-Ray (PA view).

---

## 9. Bilingual Telugu Voice Synthesizer & Patient Communication

A signature feature of Kodali Hospital Software is the **Telugu Audio Prescription Voice Synthesizer** (`clinical-voice-upi.js`):

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                    TELUGU VOICE SYNTHESIZER IN ACTION                        │
├──────────────────────────────────────────────────────────────────────────────┤
│ "నమస్కారము. కొడాలి ఆసుపత్రి, తెనాలి. డాక్టర్ కొడాలి దశరథ బాబు గారి           │
│  ప్రిస్క్రిప్షన్ వివరాలు. రోగి పేరు: రావు గారు. మీకు సూచించిన మందుల         │
│  వివరాలు: మందు నంబర్ 1: Folitrax 15mg. మోతాదు: వారానికి ఒకసారి ఆదివారం       │
│  ఉదయం మాత్రమే. మందు నంబర్ 2: Folvite 5mg. మోతాదు: సోమవారం ఉదయం భోజనం       │
│  తర్వాత. ఏవైనా సమస్యలు ఉంటే వెంటనే 99662 72746 కి సంప్రదించండి."             │
└──────────────────────────────────────────────────────────────────────────────┘
```

* **How to Trigger:** Click **"🔊 తెలుగులో సూచనలు వినండి (Listen Telugu Rx)"** at the bottom of the prescription pane.
* **Benefits:** 
  * Eliminates medication errors among elderly patients.
  * Educates attendants on strict once-weekly Methotrexate schedules.
  * Builds immense patient trust in Tenali and surrounding rural Guntur regions.
* **WhatsApp Dispatch:** Click **"📲 WhatsApp Token & Prescription"** to send the bilingual slip, QR code, and diet advice directly to the patient's phone.

---

## 10. High-Fidelity Official A4 Letterhead Printing & Pharmacy Gate

The software produces clinic-grade A4 letterheads compliant with APMC guidelines.

### Dual Printing Modes:
1. **Mode 1: Digital Plain Paper Mode (Full A4 Letterhead)**
   * Used with standard blank white A4 paper.
   * Prints full 4-color embossed hospital seal, Dr. Kodali Dasaradha Babu's credentials, APMC Regd. 103415, clinic address, phone numbers, bilingual OPD timings, and legal disclaimer.
2. **Mode 2: Pre-Printed Stationery Mode**
   * Suppresses top and bottom digital graphics.
   * Prints clinical Rx body, diagnoses, and medication table with sub-millimeter precision into pre-printed clinic stationery pads.

### Pharmacy Station Tamper-Proof Gate:
* When the doctor clicks **"Complete & Send to Pharmacy 🚀"**, the case sheet transitions to **Read-Only**.
* The Pharmacist (`Section 3`) can view medications, calculate quantities, record payments, and print letterheads.
* **The Pharmacist CANNOT alter drugs, dosages, or clinical notes**, preserving doctor legal autonomy and patient safety.

---

## 11. Consultation Fee Matrix & PhonePe Payment Engine

The authoritative hospital tariff is hard-coded across all registration, clinical, billing, and print modules:

| Consultation / Service Category | Tariff | Validity / Patient Entitlement |
| :--- | :---: | :--- |
| **Rheumatology Initial Consultation** | **₹ 400** | 1st Visit / 14 Days (2 Follow-ups Free with Lab Reports) |
| **Rheumatology Revisit / Review** | **₹ 300** | Subsequent regular review after validity window |
| **General Medicine Initial Consultation** | **₹ 300** | 1st Visit General Medicine / Internal Medicine OPD |
| **General Medicine Revisit / Review** | **₹ 200** | Follow-up General Medicine visit |
| **VIP / Emergency Priority Care** | **₹ 600** | Urgent unscheduled admission, fast-track cabin triage |
| **In-House 12-Lead ECG Test** | **₹ 300** | Clinic recording, instant printout & doctor review |

### PhonePe & Digital Payment Integration:
* **Official PhonePe Number:** **`9966272746`** (`+91 99662 72746`)
* **Official Hospital UPI VPA:** **`9966272746@ybl`** (Fallback: `9966272746@phonepe`)
* **Payee Name:** Kodali Hospital Tenali (Dr. Kodali Dasaradha Babu)
* **Real-Time Dynamic QR:** Invoices and pharmacy checkout modals render an instant UPI QR code pre-filled with the exact bill amount. Patients scan using PhonePe, Google Pay, Paytm, or BHIM.

---

## 12. Hospital LAN Architecture, Offline Zero-Downtime & Backups

Kodali Hospital Software is designed to run indefinitely **100% offline** on the clinic LAN, ensuring uninterrupted healthcare delivery even during internet blackouts.

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                    KODALI HOSPITAL CLINIC LAN ECOSYSTEM                      │
│                                                                              │
│                         PRIMARY SERVER COMPUTER                              │
│                    (Doctor Cabin / Main Hospital PC)                         │
│                    IP: http://localhost:3000 (Local)                         │
│                         IP: 192.168.1.50 (Wi-Fi)                             │
│                                   │                                          │
│           ┌───────────────────────┼───────────────────────┐                  │
│           ▼                       ▼                       ▼                  │
│   [ RECEPTION DESK ]      [ PHARMACY COUNTER ]    [ DOCTOR TABLET / PHONE ]  │
│   192.168.1.50:3000       192.168.1.50:3000       192.168.1.50:3000          │
│   (Patient Intake/OP)     (A4 Dispense / Cash)    (Mobile Ward Rounds)       │
└──────────────────────────────────────────────────────────────────────────────┘
```

### 12.1 Morning Launch Routine (1 Click):
* Double-click **`start-hospital.bat`** on the desktop.
* The script verifies the local Node.js environment, sets production variables, initializes daily backup routines, and launches the browser at `http://localhost:3000`.

### 12.2 Automated Midnight Data Backups:
* Every night at **12:00:00 AM**, the server automatically dumps an atomic snapshot of all patients, visits, prescriptions, and financial transactions to:
  `data/backups/snapshot_YYYY-MM-DDTHH-MM-SS/`
* You can also download a 1-click encrypted JSON backup anytime from the **Database Tab** (`#database`).

---

## 13. Doctor Rapid Cheat-Sheet & Keyboard Shortcuts

| Shortcut / Button | Function | Destination / Result |
| :--- | :--- | :--- |
| **`Alt + D`** | Jump to Doctor Consultation Desk | Opens Doctor suite immediately from any station |
| **`Alt + R`** | Jump to Reception | Check live patient intake queue |
| **`Alt + P`** | Jump to Pharmacy | Inspect dispensing & inventory status |
| **`Ctrl + P`** | Print Official A4 Letterhead | Opens high-fidelity print dialog |
| **`1 - 0 - 0`** | Dosage: Morning Once Daily | Sets Morning tablet schedule |
| **`1 - 0 - 1`** | Dosage: Morning & Night (BD) | Sets Twice Daily schedule |
| **`1 - 1 - 1`** | Dosage: Morning, Noon, Night (TID) | Sets Thrice Daily schedule |
| **`0 - 0 - 1`** | Dosage: Bedtime Only (HS) | Sets Night schedule (Statins / HCQ) |
| **`Once Weekly`** | Dosage: Strict Weekly (QW) | Methotrexate schedule |
| **`1-Click RA Preset`** | Load Standard RA Protocol | MTX 15mg + Folvite 5mg + HCQS 200mg + Pan 40 |
| **`1-Click OA Preset`** | Load Standard Knee OA Protocol | Diacerein/Glucosamine + Paracetamol SOS + Shelcal |
| **`1-Click Gout Preset`**| Load Acute Gout Protocol | Colchicine 0.5mg BD + Etoricoxib 90mg + Pan 40 |
| **`Complete Rx 🚀`** | Dispatch Case to Pharmacy | Locks clinical notes, sends Rx to dispensary |

---

> **Official Record Certification:**  
> This master manual has been compiled and validated for **Dr. KODALI DASARADHA BABU, M.D. (Internal Medicine), FCR & FID (APMC Regd. No: 103415)** for operations at **KODALI HOSPITAL, TENALI**.
