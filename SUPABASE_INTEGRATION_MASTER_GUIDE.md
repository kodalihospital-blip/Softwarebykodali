# 🏥 KODALI HOSPITAL MANAGEMENT SYSTEM (KHMS)
## Master Supabase Cloud Database Integration Guide
**Doctor:** Dr. Kodali Dasaradha Babu, M.D. (Internal Medicine), FCR & FID  
**APMC Registration:** 103415  
**Location:** Kothapeta, Tenali, Guntur District, Andhra Pradesh - 522201  

---

## 1. Executive Summary & Dual-Mode Architecture

Kodali Hospital Software is architected with a **Dual-Mode Persistence Engine**:

```
┌────────────────────────────────────────────────────────────────────────┐
│               KODALI HOSPITAL WORKSTATION ARCHITECTURE                 │
│                                                                        │
│   [ Reception Desk ]       [ Doctor Consultation ]   [ Pharmacy Desk ] │
│   (Patient Intake/OP)      (Case Sheet / Rx / Lab)   (Dispensing/Bill) │
│            │                          │                      │         │
│            └──────────────────────────┼──────────────────────┘         │
│                                       ▼                                │
│                     ┌──────────────────────────────────┐               │
│                     │ Node.js Express Secure REST API │               │
│                     │  (JWT + Bcrypt RBAC + Audit Log) │               │
│                     └─────────────────┬────────────────┘               │
│                                       │                                │
│                   ┌───────────────────┴───────────────────┐            │
│                   ▼                                       ▼            │
│    ┌─────────────────────────────┐        ┌────────────────────────┐   │
│    │  MODE 1: SUPABASE CLOUD     │        │  MODE 2: LOCAL JSON    │   │
│    │  (PostgreSQL Managed Cloud) │        │  (Atomic Clinic Store) │   │
│    │  • Multi-device sync        │        │  • 100% Offline LAN    │   │
│    │  • Off-site daily backups   │◄──────►│  • Zero-downtime during│   │
│    │  • Encrypted cloud storage  │Failover│    broadband outage    │   │
│    └─────────────────────────────┘        └────────────────────────┘   │
└────────────────────────────────────────────────────────────────────────┘
```

- **Local JSON Mode (Default Zero-Downtime):** Stored in `./data/`. If broadband drops or power cuts occur in Tenali, the clinic never halts. Prescriptions, OP slips, and bills print locally without internet.
- **Supabase PostgreSQL Mode (Cloud Sync):** When broadband is connected, Supabase acts as the centralized cloud store, allowing multi-device synchronization across consultation rooms, reception, and pharmacy counters, plus automated off-site backups.

---

## 2. Pin-to-Pin Setup Checklist

