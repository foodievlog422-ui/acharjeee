'use strict';
/* Abhijit Acharjee Tuition Centre — standalone site, Node built-ins only. */
const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0';
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const UPLOAD_DIR = path.join(DATA_DIR, 'uploads');
const DB_FILE = path.join(DATA_DIR, 'data.json');
const PUBLIC_DIR = path.join(__dirname, 'public');
fs.mkdirSync(UPLOAD_DIR, { recursive: true });
fs.mkdirSync(path.join(PUBLIC_DIR, 'photos'), { recursive: true }); // admin-replaced photos live here; folder is git-ignored, defaults are Weebly URLs

const uid = () => crypto.randomBytes(6).toString('hex');
const now = () => new Date().toISOString();

function defaultData() {
  return {
    settings: {
      centreName: 'Abhijit Acharjee Tuition Centre',
      since: '2017',
      city: 'Lumding',
      teacher: 'Abhijit Acharjee',
      tagline: 'Quality coaching for students from Class 6 to 12. Special focus on clear concepts, regular practice, and exam preparation.',
      aboutEn: 'I am Abhijit Acharjee, a dedicated and passionate teacher with experience in guiding students towards academic success. I believe in building strong fundamentals, clearing concepts step by step, and encouraging students to develop confidence in their studies. At Abhijit Acharjee Tuition Centre, I provide personal attention to each student and focus on regular practice, doubt-clearing, and exam-oriented preparation. My aim is not only to help students score better marks but also to help them understand and enjoy learning. I am committed to creating a friendly and disciplined learning environment where students feel comfortable to ask questions and improve continuously. Abhijit Acharjee Tuition Centre, established in 2017, has been dedicated to providing quality education in Mathematics and Science. Over the years, more than 100+ students have been guided with personal attention and concept-based teaching, helping them achieve excellent academic results.',
      aboutBn: '২০১৭ সাল থেকে প্রতিষ্ঠিত Abhijit Acharjee Tuition Centre গণিত ও বিজ্ঞান বিষয়ে মানসম্মত শিক্ষাদান করে আসছে। এ পর্যন্ত ১০০ জনেরও বেশি ছাত্রছাত্রী এখানে পড়াশোনা করে ভালো থেকে অত্যন্ত ভালো ফলাফল অর্জন করেছে। ধারণাভিত্তিক পড়াশোনা ও ব্যক্তিগত যত্নের মাধ্যমে ছাত্রছাত্রীদের সাফল্যের দিকে এগিয়ে নিয়ে যাওয়াই আমাদের মূল লক্ষ্য।',
      phone: '9957537223',
      email: '',
      instagram: 'abhijit_acharjeee',
      address: 'Ram Thakur Pally, Dakshin Lumding, Near Dakshin Lumding School and Maghadheswari Mandir, Lumding, Hojai, Assam — 782447',
      mapsLink: '',
      classesText: 'Class 6 – Class 12',
      subjectsText: 'Mathematics and Science (focus), other subjects as listed in fees',
      mediumText: 'Bengali • English',
      whyChoose: 'Personal attention\nRegular tests',
      scheduleDays: 'Monday to Saturday',
      scheduleTime: '4:00 PM – 7:00 PM',
      scheduleMode: 'Offline (Tuition Centre)',
      admissionNotice: 'Admissions are open for new batches starting from April. Contact us for details and enrollment.',
      attendanceSheetLink: '',
      notesInfo: 'Important notes are shared by Sir in class and in the student account after login.'
    },
    fees: [
      ['Class 6 - Class 8 (Bengali medium)', '₹400'],
      ['Class 6 - Class 8 (English medium)', '₹600'],
      ['Class 9 / Science, Math (Bengali medium)', '₹300'],
      ['Class 9 / Science, Math (English medium)', '₹500'],
      ['Class 9 / All subjects (Bengali medium)', '₹500'],
      ['Class 9 / All subjects (English medium)', '₹800'],
      ['Class 10 / Science, Math (Bengali medium)', '₹400'],
      ['Class 10 / Science, Math (English medium)', '₹700'],
      ['Class 12 / All subjects, any 2 subjects', '₹1000 or ₹500']
    ].map(([label, amount]) => ({ id: uid(), label, amount })),
    exams: [
      { id: uid(), date: '01/05/2026', title: '1st Test', total: '30', highest: 'Bi. Chakraborty: 25 (Highest)', results: 'Ay. Dey: 24, Shi. Chakraborty: 20, Ra. Bhowmick: 23, Ba. Chakraborty: 12, Ri. Ghosh: 18, Sr. Chakraborty: 11, Ak. Sen: 15, De. Hazari: 19, Ro. Acharjee: 13, An. Rao: 11, Bi. Chakraborty: 25' },
      { id: uid(), date: '29/05/2026', title: '2nd Test', total: '30', highest: 'Shi. Chakraborty: 28 (Highest)', results: 'Ay. Dey: 20, Shi. Chakraborty: 28, Ra. Bhowmick: 19, Ba. Chakraborty: 05, Ri. Ghosh: 23, Sr. Chakraborty: 00, Pra. Das: 16, Ak. Sen: 11, Jy. Ghosh: 06, Ro. Acharjee: 09, De. Hazari: 10, An. Rao: 03, Bi. Chakraborty: 10, Ne. Das: 15, Priy. Das: 03, Jo. Thakur: 08, Tr. Das: 19, Ni. Kumari: 15, Prit. Das: 06, Ar. Debnath: 17, Su. Debnath: 20, Pr. Debnath: 20, Su. Das: 08' },
      { id: uid(), date: '22/06/2026', title: '3rd Test', total: '30', highest: 'Ay. Dey: 23, Ri. Ghosh: 23, Pra. Das: 23, Ak. Sen: 22 (Highest)', results: 'Ay. Dey: 23, Shi. Chakraborty: 00, Ba. Chakraborty: 09, Ri. Ghosh: 23, Sr. Chakraborty: 03, Pra. Das: 23, Ak. Sen: 22, Bi. Chakraborty: 07, De. Hazari: 13, Jy. Ghosh: 08, Ro. Acharjee: 15, An. Rao: 17 (01/07/2026)' },
      { id: uid(), date: '31/07/2026', title: '4th Test', total: '30', highest: '', results: 'Bi. Chakraborty: 13, An. Rao: 02, De. Hazari: 13, Ak. Sen: 08, Jy. Ghosh: 03' },
      { id: uid(), date: '17/08/2026', title: '5th Test', total: '30', highest: 'Sh. Chakraborty: 19.5', results: 'Sh. Chakraborty: 19.5, Ra. Bhowmick: 10, Pra. Das: 17, Sr. Chakraborty: 03' },
      { id: uid(), date: '19/08/2026', title: 'MCQ Test', total: '50', highest: 'Bi. Chakraborty: 21', results: 'Bi. Chakraborty: 21, An. Rao: 20, De. Hazari: 15, Ak. Sen: 15, Jy. Ghosh: 11' },
      { id: uid(), date: '08/09/2026', title: 'Test', total: '30', highest: 'Pr. Das: 21', results: 'Pr. Das: 21, La. Sarkar: 07, Sr. Roy: 11, Ar. Debnath: 13, Su. Debnath: 07' },
      { id: uid(), date: '18/11/2026', title: '6th Test', total: '30', highest: 'Bi. Chakraborty: 23', results: 'Bi. Chakraborty: 23, De. Hazari: 22, Ar. Roy: 04, Ak. Sen: 10, An. Rao: —' },
      { id: uid(), date: '23/11/2026', title: '7th Test', total: '30', highest: '', results: 'Sh. Chakraborty, Ay. Dey, Ra. Bhowmick, Sr. Chakraborty, Ri. Ghosh, Ba. Chakraborty, Pr. Das (marks as announced in class)' }
    ],
    batches: [
      { id: uid(), title: 'Class 7 - 8 Batch (2024)', students: 'Ritu Majumder, Neha Das, Ishika Karmakar, Archita Debnath, Sushmita Debnath, Shibanghi Chakraborty' },
      { id: uid(), title: 'Class 10 Batch (2024)', students: 'Sneha Chakraborty, Shreyashi Chakraborty, Krishna Dutta, Akhil Sen, Tanisha Dey and some others' },
      { id: uid(), title: 'Class 10 Batch (2026)', students: 'Biswajit Chakraborty, Debojit Hazari, Annant Rao, Rohit Acharjee, Akhil Sen, Jyotirmoy Ghosh' },
      { id: uid(), title: 'HS 2nd Year Students', students: 'Biswajit Dey, Sumi Roy, Prinanku Debnath' }
    ],
    photos: [
      { id: uid(), file: 'hero.jpg', url: 'https://acharjeee.weebly.com/uploads/1/5/4/8/154828788/published/1000155522.jpg?1769057152', caption: 'Abhijit Acharjee Tuition Centre' },
      { id: uid(), file: 'class1.jpg', url: 'https://acharjeee.weebly.com/uploads/1/5/4/8/154828788/1000191146_orig.jpg', caption: 'Focused teaching to ensure clear concepts and steady academic progress' },
      { id: uid(), file: 'class2.jpg', url: 'https://acharjeee.weebly.com/uploads/1/5/4/8/154828788/1000059921_orig.jpg', caption: 'Quality teaching with regular revision and doubt-clearing support' },
      { id: uid(), file: 'class3.jpg', url: 'https://acharjeee.weebly.com/uploads/1/5/4/8/154828788/published/1000201376.jpg?1769059255', caption: 'Personal attention to every student' },
      { id: uid(), file: 'batch1.jpg', url: 'https://acharjeee.weebly.com/uploads/1/5/4/8/154828788/1000060659_orig.jpg', caption: 'Our students' },
      { id: uid(), file: 'batch2.jpg', url: 'https://acharjeee.weebly.com/uploads/1/5/4/8/154828788/1000070731_orig.jpg', caption: 'Our students' },
      { id: uid(), file: 'hs1.jpg', url: 'https://acharjeee.weebly.com/uploads/1/5/4/8/154828788/published/1000143079.jpg?1769059637', caption: 'Biswajit Dey (HS 2nd year)' },
      { id: uid(), file: 'hs2.jpg', url: 'https://acharjeee.weebly.com/uploads/1/5/4/8/154828788/published/1000143080.jpg?1769059718', caption: 'Sumi Roy (HS 2nd year)' },
      { id: uid(), file: 'hs3.jpg', url: 'https://acharjeee.weebly.com/uploads/1/5/4/8/154828788/published/1000143081.jpg?1769059677', caption: 'Prinanku Debnath (HS 2nd year)' },
      { id: uid(), file: 'extra1.jpg', url: 'https://acharjeee.weebly.com/uploads/1/5/4/8/154828788/3065_orig.jpg', caption: 'Tuition Centre' },
      { id: uid(), file: 'extra2.jpg', url: 'https://acharjeee.weebly.com/uploads/1/5/4/8/154828788/3111_orig.jpg', caption: 'Tuition Centre' }
    ],
    students: [],      // {id, mobile, salt, hash, name, classLabel, medium, feeStatus, feeNote, createdAt}
    attendance: [],    // {id, date, studentId, status}
    notes: [],         // {id, title, classLabel, file, origName, createdAt}
    admin: null,       // {username, salt, hash}
    payment: {         // exnApiKey / webhookSecret stored server-side ONLY, never sent to client
      upiId: '', qrFile: '', provider: '', providerMobile: '',
      exnApiKey: '', webhookSecret: '', active: false, lastCheck: ''
    }
  };
}

