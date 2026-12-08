# 🏥 Kodali Hospital Management Software (Tenali)
### Official Hospital EHR, Doctor Consultation Desk & Pharmacy Letterhead Printing System

Designed specifically for **Kodali Hospital (రుమటాలజీ & జనరల్ హాస్పిటల్), Tenali**, under **Dr. KODALI DASARADHA BABU**, M.D. (Internal Medicine), FCR & FID (Regd: 103415).

> 📖 **DOCTOR'S COMPLETE CLINICAL STUDY & OPERATIONAL MANUAL:**  
> Complete clinical workflows, 3D WebGL 28-joint homunculus, DAS28 calculator, 71+ specialized drug formulary protocols, CDSS safety alerts, and PhonePe payment integration are documented in:  
> **👉 [DOCTOR_CLINICAL_MASTER_STUDY_GUIDE.md](DOCTOR_CLINICAL_MASTER_STUDY_GUIDE.md)**

---

## 🌟 Core System Architecture & 3 Main Sections

1. **Section 1: Reception Desk (Patient Details & Vitals Intake)**
   - Fast Patient Intake: Full Name, Age, Gender, Mobile, Address, Referred By.
   - Clinical Vitals with **Real-time Automatic BMI Calculator** (Underweight, Normal, Overweight, Obese color-coded pills), BP (mmHg), Pulse/HR, SPO2 (%), and Temperature.
   - Chief Complaints & Medical History with 1-click clinical symptom chips.
   - Instant daily OP Token generation (`#01`, `#02`, etc.) and queue dispatch.

2. **Section 2: Doctor's Consultation Desk (Clinical Inspection & Medicine Master)**
   - Live consultation queue with patient vitals banner.
   - Comprehensive inspection: Chief Complaints, Clinical History, Physical Examination, Diagnosis, and Advised Lab Tests.
   - **Dynamic Medicine Library System**:
     - Pre-seeded with 40+ specialized drugs for Rheumatology, Internal Medicine, and General OP (DMARDs, Steroids, NSAIDs, Anti-Gout, Bone & Joint Supplements, Gastroprotection, Antibiotics).
     - Live drug search with auto-complete.
     - Fast dosage buttons (`1 - 0 - 0`, `1 - 0 - 1`, `1 - 1 - 1`, `0 - 0 - 1`, `SOS`, `Once Weekly`).
     - Food intake timing (`After Food`, `Before Food`, `With Milk`, `At Bedtime`).
     - Automatic total tablet/capsule quantity calculation based on duration.
     - **"➕ Add New Medicine to Library"**: Doctor can register brand new medicines into the hospital database on the fly!
     - 1-Click Clinical Presets (RA Active Protocol, Knee OA Protocol, Acute Gout Protocol, Viral Fever).
   - "Complete & Send to Pharmacy 🚀": Instantly transfers the prescription to the Pharmacy station.

3. **Section 3: Pharmacy Station (Strict Print-Only & Dispensing)**
   - Real-time incoming prescription queue.
   - **Strict Print-Ready Interface**: Pharmacist cannot tamper with doctor's clinical diagnoses; interface focuses strictly on dispensing and printing.
   - **High-Fidelity Kodali Hospital Letterhead Printout**:
     - Mode 1: **Digital Letterhead (Plain A4 Paper)**: Prints full official header, doctor credentials, registration number (103415), Telugu subtitles, address, OP timings, and footer.
     - Mode 2: **Pre-Printed Stationery Mode**: For hospitals feeding pre-printed letterhead pads into the printer, hides digital graphics and prints cleanly within margins.
     - Single-click print command with `Ctrl + P` support.
     - Cash Bill & Dynamic UPI payment QR generation.
     - "✅ Mark as Dispensed" stock deduction.

4. **Section 4: Medicine Library & Red Alert Stock**
   - 69+ pre-seeded clinical drugs with batch numbers, MRP, and Telugu dosage instructions.
   - **Automated Red Alert Inventory**: Highlights critical medicines with `stock <= 10` in pulsating red rows.
   - Quick restock modal (`+50`, `+100`, `+200`).

5. **Section 5: Analytics & OP Register**
   - Live daily OP metrics, diagnoses distribution, patient demographics.
   - 1-click OP Register CSV export.

