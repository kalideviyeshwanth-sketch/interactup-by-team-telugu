/* =====================================================================
   INTERACTUP — AUTH PORTAL INTERACTIVE ENGINE
   - Interactive dot-matrix acoustic canvas (cursor-reactive)
   - Sign in / Create account / Activate Cert ID modes
   - Live Cert ID verification synced to Admin localStorage DB
   - Password strength meter, Caps Lock detection, show/hide toggle
   - OAuth demo buttons, Forgot password flow, session persistence
   ===================================================================== */

(function () {
  'use strict';

  const SESSION_KEY = 'interactup_session_v1';
  const DB_KEY = 'interactup_studio_db_v1';

  let mode = 'signin';
  let role = 'member';

  const h1 = document.getElementById('auth-h1');
  const sub = document.getElementById('auth-sub');
  const fName = document.getElementById('field-name');
  const fCert = document.getElementById('field-cert');
  const fPass = document.getElementById('field-pass');
  const roleRow = document.getElementById('role-row');
  const oauthBlock = document.getElementById('oauth-block');
  const remRow = document.getElementById('remember-row');
  const submitBtn = document.getElementById('btn-submit');
  const alertEl = document.getElementById('auth-alert');
  const pwInput = document.getElementById('inp-pass');
  const pwMeter = document.getElementById('pw-meter');
  const pwLbl = document.getElementById('pw-lbl');
  const capsWarn = document.getElementById('caps-warn');
  const toastEl = document.getElementById('toast');

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  function showAlert(msg, type = 'err') {
    alertEl.textContent = msg;
    alertEl.className = `alert show ${type}`;
  }
  function clearAlert() { alertEl.className = 'alert'; }

  /* ---------- Theme Toggle ---------- */
  const tBtn = document.getElementById('btn-theme');
  function setTheme(m) {
    document.documentElement.setAttribute('data-theme', m);
    tBtn.textContent = m === 'dark' ? '☀️' : '🌙';
    localStorage.setItem('iumax_theme', m);
  }
  if (localStorage.getItem('iumax_theme') === 'dark') setTheme('dark');
  tBtn.addEventListener('click', () => setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'));

  /* ---------- Mode & Role Switching ---------- */
  function setMode(next) {
    mode = next;
    clearAlert();
    document.querySelectorAll('.seg-tab').forEach(t => t.classList.toggle('active', t.dataset.mode === next));
    const forgotBtn = document.getElementById('btn-forgot');
    if (forgotBtn) forgotBtn.style.display = next === 'signin' ? '' : 'none';
    if (next === 'signin') {
      h1.innerHTML = 'Welcome <em>back</em>';
      sub.textContent = 'Sign in to access your speaking history, Streak Arena blocks, and circles.';
      fName.style.display = 'none'; fCert.style.display = 'none'; fPass.style.display = '';
      roleRow.style.display = 'flex'; oauthBlock.style.display = ''; remRow.style.display = 'flex';
      pwMeter.classList.remove('show');
      submitBtn.textContent = role === 'admin' ? 'Sign in to Admin Console' : 'Sign in';
    } else if (next === 'signup') {
      h1.innerHTML = 'Start your <em>voice</em>';
      sub.textContent = 'Create a free InteractUp account in seconds — no credit card required.';
      fName.style.display = ''; fCert.style.display = 'none'; fPass.style.display = '';
      roleRow.style.display = 'none'; oauthBlock.style.display = ''; remRow.style.display = 'none';
      pwMeter.classList.add('show');
      submitBtn.textContent = 'Create free account';
    } else {
      h1.innerHTML = 'Activate <em>credential</em>';
      sub.textContent = 'Enter a verified Certificate ID from your event or the Admin Console.';
      fName.style.display = 'none'; fCert.style.display = ''; fPass.style.display = '';
      roleRow.style.display = 'none'; oauthBlock.style.display = 'none'; remRow.style.display = 'none';
      pwMeter.classList.add('show');
      submitBtn.textContent = 'Verify & activate account';
    }
  }
  document.querySelectorAll('.seg-tab').forEach(t => t.addEventListener('click', () => setMode(t.dataset.mode)));

  document.querySelectorAll('.role-chip').forEach(c => c.addEventListener('click', () => {
    role = c.dataset.role;
    document.querySelectorAll('.role-chip').forEach(x => x.classList.toggle('active', x === c));
    if (mode === 'signin') submitBtn.textContent = role === 'admin' ? 'Sign in to Admin Console' : 'Sign in';
  }));

  /* ---------- Password Show/Hide, Caps Lock & Strength ---------- */
  document.getElementById('btn-eye').addEventListener('click', () => {
    const isPw = pwInput.type === 'password';
    pwInput.type = isPw ? 'text' : 'password';
    document.getElementById('btn-eye').textContent = isPw ? '🙈' : '👁';
  });

  pwInput.addEventListener('keyup', e => {
    if (e.getModifierState) capsWarn.classList.toggle('show', e.getModifierState('CapsLock'));
  });

  pwInput.addEventListener('input', () => {
    const v = pwInput.value;
    let score = 0;
    if (v.length >= 8) score++;
    if (/[A-Z]/.test(v)) score++;
    if (/[0-9]/.test(v)) score++;
    if (/[^A-Za-z0-9]/.test(v)) score++;
    const cols = ['#e4e4e7', '#be123c', '#d97706', '#0284c7', '#047857'];
    const labels = ['Use 8+ chars, numbers & symbols', 'Weak password', 'Fair — add uppercase or symbols', 'Good password', 'Strong password'];
    for (let i = 1; i <= 4; i++) {
      document.getElementById('pb' + i).style.background = i <= score ? cols[score] : 'var(--line)';
    }
    pwLbl.textContent = labels[score];
  });

  /* ---------- Forgot Password ---------- */
  document.getElementById('btn-forgot').addEventListener('click', () => {
    const email = document.getElementById('inp-email').value.trim();
    if (!email || !email.includes('@')) {
      showAlert('Enter your email address first, then click Forgot password.', 'err');
      document.getElementById('inp-email').focus();
      return;
    }
    showAlert(`Password reset link sent to ${email} (demo mode).`, 'ok');
  });

  /* ---------- Quick Demo Fill Chips ---------- */
  document.getElementById('fill-member').addEventListener('click', () => {
    setMode('signin');
    role = 'member';
    document.querySelectorAll('.role-chip').forEach(x => x.classList.toggle('active', x.dataset.role === 'member'));
    document.getElementById('inp-email').value = 'aarav@srcc.edu';
    pwInput.value = 'InteractUp#2026';
    pwInput.dispatchEvent(new Event('input'));
    submitBtn.textContent = 'Sign in';
    toast('Filled demo member credentials');
  });

  document.getElementById('fill-admin').addEventListener('click', () => {
    setMode('signin');
    role = 'admin';
    document.querySelectorAll('.role-chip').forEach(x => x.classList.toggle('active', x.dataset.role === 'admin'));
    document.getElementById('inp-email').value = 'admin@interactup.in';
    pwInput.value = 'AdminNexus#2026';
    pwInput.dispatchEvent(new Event('input'));
    submitBtn.textContent = 'Sign in to Admin Console';
    toast('Filled demo admin credentials');
  });

  document.getElementById('fill-cert').addEventListener('click', () => {
    setMode('cert');
    document.getElementById('inp-cert').value = 'IU-CERT-2026-0001';
    document.getElementById('inp-email').value = 'aarav@srcc.edu';
    pwInput.value = 'SpeakerPass#2026';
    pwInput.dispatchEvent(new Event('input'));
    toast('Filled verified Certificate ID');
  });

  /* ---------- Session Persistence & Redirect ---------- */
  function completeAuth(session, dest) {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ ...session, at: new Date().toISOString() }));
    submitBtn.disabled = true;
    submitBtn.textContent = 'Entering workspace…';
    showAlert(`Signed in as ${session.name} (${session.role}). Redirecting…`, 'ok');
    setTimeout(() => { window.location.href = dest; }, 650);
  }

  document.querySelectorAll('[data-oauth]').forEach(btn => {
    btn.addEventListener('click', () => {
      const prov = btn.dataset.oauth;
      completeAuth({ name: role === 'admin' ? 'InteractUp Admin' : 'Aarav Mehta', email: `demo@${prov.toLowerCase()}.com`, role }, role === 'admin' ? 'index.html#admin' : 'index.html#home');
    });
  });

  function checkCertInDB(certId) {
    try {
      const raw = JSON.parse(localStorage.getItem(DB_KEY) || 'null');
      if (raw && Array.isArray(raw.certificates)) {
        return raw.certificates.find(c => c.certId.toUpperCase() === certId.toUpperCase() && c.status === 'Verified');
      }
    } catch (_) {}
    if (certId.toUpperCase() === 'IU-CERT-2026-0001') return { holder: 'Aarav Mehta', certId: 'IU-CERT-2026-0001' };
    if (certId.toUpperCase() === 'IU-CERT-2026-0042') return { holder: 'Priya Nair', certId: 'IU-CERT-2026-0042' };
    return null;
  }

  document.getElementById('auth-form').addEventListener('submit', e => {
    e.preventDefault();
    clearAlert();
    const email = document.getElementById('inp-email').value.trim();
    const pass = pwInput.value;

    if (!email || !email.includes('@')) return showAlert('Please enter a valid email address.');
    if (pass.length < 6) return showAlert('Password must be at least 6 characters.');

    if (mode === 'signup') {
      const name = document.getElementById('inp-name').value.trim();
      if (!name) return showAlert('Please enter your full name.');
      return completeAuth({ name, email, role: 'member' }, 'index.html#home');
    }

    if (mode === 'cert') {
      const cid = document.getElementById('inp-cert').value.trim().toUpperCase();
      const hit = checkCertInDB(cid);
      if (!hit) return showAlert(`Certificate "${cid}" was not found or is revoked. Mint one in Admin → Certificates or try IU-CERT-2026-0001.`);
      return completeAuth({ name: hit.holder, email, role: 'member', certId: hit.certId }, 'index.html#streak');
    }

    const display = role === 'admin' ? 'InteractUp Admin' : email.split('@')[0].replace(/[._]/g, ' ');
    completeAuth({ name: display, email, role }, role === 'admin' ? 'index.html#admin' : 'index.html#home');
  });

  /* ---------- Rotating Editorial Quotes ---------- */
  const QUOTES = [
    { t: '“My placement GD nerves vanished after just two impromptu sprints inside InteractUp.”', a: 'AS', n: 'Arjun S.', r: 'MBA Class of 2026 · Delhi Chapter' },
    { t: '“Leading a campus chapter gave me real execution proof that stands out in every interview.”', a: 'RK', n: 'Rhea K.', r: 'Chapter Lead · Bengaluru Hub' },
    { t: '“The only student space that genuinely values mentorship, craft, and zero-ego growth.”', a: 'TM', n: 'Tanvi M.', r: 'National Core Committee' }
  ];
  let qi = 0;
  function setQuote(i) {
    qi = i;
    const q = QUOTES[i];
    document.getElementById('q-text').textContent = q.t;
    document.getElementById('q-av').textContent = q.a;
    document.getElementById('q-name').textContent = q.n;
    document.getElementById('q-role').textContent = q.r;
    document.querySelectorAll('.qbar').forEach((b, idx) => b.classList.toggle('active', idx === i));
  }
  document.querySelectorAll('.qbar').forEach(b => b.addEventListener('click', () => setQuote(Number(b.dataset.qi))));
  setInterval(() => setQuote((qi + 1) % QUOTES.length), 5200);

  /* ---------- Interactive Dot-Matrix Acoustic Canvas ---------- */
  const cv = document.getElementById('auth-canvas');
  if (cv) {
    const ctx = cv.getContext('2d');
    let W = 0, H = 0, mx = -999, my = -999, t = 0;
    const resize = () => { W = cv.width = cv.offsetWidth || 600; H = cv.height = cv.offsetHeight || 800; };
    resize();
    window.addEventListener('resize', resize);
    cv.parentElement.addEventListener('pointermove', e => {
      const r = cv.getBoundingClientRect();
      mx = e.clientX - r.left; my = e.clientY - r.top;
    });
    cv.parentElement.addEventListener('pointerleave', () => { mx = -999; my = -999; });

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      t += 0.018;
      const gap = 30;
      for (let x = gap; x < W; x += gap) {
        for (let y = gap; y < H; y += gap) {
          const dist = Math.hypot(x - mx, y - my);
          const wave = Math.sin(x * 0.012 + t) * Math.cos(y * 0.012 - t * 0.7);
          const boost = dist < 170 ? (1 - dist / 170) : 0;
          const r = 1.05 + Math.max(0, wave) * 0.65 + boost * 2.2;
          const alpha = 0.08 + Math.max(0, wave) * 0.08 + boost * 0.42;
          ctx.fillStyle = boost > 0.25 ? `rgba(165, 180, 252, ${alpha})` : `rgba(255, 255, 255, ${alpha})`;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      requestAnimationFrame(draw);
    };
    draw();
  }
})();
