# Kodali Hospital Software — Engineering Follow-Up & Architecture Roadmap
**Document Version:** 1.0.0  
**Target Execution:** Post-OPD Deployment Phase (Q4 2026)  
**System:** Kodali Hospital Management & Clinical Portal (Tenali, AP)  
**Author:** Pair Engineering Team

---

## Executive Summary
This document consolidates all architectural enhancements, security upgrades, and hardware integrations deliberately deferred during the launch of the **Official Print Document Flow & Secure QR Verification Engine** to prevent disruption to active outpatient clinic operations.

All items below are prioritized with implementation plans, risk assessments, and technical specifications.

---

## Priority 1: Data Protection & Encryption-at-Rest (High Priority)

### Current State
- **In-Transit:** Secured via JWT authentication and role-based access control (`HTTP 401` on unauthenticated requests).
- **At-Rest:** Plaintext JSON files (`data/patients.json`, `data/visits.json`, `data/users.json`) stored on local disk.
- **Risk Profile:** In the event of physical laptop theft, unauthorized external drive access, or compromised host operating system, clinical records and patient PII can be read directly from the filesystem.

### Implementation Architecture
1. **Host-Level Baseline (Immediate Zero-Code Protection):**
   - Enable **Windows BitLocker Drive Encryption (XTS-AES 256-bit)** with TPM 2.0 on the primary clinic reception and doctor workstations.
   - Restrict local Windows user privileges; disable USB mass storage execution.

2. **Field-Level Application Encryption (Node.js Crypto):**
   - Implement an encryption service (`backend/services/cryptoService.js`) using `AES-256-GCM` with authenticated data tags.
   - Target sensitive fields before writing to disk:
     - `patient.phone`, `patient.aadhaar`, `patient.address`
     - `visit.diagnosis`, `visit.clinicalNotes`, `visit.complaints`
     - `visit.prescriptions`
   - Store master encryption key in a machine-bound environment variable (`KH_MASTER_ENC_KEY`) or Windows Credential Manager DPAPI, outside git version control.

3. **Storage Migration to Encrypted SQLite (SQLCipher):**
   - Alternatively, bundle `@journeyapps/sqlcipher` to provide transparent, page-level 256-bit AES encryption with zero code change to business logic.

---

## Priority 2: Production PostgreSQL Migration (High Priority)

### Current State
- Dual runtime: Local JSON flat-file storage (`data/store.js`) with an existing PostgreSQL schema draft (`data/schema.sql`).
- Concurrency limitations: Atomic file renames (`.tmp -> .json`) prevent partial write corruption but do not support multi-user concurrent row-level locking during peak OPD hours (9:30 AM – 1:30 PM).

### Target Database Schema & Migration Plan
1. **ORM Layer:** Adopt **Prisma ORM** with PostgreSQL 16.
2. **Schema Models:**
   - `User` (id, username, password_hash, pin_hash, role, phone, active)
   - `Patient` (patient_id, name, age, gender, phone, address, allergies, department, created_at)
   - `Visit` (visit_id, patient_id, token_number, date, visit_type, complaints, vitals, diagnosis, review_date)
   - `Prescription` (id, visit_id, medicine_id, dosage, frequency, food, qty, telugu_dosage)
   - `Medicine` (id, name, generic_name, strength, form, category, stock, batch, mfg, expiry, mrp)
   - `VerifyToken` (token, doc_type, patient_id, patient_name, signature, issued_at, qr_url)
   - `AuditLog` (id, timestamp, actor_id, actor_role, action, entity_type, entity_id, ip)
3. **Data Migration Script:**
   - Develop `scripts/migrate_json_to_pg.js` to ingest existing JSON archives, validate referential integrity, and seed PostgreSQL without downtime.

---

## Priority 3: Physical Printer Calibration & Paper Profiles (Medium Priority)

### Current State
- Letterhead templates generate standards-compliant HTML with A4 CSS (`@page { size: A4 portrait; margin: 10mm 12mm; }`).
- Font stack updated to `'Segoe UI', 'Noto Sans Telugu', 'Gautami', 'Mandali', Arial, sans-serif` with `line-height: 1.45`.
- QR code rendered as ISO/IEC 18004 SVG vectors constrained to 95px × 95px (~25.4mm).