6. **Section 6: Full-Stack 3D Database & Master Storage**
   - **Direct WebGL 3D Telemetry Integration**: Stores 28-joint assessments, DAS28 matrices, and TJC/SJC counters into persistent storage.
   - 5 Master Data Tables: `Patients`, `Visits`, `3D Joint Scans`, `Pharmacy`, `Staff`.
   - Live search filter & interactive IDE-style JSON record inspector.
   - 1-click "🎮 Load in 3D" action to replay past scans into the doctor's WebGL humanoid mannequin.
   - Downloadable Full DB Backup (JSON) & PostgreSQL Neon.tech Schema (SQL).

---

## 👥 5-Member Staff Accounts & Access

| Staff Member | Role | Default PIN | Designated Primary Desk |
| :--- | :--- | :--- | :--- |
| **Dr. Kodali Dasaradha Babu** | Doctor / Chief Admin | `1234` | Section 2 (Doctor Desk) + Full Access |
| **Reception Desk 1** | Receptionist | `1111` | Section 1 (Registration & Tokens) |
| **Reception Desk 2** | Receptionist | `2222` | Section 1 (Triage & Patient Queue) |
| **Pharmacy Station 1** | Pharmacist | `3333` | Section 3 (Dispensary & Printing) |
| **Pharmacy Station 2** | Pharmacist | `4444` | Section 3 (Dispensing & Stock) |

*Staff can switch stations anytime using the **"🔄 Switch Desk"** button in the top navigation bar.*

---

## 🚀 Running the Software Locally (Hospital LAN)

You can run this software inside Kodali Hospital on all 5 computers simultaneously without requiring an active internet connection:

1. Open PowerShell or Command Prompt on the primary hospital computer:
   ```bash
   cd "c:\Users\chara\OneDrive\Desktop\Kodali Hospital Software"
   npm start
   ```
2. The server starts on port `3000`.
3. To access from other computers (Reception, Doctor Cabin, Pharmacy):
   - Find the server computer's IP address: Run `ipconfig` in CMD (e.g. `192.168.1.50`).
   - On other PCs, laptops, or tablets connected to the same hospital Wi-Fi/LAN, open Chrome and enter:
     ```
     http://192.168.1.50:3000
     ```

---

## ☁️ 24/7 Online Cloud Deployment Roadmap