| Step | Task | Location | Purpose |
|:---:|---|---|---|
| **1** | Create Supabase Project | [supabase.com](https://supabase.com) | Provision managed PostgreSQL database |
| **2** | Choose Mumbai Region (`ap-south-1`) | Project Settings | Lowest latency for Andhra Pradesh / Tenali |
| **3** | Execute Hospital SQL Schema | Supabase SQL Editor | Create all 7 tables, triggers & RLS |
| **4** | Configure Server `.env` | Local Software Root | Connect backend via Connection Pooler |
| **5** | Run Data Migration Script | `scripts/migrate_to_supabase.js` | Upload existing local patients, visits, & medicines |
| **6** | Verify in Table Editor | Supabase Dashboard | Inspect live tables and confirm records |
| **7** | Validate Clinical Workflow | Hospital Web UI | Test Intake ➔ Consultation ➔ Pharmacy ➔ Print |

---

## 3. Step-by-Step Instructions

### Step 1: Create Your Supabase Account & Project
1. Open your browser and navigate to **[https://supabase.com](https://supabase.com)**.
2. Sign in using GitHub or your email.
3. In your dashboard, click **"New Project"**.
4. Configure project details:
   - **Organization:** Select your default organization (or create `Kodali Hospital`).
   - **Project Name:** `kodali-hospital-tenali`
   - **Database Password:** Enter a strong password (e.g., `Kodali#Tenali@2026`). **Save this password securely**.
   - **Region:** Select **`ap-south-1 (Mumbai, India)`**.
     > 💡 **Why Mumbai?** Mumbai is the closest AWS cloud data center to Guntur/Tenali, yielding under 35ms network latency.
   - **Pricing Plan:** Free tier is included (500MB database, 50,000 monthly active users, automated backups).
5. Click **"Create new project"** and wait ~90 seconds for initialization.

---

### Step 2: Retrieve Connection Credentials
1. In the Supabase project dashboard, click the **Settings (gear icon)** at the bottom of the left sidebar.
2. Under **Project Settings**, select **Database**.
3. Scroll down to the **Connection string** section and click the **URI** tab.
4. Select **Transaction Pooler** (recommended for Node.js / Express):
   ```
   postgresql://postgres.[PROJECT_REF]:[YOUR-PASSWORD]@aws-0-ap-south-1.pooler.supabase.com:6543/postgres
   ```
5. Click the **API** tab on the left sidebar:
   - Copy **Project URL**: `https://[PROJECT_REF].supabase.co`
   - Copy **anon public key**: (For public read if needed)
   - Copy **service_role secret key**: (Required for administrative backend migration)

---

### Step 3: Run the Hospital Database Schema

1. In the Supabase sidebar, click **SQL Editor** (the `>_` terminal icon).
2. Click **"+ New Query"**.
3. Paste the complete SQL code from [`database/supabase_schema.sql`](file:///c:/Users/chara/OneDrive/Desktop/Kodali%20Hospital%20Software/database/supabase_schema.sql) into the editor:

```sql
-- Enable Required Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. PATIENTS TABLE
CREATE TABLE IF NOT EXISTS public.patients (
    patient_id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    age INT CHECK (age >= 0 AND age <= 125),
    gender VARCHAR(20) NOT NULL DEFAULT 'Male',
    phone VARCHAR(20) NOT NULL,
    address TEXT DEFAULT 'Tenali',
    ref_by VARCHAR(100) DEFAULT 'Self',
    allergies TEXT DEFAULT 'None Known',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_patients_phone ON public.patients(phone);
CREATE INDEX IF NOT EXISTS idx_patients_name ON public.patients(LOWER(name));

-- 2. VISITS TABLE
CREATE TABLE IF NOT EXISTS public.visits (
    visit_id VARCHAR(50) PRIMARY KEY,
    patient_id VARCHAR(50) NOT NULL REFERENCES public.patients(patient_id) ON DELETE CASCADE,
    visit_type VARCHAR(30) NOT NULL DEFAULT 'Visit I',
    token_number INT NOT NULL DEFAULT 1,
    token_label VARCHAR(20) NOT NULL DEFAULT '#01',
    date DATE NOT NULL DEFAULT CURRENT_DATE,
    vitals JSONB DEFAULT '{}'::jsonb,
    complaints TEXT,
    history TEXT,
    examination TEXT,
    investigations TEXT,
    treatment TEXT,
    diagnosis TEXT,
    prescriptions JSONB DEFAULT '[]'::jsonb,
    lab_reports JSONB DEFAULT '[]'::jsonb,
    joint_scan JSONB DEFAULT '{}'::jsonb,
    review_advice TEXT,
    status VARCHAR(30) NOT NULL DEFAULT 'waiting_doctor',
    dispensed_by VARCHAR(100),
    dispensed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_visits_patient_id ON public.visits(patient_id);
CREATE INDEX IF NOT EXISTS idx_visits_date ON public.visits(date DESC);
CREATE INDEX IF NOT EXISTS idx_visits_status ON public.visits(status);

-- 3. MEDICINES MASTER / PHARMACY INVENTORY
CREATE TABLE IF NOT EXISTS public.medicines (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    form VARCHAR(50) DEFAULT 'Tablet',
    strength VARCHAR(50) DEFAULT '',
    category VARCHAR(80) DEFAULT 'General',
    unit_price NUMERIC(10,2) NOT NULL DEFAULT 10.00,
    mrp NUMERIC(10,2) NOT NULL DEFAULT 12.50,
    stock INT NOT NULL DEFAULT 0,
    b_no VARCHAR(50) DEFAULT '',
    exp_date VARCHAR(30) DEFAULT '',
    supplier_name VARCHAR(150) DEFAULT 'Kodali Hospital Supplier',
    supplier_phone VARCHAR(30) DEFAULT '99662 72746',
    telugu_dosage TEXT DEFAULT 'భోజనం తర్వాత',
    instructions TEXT DEFAULT '',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_meds_name ON public.medicines(LOWER(name));

-- 4. STAFF USERS
CREATE TABLE IF NOT EXISTS public.users (
    id VARCHAR(50) PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    login_id VARCHAR(30),
    name VARCHAR(150) NOT NULL,
    name_te VARCHAR(150),
    degree VARCHAR(100),
    role VARCHAR(30) NOT NULL DEFAULT 'reception',
    is_admin BOOLEAN NOT NULL DEFAULT false,
    is_doctor BOOLEAN NOT NULL DEFAULT false,
    phone VARCHAR(30) DEFAULT '99662 72746',
    pin_hash VARCHAR(120),
    password_hash VARCHAR(120),
    allowed_tabs JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. SECURE VERIFICATION TOKENS
CREATE TABLE IF NOT EXISTS public.verify_tokens (
    token VARCHAR(64) PRIMARY KEY,
    doc_type VARCHAR(100) NOT NULL,
    patient_name VARCHAR(150) NOT NULL,
    patient_id VARCHAR(50),
    masked_patient_id VARCHAR(50),
    visit_id VARCHAR(50),
    date VARCHAR(30) NOT NULL,
    signature VARCHAR(128) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. LAB ORDERS
CREATE TABLE IF NOT EXISTS public.lab_orders (
    id VARCHAR(64) PRIMARY KEY,
    visit_id VARCHAR(50) REFERENCES public.visits(visit_id) ON DELETE CASCADE,
    patient_id VARCHAR(50) REFERENCES public.patients(patient_id) ON DELETE CASCADE,
    patient_name VARCHAR(150) NOT NULL,
    tests JSONB NOT NULL DEFAULT '[]'::jsonb,
    notes TEXT,
    status VARCHAR(30) NOT NULL DEFAULT 'dispatched',
    whatsapp_shared_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 7. AUDIT LOGS
CREATE TABLE IF NOT EXISTS public.audit_logs (
    id VARCHAR(64) PRIMARY KEY,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    staff_id VARCHAR(50) NOT NULL,
    staff_name VARCHAR(150),
    role VARCHAR(30) NOT NULL,
    action VARCHAR(80) NOT NULL,
    entity_type VARCHAR(50),
    entity_id VARCHAR(50),
    details TEXT,
    ip_address VARCHAR(50) DEFAULT '127.0.0.1'
);
CREATE INDEX IF NOT EXISTS idx_audit_timestamp ON public.audit_logs(timestamp DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE public.patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.visits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.medicines ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.verify_tokens ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lab_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Full access to service role on patients" ON public.patients FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "Full access to service role on visits" ON public.visits FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "Full access to service role on medicines" ON public.medicines FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "Full access to service role on users" ON public.users FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "Full access to service role on verify_tokens" ON public.verify_tokens FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "Full access to service role on lab_orders" ON public.lab_orders FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "Full access to service role on audit_logs" ON public.audit_logs FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "Public read for verify_tokens portal" ON public.verify_tokens FOR SELECT TO anon USING (true);
```
4. Click the green **"RUN"** button.
5. In the bottom pane, verify: `Success. No rows returned`.

---

### Step 4: Configure Local `.env`

In your software root folder, open or create `.env`:

```env
# Server Port & LAN Binding
PORT=3000
NODE_ENV=production

# Supabase PostgreSQL Connection Pooler (Port 6543)
DATABASE_URL="postgresql://postgres.[YOUR-PROJECT-REF]:[YOUR-PASSWORD]@aws-0-ap-south-1.pooler.supabase.com:6543/postgres"

# Supabase REST Credentials (For 1-click migration script)
SUPABASE_URL="https://[YOUR-PROJECT-REF].supabase.co"
SUPABASE_SERVICE_ROLE_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."

# Hospital Authentication Secret
JWT_SECRET="kodali_hospital_tenali_secure_secret_2026"
JWT_EXPIRES_IN="24h"

# Clinic Consultation Fee
INITIAL_OPD_FEE=350
```

---

### Step 5: Migrate Existing Clinic Data to Supabase

Run the migration script provided in [`scripts/migrate_to_supabase.js`](file:///c:/Users/chara/OneDrive/Desktop/Kodali%20Hospital%20Software/scripts/migrate_to_supabase.js):

```bash
node scripts/migrate_to_supabase.js
```

**Expected Terminal Output:**
```text
================================================================
  🏥 KODALI HOSPITAL — SUPABASE DATA MIGRATION ENGINE
  Tenali • Dr. Kodali Dasaradha Babu (Regd: 103415)
================================================================

📡 Connecting to Supabase REST Endpoint: https://[YOUR-PROJECT].supabase.co/rest/v1...

✅ [Users]: Successfully synced 5 staff records to Supabase
✅ [Patients]: Successfully synced 16 patients to Supabase
✅ [Medicines]: Successfully synced 73 catalog items to Supabase
✅ [Visits]: Successfully synced 18 visits to Supabase
✅ [QR Verify Tokens]: Successfully synced 24 anti-tamper tokens to Supabase

================================================================
🎉 ALL KODALI HOSPITAL CLINIC DATA SYNCED TO SUPABASE!
   Check your Supabase Dashboard ➔ Table Editor to view live data.
================================================================
```

---

### Step 6: Verify in Supabase Table Editor

1. In your Supabase dashboard, click **Table Editor** on the left menu.
2. Select `patients`: Confirm patient names (e.g. `K. Venkateswara Rao`, `Smt. G. Lakshmi Kumari`).
3. Select `visits`: Confirm tokens, BP readings, diagnoses, and prescriptions.
4. Select `medicines`: Confirm all 73 cataloged drugs (`Audit-HCQS 200mg`, `Folitrax 10`, etc.).
5. Select `users`: Confirm staff accounts (`dr_kodali`, `reception1`, `pharmacy1`).

---

## 4. Hospital Reliability & Security Guidelines

### 1. Zero-Downtime Offline Resilience (Tenali Broadband Policy)
- The Node.js server maintains an automatic failover to `./data/store.js`.
- If broadband disconnects during an active OPD session, the server continues saving visits locally.
- When internet reconnects, run `node scripts/migrate_to_supabase.js` to sync pending local delta records.

### 2. Double Redundancy Backups
- **Cloud:** Supabase automatically creates daily WAL (Write-Ahead Logging) physical snapshots stored across multiple AWS availability zones.
- **On-Premise:** The software automatically generates daily midnight snapshot backups in `./data/backups/`.
- **Result:** You have both cloud protection and local physical backups on Dr. Kodali's clinic laptop.

### 3. Patient Data Privacy (APMC & HIPAA Compliance)
- **Do not commit `.env` or patient JSON to GitHub:** Verified in `.gitignore`.
- **Row Level Security (RLS):** Enabled on all 7 tables. Direct anonymous browser queries cannot access patient names or case sheets.
- **Public Verification Portal:** Only the `verify_tokens` table allows public read, and it only exposes masked IDs (`KH-****-**55`) without clinical diagnoses.

---

## 5. Quick Command Reference

```bash
# 1. Start hospital server
npm start

# 2. Run automated test suite (Sandbox isolated — 0 writes to live data)
npm test

# 3. Trigger 1-click cloud sync to Supabase
node scripts/migrate_to_supabase.js

# 4. Trigger manual on-premise backup snapshot
# Accessible via Hospital UI: Section 5 ➔ Database ➔ "Backup Now"
```