### Hardware Validation Checklist for Clinic Staff
1. **Printer Models Supported:**
   - Epson EcoTank L3250 / L3150 / M200 (Ink Tank — common for reception OP slips and billing).
   - HP LaserJet Pro M404n / Canon imageCLASS LBP2900 (High-speed monochrome for prescriptions).
2. **Physical Checks Required:**
   - [ ] Verify printed margins align with pre-printed Kodali Hospital letterhead stationery (if using pre-printed stock, toggle CSS letterhead header via `?hide_header=1`).
   - [ ] Check Telugu conjunct characters (*క్ష, ర్, త్న, ష్ఠ*) on draft ink modes to ensure no vertical clipping.
   - [ ] Confirm QR code scanning using standard Android Google Lens and iPhone Camera app at a distance of **20 cm to 35 cm** under standard indoor clinic lighting.

---

## Priority 4: Dynamic Pharmacy Barcode & Inventory Sync (Medium Priority)

### Current State
- Doctor's Desk features a live read-only Pharmacy Stock Panel with real-time stock counters (73 medicines across 23 categories).
- Stock badges (In Stock / Low Stock / Out of Stock) appear in doctor prescription autocomplete.

### Planned Enhancements
1. **USB/Bluetooth Barcode Scanner Support:**
   - Support standard 1D/2D handheld barcode scanners (EAN-13, GS1 DataMatrix) at the pharmacy dispensing counter.
   - Auto-match scanned blister pack barcodes to `medicines_master.json` batch records to auto-decrement stock and verify expiry dates before handing to patient.
2. **Low Stock Automated Alerting:**
   - WhatsApp / SMS alert to pharmacy manager when critical DMARDs (e.g. Methotrexate, Hydroxychloroquine, Sulfasalazine) drop below 20 strips.

---

## Priority 5: Ayushman Bharat Digital Mission (ABDM / NDHM) Integration (Long-Term)

1. **M1 Milestone (Ayushman Bharat Health Account - ABHA):**
   - Enable creation and verification of patient ABHA ID (14-digit number) during reception registration.
2. **M2 Milestone (Health Information Provider - HIP):**
   - Link digital prescriptions and lab investigation reports into the ABDM gateway so patients can view their records in PHR apps (Aarogya Setu, ABHA app).
3. **M3 Milestone (Health Information User - HIU):**
   - Allow Dr. Kodali to view longitudinal health records uploaded by previous hospitals upon patient consent OTP.

---

## Priority 6: Automated Encrypted Backup Engine (Immediate Operational Reliability)

### Current State
- Built-in scheduler runs midnight backup copying files to `data/backups/`.

### Planned Enhancements
1. **Offsite Snapshotting:**
   - Encrypt midnight ZIP archives using GPG/7-Zip with clinic passkey.
   - Push encrypted backups to Google Drive / OneDrive via CLI or encrypted AWS S3 Glacier storage.
2. **One-Click Disaster Recovery Drill:**
   - Script `scripts/disaster_recovery_test.js` to restore database from backup into an isolated staging container within 90 seconds.

---

## Summary Matrix

| Task | Priority | Effort | Risk Level | Target Window |
|---|---|---|---|---|
| **Hardened Patient ID Masking (`KH-****-**55`)** | Completed | Immediate | Low | Shipped Today |
| **A4 Print CSS & Telugu Font Hardening** | Completed | Immediate | Low | Shipped Today |
| **BitLocker Drive Encryption on Workstations** | P1 | 1 Hour | Very Low | Tomorrow Morning |
| **Field-Level AES-GCM-256 for PII** | P1 | 1-2 Days | Medium | Next Sprint |
| **PostgreSQL 16 + Prisma Migration** | P2 | 2-3 Days | Medium | Next Sprint |
| **Physical Printer Calibration Sheet** | P3 | 30 Mins | Zero | Clinic Testing |
| **Pharmacy Barcode Scanner Listener** | P4 | 1 Day | Low | Post-Migration |
| **Offsite Encrypted Cloud Backups** | P6 | 4 Hours | Low | Weekend Routine |
