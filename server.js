/**
 * Kodali Hospital Management Software - Server Entry Point
 * Modular Architecture: routes/, controllers/, middleware/, services/
 * Dr. Kodali Dasaradha Babu, M.D. (Internal Medicine), FCR & FID (Regd: 103415)
 * Security: Helmet.js + Rate Limiting + Input Sanitization + CORS hardening
 */

const express = require('express');
const cors = require('cors');
const compression = require('compression');
const path = require('path');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const env = require('./backend/config/env');
const constants = require('./backend/config/constants');
const { HOSPITAL } = constants;
const store = require('./data/store');
const backupService = require('./backend/services/backupService');
const errorHandler = require('./backend/middleware/errorHandler');
const { verifyToken } = require('./backend/middleware/auth');
const visitController = require('./backend/controllers/visitController');
const pharmacyController = require('./backend/controllers/pharmacyController');

// ── Rate Limiters ──────────────────────────────────────────────────────────
/** Auth brute-force protection: max 10 login attempts per 15 min per IP */
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many login attempts. Please wait 15 minutes and try again.' },
  skip: (req) => env.NODE_ENV !== 'production' // Only enforce strictly in production
});

/** General API limiter: 300 req/min per IP */
const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests. Please slow down.' }
});

// Initialize data and services
store.init();
backupService.initScheduler();

const app = express();
app.set('trust proxy', 1);

// ── Security Headers (Helmet.js) ───────────────────────────────────────────
// Note: This SPA uses inline event handlers (onclick) and Google Fonts CDN.
// CSP is configured to allow these while still blocking framing, object injection,
// and enforcing HSTS. The most impactful security headers (X-Frame-Options,
// X-Content-Type-Options, Referrer-Policy, X-XSS-Protection) are all still applied.
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc:     ["'self'"],
      scriptSrc:      ["'self'", "'unsafe-inline'", "'unsafe-eval'"],  // SPA uses inline scripts
      scriptSrcAttr:  ["'unsafe-inline'"],  // allows onclick= attrs in HTML
      styleSrc:       ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc:        ["'self'", "https://fonts.gstatic.com", "data:"],
      imgSrc:         ["'self'", "data:", "blob:"],
      connectSrc:     ["'self'", "ws:", "wss:"],  // allow WebSocket for PWA
      mediaSrc:       ["'self'", "blob:"],         // allow Audio API blobs
      workerSrc:      ["'self'", "blob:"],         // allow Service Worker
      frameSrc:       ["'none'"],
      objectSrc:      ["'none'"],
      baseUri:        ["'self'"],
    }
  },
  crossOriginEmbedderPolicy:   false,  // allow embedding local assets
  crossOriginResourcePolicy:   false,  // allow Google Fonts cross-origin resources
  crossOriginOpenerPolicy:     false,  // allow popup windows (for print dialogs)
  hsts: env.NODE_ENV === 'production' ? { maxAge: 31536000, includeSubDomains: true } : false
}));

// ── CORS ──────────────────────────────────────────────────────────────────
const allowedOrigins = (env.FRONTEND_ORIGIN || '')
  .split(',')
  .map(s => s.trim())
  .filter(Boolean);
const corsOrigin = (allowedOrigins.length === 0 || allowedOrigins.includes('*')) ? true : allowedOrigins;
app.use(cors({
  origin: corsOrigin,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'x-staff-pin', 'x-staff-id', 'x-staff-role'],
  credentials: true
}));

// ── Standard Middleware ────────────────────────────────────────────────────
app.use(compression());
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true, limit: '5mb' }));

// ── Input Sanitizer: Strip null bytes, control chars, and prototype keys ──
app.use((req, _res, next) => {
  const sanitize = (obj, depth = 0) => {
    if (!obj || typeof obj !== 'object' || depth > 20) return;
    for (const key of Object.keys(obj)) {
      if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
        delete obj[key];
        continue;
      }
      if (typeof obj[key] === 'string') {
        obj[key] = obj[key].replace(/\0/g, '').replace(/[\x01-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
      } else if (typeof obj[key] === 'object') {
        sanitize(obj[key], depth + 1);
      }
    }
  };
  sanitize(req.body);
  sanitize(req.query);
  next();
});

// ── Static Assets ─────────────────────────────────────────────────────────
app.use(express.static(path.join(__dirname, 'public'), {
  maxAge: env.NODE_ENV === 'production' ? '7d' : '0',
  etag: true
}));

// Health check endpoint (for Cloud & System Monitoring)
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    hospital: HOSPITAL.NAME_EN,
    doctor: HOSPITAL.DOCTOR.NAME,
    specialty: HOSPITAL.DOCTOR.TITLE,
    registration: HOSPITAL.REGD_NO,
    allowedVisits: HOSPITAL.OPD.FOLLOWUP_ALLOWED_VISITS,
    uptime: Math.round(process.uptime()),
    database: process.env.DATABASE_URL ? 'PostgreSQL (Prisma)' : 'Local JSON Master Store',
    timestamp: new Date().toISOString()
  });
});

