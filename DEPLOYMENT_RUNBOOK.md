# 🏥 KODALI HOSPITAL MANAGEMENT SYSTEM — PRODUCTION DEPLOYMENT RUNBOOK
**Hospital**: Kodali Hospital, Old Bus Stand Road, Tenali, Andhra Pradesh – 522201  
**Consultant**: Dr. Kodali Dasaradha Babu, M.D. [RHEUM], FCR & FID (APMC Regd: 103415)  
**System Version**: 1.0.0 Production Ready  
**Date of Deployment**: Immediate Direct Launch  

---

## ⚡ QUICK START: CHOOSE YOUR DEPLOYMENT METHOD

### 🏢 OPTION 1: CLINIC LAN DEPLOYMENT (RECOMMENDED FOR HOSPITAL PREMISES)
Run the software directly on the clinic's main reception PC or doctor cabin server, allowing all computers, tablets, and phones on clinic Wi-Fi to access it simultaneously without paying cloud hosting fees.

1. **Launch the Server (1-Click)**:
   - Navigate to the project folder on Windows:
     ```
     C:\Users\chara\OneDrive\Desktop\Kodali Hospital Software\
     ```
   - **Double-click** [`start-hospital.bat`](file:///c:/Users/chara/OneDrive/Desktop/Kodali%20Hospital%20Software/start-hospital.bat).
   - The launcher will automatically:
     - Verify Node.js runtime.
     - Detect your local Wi-Fi / LAN IP address (e.g., `192.168.1.15`).
     - Start the production server on port `3000`.
     - Automatically open the hospital portal in your default web browser (`http://localhost:3000`).

2. **Access Across Clinic Workstations & Mobile Devices**:
   Connect all devices to the clinic's Wi-Fi network and open the browser:
   | Station / Cabin | Local PC URL | Clinic Wi-Fi URL (Tablets/Phones/Laptops) |
   | :--- | :--- | :--- |
   | **Doctor Consultation Cabin** | `http://localhost:3000/#doctor` | `http://<CLINIC_IP>:3000/#doctor` |
   | **Reception Desk 1 (Registration)** | `http://localhost:3000/#reception1` | `http://<CLINIC_IP>:3000/#reception1` |
   | **Reception Desk 2 (Billing)** | `http://localhost:3000/#reception2` | `http://<CLINIC_IP>:3000/#reception2` |
   | **Pharmacy Station** | `http://localhost:3000/#pharmacy` | `http://<CLINIC_IP>:3000/#pharmacy` |
   | **Sri Krishna Diagnostics Lab** | `http://localhost:3000/#lab` | `http://<CLINIC_IP>:3000/#lab` |
   | **Admin Dashboard** | `http://localhost:3000/#admin` | `http://<CLINIC_IP>:3000/#admin` |

---

### ☁️ OPTION 2: DOCKER CONTAINER DEPLOYMENT
Ideal for hospital servers, local NAS (Synology/QNAP), or cloud instances (AWS EC2, DigitalOcean, Linode).

1. **Build Container Image**:
   ```bash
   docker build -t kodali-hospital:latest .
   ```
2. **Run Container**:
   ```bash
   docker run -d \
     --name kodali-hospital \
     --restart always \
     -p 3000:3000 \
     -v kodali_data:/app/data \
     kodali-hospital:latest
   ```
3. **Health Check**:
   ```bash
   curl http://localhost:3000/api/health
   ```

---

### 🌐 OPTION 3: CLOUD PAAS DEPLOYMENT (RENDER / RAILWAY / HEROKU)
Ideal for anywhere-access from remote clinics or mobile telemedicine.

1. **Railway**:
   - Install Railway CLI or connect GitHub repository.
   - Railway auto-detects `Procfile` and `package.json`.
   - Set environment variable: `NODE_ENV=production`.
2. **Render**:
   - Create a new **Web Service**.
   - Build Command: `npm install --omit=dev`
   - Start Command: `node server.js`
   - Set Environment: `NODE_ENV=production`.
3. **Netlify**:
   - Serverless configuration is included out of the box in [`netlify.toml`](file:///c:/Users/chara/OneDrive/Desktop/Kodali%20Hospital%20Software/netlify.toml) and [`netlify/functions/api.js`](file:///c:/Users/chara/OneDrive/Desktop/Kodali%20Hospital%20Software/netlify/functions/api.js).

---

### 🚀 OPTION 4: PM2 PRODUCTION DAEMON (WINDOWS / LINUX VPS)
Keeps the application running continuously as a background system service that auto-restarts on server reboot.

```bash
# 1. Install PM2 globally
npm install -g pm2

# 2. Start using the pre-configured ecosystem file
pm2 start ecosystem.config.js --env production

# 3. Save process list to auto-start on boot
pm2 save
pm2 startup
```

---

## 🔑 DEFAULT STAFF CREDENTIALS & ACCESS PASSWORDS

| Staff Member | Role | User ID | Default PIN | Permissions |
| :--- | :--- | :--- | :--- | :--- |
| **Dr. Kodali Dasaradha Babu** | Doctor / Chief Admin | `dr_kodali` | `1034` | Full Clinical, Vascular Suite, Rx, All Desks |
| **Reception Desk 1** | Receptionist | `reception1` | `1111` | Patient Registration, Token Queue, OP Slips |
| **Reception Desk 2** | Receptionist | `reception2` | `2222` | Patient Registration, Queue Management |
| **Billing Counter** | Billing Staff | `billing1` | `3333` | Invoices, UPI QR, Receipts, Advance Payments |
| **Pharmacy Station** | Pharmacist | `pharmacy1` | `4444` | Dispensing, Stock Intake, Expiry Audits |
| **Sri Krishna Lab** | Lab Technician | `lab1` | `5555` | Test Catalog, Specimen Entry, Lab Reports |

> **Security Note**: Staff can change their PIN at any time by navigating to their station profile or using the Admin User Management panel.

---

## 🖨️ HARDWARE & CLINIC PERIPHERALS SETUP

### 1. Thermal Receipt Printers (58mm / 80mm)
- **Use Case**: Instant printing of OP Slips, Consultation Tokens, and Pharmacy Bills.
- **Setup**:
  - Connect USB or Bluetooth thermal printer.
  - In Windows Printer Settings, set paper size to `58mm x Receipt` or `80mm x Receipt`.
  - In Chrome / Edge print dialog: Set Margins to **None**, and disable **Headers & Footers**.
  - All print templates in the software automatically format for thermal continuous rolls.

### 2. Barcode Scanners (USB / Wireless 2.4GHz)
- **Use Case**: Instant scan of Patient UHID barcode or Medicine strip barcode.
- **Setup**:
  - Plug-and-play USB HID keyboard emulation (no drivers required).
  - Works natively with all search and billing input fields.

### 3. PhonePe Soundbox & Dynamic UPI QR Payments
- **Merchant PhonePe Number**: `9966272746` (Configured in system)
- **UPI VPA**: `9966272746@ybl`
- **Instant QR**: The Billing Counter dynamically generates UPI QR codes with pre-filled invoice amounts. Patients scan directly using PhonePe, Google Pay, or Paytm.

---

## 🩺 CLINICAL SUITE & STATUTORY COMPLIANCE EMBEDDED

1. **Doctor Credentials**:
   - `Dr. Kodali Dasaradha Babu, M.D. [RHEUM], FCR & FID (APMC Regd: 103415)`
   - Formatted in all Rx headers, discharge summaries, and medical certificates.
2. **Mandatory Follow-up Validity Policy**:
   - Printed prominently in red/bold on all OP slips, prescriptions, and billing receipts:
     > **"14 Days / 2 Visits Compulsory"**  
     > *(Valid for two consultations within 14 calendar days from date of issue)*
3. **Interactive Vascular & Vasculitis Suite**:
   - Interactive cranial vascular diagram with clickable clinical hotspots:
     - Right / Left Superficial Temporal Artery (GCA / Temporal Arteritis)
     - Maxillary & Facial Arteries (Jaw claudication)
     - Scalp Vertex Tenderness
     - Supraorbital & Ophthalmic branch (Amaurosis fugax alert)
   - 1-Click Clinical Presets (Giant Cell Arteritis, Raynaud's Phenomenon, Takayasu Arteritis, Leukocytoclastic Vasculitis).
   - Direct button to inject findings into Dr. Kodali's case sheet.
4. **Official Emblem & Pulsing Heartbeat Inter-Page Loader**:
   - Authentic 833 KB high-resolution hospital emblem (`/assets/kodali_emblem.png`).
   - Renders with glowing emerald/teal aura and synchronized ECG heartbeat pulse animation across transitions.
5. **Lab Partnership**:
   - Direct referral integration with **Sri Krishna Diagnostics Lab**.

---

## 💾 AUTOMATED BACKUPS & DISASTER RECOVERY

1. **Automated Midnight Backups**:
   - `server.js` executes an automated backup cron job every night at `00:00 IST` (`Asia/Kolkata`).
   - Saves dated JSON snapshots into `data/backups/`.
2. **On-Demand Manual Backup**:
   - To trigger an immediate snapshot:
     ```bash
     npm run test
     ```
   - Backups include: Patients, Appointments, Prescriptions, Medicine Catalog, Invoices, and Audit Logs.
3. **Data Restoration**:
   - All state is stored in structured JSON files under `data/`. To restore from a backup, simply copy the backup files from `data/backups/` into `data/` and restart the server.

---

## 🧪 PRE-DEPLOYMENT VERIFICATION RUN

Run the automated 28-point production audit at any time:
```bash
npm run audit
```
**Expected Output**:
```
======================================================================
  AUDIT RESULT: 28 PASSED | 0 FAILED
  🚀 100% PRODUCTION READY FOR IMMEDIATE DEPLOYMENT TODAY!
======================================================================
```

---

*Hospital Software Built with Care for Kodali Hospital, Tenali. Ready for Direct Deployment Today.*