/* Default seeded photos live on the original Weebly site — the app hot-links
   them instead of shipping local copies. When admin replaces a photo, the
   uploaded file is saved locally and `url` is cleared so the local copy wins. */
const DEFAULT_PHOTO_URLS = {
  'hero.jpg': 'https://acharjeee.weebly.com/uploads/1/5/4/8/154828788/published/1000155522.jpg?1769057152',
  'class1.jpg': 'https://acharjeee.weebly.com/uploads/1/5/4/8/154828788/1000191146_orig.jpg',
  'class2.jpg': 'https://acharjeee.weebly.com/uploads/1/5/4/8/154828788/1000059921_orig.jpg',
  'class3.jpg': 'https://acharjeee.weebly.com/uploads/1/5/4/8/154828788/published/1000201376.jpg?1769059255',
  'batch1.jpg': 'https://acharjeee.weebly.com/uploads/1/5/4/8/154828788/1000060659_orig.jpg',
  'batch2.jpg': 'https://acharjeee.weebly.com/uploads/1/5/4/8/154828788/1000070731_orig.jpg',
  'hs1.jpg': 'https://acharjeee.weebly.com/uploads/1/5/4/8/154828788/published/1000143079.jpg?1769059637',
  'hs2.jpg': 'https://acharjeee.weebly.com/uploads/1/5/4/8/154828788/published/1000143080.jpg?1769059718',
  'hs3.jpg': 'https://acharjeee.weebly.com/uploads/1/5/4/8/154828788/published/1000143081.jpg?1769059677',
  'extra1.jpg': 'https://acharjeee.weebly.com/uploads/1/5/4/8/154828788/3065_orig.jpg',
  'extra2.jpg': 'https://acharjeee.weebly.com/uploads/1/5/4/8/154828788/3111_orig.jpg'
};
const photoSrc = p => p.url ? p.url : '/photos/' + p.file;

let DB;
function loadDB() {
  try { DB = JSON.parse(fs.readFileSync(DB_FILE, 'utf8')); }
  catch { DB = defaultData(); saveDB(); return; }
  // Backfill Weebly URLs for photos seeded before they were recorded.
  let changed = false;
  for (const p of DB.photos || []) {
    if (p.url === undefined && DEFAULT_PHOTO_URLS[p.file]) { p.url = DEFAULT_PHOTO_URLS[p.file]; changed = true; }
  }
  if (changed) saveDB();
}
function saveDB() {
  const tmp = DB_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(DB, null, 1));
  fs.renameSync(tmp, DB_FILE);
}
loadDB();