// Modular API Routers
// Apply rate limiting
app.use('/api/auth', authLimiter, require('./backend/routes/authRoutes'));
app.use('/api', apiLimiter);
app.use('/api/patients', require('./backend/routes/patientRoutes'));
app.use('/api/visits', require('./backend/routes/visitRoutes'));
app.use('/api/joint3d', require('./backend/routes/joint3dRoutes'));
app.use('/api/pharmacy', require('./backend/routes/pharmacyRoutes'));
app.use('/api/medicines', require('./backend/routes/medicineRoutes'));
app.use('/api/billing', require('./backend/routes/billingRoutes'));
app.use('/api/analytics', require('./backend/routes/analyticsRoutes'));
app.use('/api/notifications', require('./backend/routes/notificationRoutes'));
app.use('/api/database', require('./backend/routes/databaseRoutes'));
app.use('/api/enhanced', require('./backend/routes/enhancedRoutes'));
app.use('/api/verify', require('./backend/routes/verifyRoutes'));

// Backward Compatibility Aliases for Existing Frontend Client
app.get('/api/constants', (req, res) => res.json({ success: true, constants }));
app.get('/api/health', (req, res) => res.json({
  status: 'ok',
  hospital: HOSPITAL.NAME_EN,
  doctor: HOSPITAL.DOCTOR.NAME,
  specialty: HOSPITAL.DOCTOR.TITLE,
  registration: HOSPITAL.REGD_NO,
  fees: HOSPITAL.OPD.FEES,
  allowedVisits: HOSPITAL.OPD.FOLLOWUP_ALLOWED_VISITS,
  payment: HOSPITAL.PAYMENT,
  externalLab: HOSPITAL.EXTERNAL_LAB,
  uptime: Math.round(process.uptime()),
  timestamp: new Date().toISOString()
}));
app.get('/api/stats', (req, res) => res.json({ success: true, stats: store.getAnalytics() }));
app.get('/api/presets', (req, res) => res.json({ success: true, presets: store.getPresets() }));
app.post('/api/presets', (req, res) => {
  const body = req.body || {};
  const { name, diagnosis, medicines, labAdvice, reviewAdvice } = body;
  if (!name || !String(name).trim() || !medicines) {
    return res.status(400).json({ success: false, message: 'Name and medicines required' });
  }
  const preset = store.addPreset({ name: String(name).trim(), diagnosis, medicines, labAdvice, reviewAdvice });
  res.status(201).json({ success: true, preset });
});

app.put('/api/consultations/:visitId', verifyToken, (req, res) => {
  visitController.updateConsultation(req, res);
});
app.get('/api/prescriptions/history', verifyToken, (req, res) => {
  pharmacyController.getHistory(req, res);
});
app.post('/api/sync/offline-batch', verifyToken, (req, res) => {
  const items = Array.isArray(req.body && req.body.items) ? req.body.items : [];
  const snap = backupService.runBackupNow();
  res.json({
    success: true,
    received: items.length,
    backupTimestamp: snap.timestamp,
    syncedAt: new Date().toISOString()
  });
});