To access this portal from anywhere in the world (Doctor's phone, home, remote pharmacy):

### Option 1: Free 1-Click Deployment on Render.com
1. Create a free account on [Render.com](https://render.com).
2. Push this folder to a private or public GitHub repository.
3. In Render Dashboard, click **New +** -> **Web Service**.
4. Select your repository:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Click **Deploy**. Within 2 minutes, you will get an online URL:
   `https://kodali-hospital.onrender.com`

### Option 2: Railway.app (With Persistent PostgreSQL & Volume)
1. In [Railway.app](https://railway.app), create a new project from your GitHub repo.
2. Provision a PostgreSQL database (or Neon.tech) and set `DATABASE_URL` in environment variables.
3. Run `npx prisma db push` and `node prisma/seed.js` to initialize the relational schema.
4. Link your custom hospital domain (e.g. `portal.kodalihospital.com`).

---

## 📁 Enhanced Full-Stack Production Architecture

```
Kodali Hospital Software/
├── backend/                  # Production Modular Backend
│   ├── config/               # Constants, environment secrets, dual-mode Prisma adapter
│   │   ├── constants.js      # Hospital info, APMC Regd 103415, fees (Rheum ₹400/₹300, Gen ₹300/₹200, VIP ₹600, ECG ₹300)
│   │   ├── env.js            # Environment loader (JWT, DB, Port)
│   │   └── prisma.js         # Dual-mode Prisma + Local Master fallback
│   ├── controllers/          # Business logic & Clinical Intelligence controllers
│   │   ├── analyticsController.js # Real-time OP statistics, demographics & financial metrics
│   │   ├── authController.js      # 7-station auth, bcrypt hashes, PINs & JWT issuance
│   │   ├── billingController.js   # Itemized A4 tax invoices & PhonePe 9966272746 settlements
│   │   ├── databaseController.js  # Relational explorer, schema inspection & backup dumps
│   │   ├── enhancedController.js  # CDSS drug interactions, DAS28, eGFR & bilingual voice tokens
│   │   ├── joint3dController.js   # 32-zone WebGL skeleton telemetry & TJC/SJC counters
│   │   ├── medicineController.js  # 71+ clinical formulary drugs & Red Alert stock monitoring
│   │   ├── notificationController.js# Administrative activity logs & system surveillance alerts
│   │   ├── patientController.js   # Demographics intake, phone lookup & lifetime medical history
│   │   ├── pharmacyController.js  # Digital letterhead printing, stock deduction & cash billing
│   │   ├── verifyController.js    # Zero-knowledge HMAC-SHA256 public document verification
│   │   └── visitController.js     # Clinical consultations, symptoms & outside lab orders
│   ├── middleware/           # RBAC, JWT, audit logging, error handling & security
│   │   ├── audit.js          # Compliance audit logger
│   │   ├── auth.js           # JWT & Station PIN verification
│   │   └── errorHandler.js   # Centralized error handler
│   ├── routes/               # Modular Express API routers (12 distinct endpoints)
│   │   ├── analyticsRoutes.js
│   │   ├── authRoutes.js
│   │   ├── billingRoutes.js
│   │   ├── databaseRoutes.js
│   │   ├── enhancedRoutes.js # /api/enhanced (CDSS, calculators, voice tokens)
│   │   ├── joint3dRoutes.js
│   │   ├── medicineRoutes.js
│   │   ├── notificationRoutes.js
│   │   ├── patientRoutes.js
│   │   ├── pharmacyRoutes.js
│   │   ├── verifyRoutes.js   # /api/verify (HMAC token registry)
│   │   └── visitRoutes.js
│   └── services/             # Core clinical background services
│       ├── auditService.js   # Immutable JSONL compliance audit logger
│       ├── backupService.js  # Automated midnight rolling 30-day snapshots
│       └── pdfService.js     # PDFKit A4 letterhead prescription & receipt generator
├── prisma/                   # PostgreSQL Schema & Seed Migration
│   ├── schema.prisma         # Relational schema (8 models, indexed)
│   └── seed.js               # Database seeder matching existing clinical records
├── data/                     # Local JSON Master Store (LAN offline fallback)
│   ├── audit_log.jsonl       # Compliance audit stream
│   ├── backups/              # Automated backup snapshots
│   ├── medicines_master.json # 71 specialized clinical drugs
│   ├── patients.json         # 20 authoritative Tenali clinical patients
│   ├── presets.json          # Clinical rheumatology protocols
│   ├── store.js              # In-memory dual master store
│   ├── users.json            # 7 staff station accounts, credentials & PINs
│   └── visits.json           # 37 clinical consultation & payment records
├── public/                   # Single-Page Web Application
│   ├── assets/               # Brand assets & emblems
│   │   ├── kodali_master_logo.png # Full master logo with highlighted star cross
│   │   ├── kodali_emblem.png      # High-contrast circular rheumatology emblem
│   │   └── dr_kodali.jpg          # Chief Medical Director photo
│   ├── css/                  # Styling & design system
│   │   ├── admin-master-dark.css  # Master admin dark styling & logo downward animations
│   │   ├── elevated-theme.css     # Acrylic cards & color tokens
│   │   ├── print.css              # High-fidelity A4 letterhead & pad print formatting
│   │   └── style.css              # Responsive layout & typography
│   ├── js/                   # Core sector JavaScript modules
│   │   ├── app.js            # Global router, station switching & keyboard hotkeys
│   │   ├── doctor.js         # Step 3: Doctor Consultation Desk & clinical inspection
│   │   ├── joint3d.js        # 3D Three.js 32-Zone WebGL Humanoid Skeleton Mannequin
│   │   ├── pharmacy.js       # Step 5: Pharmacy Station (Letterhead print & dispense)
│   │   ├── reception.js      # Step 1 & 2: Patient Intake, Vitals & OP token generation
│   │   └── shared/           # Modular clinical & utility suites
│   │       ├── admin-master-dashboard.js # Executive Master Admin control center
│   │       ├── api.js                    # Centralized KH_API client with JWT
│   │       ├── billing-module.js         # Billing counter & dynamic UPI QR codes
│   │       ├── command-palette.js        # Universal 360° patient dossier search (Ctrl+K)
│   │       ├── database-tab.js           # Multi-table database inspector
│   │       ├── doctor-lab-module.js      # Sri Krishna Diagnostics dispatch & WhatsApp orders
│   │       ├── doctor-supreme-control.js # Real-time DAS28 calculator & call next patient
│   │       ├── hub-navigation.js         # Landing Hub with animated logo & ruby beacon
│   │       ├── i18n.js                   # Bilingual Telugu & English localization engine
│   │       ├── kh-prints.js              # Print-to-Pay high-fidelity letterhead generator
│   │       ├── mobile-nav.js             # Mobile drawers, responsive bottom bar & toggles
│   │       └── pwa-manager.js            # Progressive Web App v1.4.0 precaching
│   └── index.html            # Main SPA entry point
├── .env.example              # Sample environment secrets
├── package.json              # Express, Prisma, PDFKit, Bcrypt, JWT, Node-Cron
└── server.js                 # Hardened Express bootstrap (<300 lines) with Helmet & Rate-Limiting
```

---

## 🔒 Security & Data Protection Architecture

### 1. Basic Data Protection (Implemented Scope)
- **Patient Data Endpoint Protection**: All endpoints serving clinical, patient demographics, visit records, prescriptions, and billing (`/api/patients`, `/api/visits`, `/api/pharmacy`, `/api/billing`, `/api/consultations`) strictly require valid staff authentication. Unauthenticated requests are rejected with `HTTP 401 Unauthorized`.
- **Bcrypt Hashed Credentials**: All staff passwords and station PINs are cryptographically hashed using standard `bcrypt` (10 salt rounds). No plaintext credentials are stored or compared.
- **Secure Verification Token Registry**: Document verification tokens are issued as cryptographically random 36-hex strings (`data/verify_tokens.json`) signed with HMAC-SHA256 signatures. The public verification endpoint exposes zero diagnosis, prescription, or clinical history data.

### 2. Immediate Physical Protection Today: Windows 11 Device Encryption (BitLocker)
While application-level field encryption is scheduled for the database migration phase, **physical disk encryption can be activated immediately today on the clinic laptop**:
1. Open Windows Settings (**Win + I**) or press **Win + R** and type `ms-settings:deviceencryption`.
2. Navigate to **Privacy & security** → **Device encryption** (Windows 11 Home) or **BitLocker Drive Encryption** (Windows 11 Pro).
3. Toggle **Device encryption** to **ON**.
4. Windows will silently encrypt Drive `C:` using the onboard TPM 2.0 security chip in the background with zero performance impact. The recovery key is backed up to the clinic's Microsoft account.
5. Once turned on, if the laptop is stolen or the SSD is physically removed, all files in `data/` remain unreadable without the system's hardware credentials.

### 3. Follow-Up Roadmap: Full Database Encryption-at-Rest & PostgreSQL
> For detailed architectural specifications on field-level AES-256 encryption, PostgreSQL 16 migration, barcode scanning, and ABDM integration, refer to [FOLLOW_UP_ROADMAP.md](file:///c:/Users/chara/OneDrive/Desktop/Kodali%20Hospital%20Software/FOLLOW_UP_ROADMAP.md).

---

## 📞 Hospital Support & Contact Information
- **Hospital**: Kodali Hospital — Rheumatology & General Hospital
- **Address**: Door No. 22-7-34, near Pemmasani Theatre, Dr. Gogineni Uma Gari Hospital, Kothapeta, Tenali - 522201
- **Registration No**: 103415
- **Lead Consultant**: Dr. Kodali Dasaradha Babu, M.D. (Internal Medicine), FCR & FID
- **Phone / WhatsApp**: 99662 72746
- **OP Timings**: Mon–Sat, 9:30 AM – 1:30 PM (Consultation Fee: ₹350)

# Kodali Hospital Software: Restructure Round (OP Print, Admin Control, Lab via WhatsApp)

Run as one prompt. One commit per numbered item, `npm test` after each. Do not touch
the secure QR verification, auth, or bcrypt work already shipped.

```
RESTRUCTURE PASS for Kodali Hospital Software. One commit per numbered item.
Keep all existing bilingual English/Telugu labels and the logo-based colour
system. Do not change the data layer (stays on local JSON).

1. OP PRINTOUT: MAIN HOSPITAL DETAILS + VISIT HISTORY
   Upgrade the OP / Patient Registration printout: full Kodali Hospital
   letterhead (name, Telugu subtitle, address, registration no., doctor
   name and qualifications, OPD timings), and a clear "Visit No." line
   showing how many visits this patient has made so far (count from
   existing visits data, e.g. "Visit 4 · First visit: 12-08-2026").
   Keep the secure QR block.

2. HEADER SECOND ROW REDESIGN
   Redesign the second header row (Doctor Queue, Pharmacy Queue, Dispensed,
   language, Dark, Kiosk, Sound, Switch Desk). Make it cleaner and more
   informative: live counts as clear stat chips (Waiting, In consultation,
   Dispensed today), grouped controls on the right, no cramped wrapping in
   Telugu or bilingual mode, and a tidy collapse on mobile.

3. TODAY'S OPs AND QUEUE WITH PRINT
   On Patient Intake, show Today's OPs and Queue as a list with a Print
   button on each row (reprints that patient's OP slip) plus a "Print
   today's list" button for the whole day's queue.

4. ADMIN CONTROL
   Add a full-access admin role (default: Dr. Kodali's account). Admin can
   show/hide sections and options per role, and is the only role that can
   add, edit, delete or restock in the Medicine Library. Other roles see the
   medicine stock read-only. Clinical fields (diagnosis, prescription,
   lab orders) stay editable by the doctor. Enforce this on the server
   routes too, not only by hiding buttons, and log admin changes.

5. 3D CLEANUP: REMOVE DENTAL PRESETS, KEEP SKELETON
   In the 3D anatomical module, remove the four dental carry-overs:
   body mannequin mode, tooth layers, dental implant, and braces
   (UI buttons, code and unused assets). Keep the skeleton model and its
   previous pattern, with joint regions, symptom auras, DAS28 and
   before/after comparison all still working.

6. SECTION RESTRUCTURE
   a) Move the database views (patient details, visits, pharmacy details,
      billing records, authorised access) into Section 5 "OP & Analytics"
      as tabs.
   b) Turn Section 6 into "Billing": Add Bill, Generate Bill (A4 invoice
      using the existing final-invoice printout), and a bill history list.
   c) Remove the Rx Archive section and the standalone Lab section.
      Remove their tab buttons, routes and dead code. Keep prescription
      history reachable from the patient's visit record instead.

7. LAB ORDERS INSIDE DOCTOR'S DESK + WHATSAPP SHARE
   The lab is an outside third-party lab. In the Doctor's Desk add a "Lab
   Tests" panel: the doctor picks tests from a searchable list (RA factor,
   anti-CCP, ESR, CRP, CBC, uric acid, LFT, KFT, HbA1c, etc.), adds
   notes, and presses "Send to Lab". That opens a lab order summary
   (patient name, age, tests, date, doctor) with a WhatsApp share button
   that opens WhatsApp with the order text prefilled (wa.me link). Add a
   Lab Reports area in the same desk where the doctor can attach or note
   results against the patient's visit.
   Add a WhatsApp share button to every printable output (OP slip,
   prescription, pharmacy bill, invoice, lab order). Share the secure
   verification link, never raw diagnoses in the message text.

8. THEME
   Apply a custom Kodali theme: keep the logo-derived red, navy and teal as
   the base, with a warm accent for highlights, consistent across light and
   dark mode.

After each item report: done / already existed / not done and why.
```

## Please confirm before running

1. **"Sarira manicures"**: I read this as the body mannequin mode. If it means something else, tell me which button it is.
2. **Admin**: I assumed the admin is Dr. Kodali's own account. If a separate admin (you, or a manager) should exist, say so.
3. **Lab login**: since the lab is outside, I dropped the lab person's login. If they still need to log in to upload reports, that is a separate small task.
4. **WhatsApp messages**: item 7 shares only the verification link or order text, not diagnoses. Lab orders need patient name and tests, so check that Dr. Kodali is fine with that going over WhatsApp.