/* ---------- auth helpers ---------- */
const sessions = new Map(); // token -> {type, id}
function hashPass(password, salt) {
  salt = salt || crypto.randomBytes(16).toString('hex');
  return { salt, hash: crypto.scryptSync(String(password), salt, 64).toString('hex') };
}
function checkPass(password, salt, hash) {
  const h = crypto.scryptSync(String(password), salt, 64);
  return crypto.timingSafeEqual(h, Buffer.from(hash, 'hex'));
}
function makeSession(res, type, id) {
  const t = crypto.randomBytes(24).toString('hex');
  sessions.set(t, { type, id });
  res.setHeader('Set-Cookie', `sid=${t}; HttpOnly; Path=/; SameSite=Lax; Max-Age=2592000`);
}
function getSession(req) {
  const c = (req.headers.cookie || '').split(';').map(s => s.trim()).find(s => s.startsWith('sid='));
  return c ? sessions.get(c.slice(4)) || null : null;
}
function clearSession(req, res) {
  const c = (req.headers.cookie || '').split(';').map(s => s.trim()).find(s => s.startsWith('sid='));
  if (c) sessions.delete(c.slice(4));
  res.setHeader('Set-Cookie', 'sid=; HttpOnly; Path=/; Max-Age=0');
}

/* ---------- http helpers ---------- */
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
function readBody(req, limit = 30 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = []; let size = 0;
    req.on('data', d => { size += d.length; if (size > limit) { reject(new Error('Too large')); req.destroy(); } else chunks.push(d); });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}
async function form(req) {
  const b = await readBody(req, 2 * 1024 * 1024);
  return Object.fromEntries(new URLSearchParams(b.toString('utf8')));
}
function parseMultipart(buf, contentType) {
  const m = /boundary=(.+)$/.exec(contentType || '');
  if (!m) return { fields: {}, files: {} };
  const boundary = Buffer.from('--' + m[1].trim());
  const fields = {}, files = {};
  let start = buf.indexOf(boundary);
  while (start !== -1) {
    let p = start + boundary.length;
    if (buf[p] === 13) p += 2; else if (buf[p] === 10) p += 1;
    if (buf[p] === 45 && buf[p + 1] === 45) break;
    const headEnd = buf.indexOf('\r\n\r\n', p);
    if (headEnd === -1) break;
    const head = buf.toString('utf8', p, headEnd);
    const dataStart = headEnd + 4;
    let end = buf.indexOf(boundary, dataStart);
    if (end === -1) break;
    const data = buf.subarray(dataStart, end - 2);
    const nameM = /name="([^"]+)"/.exec(head);
    const fileM = /filename="([^"]*)"/.exec(head);
    if (nameM) {
      if (fileM && fileM[1]) files[nameM[1]] = { filename: fileM[1], data: Buffer.from(data) };
      else if (!fileM) fields[nameM[1]] = data.toString('utf8');
    }
    start = end;
  }
  return { fields, files };
}
function redirect(res, to) { res.writeHead(302, { Location: to }); res.end(); }
function send(res, code, body, type = 'text/html; charset=utf-8') {
  res.writeHead(code, { 'Content-Type': type }); res.end(body);
}
const MIME = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.gif': 'image/gif', '.webp': 'image/webp', '.css': 'text/css', '.js': 'text/javascript', '.pdf': 'application/pdf', '.txt': 'text/plain' };
function serveFile(res, filePath, downloadName) {
  fs.readFile(filePath, (err, data) => {
    if (err) return send(res, 404, 'Not found', 'text/plain');
    const h = { 'Content-Type': MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'public, max-age=86400' };
    if (downloadName) h['Content-Disposition'] = `attachment; filename="${downloadName.replace(/"/g, '')}"`;
    res.writeHead(200, h); res.end(data);
  });
}

/* ---------- layout ---------- */
function layout(title, body, session) {
  const s = DB.settings;
  const logged = !!session;
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} — ${esc(s.centreName)}</title>
<link rel="stylesheet" href="/style.css"></head>
<body>
<header class="topbar">
  <div class="brand"><a href="/">${esc(s.centreName)}</a><small>Since ${esc(s.since)} · ${esc(s.city)}</small></div>
  <button id="menuBtn" class="hamb" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>
</header>
<nav id="drawer" class="drawer" aria-hidden="true">
  <a href="/">Home</a>
  <a href="/about">About</a>
  <a href="/services">Services</a>
  <a href="/exams">Recent Exams</a>
  <a href="/contact">Contact</a>
  <a href="/attendance-info">Attendance</a>
  <a href="/notes-info">Important Notes</a>
  ${logged ? '<a href="/account">My Account</a><a href="/logout">Logout</a>' : '<a href="/login">Login</a>'}
  <a href="/admin">Admin</a>
  <div class="drawer-foot"><p>${esc(s.address)}</p><a class="btn" href="tel:${esc(s.phone)}">Call ${esc(s.phone)}</a></div>
</nav>
<div id="scrim" class="scrim"></div>
<main>${body}</main>
<footer class="foot">
  <p><strong>${esc(s.centreName)}</strong> · Since ${esc(s.since)}</p>
  <p>${esc(s.address)}</p>
  <p>Phone: <a href="tel:${esc(s.phone)}">${esc(s.phone)}</a> · Instagram: @${esc(s.instagram)}</p>
