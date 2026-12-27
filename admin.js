/* =====================================================================
   INTERACTUP — SENIOR OPS ADMIN CONSOLE v2
   Interactive SVG Analytics, Bulk Actions, Sortable Tables,
   Member Slide-Over Drawer, Kanban CRM, Printable Certificates,
   Client-Side SQL Query Console, Backup/Restore & Live Sync.
   ===================================================================== */

(function () {
  'use strict';

  const DB_KEY = 'interactup_studio_db_v1';
  const SETTINGS_KEY = 'interactup_admin_settings_v1';

  const SEED_DB = {
    members: [
      { id: 'MEM-101', name: 'Aarav Mehta', email: 'aarav@srcc.edu', campus: 'SRCC, Delhi NCR', role: 'Speaker Lead', blocks: 7, status: 'Active' },
      { id: 'MEM-102', name: 'Priya Nair', email: 'priya@nmims.edu', campus: 'NMIMS, Mumbai', role: 'Core Member', blocks: 5, status: 'Active' },
      { id: 'MEM-103', name: 'Rohan Kulkarni', email: 'rohan@christ.edu', campus: 'Christ Univ., Bengaluru', role: 'Chapter Lead', blocks: 4, status: 'Active' },
      { id: 'MEM-104', name: 'Sneha Chatterjee', email: 'sneha@jadavpur.edu', campus: 'Jadavpur Univ., Kolkata', role: 'Debate Fellow', blocks: 4, status: 'Active' },
      { id: 'MEM-105', name: 'Kabir Sharma', email: 'kabir@symbiosis.edu', campus: 'Symbiosis, Pune', role: 'Member', blocks: 2, status: 'Pending' },
      { id: 'MEM-106', name: 'Ananya Verma', email: 'ananya@du.ac.in', campus: 'Delhi University', role: 'Audit Observer', blocks: 3, status: 'Active' },
      { id: 'MEM-107', name: 'Vikram Rao', email: 'vikram@iith.ac.in', campus: 'Hyderabad Hub', role: 'Member', blocks: 1, status: 'Suspended' }
    ],
    competitions: [
      { id: 'CMP-01', title: 'InteractUp NEXUS National Hackathon', category: 'Hackathon', prize: '₹50K Pool + ₹50K Bonus', status: 'Live', registrations: 412, url: 'https://unstop.com/hackathons/interactup-nexus-national-hackathon-interactup-1828645' },
      { id: 'CMP-02', title: "Be a Co-Founder: Social Experiences Brand", category: 'Entrepreneurship', prize: 'Up to ₹1,00,000 Investment', status: 'Live', registrations: 268, url: 'https://unstop.com/competitions/be-a-co-founder-strangers-meet-and-event-hosting-interactup-1825465' },
      { id: 'CMP-03', title: 'The Great Debate: Delimitation & Representation', category: 'Debate', prize: 'National Debate Title', status: 'Live', registrations: 519, url: 'https://unstop.com/competitions/the-great-debate-delimitation-and-the-future-of-political-representation-interactup-1839490' },
      { id: 'CMP-04', title: 'Valuation Vanguard 2026', category: 'Finance', prize: 'Free Live Mentorship', status: 'Live', registrations: 634, url: 'https://unstop.com/competitions/valuation-vanguard-2026-live-mentorship-financial-modelling-and-valuation-from-basics-to-advanced-interactu-1839496' }
    ],
    certificates: [
      { certId: 'IU-CERT-2026-0001', holder: 'Aarav Mehta', event: 'National Debate Champion 2026', campus: 'SRCC, Delhi NCR', blocks: 7, issued: '2026-05-18', status: 'Verified' },
      { certId: 'IU-CERT-2026-0042', holder: 'Priya Nair', event: 'Valuation Vanguard Merit Laureate', campus: 'NMIMS, Mumbai', blocks: 5, issued: '2026-05-24', status: 'Verified' },
      { certId: 'IU-CERT-2026-0108', holder: 'Rohan Kulkarni', event: 'Connect Circle Leadership Fellow', campus: 'Christ Univ., Bengaluru', blocks: 4, issued: '2026-06-02', status: 'Verified' }
    ],
    inquiries: [
      { id: 'INQ-401', org: 'St. Xavier’s College, Mumbai', type: 'College Chapter', scope: '120 students • Debate & Audits', value: 'Chapter MoU', status: 'Contacted', date: '2026-12-23' },
      { id: 'INQ-402', org: 'RetailPulse India Pvt Ltd', type: 'Mystery Audit', scope: '14 cities • 180 stores', value: '30 Observers', status: 'New', date: '2026-12-24' },
      { id: 'INQ-403', org: 'Bennett University, Noida', type: 'Immersion (Delhi)', scope: '45 students × 3 days', value: '₹4,05,000', status: 'Confirmed', date: '2026-12-25' }
    ],
    logs: [
      { time: '14:18', actor: 'Admin', action: 'Issued certificate IU-CERT-2026-0108 to Rohan Kulkarni' },
      { time: '13:42', actor: 'System', action: 'Synced 4 live competitions from registry' },
      { time: '11:05', actor: 'Admin', action: 'Marked Bennett University immersion as Confirmed' },
      { time: '09:30', actor: 'System', action: 'RetailPulse India submitted Mystery Audit inquiry' }
    ]
  };

  function loadDB() {
    try { const raw = localStorage.getItem(DB_KEY); if (raw) return JSON.parse(raw); } catch (_) {}
    return JSON.parse(JSON.stringify(SEED_DB));
  }
  function loadSettings() {
    try { const raw = localStorage.getItem(SETTINGS_KEY); if (raw) return JSON.parse(raw); } catch (_) {}
    return { maintenance: false, autoApprove: false, strictCert: true };
  }

  let db = loadDB();
  let settings = loadSettings();
  const saveDB = () => localStorage.setItem(DB_KEY, JSON.stringify(db));
  const saveSettings = () => localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));

  function addLog(action, actor = 'Admin') {
    const now = new Date();
    const time = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    db.logs.unshift({ time, actor, action });
    db.logs = db.logs.slice(0, 40);
    saveDB();
  }

  window.INTERACTUP_DB = {
    verifyCert(id) {
      return db.certificates.find(c => c.certId.toUpperCase() === id.toUpperCase() && c.status === 'Verified') || null;
    },
    addInquiry(org, type, scope, value) {
      const id = 'INQ-' + (404 + db.inquiries.length);
      db.inquiries.unshift({ id, org, type, scope, value, status: 'New', date: new Date().toISOString().slice(0, 10) });
      addLog(`New ${type} inquiry logged from ${org}`, 'System');
    }
  };

  /* ---------- UI State ---------- */
  let activeTab = 'overview';
  let chartRange = '6M';
  let logFilter = 'All';
  let memStatus = 'All';
  let memSearch = '';
  let memSort = { col: 'id', dir: 1 };
  let selectedMem = new Set();
  let inqMode = 'kanban';
  let activeDbKey = 'members';
  let sqlText = "SELECT * FROM members WHERE status = 'Active'";
  let sqlResult = null;

  /* ---------- Helpers ---------- */
  function showToast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg; t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2500);
  }
  function pillCls(s) {
    if (['Active', 'Live', 'Verified', 'Confirmed'].includes(s)) return 'ok';
    if (['Pending', 'Contacted', 'New', 'Draft'].includes(s)) return 'warn';
    return 'bad';
  }
  function exportCSV(name, rows) {
    if (!rows.length) return showToast('No rows to export.');
    const cols = Object.keys(rows[0]);
    const csv = [cols.join(','), ...rows.map(r => cols.map(c => `"${String(r[c] ?? '').replace(/"/g, '""')}"`).join(','))].join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    a.download = `interactup-${name}.csv`;
    a.click(); showToast(`Exported interactup-${name}.csv`);
  }
  function downloadFile(filename, content, type = 'application/json') {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([content], { type }));
    a.download = filename; a.click();
  }
  function sparkSVG(vals, color = '#09090b') {
    const max = Math.max(...vals), min = Math.min(...vals);
    const pts = vals.map((v, i) => `${(i / (vals.length - 1)) * 100},${24 - ((v - min) / Math.max(1, max - min)) * 20}`).join(' ');
    return `<svg class="adm-spark" viewBox="0 0 100 26" preserveAspectRatio="none"><polyline fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" points="${pts}"/></svg>`;
  }

  /* ---------- Role Switcher & Session Badge ---------- */
  const roleBtns = document.querySelectorAll('.role-btn');
  const admView = document.getElementById('view-admin');
  const userViews = document.querySelectorAll('.view-panel:not(#view-admin)');
  const sharedPortal = document.getElementById('portal');
  const sharedFooter = document.querySelector('.footer');
  const sbNav = document.querySelector('.sb-nav');
  const mobAdmin = document.getElementById('btn-mob-admin');

  function setRole(role) {
    roleBtns.forEach(b => b.classList.toggle('active', b.dataset.role === role));
    if (mobAdmin) mobAdmin.textContent = role === 'admin' ? 'User' : 'Admin';
    if (role === 'admin') {
      userViews.forEach(v => v.classList.remove('active'));
      admView.classList.add('active');
      if (sharedPortal) sharedPortal.style.display = 'none';
      if (sharedFooter) sharedFooter.style.display = 'none';
      if (sbNav) sbNav.style.opacity = '0.6';
      document.getElementById('viewport').scrollTop = 0;
      renderAdmin();
    } else {
      admView.classList.remove('active');
      document.getElementById('view-home').classList.add('active');
      document.querySelectorAll('.nav-item[data-view]').forEach(n => n.classList.toggle('active', n.dataset.view === 'home'));
      if (sharedPortal) sharedPortal.style.display = '';
      if (sharedFooter) sharedFooter.style.display = '';
      if (sbNav) sbNav.style.opacity = '1';
      document.getElementById('viewport').scrollTop = 0;
    }
  }
  roleBtns.forEach(b => b.addEventListener('click', () => setRole(b.dataset.role)));
  mobAdmin?.addEventListener('click', () => setRole(admView.classList.contains('active') ? 'user' : 'admin'));

  document.querySelectorAll('.nav-item[data-view]').forEach(n => {
    n.addEventListener('click', () => {
      if (admView.classList.contains('active')) {
        roleBtns.forEach(b => b.classList.toggle('active', b.dataset.role === 'user'));
        admView.classList.remove('active');
        if (sharedPortal) sharedPortal.style.display = '';
        if (sharedFooter) sharedFooter.style.display = '';
        if (sbNav) sbNav.style.opacity = '1';
        if (mobAdmin) mobAdmin.textContent = 'Admin';
      }
    });
  });

  /* ---------- Interactive SVG Area Chart ---------- */
  function buildAreaChart(range) {
    const sets = {
      '6M': { labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], total: [3650, 4120, 4680, 5140, 5620, 6080], active: [1480, 1790, 2110, 2490, 2860, 3290] },
      '1Y': { labels: ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Dec'], total: [1820, 2490, 3150, 3650, 4680, 6080], active: [720, 1080, 1340, 1480, 2110, 3290] },
      'All': { labels: ['2022', '2023', '2024', 'Q1 25', 'Q3 25', '2026'], total: [320, 940, 1850, 2900, 4680, 6080], active: [140, 420, 890, 1380, 2110, 3290] }
    };
    const d = sets[range] || sets['6M'];
    const W = 560, H = 195, px = 38, py = 18;
    const max = Math.max(...d.total) * 1.1;
    const xPos = i => px + (i / (d.labels.length - 1)) * (W - px * 1.5);
    const yPos = v => H - py - (v / max) * (H - py * 2);
    const linePts = arr => arr.map((v, i) => `${xPos(i)},${yPos(v)}`).join(' ');
    const areaPts = arr => `${xPos(0)},${H - py} ${linePts(arr)} ${xPos(arr.length - 1)},${H - py}`;
    const gridLines = [0, 0.25, 0.5, 0.75, 1].map(r => {
      const y = H - py - r * (H - py * 2);
      return `<line class="adm-chart-grid" x1="${px}" y1="${y}" x2="${W - 14}" y2="${y}"/><text class="adm-chart-lbl" x="2" y="${y + 3}">${Math.round(max * r / 100) / 10}k</text>`;
    }).join('');
    const dots = d.total.map((v, i) => `<circle class="ch-dot" data-i="${i}" data-lbl="${d.labels[i]}" data-tot="${v}" data-act="${d.active[i]}" cx="${xPos(i)}" cy="${yPos(v)}" r="4.5" fill="var(--ink)" stroke="var(--surface)" stroke-width="2" style="cursor:pointer;"/>`).join('');
    const xLbls = d.labels.map((l, i) => `<text class="adm-chart-lbl" x="${xPos(i)}" y="${H - 2}" text-anchor="middle">${l}</text>`).join('');
    return `
      <div class="adm-chart-box">
        <svg class="adm-chart-svg" viewBox="0 0 ${W} ${H}">
          <defs><linearGradient id="gArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="currentColor" stop-opacity="0.14"/><stop offset="100%" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs>
          ${gridLines}
          <polygon points="${areaPts(d.total)}" fill="url(#gArea)" style="color:var(--ink);"/>
          <polyline fill="none" stroke="var(--ink)" stroke-width="2.2" points="${linePts(d.total)}"/>
          <polyline fill="none" stroke="var(--emerald)" stroke-width="1.8" stroke-dasharray="4 3" points="${linePts(d.active)}"/>
          ${dots}${xLbls}
        </svg>
        <div class="adm-chart-tip" id="adm-ch-tip"></div>
      </div>
    `;
  }

  /* ---------- SQL-Like Client-Side Query Runner ---------- */
  function runSQL(query) {
    const q = query.trim();
    const m = q.match(/^SELECT\s+(.+?)\s+FROM\s+(\w+)(?:\s+WHERE\s+(\w+)\s*=\s*['"]?([^'";]+)['"]?)?(?:\s+LIMIT\s+(\d+))?;?$/i);
    if (!m) return { error: "Syntax: SELECT * FROM members [WHERE status='Active'] [LIMIT 5]" };
    const [, colsRaw, tbl, wCol, wVal, lim] = m;
    const key = tbl.toLowerCase();
    if (!db[key]) return { error: `Unknown table "${tbl}". Available: ${Object.keys(db).join(', ')}` };
    let rows = [...db[key]];
    if (wCol && wVal !== undefined) rows = rows.filter(r => String(r[wCol] ?? '').toLowerCase() === wVal.toLowerCase());
    if (lim) rows = rows.slice(0, Number(lim));
    const cols = colsRaw.trim() === '*' ? (rows[0] ? Object.keys(rows[0]) : []) : colsRaw.split(',').map(c => c.trim());
    return { cols, rows };
  }

  /* ---------- Printable Certificate Preview ---------- */
  function openCertPreview(cert) {
    const ov = document.getElementById('modal-ov');
    const card = document.getElementById('modal-card');
    card.classList.remove('sm');
    card.innerHTML = `
      <div class="cert-doc">
        <div style="font-size:0.72rem;letter-spacing:0.16em;text-transform:uppercase;color:#71717a;font-weight:600;">InteractUp International • Verified Credential</div>
        <h2>Certificate of Excellence</h2>
        <p style="font-size:0.84rem;color:#52525b;margin:14px 0 6px;">This certifies that</p>
        <div style="font-size:1.75rem;font-weight:600;letter-spacing:-0.03em;color:#09090b;">${cert.holder}</div>
        <p style="font-size:0.86rem;color:#52525b;margin:8px auto 0;max-width:440px;">from <strong>${cert.campus}</strong> has earned verified recognition in <strong>${cert.event}</strong> (${cert.blocks} Streak Arena blocks).</p>
        <div class="cert-meta">
          <span>ID: <strong>${cert.certId}</strong></span>
          <span>Issued: <strong>${cert.issued}</strong></span>
          <span>Status: <strong style="color:#047857;">${cert.status}</strong></span>
        </div>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px;">
        <button class="btn btn-outline btn-sm" data-close>Close</button>
        <button class="btn btn-primary btn-sm" onclick="window.print()">Print / Save PDF</button>
      </div>
    `;
    ov.classList.add('open');
    card.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => ov.classList.remove('open')));
  }

  /* ---------- Slide-Over Member Detail Drawer ---------- */
  function openMemberDrawer(member) {
    let ov = document.getElementById('adm-drawer-ov');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'adm-drawer-ov';
      ov.className = 'adm-drawer-ov';
      document.body.appendChild(ov);
      ov.addEventListener('click', e => { if (e.target === ov) ov.classList.remove('open'); });
    }
    const certs = db.certificates.filter(c => c.holder.toLowerCase() === member.name.toLowerCase());
    ov.innerHTML = `
      <div class="adm-drawer-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="st-pill ${pillCls(member.status)}">${member.status}</span>
          <button class="adm-act-btn" id="drw-close">Close ×</button>
        </div>
        <div>
          <h2 class="h2" style="font-size:1.45rem;">${member.name}</h2>
          <div style="font-size:0.82rem;color:var(--muted);">${member.email} · ${member.id}</div>
        </div>
        <div class="adm-panel" style="padding:14px;display:grid;grid-template-columns:1fr 1fr;gap:12px;">
          <div><small style="color:var(--muted);font-size:0.7rem;">Campus</small><div style="font-weight:600;color:var(--ink);font-size:0.84rem;">${member.campus}</div></div>
          <div><small style="color:var(--muted);font-size:0.7rem;">Role</small><div style="font-weight:600;color:var(--ink);font-size:0.84rem;">${member.role}</div></div>
          <div><small style="color:var(--muted);font-size:0.7rem;">Arena Blocks</small><div style="font-weight:600;color:var(--ink);font-size:0.95rem;">${member.blocks} minted</div></div>
          <div><small style="color:var(--muted);font-size:0.7rem;">Certificates</small><div style="font-weight:600;color:var(--ink);font-size:0.95rem;">${certs.length} issued</div></div>
        </div>
        <div>
          <strong style="font-size:0.82rem;color:var(--ink);display:block;margin-bottom:8px;">Issued Credentials</strong>
          ${certs.length ? certs.map(c => `<div class="adm-log-item"><span><strong>${c.certId}</strong><div style="font-size:0.72rem;color:var(--muted);">${c.event}</div></span><span class="st-pill ${pillCls(c.status)}">${c.status}</span></div>`).join('') : '<div style="font-size:0.8rem;color:var(--muted);">No certificates issued yet.</div>'}
        </div>
        <div style="margin-top:auto;display:flex;gap:8px;">
          <button class="btn btn-outline btn-sm" id="drw-toggle" style="flex:1;">${member.status === 'Active' ? 'Suspend Member' : 'Activate Member'}</button>
          <button class="btn btn-primary btn-sm" id="drw-block" style="flex:1;">+1 Arena Block</button>
        </div>
      </div>
    `;
    ov.classList.add('open');
    document.getElementById('drw-close').addEventListener('click', () => ov.classList.remove('open'));
    document.getElementById('drw-toggle').addEventListener('click', () => {
      member.status = member.status === 'Active' ? 'Suspended' : 'Active';
      addLog(`Updated ${member.name} status to ${member.status}`);
      openMemberDrawer(member); renderAdmin();
    });
    document.getElementById('drw-block').addEventListener('click', () => {
      member.blocks = Number(member.blocks || 0) + 1;
      addLog(`Awarded +1 Streak Arena block to ${member.name}`);
      openMemberDrawer(member); renderAdmin(); showToast(`+1 block awarded to ${member.name}`);
    });
  }

  /* ---------- Main Admin Renderer ---------- */
  function renderAdmin() {
    const root = document.getElementById('admin-root');
    if (!root) return;

    const totalReg = db.competitions.reduce((s, c) => s + Number(c.registrations || 0), 0);
    const verifiedCerts = db.certificates.filter(c => c.status === 'Verified').length;
    const openInq = db.inquiries.filter(i => i.status !== 'Confirmed').length;
    const dbBytes = new Blob([JSON.stringify(db)]).size;
    let body = '';

    if (activeTab === 'overview') {
      const filteredLogs = logFilter === 'All' ? db.logs : db.logs.filter(l => l.actor === logFilter);
      body = `
        <div class="adm-kpis-6">
          <div class="adm-kpi"><div class="adm-kpi-top"><small>Members Registry</small><span class="adm-delta">+18.4%</span></div><strong>${db.members.length}</strong><span>6,000+ live community</span>${sparkSVG([22,30,29,40,48,59])}</div>
          <div class="adm-kpi"><div class="adm-kpi-top"><small>Competition Signups</small><span class="adm-delta">+24.6%</span></div><strong>${totalReg.toLocaleString('en-IN')}</strong><span>Across ${db.competitions.length} tracks</span>${sparkSVG([40,44,52,61,72,88], '#047857')}</div>
          <div class="adm-kpi"><div class="adm-kpi-top"><small>Verified Certificates</small><span class="adm-delta">Synced</span></div><strong>${verifiedCerts}</strong><span>Live in Streak Arena</span>${sparkSVG([1,2,2,3,3,verifiedCerts], '#4f46e5')}</div>
          <div class="adm-kpi"><div class="adm-kpi-top"><small>Open Inquiries</small><span class="adm-delta warn">${openInq} pending</span></div><strong>${db.inquiries.length}</strong><span>Chapters &amp; audits</span>${sparkSVG([4,3,5,4,6,db.inquiries.length], '#b45309')}</div>
          <div class="adm-kpi"><div class="adm-kpi-top"><small>Avg Fluency Score</small><span class="adm-delta">+9.2%</span></div><strong>84.6%</strong><span>Speak Booth diagnostics</span>${sparkSVG([70,74,77,79,82,85], '#0284c7')}</div>
          <div class="adm-kpi"><div class="adm-kpi-top"><small>Retention Rate</small><span class="adm-delta">+3.1%</span></div><strong>91.8%</strong><span>30-day active cohorts</span>${sparkSVG([84,86,88,89,91,92], '#047857')}</div>
        </div>

        <div class="adm-split" style="margin-bottom:16px;">
          <div class="adm-panel">
            <div class="adm-toolbar">
              <div><strong style="font-size:0.92rem;color:var(--ink);">Total vs. Active Speakers</strong><div style="font-size:0.74rem;color:var(--muted);">Hover nodes to inspect exact cohort volume</div></div>
              <div class="adm-sub-pills">
                ${['6M','1Y','All'].map(r => `<button class="adm-spill ${chartRange === r ? 'active' : ''}" data-crange="${r}">${r}</button>`).join('')}
              </div>
            </div>
            ${buildAreaChart(chartRange)}
          </div>

          <div class="adm-panel">
            <strong style="font-size:0.92rem;color:var(--ink);display:block;margin-bottom:4px;">Track Distribution</strong>
            <div style="font-size:0.74rem;color:var(--muted);margin-bottom:16px;">Share of active member engagement</div>
            <div class="dist-row"><div class="dist-head"><strong>Speaking Clubs &amp; Debates</strong><span>38%</span></div><div class="dist-track"><div class="dist-fill" style="width:38%;"></div></div></div>
            <div class="dist-row"><div class="dist-head"><strong>Competitions &amp; Hackathons</strong><span>27%</span></div><div class="dist-track"><div class="dist-fill" style="width:27%;background:var(--violet);"></div></div></div>
            <div class="dist-row"><div class="dist-head"><strong>Live Field Audits &amp; Research</strong><span>19%</span></div><div class="dist-track"><div class="dist-fill" style="width:19%;background:var(--emerald);"></div></div></div>
            <div class="dist-row"><div class="dist-head"><strong>Campus Chapters &amp; Immersion</strong><span>16%</span></div><div class="dist-track"><div class="dist-fill" style="width:16%;background:var(--amber);"></div></div></div>
          </div>
        </div>

        <div class="adm-panel">
          <div class="adm-toolbar" style="margin-bottom:8px;">
            <strong style="font-size:0.92rem;color:var(--ink);">Audit Trail (${filteredLogs.length})</strong>
            <div class="adm-sub-pills">
              ${['All','Admin','System'].map(f => `<button class="adm-spill ${logFilter === f ? 'active' : ''}" data-lf="${f}">${f}</button>`).join('')}
              <button class="adm-act-btn" id="adm-exp-logs">CSV</button>
            </div>
          </div>
          ${filteredLogs.slice(0, 7).map(l => `<div class="adm-log-item"><span><span class="st-pill ${l.actor === 'Admin' ? 'info' : 'ok'}" style="margin-right:8px;">${l.actor}</span>${l.action}</span><span style="color:var(--muted);font-variant-numeric:tabular-nums;">${l.time}</span></div>`).join('')}
        </div>
      `;
    } else if (activeTab === 'members') {
      let rows = db.members.filter(m =>
        (memStatus === 'All' || m.status === memStatus) &&
        (m.name + m.email + m.campus + m.role).toLowerCase().includes(memSearch.toLowerCase())
      );
      rows.sort((a, b) => {
        const av = a[memSort.col], bv = b[memSort.col];
        return (typeof av === 'number' ? av - bv : String(av).localeCompare(String(bv))) * memSort.dir;
      });
      body = `
        <div class="adm-panel">
          <div class="adm-toolbar">
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              <input class="input" id="adm-m-search" value="${memSearch}" placeholder="Search name, email, campus..." style="width:240px;">
              <div class="adm-sub-pills">
                ${['All','Active','Pending','Suspended'].map(s => `<button class="adm-spill ${memStatus === s ? 'active' : ''}" data-ms="${s}">${s}</button>`).join('')}
              </div>
            </div>
            <div style="display:flex;gap:8px;">
              <button class="btn btn-outline btn-sm" id="adm-exp-mem">Export CSV</button>
              <button class="btn btn-primary btn-sm" id="adm-add-mem">+ Add Member</button>
            </div>
          </div>
          ${selectedMem.size ? `
            <div class="adm-bulk-bar">
              <span><strong>${selectedMem.size}</strong> selected</span>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button id="blk-act">Activate</button>
                <button id="blk-sus">Suspend</button>
                <button id="blk-exp">Export Selected</button>
                <button id="blk-del" style="color:#fb7185;border-color:rgba(251,113,133,0.4);">Delete</button>
                <button id="blk-clr">Clear</button>
              </div>
            </div>
          ` : ''}
          <div class="adm-table-wrap">
            <table class="adm-table">
              <thead><tr>
                <th style="width:32px;"><input type="checkbox" id="sel-all" ${rows.length && rows.every(r => selectedMem.has(r.id)) ? 'checked' : ''}></th>
                <th class="adm-th-sort" data-sort="id">ID ${memSort.col==='id'?(memSort.dir>0?'↑':'↓'):''}</th>
                <th class="adm-th-sort" data-sort="name">Member ${memSort.col==='name'?(memSort.dir>0?'↑':'↓'):''}</th>
                <th>Campus</th><th>Role</th>
                <th class="adm-th-sort" data-sort="blocks">Blocks ${memSort.col==='blocks'?(memSort.dir>0?'↑':'↓'):''}</th>
                <th>Status</th><th>Actions</th>
              </tr></thead>
              <tbody>
                ${rows.map(m => `
                  <tr>
                    <td><input type="checkbox" data-sel="${m.id}" ${selectedMem.has(m.id)?'checked':''}></td>
                    <td style="color:var(--muted);">${m.id}</td>
                    <td data-open-mem="${m.id}" style="cursor:pointer;"><strong style="color:var(--ink);display:block;">${m.name}</strong><span style="font-size:0.72rem;color:var(--muted);">${m.email}</span></td>
                    <td>${m.campus}</td><td>${m.role}</td><td><strong>${m.blocks}</strong></td>
                    <td><span class="st-pill ${pillCls(m.status)}">${m.status}</span></td>
                    <td>
                      <button class="adm-act-btn" data-open-mem="${m.id}">Inspect</button>
                      <button class="adm-act-btn danger" data-mem-del="${m.id}">Delete</button>
                    </td>
                  </tr>
                `).join('') || '<tr><td colspan="8" style="text-align:center;color:var(--muted);">No matching records.</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (activeTab === 'competitions') {
      body = `
        <div class="adm-panel">
          <div class="adm-toolbar">
            <strong style="font-size:0.92rem;color:var(--ink);">Competitions Registry (${db.competitions.length})</strong>
            <div style="display:flex;gap:8px;">
              <button class="btn btn-outline btn-sm" id="adm-exp-cmp">Export CSV</button>
              <button class="btn btn-primary btn-sm" id="adm-add-cmp">+ New Competition</button>
            </div>
          </div>
          <div class="adm-table-wrap">
            <table class="adm-table">
              <thead><tr><th>ID</th><th>Title</th><th>Category</th><th>Prize</th><th>Registrations</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                ${db.competitions.map(c => `
                  <tr>
                    <td style="color:var(--muted);">${c.id}</td>
                    <td><strong style="color:var(--ink);">${c.title}</strong></td>
                    <td>${c.category}</td><td>${c.prize}</td>
                    <td><strong>${c.registrations}</strong> <button class="adm-act-btn" data-cmp-bump="${c.id}" style="margin-left:6px;padding:1px 6px;">+10</button></td>
                    <td><span class="st-pill ${pillCls(c.status)}">${c.status}</span></td>
                    <td>
                      <button class="adm-act-btn" data-cmp-toggle="${c.id}">${c.status==='Live'?'Pause':'Publish'}</button>
                      <button class="adm-act-btn danger" data-cmp-del="${c.id}">Delete</button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (activeTab === 'certificates') {
      body = `
        <div class="adm-panel">
          <div class="adm-toolbar">
            <div><strong style="font-size:0.92rem;color:var(--ink);">Certificates Registry</strong><div style="font-size:0.74rem;color:var(--muted);">Mint → Preview Printable PDF → Verify live in User Streak Arena &amp; Login Portal</div></div>
            <div style="display:flex;gap:8px;">
              <button class="btn btn-outline btn-sm" id="adm-exp-crt">Export CSV</button>
              <button class="btn btn-primary btn-sm" id="adm-add-crt">+ Mint Certificate</button>
            </div>
          </div>
          <div class="adm-table-wrap">
            <table class="adm-table">
              <thead><tr><th>Certificate ID</th><th>Holder</th><th>Event</th><th>Campus</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                ${db.certificates.map(c => `
                  <tr>
                    <td><strong style="color:var(--ink);">${c.certId}</strong></td>
                    <td>${c.holder}</td><td>${c.event}</td><td>${c.campus}</td>
                    <td><span class="st-pill ${pillCls(c.status)}">${c.status}</span></td>
                    <td>
                      <button class="adm-act-btn" data-crt-prev="${c.certId}">Preview PDF</button>
                      <button class="adm-act-btn" data-crt-toggle="${c.certId}">${c.status==='Verified'?'Revoke':'Restore'}</button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (activeTab === 'inquiries') {
      const stages = ['New', 'Contacted', 'Confirmed'];
      body = `
        <div class="adm-panel">
          <div class="adm-toolbar">
            <div class="adm-sub-pills">
              <button class="adm-spill ${inqMode==='kanban'?'active':''}" data-imode="kanban">Kanban Board</button>
              <button class="adm-spill ${inqMode==='table'?'active':''}" data-imode="table">Table View</button>
            </div>
            <div style="display:flex;gap:8px;">
              <button class="btn btn-outline btn-sm" id="adm-exp-inq">Export CSV</button>
              <button class="btn btn-primary btn-sm" id="adm-add-inq">+ Log Inquiry</button>
            </div>
          </div>
          ${inqMode === 'kanban' ? `
            <div class="kanban-grid">
              ${stages.map(st => {
                const list = db.inquiries.filter(i => i.status === st);
                return `
                  <div class="kanban-col">
                    <div class="kanban-head"><span>${st}</span><span class="st-pill ${pillCls(st)}">${list.length}</span></div>
                    ${list.map(i => `
                      <div class="kanban-card">
                        <strong>${i.org}</strong>
                        <p>${i.type} · ${i.scope}</p>
                        <div style="display:flex;justify-content:space-between;align-items:center;">
                          <span style="font-size:0.74rem;font-weight:600;color:var(--ink);">${i.value}</span>
                          <button class="adm-act-btn" data-inq-next="${i.id}" style="margin:0;">${st==='Confirmed'?'Reopen':'Advance →'}</button>
                        </div>
                      </div>
                    `).join('') || '<div style="font-size:0.76rem;color:var(--muted);padding:12px 4px;">Empty stage</div>'}
                  </div>
                `;
              }).join('')}
            </div>
          ` : `
            <div class="adm-table-wrap">
              <table class="adm-table">
                <thead><tr><th>ID</th><th>Organisation</th><th>Type</th><th>Scope</th><th>Value</th><th>Date</th><th>Status</th><th>Action</th></tr></thead>
                <tbody>
                  ${db.inquiries.map(i => `<tr><td>${i.id}</td><td><strong style="color:var(--ink);">${i.org}</strong></td><td>${i.type}</td><td>${i.scope}</td><td><strong>${i.value}</strong></td><td>${i.date}</td><td><span class="st-pill ${pillCls(i.status)}">${i.status}</span></td><td><button class="adm-act-btn" data-inq-next="${i.id}">Advance</button></td></tr>`).join('')}
                </tbody>
              </table>
            </div>
          `}
        </div>
      `;
    } else if (activeTab === 'database') {
      body = `
        <div class="adm-panel" style="margin-bottom:16px;">
          <strong style="font-size:0.9rem;color:var(--ink);display:block;margin-bottom:8px;">Interactive SQL Query Console</strong>
          <div class="sql-bar">
            <input class="sql-input" id="sql-in" value="${sqlText.replace(/"/g, '&quot;')}">
            <button class="btn btn-primary btn-sm" id="sql-run">Run Query</button>
          </div>
          <div class="sql-chips">
            <button class="sql-chip" data-sql="SELECT * FROM members WHERE status='Active'">Active members</button>
            <button class="sql-chip" data-sql="SELECT certId, holder, status FROM certificates">All certificates</button>
            <button class="sql-chip" data-sql="SELECT org, type, status FROM inquiries">Inquiries pipeline</button>
            <button class="sql-chip" data-sql="SELECT * FROM competitions LIMIT 3">Top 3 contests</button>
          </div>
          <div id="sql-out">
            ${sqlResult ? (sqlResult.error
              ? `<div style="color:var(--rose);font-size:0.8rem;">${sqlResult.error}</div>`
              : `<div class="adm-table-wrap"><table class="adm-table"><thead><tr>${sqlResult.cols.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${sqlResult.rows.map(r=>`<tr>${sqlResult.cols.map(c=>`<td>${String(r[c]??'')}</td>`).join('')}</tr>`).join('') || `<tr><td colspan="${sqlResult.cols.length}">0 rows</td></tr>`}</tbody></table></div>`)
              : '<div style="font-size:0.78rem;color:var(--muted);">Click a preset or run any SELECT statement against your live browser database.</div>'}
          </div>
        </div>
        <div class="adm-split" style="grid-template-columns:220px 1fr;">
          <div class="adm-panel" style="padding:12px;">
            ${Object.keys(db).map(k => `<button class="track-btn ${activeDbKey===k?'active':''}" data-dbk="${k}" style="margin-bottom:4px;justify-content:space-between;padding:8px 11px;"><strong style="font-size:0.8rem;">${k}</strong><span class="badge">${db[k].length}</span></button>`).join('')}
            <hr style="border:none;border-top:1px solid var(--line);margin:10px 0;">
            <button class="btn btn-outline btn-sm" id="adm-backup" style="width:100%;margin-bottom:6px;">Download Backup</button>
            <button class="btn btn-outline btn-sm" id="adm-reset-db" style="width:100%;">Reset Demo DB</button>
          </div>
          <div class="adm-panel">
            <div class="adm-toolbar"><strong style="font-size:0.88rem;color:var(--ink);">Raw JSON: ${activeDbKey}</strong><button class="btn btn-outline btn-sm" id="adm-copy-json">Copy JSON</button></div>
            <div class="adm-json">${JSON.stringify(db[activeDbKey], null, 2).replace(/</g, '&lt;')}</div>
          </div>
        </div>
      `;
    } else if (activeTab === 'settings') {
      body = `
        <div class="adm-panel" style="max-width:740px;">
          <strong style="font-size:0.96rem;color:var(--ink);display:block;margin-bottom:4px;">Workspace &amp; Governance Settings</strong>
          <div style="font-size:0.78rem;color:var(--muted);margin-bottom:14px;">Client-side localStorage usage: <strong>${(dbBytes / 1024).toFixed(2)} KB</strong></div>
          <div class="set-row"><div><strong style="color:var(--ink);font-size:0.86rem;">Maintenance Banner</strong><div style="font-size:0.76rem;color:var(--muted);">Simulate planned maintenance mode warning across console</div></div><button class="switch ${settings.maintenance?'on':''}" data-set="maintenance"></button></div>
          <div class="set-row"><div><strong style="color:var(--ink);font-size:0.86rem;">Auto-Approve Member Signups</strong><div style="font-size:0.76rem;color:var(--muted);">New members join as Active instead of Pending</div></div><button class="switch ${settings.autoApprove?'on':''}" data-set="autoApprove"></button></div>
          <div class="set-row"><div><strong style="color:var(--ink);font-size:0.86rem;">Strict Certificate ID Matching</strong><div style="font-size:0.76rem;color:var(--muted);">Disable name-based lookup to avoid duplicate-name confusion</div></div><button class="switch ${settings.strictCert?'on':''}" data-set="strictCert"></button></div>
          <div class="set-row"><div><strong style="color:var(--ink);font-size:0.86rem;">Export Full Workspace Backup</strong><div style="font-size:0.76rem;color:var(--muted);">Download JSON snapshot of all 5 database tables</div></div><button class="btn btn-outline btn-sm" id="set-dl">Download JSON</button></div>
        </div>
      `;
    }

    root.innerHTML = `
      <div class="adm-shell">
        <div class="adm-head">
          <div>
            <div class="eyebrow" style="margin-bottom:10px;"><span class="dot-live"></span> Operations Console • ${Object.values(db).reduce((s,a)=>s+a.length,0)} live records</div>
            <h1 class="h2" style="font-size:1.95rem;">Workspace <span class="grad-text">Operations</span></h1>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-outline btn-sm" id="adm-hdr-backup">Backup JSON</button>
            <button class="btn btn-outline btn-sm" id="adm-back-user">← User Site</button>
          </div>
        </div>
        ${settings.maintenance ? `<div class="adm-banner" style="background:var(--amber-soft);border-color:rgba(180,83,9,0.25);color:var(--amber);"><strong>Maintenance mode simulation active</strong><span>Toggle off in Settings</span></div>` : ''}
        <div class="adm-tabs">
          <button class="adm-tab ${activeTab==='overview'?'active':''}" data-atab="overview">Overview</button>
          <button class="adm-tab ${activeTab==='members'?'active':''}" data-atab="members">Members (${db.members.length})</button>
          <button class="adm-tab ${activeTab==='competitions'?'active':''}" data-atab="competitions">Competitions (${db.competitions.length})</button>
          <button class="adm-tab ${activeTab==='certificates'?'active':''}" data-atab="certificates">Certificates (${db.certificates.length})</button>
          <button class="adm-tab ${activeTab==='inquiries'?'active':''}" data-atab="inquiries">Inquiries (${db.inquiries.length})</button>
          <button class="adm-tab ${activeTab==='database'?'active':''}" data-atab="database">SQL &amp; DB</button>
          <button class="adm-tab ${activeTab==='settings'?'active':''}" data-atab="settings">Settings</button>
        </div>
        ${body}
      </div>
    `;
    bindEvents();
  }

  function openAdmModal(html) {
    const ov = document.getElementById('modal-ov');
    const card = document.getElementById('modal-card');
    card.classList.add('sm'); card.innerHTML = html; ov.classList.add('open');
    card.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => ov.classList.remove('open')));
  }

  function bindEvents() {
    document.getElementById('adm-back-user')?.addEventListener('click', () => setRole('user'));
    document.getElementById('adm-hdr-backup')?.addEventListener('click', () => { downloadFile('interactup-db-backup.json', JSON.stringify(db, null, 2)); showToast('Backup downloaded'); });
    document.querySelectorAll('.adm-tab').forEach(t => t.addEventListener('click', () => { activeTab = t.dataset.atab; renderAdmin(); }));

    // Chart timeframe & hover tooltips
    document.querySelectorAll('[data-crange]').forEach(b => b.addEventListener('click', () => { chartRange = b.dataset.crange; renderAdmin(); }));
    const tip = document.getElementById('adm-ch-tip');
    document.querySelectorAll('.ch-dot').forEach(dot => {
      dot.addEventListener('mouseenter', e => {
        if (!tip) return;
        const r = dot.closest('.adm-chart-box').getBoundingClientRect();
        tip.style.display = 'block';
        tip.style.left = (e.clientX - r.left - 34) + 'px';
        tip.style.top = (e.clientY - r.top - 48) + 'px';
        tip.innerHTML = `<strong>${dot.dataset.lbl}</strong><br>${Number(dot.dataset.tot).toLocaleString()} total · ${Number(dot.dataset.act).toLocaleString()} active`;
      });
      dot.addEventListener('mouseleave', () => { if (tip) tip.style.display = 'none'; });
    });

    // Log filters
    document.querySelectorAll('[data-lf]').forEach(b => b.addEventListener('click', () => { logFilter = b.dataset.lf; renderAdmin(); }));
    document.getElementById('adm-exp-logs')?.addEventListener('click', () => exportCSV('audit-logs', db.logs));

    // Members
    const ms = document.getElementById('adm-m-search');
    ms?.addEventListener('input', e => { memSearch = e.target.value; renderAdmin(); const n = document.getElementById('adm-m-search'); n?.focus(); n?.setSelectionRange(memSearch.length, memSearch.length); });
    document.querySelectorAll('[data-ms]').forEach(b => b.addEventListener('click', () => { memStatus = b.dataset.ms; renderAdmin(); }));
    document.querySelectorAll('[data-sort]').forEach(th => th.addEventListener('click', () => { const c = th.dataset.sort; memSort = { col: c, dir: memSort.col === c ? -memSort.dir : 1 }; renderAdmin(); }));
    document.querySelectorAll('[data-sel]').forEach(cb => cb.addEventListener('change', () => { cb.checked ? selectedMem.add(cb.dataset.sel) : selectedMem.delete(cb.dataset.sel); renderAdmin(); }));
    document.getElementById('sel-all')?.addEventListener('change', e => { db.members.forEach(m => e.target.checked ? selectedMem.add(m.id) : selectedMem.delete(m.id)); renderAdmin(); });
    document.getElementById('blk-clr')?.addEventListener('click', () => { selectedMem.clear(); renderAdmin(); });
    document.getElementById('blk-act')?.addEventListener('click', () => { db.members.forEach(m => { if (selectedMem.has(m.id)) m.status = 'Active'; }); addLog(`Bulk activated ${selectedMem.size} members`); selectedMem.clear(); renderAdmin(); });
    document.getElementById('blk-sus')?.addEventListener('click', () => { db.members.forEach(m => { if (selectedMem.has(m.id)) m.status = 'Suspended'; }); addLog(`Bulk suspended ${selectedMem.size} members`); selectedMem.clear(); renderAdmin(); });
    document.getElementById('blk-exp')?.addEventListener('click', () => exportCSV('members-selected', db.members.filter(m => selectedMem.has(m.id))));
    document.getElementById('blk-del')?.addEventListener('click', () => { const cnt = selectedMem.size; db.members = db.members.filter(m => !selectedMem.has(m.id)); addLog(`Bulk deleted ${cnt} members`); selectedMem.clear(); renderAdmin(); });
    document.querySelectorAll('[data-open-mem]').forEach(el => el.addEventListener('click', () => { const m = db.members.find(x => x.id === el.dataset.openMem); if (m) openMemberDrawer(m); }));
    document.querySelectorAll('[data-mem-del]').forEach(b => b.addEventListener('click', () => { db.members = db.members.filter(x => x.id !== b.dataset.memDel); addLog(`Deleted member ${b.dataset.memDel}`); renderAdmin(); }));
    document.getElementById('adm-exp-mem')?.addEventListener('click', () => exportCSV('members', db.members));
    document.getElementById('adm-add-mem')?.addEventListener('click', () => {
      openAdmModal(`<h3 class="h3" style="margin-bottom:12px;">Add Member</h3><form id="fm" style="display:flex;flex-direction:column;gap:10px;"><input class="input" id="fmn" required placeholder="Full Name"><input class="input" id="fme" type="email" required placeholder="Email"><input class="input" id="fmc" required placeholder="Campus / Org"><select class="input" id="fmr"><option>Member</option><option>Chapter Lead</option><option>Core Member</option><option>Audit Observer</option></select><div style="display:flex;gap:8px;justify-content:flex-end;"><button type="button" class="btn btn-outline btn-sm" data-close>Cancel</button><button class="btn btn-primary btn-sm" type="submit">Save</button></div></form>`);
      document.getElementById('fm').addEventListener('submit', e => { e.preventDefault(); const id = 'MEM-' + (108 + db.members.length); const name = document.getElementById('fmn').value.trim(); db.members.unshift({ id, name, email: document.getElementById('fme').value.trim(), campus: document.getElementById('fmc').value.trim(), role: document.getElementById('fmr').value, blocks: 0, status: settings.autoApprove ? 'Active' : 'Pending' }); addLog(`Added member ${name} (${id})`); document.getElementById('modal-ov').classList.remove('open'); renderAdmin(); });
    });

    // Competitions
    document.querySelectorAll('[data-cmp-bump]').forEach(b => b.addEventListener('click', () => { const c = db.competitions.find(x => x.id === b.dataset.cmpBump); c.registrations += 10; addLog(`+10 registrations on ${c.title}`); renderAdmin(); }));
    document.querySelectorAll('[data-cmp-toggle]').forEach(b => b.addEventListener('click', () => { const c = db.competitions.find(x => x.id === b.dataset.cmpToggle); c.status = c.status === 'Live' ? 'Paused' : 'Live'; addLog(`Set ${c.title} to ${c.status}`); renderAdmin(); }));
    document.querySelectorAll('[data-cmp-del]').forEach(b => b.addEventListener('click', () => { db.competitions = db.competitions.filter(x => x.id !== b.dataset.cmpDel); addLog(`Deleted competition ${b.dataset.cmpDel}`); renderAdmin(); }));
    document.getElementById('adm-exp-cmp')?.addEventListener('click', () => exportCSV('competitions', db.competitions));
    document.getElementById('adm-add-cmp')?.addEventListener('click', () => {
      openAdmModal(`<h3 class="h3" style="margin-bottom:12px;">New Competition</h3><form id="fc" style="display:flex;flex-direction:column;gap:10px;"><input class="input" id="fct" required placeholder="Title"><input class="input" id="fcc" required placeholder="Category"><input class="input" id="fcp" required placeholder="Prize Pool"><div style="display:flex;gap:8px;justify-content:flex-end;"><button type="button" class="btn btn-outline btn-sm" data-close>Cancel</button><button class="btn btn-primary btn-sm" type="submit">Publish</button></div></form>`);
      document.getElementById('fc').addEventListener('submit', e => { e.preventDefault(); const title = document.getElementById('fct').value.trim(); db.competitions.unshift({ id: 'CMP-0' + (db.competitions.length + 1), title, category: document.getElementById('fcc').value.trim(), prize: document.getElementById('fcp').value.trim(), status: 'Live', registrations: 0, url: 'https://unstop.com/' }); addLog(`Published "${title}"`); document.getElementById('modal-ov').classList.remove('open'); renderAdmin(); });
    });

    // Certificates
    document.querySelectorAll('[data-crt-prev]').forEach(b => b.addEventListener('click', () => { const c = db.certificates.find(x => x.certId === b.dataset.crtPrev); if (c) openCertPreview(c); }));
    document.querySelectorAll('[data-crt-toggle]').forEach(b => b.addEventListener('click', () => { const c = db.certificates.find(x => x.certId === b.dataset.crtToggle); c.status = c.status === 'Verified' ? 'Revoked' : 'Verified'; addLog(`${c.status} ${c.certId}`); renderAdmin(); }));
    document.getElementById('adm-exp-crt')?.addEventListener('click', () => exportCSV('certificates', db.certificates));
    document.getElementById('adm-add-crt')?.addEventListener('click', () => {
      const sug = 'IU-CERT-2026-0' + (200 + db.certificates.length);
      openAdmModal(`<h3 class="h3" style="margin-bottom:10px;">Mint Verified Certificate</h3><form id="fk" style="display:flex;flex-direction:column;gap:10px;"><input class="input" id="fki" required value="${sug}"><input class="input" id="fkh" required placeholder="Holder Name"><input class="input" id="fke" required placeholder="Event Name"><input class="input" id="fkc" required placeholder="Campus / Org"><div style="display:flex;gap:8px;justify-content:flex-end;"><button type="button" class="btn btn-outline btn-sm" data-close>Cancel</button><button class="btn btn-primary btn-sm" type="submit">Mint</button></div></form>`);
      document.getElementById('fk').addEventListener('submit', e => { e.preventDefault(); const certId = document.getElementById('fki').value.trim().toUpperCase(); const holder = document.getElementById('fkh').value.trim(); db.certificates.unshift({ certId, holder, event: document.getElementById('fke').value.trim(), campus: document.getElementById('fkc').value.trim(), blocks: 1, issued: new Date().toISOString().slice(0, 10), status: 'Verified' }); addLog(`Minted ${certId} for ${holder}`); document.getElementById('modal-ov').classList.remove('open'); renderAdmin(); showToast(`Minted ${certId}`); });
    });

    // Inquiries & Kanban
    document.querySelectorAll('[data-imode]').forEach(b => b.addEventListener('click', () => { inqMode = b.dataset.imode; renderAdmin(); }));
    document.querySelectorAll('[data-inq-next]').forEach(b => b.addEventListener('click', () => { const i = db.inquiries.find(x => x.id === b.dataset.inqNext); const ord = ['New', 'Contacted', 'Confirmed']; i.status = ord[(ord.indexOf(i.status) + 1) % ord.length]; addLog(`Moved ${i.org} → ${i.status}`); renderAdmin(); }));
    document.getElementById('adm-exp-inq')?.addEventListener('click', () => exportCSV('inquiries', db.inquiries));
    document.getElementById('adm-add-inq')?.addEventListener('click', () => {
      openAdmModal(`<h3 class="h3" style="margin-bottom:10px;">Log Partnership Inquiry</h3><form id="fi" style="display:flex;flex-direction:column;gap:10px;"><input class="input" id="fio" required placeholder="Organisation / College"><input class="input" id="fit" required placeholder="Type (e.g. Stock Audit, Chapter)"><input class="input" id="fis" required placeholder="Scope"><input class="input" id="fiv" required placeholder="Value / Team Size"><div style="display:flex;gap:8px;justify-content:flex-end;"><button type="button" class="btn btn-outline btn-sm" data-close>Cancel</button><button class="btn btn-primary btn-sm" type="submit">Log</button></div></form>`);
      document.getElementById('fi').addEventListener('submit', e => { e.preventDefault(); window.INTERACTUP_DB.addInquiry(document.getElementById('fio').value.trim(), document.getElementById('fit').value.trim(), document.getElementById('fis').value.trim(), document.getElementById('fiv').value.trim()); document.getElementById('modal-ov').classList.remove('open'); renderAdmin(); });
    });

    // SQL Console & Raw DB
    document.getElementById('sql-run')?.addEventListener('click', () => { sqlText = document.getElementById('sql-in').value; sqlResult = runSQL(sqlText); renderAdmin(); });
    document.querySelectorAll('[data-sql]').forEach(c => c.addEventListener('click', () => { sqlText = c.dataset.sql; sqlResult = runSQL(sqlText); renderAdmin(); }));
    document.querySelectorAll('[data-dbk]').forEach(b => b.addEventListener('click', () => { activeDbKey = b.dataset.dbk; renderAdmin(); }));
    document.getElementById('adm-copy-json')?.addEventListener('click', () => { navigator.clipboard?.writeText(JSON.stringify(db[activeDbKey], null, 2)); showToast('Copied JSON'); });
    document.getElementById('adm-backup')?.addEventListener('click', () => downloadFile('interactup-db-backup.json', JSON.stringify(db, null, 2)));
    document.getElementById('adm-reset-db')?.addEventListener('click', () => { db = JSON.parse(JSON.stringify(SEED_DB)); saveDB(); sqlResult = null; renderAdmin(); showToast('Demo DB reset'); });

    // Settings
    document.querySelectorAll('[data-set]').forEach(sw => sw.addEventListener('click', () => { const k = sw.dataset.set; settings[k] = !settings[k]; saveSettings(); addLog(`Toggled setting ${k}=${settings[k]}`); renderAdmin(); }));
    document.getElementById('set-dl')?.addEventListener('click', () => downloadFile('interactup-db-backup.json', JSON.stringify(db, null, 2)));
  }

  // Upgrade User-side Streak Arena Certificate Verifier to read live from Admin DB
  document.getElementById('cert-btn')?.addEventListener('click', e => {
    const val = document.getElementById('cert-in').value.trim().toUpperCase();
    const hit = window.INTERACTUP_DB.verifyCert(val);
    const out = document.getElementById('cert-out');
    if (hit) {
      e.stopImmediatePropagation();
      out.innerHTML = `<div style="padding:12px;border-radius:10px;background:var(--emerald-soft);border:1px solid var(--emerald);"><strong>✓ Verified Credential</strong><div style="font-size:0.78rem;margin-top:2px;">${hit.holder} • ${hit.campus} • ${hit.event} (${hit.blocks} Blocks)</div></div>`;
    }
  }, true);

  // Honor #admin redirect & session badge
  if (window.location.hash === '#admin') setRole('admin');
  const loginBtn = document.getElementById('btn-login');
  if (loginBtn) {
    const rawSess = localStorage.getItem('interactup_session_v1');
    if (rawSess) {
      try {
        const s = JSON.parse(rawSess);
        loginBtn.innerHTML = `<span style="width:8px;height:8px;border-radius:50%;background:#10b981;flex-shrink:0;"></span><span class="sb-ft-text" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${s.name} · Sign out</span>`;
        loginBtn.addEventListener('click', e => { e.stopImmediatePropagation(); localStorage.removeItem('interactup_session_v1'); setTimeout(() => location.reload(), 200); }, true);
      } catch (_) {}
    } else {
      loginBtn.addEventListener('click', e => { e.stopImmediatePropagation(); window.location.href = 'login.html'; }, true);
    }
  }
})();