// ── Public Document Verification Page ─────────────────────────────────────
// Served at /verify/:token — no clinical data, just safe document summary
function escapeHtml(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function maskPatientId(patientId) {
  if (!patientId) return '';
  const pid = String(patientId).trim();
  const match = pid.match(/^KH-(\d{4})-(\d+)$/);
  if (match) {
    const [, , num] = match;
    const maskedNum = num.length > 2 ? '*'.repeat(num.length - 2) + num.slice(-2) : '**';
    return `KH-****-${maskedNum}`;
  }
  if (pid.length > 5) {
    return pid.slice(0, 3) + '*'.repeat(Math.max(3, pid.length - 5)) + pid.slice(-2);
  }
  return 'KH-****';
}

app.get('/verify/:token', (req, res) => {
  const token = (req.params.token || '').replace(/[^a-f0-9]/g, '');
  const tokens = store.readJsonDirect('verify_tokens.json', {});
  const record = (token && Object.prototype.hasOwnProperty.call(tokens, token)) ? tokens[token] : null;

  let contentHtml = '';
  if (record) {
    const maskedId = escapeHtml(maskPatientId(record.patientId));
    const safeHospital = escapeHtml(record.hospital || 'Kodali Hospital, Tenali');
    const safeDocType = escapeHtml(record.docType || 'Hospital Document');
    const safePatientName = escapeHtml(record.patientName || 'Patient');
    const safeDate = escapeHtml(record.date || '--');
    const safeAuthority = escapeHtml(record.issuingStaff || 'Dr. KODALI DASARADHA BABU, M.D. (Consultant Rheumatologist & Infectious Diseases)');
    const safeSignature = escapeHtml(record.signature || 'AUTHENTIC-SIGNED');
    const issuedTime = record.issuedAt
      ? escapeHtml(new Date(record.issuedAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }))
      : '--';
    const verifyDate = escapeHtml(new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' }));
    const verifyTime = escapeHtml(new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }));

    contentHtml = `
      <div class="badge ok">✓ VERIFIED AUTHENTIC - KODALI HOSPITAL</div>
      <div class="rows">
        <div class="row"><span class="lbl">Hospital</span><span class="val">${safeHospital}</span></div>
        <div class="row"><span class="lbl">Document Type</span><span class="val" style="color:#0b2545;font-weight:900;">${safeDocType}</span></div>
        <div class="row"><span class="lbl">Patient Name</span><span class="val">${safePatientName}${maskedId ? ' (' + maskedId + ')' : ''}</span></div>
        <div class="row"><span class="lbl">Issuing Date</span><span class="val">${safeDate}</span></div>
        <div class="row"><span class="lbl">Issuing Authority</span><span class="val">${safeAuthority}</span></div>
        <div class="row"><span class="lbl">Issued At</span><span class="val">${issuedTime}</span></div>
        <div class="row"><span class="lbl">Anti-Tamper Hash</span><span class="val" style="font-family:monospace;font-size:11px;color:#0f766e;">${safeSignature}</span></div>
        <div class="row"><span class="lbl">Verification Status</span><span class="val" style="color:#065f46;font-weight:800;">✓ Authentic Hospital Document</span></div>
      </div>
      <div style="background:#f0fdf4;border-radius:8px;padding:9px 12px;font-size:12px;color:#166534;margin-bottom:14px;border:1px solid #bbf7d0;line-height:1.5;">
        🔒 <strong>Patient Confidentiality Protected:</strong> Clinical diagnosis, medications, and laboratory data are kept strictly confidential under Medical Council regulations and require staff credentialed login.
      </div>
      <div class="footer">
        Verified on ${verifyDate} at ${verifyTime}<br>
        Kodali Hospital, Door No. 22-7-34, Kothapeta, Tenali - 522201, A.P.<br>
        APMC Regd. No: 103415 | Ph: +91 99662 72746 | 08644-224466
      </div>
    `;
  } else {
    contentHtml = `
      <div class="badge fail">✗ Not Verified</div>
      <p style="color:#991b1b;font-size:14px;margin-top:14px;line-height:1.6;">
        This document could not be verified. The QR code may be invalid or expired.<br><br>
        Please contact Kodali Hospital reception at +91 99662 72746.
      </p>
    `;
  }

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1.0">
  <title>Document Verification — Kodali Hospital, Tenali</title>
  <style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{font-family:'Segoe UI',Arial,sans-serif;background:linear-gradient(135deg,#031026,#061E47);min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px;position:relative;overflow-x:hidden}
    body::before{content:'';position:fixed;inset:0;background:url('/assets/clean_mark_trans.png') center center/min(64vw,520px) no-repeat;opacity:.14;pointer-events:none;z-index:0}
    body::after{content:'';position:fixed;inset:-40px;background:url('/assets/clean_mark_trans.png') repeat center/180px;opacity:.06;transform:rotate(-10deg);pointer-events:none;z-index:0}
    .card{position:relative;z-index:1;background:rgba(255,255,255,.96);backdrop-filter:blur(10px);border-radius:20px;border:2px solid rgba(230,57,70,.55);box-shadow:0 20px 55px rgba(3,16,38,.55);max-width:520px;width:100%;padding:34px 28px;text-align:center}
    .hosp{font-size:24px;font-weight:900;color:#061E47;margin-bottom:2px}
    .sub{font-size:13px;color:#3F557D;margin-bottom:20px;line-height:1.5}
    .doc-pill{display:inline-block;margin:6px auto;padding:4px 12px;border-radius:999px;background:linear-gradient(135deg,#E63946,#061E47);color:#FFFFFF;font-size:11.5px;font-weight:800;letter-spacing:.3px}
    .badge{display:inline-flex;align-items:center;gap:8px;padding:9px 20px;border-radius:40px;font-size:14px;font-weight:800;margin-bottom:18px}
    .ok{background:#d1fae5;color:#065f46;border:2px solid #6ee7b7}
    .fail{background:#fee2e2;color:#991b1b;border:2px solid #fca5a5}
    .rows{background:#f8fafc;border-radius:10px;padding:14px 18px;text-align:left;margin-bottom:18px;border:1px solid #e2e8f0}
    .row{display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid #f1f5f9;font-size:13px}
    .row:last-child{border-bottom:none}
    .lbl{color:#64748b;font-weight:600}
    .val{color:#1e293b;font-weight:700;text-align:right;max-width:62%}
    .footer{font-size:11px;color:#64748b;margin-top:16px;line-height:1.6}
  </style>
</head>
<body>
<div class="card">
  <div style="display:flex;align-items:center;justify-content:center;gap:14px;margin-bottom:12px;">
    <img src="/assets/kodali_emblem.png" alt="Kodali Hospital Emblem" style="height:62px;width:62px;object-fit:contain;border-radius:12px;border:1.5px solid #e63946;padding:4px;background:#fff;box-shadow:0 4px 12px rgba(230,57,70,.25);">
    <img src="/assets/dr_kodali.jpg" alt="Dr. Kodali Dasaradha Babu" style="width:62px;height:62px;border-radius:50%;object-fit:cover;object-position:top center;border:2.5px solid #0f766e;box-shadow:0 4px 12px rgba(15,118,110,.3);">
  </div>
  <div class="hosp">Kodali Hospital</div>
  <div class="sub">
    <strong>Dr. KODALI DASARADHA BABU</strong>, M.D. (Internal Medicine), FCR &amp; FID<br>
    <span class="doc-pill">★ Consultant Rheumatologist &amp; Infectious Diseases</span><br>
    APMC Regd. No: 103415 &bull; Tenali, A.P. &bull; Document Authenticity Verification Portal
  </div>
  ${contentHtml}
</div>
</body></html>`;
  res.setHeader('Content-Type', 'text/html');
  res.send(html);
});

// Return JSON 404 for unmatched API routes rather than falling back to SPA HTML
app.use('/api', (req, res) => {
  res.status(404).json({ success: false, message: `API route not found: ${req.method} ${req.originalUrl}` });
});

// SPA Fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Central Error Handler
app.use(errorHandler);

// Start Server (only when executed directly, not when required by serverless functions)
if (require.main === module) {
  const server = app.listen(env.PORT, '0.0.0.0', () => {
    console.log(`====================================================`);
    console.log(`  🏥 ${HOSPITAL.NAME_EN.toUpperCase()} - TENALI`);
    console.log(`  ${HOSPITAL.DOCTOR.NAME} (${HOSPITAL.DOCTOR.DEGREE})`);
    console.log(`  Specialty:       ${HOSPITAL.DOCTOR.TITLE}`);
    console.log(`  Registration No: ${HOSPITAL.REGD_NO}`);
    console.log(`  Consultation Fee: Rs. ${HOSPITAL.OPD.INITIAL_FEE} (${HOSPITAL.OPD.VALIDITY_TEXT_EN})`);
    console.log(`  Local Server:    http://localhost:${env.PORT}`);
    console.log(`  Network Server:  http://0.0.0.0:${env.PORT}`);
    console.log(`====================================================`);
  });

  server.on('error', (err) => {
    console.error(`[Kodali Server Error] Failed to bind port ${env.PORT}:`, err.message);
    process.exit(1);
  });
}

module.exports = app;