</footer>
<script src="/app.js"></script>
</body></html>`;
}
const photoImg = (p, lazy) => `<figure class="photo"><img src="${esc(photoSrc(p))}" alt="${esc(p.caption)}"${lazy ? ' loading="lazy"' : ''}><figcaption>${esc(p.caption)}</figcaption></figure>`;
function feesTable() {
  return `<table class="tbl"><tr><th>Classes</th><th>Average Fees</th></tr>${DB.fees.map(f => `<tr><td>${esc(f.label)}</td><td>${esc(f.amount)}</td></tr>`).join('')}</table>`;
}
function paySection() {
  const p = DB.payment, s = DB.settings;
  let h = '';
  if (p.qrFile) h += `<p><img class="qr" src="/qr" alt="Payment QR"></p>`;
  if (p.upiId) h += `<p>UPI ID: <strong>${esc(p.upiId)}</strong></p>
  <p>Pay with any UPI app:<br>
  <a class="btn small" href="upi://pay?pa=${encodeURIComponent(p.upiId)}&pn=${encodeURIComponent(s.centreName)}&cu=INR">GPay / Paytm / PhonePe — Pay Fees</a></p>`;
  if (!p.upiId && !p.qrFile) h = '<p>Fees payment details will be shared by Sir. You can also pay at the centre.</p>';
  if (p.active) h += '<p><span class="badge">Online Payment: Active</span></p>';
  return `<section class="box reveal"><h2>Pay Fees</h2>${h}<p class="small">Money goes directly to Sir&rsquo;s account. No extra charge.</p></section>`;
}

/* ---------- public pages ---------- */
function homePage(session) {
  const s = DB.settings;
  const hero = DB.photos[0], rest = DB.photos.slice(1, 4);
  return layout('Home', `
  <section class="reveal"><h1>Welcome to ${esc(s.centreName)}</h1><p>${esc(s.tagline)}</p>
  <p class="notice">${esc(s.admissionNotice)}</p>
  ${hero ? photoImg(hero, false) : ''}</section>
  <section class="box reveal"><h2>Classes &amp; Subjects</h2>
  <p><strong>Classes:</strong> ${esc(s.classesText)}</p>
  <p><strong>Subjects:</strong> ${esc(s.subjectsText)}</p>
  <p><strong>Medium:</strong> ${esc(s.mediumText)}</p>
  <h3>Why Choose Us?</h3><ul>${s.whyChoose.split('\n').filter(Boolean).map(x => `<li>${esc(x)}</li>`).join('')}</ul></section>
  <section class="box reveal"><h2>Our Batches</h2>
  ${DB.batches.map(b => `<h3>${esc(b.title)}</h3><p>${esc(b.students)}</p>`).join('')}
  <div class="grid">${rest.map(p => photoImg(p, true)).join('')}</div></section>
  <section class="box reveal"><h2>About Me</h2><p>${esc(s.aboutEn)}</p>
  <p>Phone: <a href="tel:${esc(s.phone)}">${esc(s.phone)}</a> · Address: ${esc(s.address)} · Instagram: @${esc(s.instagram)}</p></section>
  ${paySection()}`, session);
}
function aboutPage(session) {
  const s = DB.settings;
  const hs = DB.photos.filter(p => /^hs/.test(p.file));
  return layout('About', `<section class="reveal"><h1>About ${esc(s.teacher)}</h1>
  <p>${esc(s.aboutEn)}</p><p lang="bn">${esc(s.aboutBn)}</p>
  <div class="grid">${hs.map(p => photoImg(p, true)).join('')}</div>
  <h2>Contact Us Today</h2><p>Phone: <a href="tel:${esc(s.phone)}">${esc(s.phone)}</a></p></section>`, session);
}
function servicesPage(session) {
  const s = DB.settings;
  const cls = DB.photos.filter(p => /^class/.test(p.file));
  return layout('Services', `<section class="reveal"><h1>Services</h1>
  <section class="box"><h2>Class Schedule</h2>
  <p>Classes are conducted regularly according to a fixed timetable. Students are requested to attend classes on time and inform in advance in case of absence.</p>
  <p>📅 Weekly Schedule: ${esc(s.scheduleDays)}<br>🕒 Time: ${esc(s.scheduleTime)}<br>📍 Mode: ${esc(s.scheduleMode)}</p></section>
  <div class="grid">${cls.map(p => photoImg(p, true)).join('')}</div>
  <section class="box"><h2>Fees</h2>${feesTable()}</section>
  <p>I truly care about every student and their learning journey. Each student is given personal attention to understand their strengths and difficulties.</p></section>
  ${paySection()}`, session);
}
function examsPage(session) {
  return layout('Recent Exams', `<section class="reveal"><h1>Recent Exams</h1>
  ${DB.exams.map(e => `<article class="box"><h2>${esc(e.date)} — ${esc(e.title)} · Total Marks: ${esc(e.total)}</h2>
  ${e.highest ? `<p><strong>${esc(e.highest)}</strong></p>` : ''}<p>${esc(e.results)}</p></article>`).join('')}</section>`, session);
}
function contactPage(session) {
  const s = DB.settings;
  return layout('Contact', `<section class="reveal"><h1>Contact</h1>
  <section class="box"><h2>Reach Out to Us</h2><p>${esc(s.address)}</p>
  <p>📱 Phone: <a href="tel:${esc(s.phone)}">${esc(s.phone)}</a></p>
  <p>⭐ Instagram: @${esc(s.instagram)}</p>
  ${s.mapsLink ? `<p><a class="btn small" href="${esc(s.mapsLink)}">Open in Google Maps</a></p>` : `<p><a class="btn small" href="https://www.google.com/maps/search/${encodeURIComponent(s.address)}">Open in Google Maps</a></p>`}
  </section></section>`, session);
}
function loginPage(session, msg) {
  return layout('Login', `<section class="reveal narrow"><h1>Student Login</h1>
  ${msg ? `<p class="err">${esc(msg)}</p>` : ''}
  <form method="post" action="/enter">
    <label>Mobile number<input name="mobile" inputmode="numeric" required maxlength="15"></label>
    <label>Password<input name="password" type="password" required></label>
    <button class="btn big" type="submit">Login / Account Banayein</button>
  </form>
  <p class="small">Naya number daaloge to account apne aap ban jayega aur turant login ho jayega. Purana account hai to sahi password se login hoga.</p></section>`, session);
}
function accountPage(session, msg) {
  const st = DB.students.find(x => x.id === session.id);
  if (!st) return null;
  const myAtt = DB.attendance.filter(a => a.studentId === st.id).sort((a, b) => b.date.localeCompare(a.date));
  const inc = !st.name || !st.classLabel || !st.medium;
  return layout('My Account', `<section class="reveal"><h1>My Account</h1>
  ${msg ? `<p class="ok">${esc(msg)}</p>` : ''}
  ${inc ? '<p class="notice">Profile pura karo — naam, class aur medium bharo.</p>' : ''}
  <section class="box"><h2>Profile</h2>
  <form method="post" action="/account/profile">
    <label>Name<input name="name" value="${esc(st.name)}" required></label>
    <label>Class<select name="classLabel">${['', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12'].map(c => `<option ${c === st.classLabel ? 'selected' : ''}>${c}</option>`).join('')}</select></label>
    <label>Medium<select name="medium">${['', 'Bengali', 'English'].map(c => `<option ${c === st.medium ? 'selected' : ''}>${c}</option>`).join('')}</select></label>
    <p class="small">Mobile: ${esc(st.mobile)}</p>
    <button class="btn" type="submit">Save Profile</button>
  </form></section>
  <section class="box"><h2>My Attendance</h2>
  ${myAtt.length ? `<table class="tbl"><tr><th>Date</th><th>Status</th></tr>${myAtt.map(a => `<tr><td>${esc(a.date)}</td><td>${esc(a.status)}</td></tr>`).join('')}</table>` : '<p>Abhi koi attendance record nahi hai.</p>'}</section>
  <section class="box"><h2>Notes</h2>
  ${DB.notes.length ? `<ul>${DB.notes.map(n => `<li>${esc(n.title)} (${esc(n.classLabel)}) — <a href="/notes-file/${n.id}">View / Download</a></li>`).join('')}</ul>` : '<p>Abhi koi notes upload nahi hue hain.</p>'}</section>
  <section class="box"><h2>Exam Results</h2><p><a href="/exams">Recent Exams dekho</a></p></section>
  <section class="box"><h2>My Fees</h2>
  <p>Status: <strong>${esc(st.feeStatus || 'Unpaid')}</strong>${st.feeNote ? ` — ${esc(st.feeNote)}` : ''}</p>${feesTable()}</section>
  </section>`, session);
}

/* ---------- admin ---------- */
function adminSetupPage(msg) {
  return layout('Admin Setup', `<section class="reveal narrow"><h1>Admin Setup</h1>
  <p>Pehli baar hai — apna admin username aur password banao. Koi default password nahi hai.</p>
  ${msg ? `<p class="err">${esc(msg)}</p>` : ''}
  <form method="post" action="/admin/setup">
    <label>Username<input name="username" required></label>
    <label>Password<input name="password" type="password" required minlength="6"></label>
    <button class="btn big" type="submit">Admin Banao</button></form></section>`, null);
}
function adminLoginPage(msg) {
  return layout('Admin Login', `<section class="reveal narrow"><h1>Admin Login</h1>
  ${msg ? `<p class="err">${esc(msg)}</p>` : ''}
  <form method="post" action="/admin/login">
    <label>Username<input name="username" required></label>
    <label>Password<input name="password" type="password" required></label>
    <button class="btn big" type="submit">Login</button></form></section>`, null);
}
function adminPage(session, msg, attDate) {
  const s = DB.settings, p = DB.payment;
  attDate = attDate || new Date().toISOString().slice(0, 10);
  const attMap = {}; DB.attendance.filter(a => a.date === attDate).forEach(a => attMap[a.studentId] = a.status);
  const fld = (label, name, val, area) => area
    ? `<label>${label}<textarea name="${name}" rows="3">${esc(val)}</textarea></label>`
    : `<label>${label}<input name="${name}" value="${esc(val)}"></label>`;
  return layout('Admin Dashboard', `<section class="reveal"><h1>Admin Dashboard</h1>
  ${msg ? `<p class="ok">${esc(msg)}</p>` : ''}<p><a href="/logout">Logout</a></p>

  <section class="box"><h2>Site Settings — Sab Edit Karo</h2>
  <form method="post" action="/admin/settings">
    ${fld('Centre Name', 'centreName', s.centreName)}${fld('Since', 'since', s.since)}${fld('City', 'city', s.city)}
    ${fld('Teacher', 'teacher', s.teacher)}${fld('Tagline', 'tagline', s.tagline, 1)}
    ${fld('About (English)', 'aboutEn', s.aboutEn, 1)}${fld('About (Bengali)', 'aboutBn', s.aboutBn, 1)}
    ${fld('Phone', 'phone', s.phone)}${fld('Email', 'email', s.email)}${fld('Instagram (without @)', 'instagram', s.instagram)}
    ${fld('Address', 'address', s.address, 1)}${fld('Google Maps Link', 'mapsLink', s.mapsLink)}
    ${fld('Classes Text', 'classesText', s.classesText)}${fld('Subjects Text', 'subjectsText', s.subjectsText)}${fld('Medium Text', 'mediumText', s.mediumText)}
    ${fld('Why Choose Us (one per line)', 'whyChoose', s.whyChoose, 1)}
    ${fld('Schedule Days', 'scheduleDays', s.scheduleDays)}${fld('Schedule Time', 'scheduleTime', s.scheduleTime)}${fld('Schedule Mode', 'scheduleMode', s.scheduleMode)}
    ${fld('Admission Notice', 'admissionNotice', s.admissionNotice, 1)}
    ${fld('Attendance Google Sheet Link', 'attendanceSheetLink', s.attendanceSheetLink)}
    ${fld('Important Notes Info', 'notesInfo', s.notesInfo, 1)}
    <button class="btn" type="submit">Save Settings</button></form></section>

  <section class="box"><h2>Fees — Add / Edit / Delete</h2>
  ${DB.fees.map(f => `<form class="row" method="post" action="/admin/fee/${f.id}">
    <input name="label" value="${esc(f.label)}"><input name="amount" value="${esc(f.amount)}" size="8">
    <button class="btn small" name="act" value="save">Save</button>
    <button class="btn small danger" name="act" value="del">Delete</button></form>`).join('')}
  <form class="row" method="post" action="/admin/fee/new">
    <input name="label" placeholder="New class label"><input name="amount" placeholder="₹" size="8">
    <button class="btn small">Add</button></form></section>

  <section class="box"><h2>Exam Results — Add / Edit / Delete</h2>
  ${DB.exams.map(e => `<form class="stack" method="post" action="/admin/exam/${e.id}">
    <input name="date" value="${esc(e.date)}" size="10"><input name="title" value="${esc(e.title)}">
    <input name="total" value="${esc(e.total)}" size="5"><input name="highest" value="${esc(e.highest)}" placeholder="Highest">
    <textarea name="results" rows="2">${esc(e.results)}</textarea>
    <span><button class="btn small" name="act" value="save">Save</button>
    <button class="btn small danger" name="act" value="del">Delete</button></span></form>`).join('')}
  <form class="stack" method="post" action="/admin/exam/new">
    <input name="date" placeholder="Date"><input name="title" placeholder="Title"><input name="total" placeholder="Total" size="5">
    <input name="highest" placeholder="Highest"><textarea name="results" rows="2" placeholder="Results"></textarea>
    <span><button class="btn small">Add Exam</button></span></form></section>

  <section class="box"><h2>Batches — Edit Names</h2>
  ${DB.batches.map(b => `<form class="stack" method="post" action="/admin/batch/${b.id}">
    <input name="title" value="${esc(b.title)}"><textarea name="students" rows="2">${esc(b.students)}</textarea>
    <span><button class="btn small" name="act" value="save">Save</button>
    <button class="btn small danger" name="act" value="del">Delete</button></span></form>`).join('')}
  <form class="stack" method="post" action="/admin/batch/new">
    <input name="title" placeholder="Batch title"><textarea name="students" rows="2" placeholder="Student names"></textarea>
    <span><button class="btn small">Add Batch</button></span></form></section>

  <section class="box"><h2>Photos — Replace / Delete / Add</h2>
  ${DB.photos.map(ph => `<div class="row"><img class="thumb" src="${esc(photoSrc(ph))}" alt="">
    <span>${esc(ph.caption)}</span>
    <form method="post" action="/admin/photo/${ph.id}/replace" enctype="multipart/form-data">
      <input type="file" name="photo" accept="image/*" required><button class="btn small">Replace</button></form>
    <form method="post" action="/admin/photo/${ph.id}/delete"><button class="btn small danger">Delete</button></form></div>`).join('')}
  <form class="stack" method="post" action="/admin/photo/new" enctype="multipart/form-data">
    <input name="caption" placeholder="Caption"><input type="file" name="photo" accept="image/*" required>
    <span><button class="btn small">Add Photo</button></span></form></section>

  <section class="box"><h2>Attendance — Mark Karo</h2>
  <form method="get" action="/admin"><label>Date<input type="date" name="attDate" value="${esc(attDate)}"></label>
  <button class="btn small">Date Chuno</button></form>
  ${DB.students.length ? `<form method="post" action="/admin/attendance">
    <input type="hidden" name="date" value="${esc(attDate)}">
    ${DB.students.map(st => `<label class="row">${esc(st.name || st.mobile)} (${esc(st.classLabel || '-')})
      <select name="att_${st.id}"><option value="">—</option>
      <option value="Present" ${attMap[st.id] === 'Present' ? 'selected' : ''}>Present</option>
      <option value="Absent" ${attMap[st.id] === 'Absent' ? 'selected' : ''}>Absent</option></select></label>`).join('')}
    <button class="btn">Save Attendance</button></form>` : '<p>Abhi koi student account nahi hai.</p>'}</section>

  <section class="box"><h2>Notes — Upload Karo</h2>
  <form class="stack" method="post" action="/admin/notes" enctype="multipart/form-data">
    <input name="title" placeholder="Note title" required>
    <input name="classLabel" placeholder="Class (e.g. Class 10)">
    <input type="file" name="noteFile" required>
    <span><button class="btn small">Upload Note</button></span></form>
  <ul>${DB.notes.map(n => `<li>${esc(n.title)} (${esc(n.classLabel)}) <form class="inline" method="post" action="/admin/notes/${n.id}/delete"><button class="btn small danger">Delete</button></form></li>`).join('')}</ul></section>

  <section class="box"><h2>Students &amp; Fees Status</h2>
  ${DB.students.length ? `<table class="tbl"><tr><th>Name</th><th>Mobile</th><th>Class</th><th>Medium</th><th>Fees</th></tr>
  ${DB.students.map(st => `<tr><td>${esc(st.name || '-')}</td><td>${esc(st.mobile)}</td><td>${esc(st.classLabel || '-')}</td><td>${esc(st.medium || '-')}</td><td>${esc(st.feeStatus || 'Unpaid')}</td></tr>`).join('')}</table>
  <form class="stack" method="post" action="/admin/feestatus">
    <select name="studentId">${DB.students.map(st => `<option value="${st.id}">${esc(st.name || st.mobile)}</option>`).join('')}</select>
    <select name="feeStatus"><option>Paid</option><option>Unpaid</option></select>
    <input name="feeNote" placeholder="Note (e.g. November fees)">
    <span><button class="btn small">Fees Status Save Karo</button></span></form>` : '<p>Abhi koi student nahi hai.</p>'}</section>

  <section class="box"><h2>Payment Gateway</h2>
  <p>Status: ${p.active ? '<span class="badge">Active</span>' : '<strong>OFF</strong> — abhi FREE UPI mode chal raha hai.'}</p>
  ${p.lastCheck ? `<p class="small">Last check: ${esc(p.lastCheck)}</p>` : ''}
  <form class="stack" method="post" action="/admin/payment" enctype="multipart/form-data">
    <label>UPI ID<input name="upiId" value="${esc(p.upiId)}" placeholder="example@okhdfc"></label>
    <label>QR Photo ${p.qrFile ? '(saved hai)' : ''}<input type="file" name="qr" accept="image/*"></label>
    <label>Connect Merchant<select name="provider">
      ${['', 'Paytm', 'GPay', 'PhonePe', 'BharatPe'].map(x => `<option value="${x}" ${p.provider === x ? 'selected' : ''}>${x || '— Select —'}</option>`).join('')}</select></label>
    <label>Registered Mobile<input name="providerMobile" value="${esc(p.providerMobile)}"></label>
    <label>EXN Pay API Key (ep_live_...) — ${p.exnApiKey ? 'saved hai (masked)' : 'abhi set nahi'}
      <input name="exnApiKey" type="password" autocomplete="off" placeholder="${p.exnApiKey ? '•••••••• (badalna ho to nayi daalo)' : 'Paste API key'}"></label>
    <label>Webhook Secret (optional) — ${p.webhookSecret ? 'saved hai (masked)' : 'abhi set nahi'}
      <input name="webhookSecret" type="password" autocomplete="off" placeholder="••••••••"></label>
    <span><button class="btn" name="act" value="save">Save</button>
    <button class="btn" name="act" value="verify">Save &amp; Verify Karo</button></span></form>
  <p class="small">Verify karne par server EXN Pay par ek chhota test order bana kar key check karega — result ~30 second ke andar yahi dikhega. Sab sahi raha to gateway apne aap ON (Active) ho jayega. <strong>Paytm/GPay/PhonePe ka password ya OTP yaha KABHI nahi manga jata</strong> — sirf UPI ID, registered mobile aur EXN Pay API key lagti hai. API key sirf server par rehti hai, kahin dikhti ya share nahi hoti.</p></section>

  <section class="box"><h2>Admin Password Change</h2>
  <form class="stack" method="post" action="/admin/password">
    <input name="old" type="password" placeholder="Old password" required>
    <input name="next" type="password" placeholder="New password" required minlength="6">
    <span><button class="btn small">Change Password</button></span></form></section>
  </section>`, session);
}

/* ---------- EXN Pay verify ---------- */
function testExnKey(key) {
  return new Promise(resolve => {
    const params = new URLSearchParams({
      user_token: key, order_id: 'TEST' + Date.now(), amount: '1',
      customer_name: 'Verify Test', customer_mobile: '9999999999', remark: 'Gateway verify test'
    }).toString();
    const req = https.request({ hostname: 'exn-pay.onrender.com', path: '/api/create-order', method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'Content-Length': Buffer.byteLength(params) }, timeout: 25000 },
      res => { let d = ''; res.on('data', c => d += c); res.on('end', () => {
        let j = null; try { j = JSON.parse(d); } catch {}
        if (j && (j.payment_url || (j.data && j.data.payment_url) || j.status === true)) resolve({ ok: true, msg: 'API key sahi hai — payment page ban gaya.' });
        else resolve({ ok: false, msg: 'EXN Pay response: ' + (j && (j.message || j.msg) ? (j.message || j.msg) : d.slice(0, 160)) });
      }); });
    req.on('timeout', () => { req.destroy(); resolve({ ok: false, msg: 'EXN Pay server se 25 second me jawab nahi aaya. Dobara try karo.' }); });
    req.on('error', e => resolve({ ok: false, msg: 'Network error: ' + e.message }));
    req.write(params); req.end();
  });
}

/* ---------- router ---------- */
const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://x');
    const pathName = url.pathname;
    const session = getSession(req);
    const isAdmin = session && session.type === 'admin';
    const isStudent = session && session.type === 'student';

    if (pathName === '/health') return send(res, 200, JSON.stringify({ ok: true, site: 'acharjeee' }), 'application/json');
    if (pathName === '/style.css') return serveFile(res, path.join(PUBLIC_DIR, 'style.css'));
    if (pathName === '/app.js') return serveFile(res, path.join(PUBLIC_DIR, 'app.js'));
    if (pathName.startsWith('/photos/')) {
      const f = path.basename(pathName);
      if (!DB.photos.some(p => p.file === f) && f !== DB.payment.qrFile) return send(res, 404, 'Not found', 'text/plain');
      return serveFile(res, path.join(PUBLIC_DIR, 'photos', f));
    }
    if (pathName === '/qr') {
      if (!DB.payment.qrFile) return send(res, 404, 'Not found', 'text/plain');
      return serveFile(res, path.join(UPLOAD_DIR, DB.payment.qrFile));
    }
    if (pathName.startsWith('/notes-file/')) {
      if (!isStudent && !isAdmin) return redirect(res, '/login');
      const n = DB.notes.find(x => x.id === pathName.split('/')[2]);
      if (!n) return send(res, 404, 'Not found', 'text/plain');
      return serveFile(res, path.join(UPLOAD_DIR, n.file), n.origName);
    }

    /* public */
    if (req.method === 'GET' && pathName === '/') return send(res, 200, homePage(session));
    if (req.method === 'GET' && pathName === '/about') return send(res, 200, aboutPage(session));
    if (req.method === 'GET' && pathName === '/services') return send(res, 200, servicesPage(session));
    if (req.method === 'GET' && pathName === '/exams') return send(res, 200, examsPage(session));
    if (req.method === 'GET' && pathName === '/contact') return send(res, 200, contactPage(session));
    if (req.method === 'GET' && pathName === '/attendance-info') {
      const s = DB.settings;
      return send(res, 200, layout('Attendance', `<section class="reveal"><h1>Attendance</h1><p>Attendance har class me Sir ke dwara mark hoti hai. Students apne account me login karke apni attendance dekh sakte hain.</p>${s.attendanceSheetLink ? `<p><a class="btn small" href="${esc(s.attendanceSheetLink)}">Attendance Sheet Kholo</a></p>` : ''}<p><a class="btn small" href="/login">Login karke My Attendance dekho</a></p></section>`, session));
    }
    if (req.method === 'GET' && pathName === '/notes-info') {
      return send(res, 200, layout('Important Notes', `<section class="reveal"><h1>Important Notes</h1><p>${esc(DB.settings.notesInfo)}</p><p><a class="btn small" href="/login">Login karke Notes dekho</a></p></section>`, session));
    }

    /* student auth: ONE form, login or auto-create */
    if (req.method === 'GET' && pathName === '/login') {
      if (isStudent) return redirect(res, '/account');
      return send(res, 200, loginPage(session, url.searchParams.get('err') || ''));
    }
    if (req.method === 'POST' && pathName === '/enter') {
      const f = await form(req);
      const mobile = (f.mobile || '').replace(/\D/g, '').slice(-10);
      const password = f.password || '';
      if (mobile.length !== 10 || password.length < 4) return redirect(res, '/login?err=' + encodeURIComponent('Sahi 10-digit mobile aur kam se kam 4 character ka password daalo.'));
      let st = DB.students.find(x => x.mobile === mobile);
      if (st) {
        if (!checkPass(password, st.salt, st.hash)) return redirect(res, '/login?err=' + encodeURIComponent('Wrong password. Is mobile number par account pehle se bana hai — sahi password daalein.'));
      } else {
        const h = hashPass(password);
        st = { id: uid(), mobile, salt: h.salt, hash: h.hash, name: '', classLabel: '', medium: '', feeStatus: 'Unpaid', feeNote: '', createdAt: now() };
        DB.students.push(st); saveDB();
      }
      makeSession(res, 'student', st.id);
      return redirect(res, '/account');
    }
    if (pathName === '/logout') { clearSession(req, res); return redirect(res, '/'); }
    if (req.method === 'GET' && pathName === '/account') {
      if (!isStudent) return redirect(res, '/login');
      const html = accountPage(session, url.searchParams.get('msg') || '');
      return html ? send(res, 200, html) : redirect(res, '/login');
    }
    if (req.method === 'POST' && pathName === '/account/profile') {
      if (!isStudent) return redirect(res, '/login');
      const f = await form(req);
      const st = DB.students.find(x => x.id === session.id);
      if (st) { st.name = (f.name || '').trim(); st.classLabel = f.classLabel || ''; st.medium = f.medium || ''; saveDB(); }
      return redirect(res, '/account?msg=' + encodeURIComponent('Profile save ho gaya.'));
    }

    /* admin */
    if (pathName === '/admin' && req.method === 'GET') {
      if (!DB.admin) return send(res, 200, adminSetupPage(''));
      if (!isAdmin) return redirect(res, '/admin/login');
      return send(res, 200, adminPage(session, url.searchParams.get('msg') || '', url.searchParams.get('attDate') || ''));
    }
    if (pathName === '/admin/setup' && req.method === 'GET') {
      return DB.admin ? redirect(res, '/admin/login') : send(res, 200, adminSetupPage(''));
    }
    if (pathName === '/admin/setup' && req.method === 'POST') {
      if (DB.admin) return redirect(res, '/admin/login');
      const f = await form(req);
      if (!f.username || (f.password || '').length < 6) return send(res, 200, adminSetupPage('Username aur kam se kam 6 character ka password chahiye.'));
      const h = hashPass(f.password);
      DB.admin = { username: f.username.trim(), salt: h.salt, hash: h.hash };
      saveDB(); makeSession(res, 'admin', 'admin');
      return redirect(res, '/admin?msg=' + encodeURIComponent('Admin ban gaya. Welcome!'));
    }
    if (pathName === '/admin/login' && req.method === 'GET') {
      if (!DB.admin) return redirect(res, '/admin');
      if (isAdmin) return redirect(res, '/admin');
      return send(res, 200, adminLoginPage(url.searchParams.get('err') || ''));
    }
    if (pathName === '/admin/login' && req.method === 'POST') {
      const f = await form(req);
      if (DB.admin && f.username === DB.admin.username && checkPass(f.password || '', DB.admin.salt, DB.admin.hash)) {
        makeSession(res, 'admin', 'admin'); return redirect(res, '/admin');
      }
      return redirect(res, '/admin/login?err=' + encodeURIComponent('Wrong username or password.'));
    }
    if (pathName.startsWith('/admin/')) {
      if (!isAdmin) return redirect(res, '/admin/login');
      const back = m => redirect(res, '/admin?msg=' + encodeURIComponent(m));
      if (pathName === '/admin/settings' && req.method === 'POST') {
        const f = await form(req);
        for (const k of Object.keys(DB.settings)) if (k in f) DB.settings[k] = f[k];
        saveDB(); return back('Settings save ho gayi.');
      }
      let m;
      if ((m = /^\/admin\/fee\/(.+)$/.exec(pathName)) && req.method === 'POST') {
        const f = await form(req);
        if (m[1] === 'new') { if (f.label) { DB.fees.push({ id: uid(), label: f.label, amount: f.amount || '' }); } }
        else { const fee = DB.fees.find(x => x.id === m[1]); if (fee) { if (f.act === 'del') DB.fees = DB.fees.filter(x => x.id !== m[1]); else { fee.label = f.label; fee.amount = f.amount; } } }
        saveDB(); return back('Fees update ho gayi.');
      }
      if ((m = /^\/admin\/exam\/(.+)$/.exec(pathName)) && req.method === 'POST') {
        const f = await form(req);
        if (m[1] === 'new') { DB.exams.push({ id: uid(), date: f.date || '', title: f.title || '', total: f.total || '', highest: f.highest || '', results: f.results || '' }); }
        else { const e = DB.exams.find(x => x.id === m[1]); if (e) { if (f.act === 'del') DB.exams = DB.exams.filter(x => x.id !== m[1]); else Object.assign(e, { date: f.date, title: f.title, total: f.total, highest: f.highest, results: f.results }); } }
        saveDB(); return back('Exam results update ho gaye.');
      }
      if ((m = /^\/admin\/batch\/(.+)$/.exec(pathName)) && req.method === 'POST') {
        const f = await form(req);
        if (m[1] === 'new') { DB.batches.push({ id: uid(), title: f.title || '', students: f.students || '' }); }
        else { const b = DB.batches.find(x => x.id === m[1]); if (b) { if (f.act === 'del') DB.batches = DB.batches.filter(x => x.id !== m[1]); else { b.title = f.title; b.students = f.students; } } }
        saveDB(); return back('Batch update ho gaya.');
      }
      if ((m = /^\/admin\/photo\/(.+)\/(replace|delete)$/.exec(pathName)) && req.method === 'POST') {
        const ph = DB.photos.find(x => x.id === m[1]);
        if (ph && m[2] === 'delete') { DB.photos = DB.photos.filter(x => x.id !== m[1]); saveDB(); return back('Photo delete ho gayi.'); }
        if (ph && m[2] === 'replace') {
          const mp = parseMultipart(await readBody(req), req.headers['content-type']);
          if (mp.files.photo) {
            const ext = (path.extname(mp.files.photo.filename) || '.jpg').toLowerCase();
            fs.writeFileSync(path.join(PUBLIC_DIR, 'photos', ph.file), mp.files.photo.data);
            ph.url = ''; // local uploaded copy replaces the default Weebly URL
            saveDB(); return back('Photo badal gayi.');
          }
        }
        return back('Photo update nahi hui.');
      }
      if (pathName === '/admin/photo/new' && req.method === 'POST') {
        const mp = parseMultipart(await readBody(req), req.headers['content-type']);
        if (mp.files.photo) {
          const ext = (path.extname(mp.files.photo.filename) || '.jpg').toLowerCase().replace(/[^.a-z0-9]/g, '');
          const fn = 'up' + uid() + (MIME[ext] ? ext : '.jpg');
          fs.writeFileSync(path.join(PUBLIC_DIR, 'photos', fn), mp.files.photo.data);
          DB.photos.push({ id: uid(), file: fn, caption: mp.fields.caption || 'Tuition Centre' });
          saveDB(); return back('Nayi photo add ho gayi.');
        }
        return back('Photo nahi mili.');
      }
      if (pathName === '/admin/attendance' && req.method === 'POST') {
        const f = await form(req);
        const date = f.date; if (!date) return back('Date chuno pehle.');
        for (const st of DB.students) {
          const v = f['att_' + st.id]; if (!v) continue;
          const ex = DB.attendance.find(a => a.date === date && a.studentId === st.id);
          if (ex) ex.status = v; else DB.attendance.push({ id: uid(), date, studentId: st.id, status: v });
        }
        saveDB(); return redirect(res, '/admin?attDate=' + date + '&msg=' + encodeURIComponent('Attendance save ho gayi — ' + date));
      }
      if (pathName === '/admin/notes' && req.method === 'POST') {
        const mp = parseMultipart(await readBody(req), req.headers['content-type']);
        if (mp.files.noteFile) {
          const fn = 'note' + uid() + '_' + mp.files.noteFile.filename.replace(/[^\w.\-]/g, '_');
          fs.writeFileSync(path.join(UPLOAD_DIR, fn), mp.files.noteFile.data);
          DB.notes.push({ id: uid(), title: mp.fields.title || mp.files.noteFile.filename, classLabel: mp.fields.classLabel || '', file: fn, origName: mp.files.noteFile.filename, createdAt: now() });
          saveDB(); return back('Note upload ho gaya.');
        }
        return back('File nahi mili.');
      }
      if ((m = /^\/admin\/notes\/(.+)\/delete$/.exec(pathName)) && req.method === 'POST') {
        const n = DB.notes.find(x => x.id === m[1]);
        if (n) { try { fs.unlinkSync(path.join(UPLOAD_DIR, n.file)); } catch {} DB.notes = DB.notes.filter(x => x.id !== m[1]); saveDB(); }
        return back('Note delete ho gaya.');
      }
      if (pathName === '/admin/feestatus' && req.method === 'POST') {
        const f = await form(req);
        const st = DB.students.find(x => x.id === f.studentId);
        if (st) { st.feeStatus = f.feeStatus; st.feeNote = f.feeNote || ''; saveDB(); }
        return back('Fees status save ho gaya.');
      }
      if (pathName === '/admin/payment' && req.method === 'POST') {
        const mp = parseMultipart(await readBody(req), req.headers['content-type']);
        const f = mp.fields, p = DB.payment;
        p.upiId = (f.upiId || '').trim(); p.provider = f.provider || ''; p.providerMobile = (f.providerMobile || '').trim();
        if (f.exnApiKey && f.exnApiKey.trim()) p.exnApiKey = f.exnApiKey.trim();
        if (f.webhookSecret && f.webhookSecret.trim()) p.webhookSecret = f.webhookSecret.trim();
        if (mp.files.qr) { const fn = 'qr' + uid() + '.jpg'; fs.writeFileSync(path.join(UPLOAD_DIR, fn), mp.files.qr.data); p.qrFile = fn; }
        saveDB();
        if (f.act === 'verify') {
          if (!p.exnApiKey) { p.lastCheck = 'No API key saved — pehle key paste karo.'; saveDB(); return back('Payment: API key nahi hai, verify nahi hua. Gateway OFF hai.'); }
          const r = await testExnKey(p.exnApiKey);
          p.active = r.ok;
          p.lastCheck = new Date().toLocaleString('en-IN') + ' — ' + r.msg;
          saveDB();
          return back(r.ok ? 'Payment Gateway ACTIVE ho gaya! ' + r.msg : 'Payment Gateway OFF raha. ' + r.msg);
        }
        return back('Payment settings save ho gayi.');
      }
      if (pathName === '/admin/password' && req.method === 'POST') {
        const f = await form(req);
        if (DB.admin && checkPass(f.old || '', DB.admin.salt, DB.admin.hash) && (f.next || '').length >= 6) {
          const h = hashPass(f.next); DB.admin.salt = h.salt; DB.admin.hash = h.hash; saveDB();
          return back('Admin password badal gaya.');
        }
        return back('Password change nahi hua — old password galat hai ya naya 6 character se chhota hai.');
      }
    }

    return send(res, 404, layout('Not Found', '<section><h1>Page nahi mila</h1><p><a href="/">Home</a></p></section>', session));
  } catch (e) {
    console.error('ERR', e.message);
    if (!res.headersSent) send(res, 500, 'Server error', 'text/plain');
  }
});
server.listen(PORT, HOST, () => console.log(`Acharjeee site listening on ${HOST}:${PORT}, DATA_DIR=${DATA_DIR}`));
