/* =====================================================================
   INTERACTUP — MAX REMODEL INTERACTIVE ENGINES
   ===================================================================== */

(function () {
  'use strict';

  const COMPETITIONS = [
    { id: 'nexus', badge: 'Flagship Hackathon', prize: '₹50K Pool + ₹50K Bonus', title: 'InteractUp NEXUS National Hackathon', desc: "Multi-round project hackathon: redesign, develop and deploy a functional version of InteractUp's website pushing UI/UX and AI boundaries.", url: 'https://unstop.com/hackathons/interactup-nexus-national-hackathon-interactup-1828645' },
    { id: 'cofounder', badge: 'Entrepreneurship', prize: 'Up to ₹1,00,000 Investment', title: "Be a Co-Founder: Social Experiences Brand", desc: 'Move beyond pitch decks — build business models, operations & customer acquisition strategies to potentially join as a Co-Founder.', url: 'https://unstop.com/competitions/be-a-co-founder-strangers-meet-and-event-hosting-interactup-1825465' },
    { id: 'debate', badge: 'National Debate', prize: 'National Debate Title', title: 'The Great Debate: Delimitation & Representation', desc: 'Explore population-based representation vs. federal fairness through assigned-side arguments, crossfire, and surprise motions.', url: 'https://unstop.com/competitions/the-great-debate-delimitation-and-the-future-of-political-representation-interactup-1839490' },
    { id: 'valuation', badge: 'Finance & Mentorship', prize: 'Free Live Mentorship', title: 'Valuation Vanguard 2026', desc: 'Attend free live mentorship in financial modeling, valuation & equity research, then submit a concise company research report.', url: 'https://unstop.com/competitions/valuation-vanguard-2026-live-mentorship-financial-modelling-and-valuation-from-basics-to-advanced-interactu-1839496' },
    { id: 'impromptu', badge: 'Active Competition', prize: 'Certified Winner Badge', title: 'Impromptu Debates & Stage Presence', desc: 'Get a surprise topic, speak for 2 minutes in a 100% friendly room, and claim your verified winner badge.', url: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0' },
    { id: 'wellness', badge: 'Live Workshop', prize: 'Free Curated Mixer', title: 'Connect Circle Wellness Mixer', desc: 'Share stories, play bonding games, and build authentic friendships supporting your mental wellness.', url: 'https://forms.gle/EJ5njy2RpcLyCZdo7' },
    { id: 'casing', badge: 'Ongoing Challenge', prize: 'Team Leadership Credit', title: 'Collaborative Soft Skills Casing Challenge', desc: 'Solve practical business and social problems in friendly teams of 3 to sharpen active communication.', url: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0' },
    { id: 'impact', badge: 'Brand Showcase', prize: '6,000+ Voices • 45+ Campuses', title: 'National Impact & Achievements Showcase', desc: 'Discover verified scale, landmark milestones, and transformation outcomes across India.', action: 'impact' }
  ];

  const HUBS = [
    { id: 'delhi', name: 'Delhi NCR', x: 176, y: 118, m: '1,650+', ch: '12 Campuses', tr: 'Mystery Audit, Immersion Hub, Corporate Conclaves' },
    { id: 'jaipur', name: 'Jaipur', x: 148, y: 146, m: '420+', ch: '4 Campuses', tr: 'Stock Audits & Campus Activation' },
    { id: 'mumbai', name: 'Mumbai', x: 128, y: 220, m: '980+', ch: '8 Campuses', tr: 'Mystery & Fixed Asset Audits, Valuation Circles' },
    { id: 'pune', name: 'Pune', x: 146, y: 246, m: '610+', ch: '5 Campuses', tr: 'Market Research & Debate Leagues' },
    { id: 'bengaluru', name: 'Bengaluru', x: 180, y: 302, m: '1,120+', ch: '7 Campuses', tr: 'Connect Circle Mixers & Startup Lab' },
    { id: 'hyderabad', name: 'Hyderabad', x: 208, y: 274, m: '490+', ch: '3 Campuses', tr: 'Field Research & Mock Press' },
    { id: 'kolkata', name: 'Kolkata', x: 278, y: 196, m: '540+', ch: '4 Campuses', tr: 'Debate Chapters & Stock Audits' }
  ];

  const LIVE_TRACKS = [
    { i: '🕵️', n: 'Mystery Audit', s: 'Pan-India store & customer experience audits' },
    { i: '🏢', n: 'Fixed Asset Audit', s: 'Physical verification, tagging & reconciliation' },
    { i: '📦', n: 'Stock Audit', s: 'Warehouse & retail SKU-level inventory checks' },
    { i: '📊', n: 'Market & Youth Research', s: 'Primary surveys & Gen-Z insights across India' },
    { i: '📣', n: 'Campus Activation', s: '45+ campus outreach & youth awareness drives' },
    { i: '🤝', n: 'Corporate Competitions', s: 'Turnkey case leagues & pitch battles' }
  ];

  const ECOSYSTEMS = [
    { cat: 'execution', wide: true, tag: 'Audits, Research & Corporate', t: 'Live Projects', d: 'Multi-city industry assignments including stock audits, mystery & fixed asset audits, market research, and corporate collaborations.', img: 'https://interactup.in/assets/initiatives/live-projects.jpg', vid: 'https://interactup.in/assets/initiatives/live-projects.mp4', u: 'https://wa.me/918383848516' },
    { cat: 'soft', tag: 'Mock Interviews & Contests', t: 'Core Student Community', d: 'Mock interviews, speaking contests & peer learning across streams.', img: 'https://interactup.in/assets/initiatives/core-community.jpg', u: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0' },
    { cat: 'hard', tag: 'Networking & Career Moves', t: 'InteractUp Professionals', d: 'Cross-industry meetups sharing referrals, transitions & insights.', img: 'https://interactup.in/assets/initiatives/professionals.jpg', u: 'https://forms.gle/VrsZXdP883nYTSEh6' },
    { cat: 'soft', tag: 'Soft & Interpersonal Skills', t: 'Fluency & Weekend Sessions', d: 'Weekly certified 4-person batches & debates—100% free.', img: 'https://interactup.in/assets/initiatives/fluency.jpg', u: 'https://forms.gle/SZy3e6jAoV2F4b1NA' },
    { cat: 'hard', wide: true, tag: 'Valuations, AI & Strategy', t: 'Mind Nutrients', d: 'Invite-only peer learning teaching financial valuations, latest AI workflows, tools, and practical business strategy.', img: 'https://interactup.in/assets/initiatives/mind-nutrients.jpg', vid: 'https://interactup.in/assets/initiatives/mind-nutrients.mp4', u: 'https://forms.gle/HPDf9FKAobU9k91t7' },
    { cat: 'hard', tag: 'Leaders & Founders', t: 'InspireTalk (Leadership)', d: 'Candid fireside playbooks with industry VPs & founders.', img: 'https://interactup.in/assets/initiatives/inspire-talk.jpg', vid: 'https://interactup.in/assets/initiatives/inspire-talk.mp4', u: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0' },
    { cat: 'soft', tag: 'Stage Acting & Expression', t: 'Theatre Group', d: 'Storytelling & acting collectives building stage presence.', img: 'https://interactup.in/assets/initiatives/theatre-group.jpg', vid: 'https://interactup.in/assets/initiatives/theatre-group.mp4', u: 'https://forms.gle/PW6s6u4vn4RMKpxs8' },
    { cat: 'hard', tag: 'Profile & Audience Growth', t: 'LinkedIn Personal Branding', d: 'Profile optimization, organic reach growth & CV reviews.', img: 'https://interactup.in/assets/initiatives/linkedin-branding.jpg', vid: 'https://interactup.in/assets/initiatives/linkedin-branding.mp4', u: 'https://lnkd.in/dD9iUi76' },
    { cat: 'execution', tag: 'Build & Test New Ideas', t: 'Blueprint Syndicate', d: 'Co-create business models, prototypes & live tests.', img: 'https://interactup.in/assets/initiatives/blueprint-syndicate.jpg', vid: 'https://interactup.in/assets/initiatives/blueprint-syndicate.mp4', u: 'https://forms.gle/HYiU5XBBmQqhFTzx6' },
    { cat: 'execution', tag: 'Funding Expos & Summits', t: 'Start-Up Group', d: 'Connect early startups with funding expos & pitch arenas.', img: 'https://interactup.in/assets/initiatives/startup-group.jpg', vid: 'https://interactup.in/assets/initiatives/startup-group.mp4', u: 'https://forms.gle/HYiU5XBBmQqhFTzx6' },
    { cat: 'wellness', tag: 'Friendships & Wellbeing', t: 'Connect Circle', d: 'Warm peer circles where strangers become real friends.', img: 'https://interactup.in/assets/initiatives/connect-circle.jpg', vid: 'https://interactup.in/assets/initiatives/connect-circle.mp4', u: 'https://forms.gle/EJ5njy2RpcLyCZdo7' },
    { cat: 'wellness', tag: 'Schools & Community Care', t: 'InteractUp Social', d: 'Grassroots drives across schools for civic & education impact.', img: 'https://interactup.in/assets/initiatives/interactup-social.jpg', vid: 'https://interactup.in/assets/initiatives/interactup-social.mp4', u: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0' },
    { cat: 'wellness', tag: 'Global Delegates & Summits', t: 'InteractUp International', d: 'Monthly international conferences across borders.', img: 'https://interactup.in/assets/initiatives/interactup-international.jpg', u: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0' }
  ];

  const BENEFITS = [
    { k: 'Skill & Leadership', t: 'Campus Competitions', d: 'Structured soft-skill & leadership competitions across every academic discipline.' },
    { k: 'Campus R&D', t: 'R&D Integration', d: 'Deploy proven student-support techniques researched by InteractUp.' },
    { k: 'Campus Impact', t: 'Campus Live Projects', d: 'Tailored industry live projects boosting campus visibility & proof of work.' },
    { k: 'Career Pathways', t: 'Campus Internships', d: 'Curated internships aligned to college schedules & specializations.' },
    { k: 'Global Delegates', t: 'International Exposure', d: 'Exclusive seats inside InteractUp International monthly summits.' },
    { k: 'Flagship Cohorts', t: 'Immersion Programs', d: 'Multi-day Delhi Edition experiential learning for partner colleges.' },
    { k: 'Partner Exclusives', t: 'Evolving Benefits', d: 'New national summits & opportunities disclosed directly to official chapters.' }
  ];

  const COMMITTEE = [
    { n: 'Megha', r: 'President', tr: 'Energetic | People-oriented | Cultivated mind', i: 'https://interactup.in/assets/images/committee/megha.png' },
    { n: 'Nayna', r: 'General Secretary', tr: 'Stoic | Optimistic voice | Resolute leader', i: 'https://interactup.in/assets/images/committee/nayna.png' },
    { n: 'Kritika', r: "Founder's Office", tr: 'Smart and Responsible', i: 'https://interactup.in/assets/images/logo.png' },
    { n: 'Farahan', r: 'Core Member', tr: 'Curious Initiator | Vocal Visionary', i: 'https://interactup.in/assets/images/committee/farahan.png' },
    { n: 'Nishita', r: 'Core Member', tr: 'Driven Dreamer | Articulate Organizer', i: 'https://interactup.in/assets/images/committee/nishita.png' },
    { n: 'Indhuja', r: 'Core Member', tr: 'Dynamic Explorer | Tech Catalyst', i: 'https://interactup.in/assets/images/committee/indhuja.png' },
    { n: 'Deven', r: 'Core Member', tr: 'Resourceful Strategist | Collaborator', i: 'https://interactup.in/assets/images/committee/deven.png' },
    { n: 'Sai', r: 'Core Member', tr: 'Meticulous Planner | Operational Anchor', i: 'https://interactup.in/assets/images/committee/sai.png' },
    { n: 'Ananya', r: 'Core Member', tr: 'Eloquent Communicator | Builder', i: 'https://interactup.in/assets/images/committee/ananya.png' },
    { n: 'Somyaditya', r: 'Core Member', tr: 'Proactive Networker | Growth Catalyst', i: 'https://interactup.in/assets/images/committee/somyaditya.png' },
    { n: 'Vedika', r: 'Core Member', tr: 'Empathetic Mentor | Creative Thinker', i: 'https://interactup.in/assets/images/committee/vedika.png' },
    { n: 'Ankur', r: 'Core Member', tr: 'Dedicated Leader | Empowering Peers', i: 'https://interactup.in/assets/images/logo.png' },
    { n: 'Tauheed', r: 'Core Member', tr: 'Active Contributor | Youth Catalyst', i: 'https://interactup.in/assets/images/logo.png' },
    { n: 'Dhruv', r: 'Core Member', tr: 'Strategic Thinker | Initiative Driver', i: 'https://interactup.in/assets/images/logo.png' },
    { n: 'Shreenithi Shanmuganathan', r: 'Core Member', tr: 'New Energy', i: 'https://interactup.in/assets/images/logo.png' },
    { n: 'Nikhil', r: 'Core Member', tr: 'Energetic | Cultivated mind', i: 'https://interactup.in/assets/images/committee/nikhil.png' }
  ];

  const PORTAL = [
    { t: 'InteractUp WhatsApp Official', d: 'Main entry point to communicate & join weekend debates.', u: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0', b: 'Core Entry' },
    { t: 'Connect Circle Registration', d: 'Curated emotional wellness circles of 10–12 peers.', u: 'https://forms.gle/EJ5njy2RpcLyCZdo7', b: 'Wellness' },
    { t: 'Certified Fluency Coaching', d: "Shweta Shukla's weekly 4-person coaching batches.", u: 'https://forms.gle/SZy3e6jAoV2F4b1NA', b: 'Speaking' },
    { t: 'LinkedIn Personal Branding', d: 'Paid lifetime access to accelerate reach & networking.', u: 'https://lnkd.in/dD9iUi76', b: 'Careers' },
    { t: 'Mind Nutrients Peer Network', d: 'Invite-only weekly hard-skills micro-sharing network.', u: 'https://forms.gle/HPDf9FKAobU9k91t7', b: 'AI & Finance' },
    { t: 'Blueprint Syndicate Partners', d: 'Co-create business ideas & co-lead startup projects.', u: 'https://forms.gle/HYiU5XBBmQqhFTzx6', b: 'Startups' },
    { t: 'Weirdo Theatre Collective', d: 'Volunteer for writing, script-reading & acting meetups.', u: 'https://forms.gle/PW6s6u4vn4RMKpxs8', b: 'Theatre' },
    { t: 'Professionals (City Meetups)', d: 'Local working-professional networking meetups.', u: 'https://forms.gle/VrsZXdP883nYTSEh6', b: 'Networking' },
    { t: 'Professionals (Referrals)', d: 'Cross-industry corporate chapters & referrals.', u: 'https://forms.gle/LbWEk6DzjZNLBHP2A', b: 'Corporate' }
  ];

  const DEMO_PLAYERS = [
    { r: 1, n: 'Aarav Mehta', c: 'SRCC, Delhi NCR', b: 7, col: '#6d28d9' },
    { r: 2, n: 'Priya Nair', c: 'NMIMS, Mumbai', b: 5, col: '#059669' },
    { r: 3, n: 'Rohan Kulkarni', c: 'Christ Univ., Bengaluru', b: 4, col: '#0284c7' },
    { r: 4, n: 'Sneha Chatterjee', c: 'Jadavpur, Kolkata', b: 4, col: '#d97706' },
    { r: 5, n: 'Kabir Sharma', c: 'Symbiosis, Pune', b: 2, col: '#e11d48' }
  ];

  /* ---------- Utilities ---------- */
  const toastEl = document.getElementById('toast');
  let tt = null;
  function toast(m) { toastEl.textContent = m; toastEl.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('show'), 2500); }

  const modalOv = document.getElementById('modal-ov');
  const modalCard = document.getElementById('modal-card');
  function openModal(html, sm = false) {
    modalCard.classList.toggle('sm', sm);
    modalCard.innerHTML = html;
    modalOv.classList.add('open');
    modalCard.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => modalOv.classList.remove('open')));
  }
  modalOv.addEventListener('click', e => { if (e.target === modalOv) modalOv.classList.remove('open'); });

  /* ---------- Navigation ---------- */
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('backdrop');
  const viewport = document.getElementById('viewport');

  function switchView(id) {
    if (!document.getElementById('view-' + id)) id = 'home';
    document.querySelectorAll('.view-panel').forEach(v => v.classList.remove('active'));
    document.getElementById('view-' + id).classList.add('active');
    document.querySelectorAll('.nav-item[data-view]').forEach(b => b.classList.toggle('active', b.dataset.view === id));
    sidebar.classList.remove('mob-open'); backdrop.classList.remove('open');
    viewport.scrollTop = 0;
    history.replaceState(null, '', '#' + id);
    if (id === 'streak') setTimeout(drawArena, 40);
    if (id === 'booth') setTimeout(resizeBooth, 40);
  }
  document.querySelectorAll('[data-view]').forEach(el => el.addEventListener('click', () => switchView(el.dataset.view)));
  document.querySelectorAll('[data-scroll]').forEach(el => el.addEventListener('click', () => document.getElementById(el.dataset.scroll)?.scrollIntoView({ behavior: 'smooth' })));

  document.getElementById('btn-sb-toggle').addEventListener('click', () => {
    if (window.innerWidth <= 1060) { sidebar.classList.remove('mob-open'); backdrop.classList.remove('open'); }
    else sidebar.classList.toggle('collapsed');
  });
  document.getElementById('btn-mob-open').addEventListener('click', () => { sidebar.classList.add('mob-open'); backdrop.classList.add('open'); });
  backdrop.addEventListener('click', () => { sidebar.classList.remove('mob-open'); backdrop.classList.remove('open'); });

  /* ---------- Theme Toggle ---------- */
  const tBtn = document.getElementById('btn-theme');
  function setTheme(m) {
    document.documentElement.setAttribute('data-theme', m);
    document.getElementById('t-ico').textContent = m === 'dark' ? '☀️' : '🌙';
    document.getElementById('t-lbl').textContent = m === 'dark' ? 'Daylight Editorial' : 'Midnight Neon';
    localStorage.setItem('iumax_theme', m);
  }
  if (localStorage.getItem('iumax_theme') === 'dark') setTheme('dark');
  tBtn.addEventListener('click', () => setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'));

  /* ---------- Impact Modal ---------- */
  function openImpact() {
    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:start;gap:10px;margin-bottom:16px;">
        <div><span class="eyebrow am" style="margin-bottom:6px;">Institutional Impact Report</span><h2 class="h2">InteractUp National Legacy</h2></div>
        <button class="sb-toggle" data-close style="width:32px;height:32px;">×</button>
      </div>
      <div class="comp-hero-card" style="padding:24px;margin-bottom:18px;">
        <h3 style="font-family:var(--font-display);font-size:1.4rem;">Where nervous talkers become national leaders.</h3>
        <p style="font-size:0.86rem;color:#cbd5e1;">Pan-India ecosystem across 6,000+ members &amp; 45+ campuses — zero transactional bias.</p>
      </div>
      <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin-bottom:18px;">
        <div class="kpi-cell" style="background:var(--bg-alt);padding:12px;border-radius:12px;"><strong>6,000+</strong><span>Members</span></div>
        <div class="kpi-cell" style="background:var(--bg-alt);padding:12px;border-radius:12px;"><strong>120+</strong><span>Showcases</span></div>
        <div class="kpi-cell" style="background:var(--bg-alt);padding:12px;border-radius:12px;"><strong>45+</strong><span>Campuses</span></div>
        <div class="kpi-cell" style="background:var(--bg-alt);padding:12px;border-radius:12px;"><strong>15K+</strong><span>Connections</span></div>
        <div class="kpi-cell" style="background:var(--bg-alt);padding:12px;border-radius:12px;"><strong>98%</strong><span>Fear Drop</span></div>
      </div>
      <div style="display:flex;gap:8px;justify-content:flex-end;">
        <a class="btn btn-primary btn-sm" href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0" target="_blank" rel="noopener">Join WhatsApp ↗</a>
        <a class="btn btn-outline btn-sm" href="https://forms.gle/EJ5njy2RpcLyCZdo7" target="_blank" rel="noopener">Start Chapter ↗</a>
      </div>
    `);
  }
  ['btn-impact', 'btn-mob-impact', 'btn-comp-impact'].forEach(id => document.getElementById(id)?.addEventListener('click', openImpact));

  /* ---------- Team Login & Ctrl+K ---------- */
  document.getElementById('btn-login').addEventListener('click', () => {
    openModal(`<h3 class="h3" style="margin-bottom:12px;">Team Login</h3><form id="lf"><input class="input" type="email" placeholder="member@interactup.in" required style="margin-bottom:10px;"><input class="input" type="password" placeholder="••••••••" required style="margin-bottom:12px;"><button class="btn btn-primary" style="width:100%;">Sign In</button></form>`, true);
    document.getElementById('lf').addEventListener('submit', e => { e.preventDefault(); modalOv.classList.remove('open'); toast('Connect Firebase Auth for live login.'); });
  });

  function openCmd() {
    openModal(`<div style="display:flex;gap:8px;border-bottom:1px solid var(--line);padding-bottom:10px;margin-bottom:10px;"><span>⌘</span><input id="cq" placeholder="Jump to any page, contest, or tool..." style="flex:1;border:none;outline:none;background:transparent;font-size:0.94rem;color:var(--ink);"><button class="kbd" data-close style="cursor:pointer;">ESC</button></div><div id="cl" style="display:flex;flex-direction:column;gap:5px;max-height:300px;overflow-y:auto;"></div>`, true);
    const items = [
      { l: 'Home Lounge', k: 'Page', r: () => switchView('home') },
      { l: 'AI Speaker Booth (Live Mic & Filler Detection)', k: 'AI', r: () => switchView('booth') },
      { l: 'Streak Arena 3D Conquest Map', k: '3D', r: () => switchView('streak') },
      { l: 'University Immersion (New Delhi)', k: 'Page', r: () => switchView('immersion') },
      { l: 'Core Committee (16 Leaders)', k: 'Page', r: () => switchView('committee') },
      { l: 'Circle Matchmaker Quiz', k: 'Tool', r: () => switchView('matchmaker') },
      { l: 'National Impact Report', k: 'Report', r: openImpact },
      { l: 'Toggle Midnight Neon / Daylight', k: 'Theme', r: () => tBtn.click() },
      ...COMPETITIONS.filter(c => c.url).map(c => ({ l: c.title, k: 'Contest', r: () => window.open(c.url, '_blank') }))
    ];
    const render = q => {
      const f = items.filter(i => i.l.toLowerCase().includes(q.toLowerCase()));
      document.getElementById('cl').innerHTML = f.map(i => `<button class="track-btn" data-ci="${items.indexOf(i)}" style="justify-content:space-between;"><strong style="font-size:0.84rem;">${i.l}</strong><span class="badge v">${i.k}</span></button>`).join('');
      document.querySelectorAll('#cl [data-ci]').forEach(b => b.addEventListener('click', () => { modalOv.classList.remove('open'); items[b.dataset.ci].r(); }));
    };
    render(''); const inp = document.getElementById('cq'); inp.focus(); inp.addEventListener('input', e => render(e.target.value));
  }
  document.getElementById('btn-cmd').addEventListener('click', openCmd);
  window.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openCmd(); }
    if (e.key === 'Escape') modalOv.classList.remove('open');
  });

  /* ---------- Hero Stage Card + Mini Live Wave ---------- */
  const stSlides = document.querySelectorAll('.stage-slide'), stDots = document.querySelectorAll('.sdot');
  const stCaps = [
    ['Want to improve public speaking? 🗣', "Crush stage anxiety in Mrs. Shweta Shukla's small-group fluency sessions."],
    ['Do you want to make friends? 🤍', 'Connect with genuine student builders in curated wellness circles.'],
    ['Ready to command the stage? ⚡', 'Step into live debates, mock presses, and global leadership conferences.']
  ];
  let si = 0;
  function setSt(i) {
    stSlides[si].classList.remove('active'); stDots[si].classList.remove('active');
    si = i;
    stSlides[si].classList.add('active'); stDots[si].classList.add('active');
    document.getElementById('st-title').textContent = stCaps[si][0];
    document.getElementById('st-desc').textContent = stCaps[si][1];
  }
  stDots.forEach(d => d.addEventListener('click', () => setSt(Number(d.dataset.si))));
  setInterval(() => setSt((si + 1) % 3), 4600);

  const stageCard = document.getElementById('stage-card');
  stageCard.addEventListener('pointermove', e => {
    const r = stageCard.getBoundingClientRect();
    stageCard.style.transform = `rotateX(${(0.5 - (e.clientY - r.top) / r.height) * 6}deg) rotateY(${((e.clientX - r.left) / r.width - 0.5) * 7}deg)`;
  });
  stageCard.addEventListener('pointerleave', () => stageCard.style.transform = 'none');

  const hmw = document.getElementById('hero-mini-wave');
  if (hmw) {
    const ctx = hmw.getContext('2d'); let ph = 0;
    const go = () => {
      hmw.width = hmw.offsetWidth || 196; hmw.height = 34; ph += 0.1;
      ctx.clearRect(0, 0, hmw.width, 34);
      for (let i = 0; i < 24; i++) {
        const a = 6 + Math.abs(Math.sin(ph + i * 0.45)) * 22;
        ctx.fillStyle = i % 2 ? '#a78bfa' : '#34d399';
        ctx.beginPath(); ctx.roundRect(i * (hmw.width / 24), 17 - a / 2, 4, a, 2); ctx.fill();
      }
      requestAnimationFrame(go);
    };
    go();
  }

  /* ---------- Competitions Deck + Countdown ---------- */
  let saved = JSON.parse(localStorage.getItem('iumax_saved') || '[]');
  let curComp = 0;
  const qEl = document.getElementById('comp-queue');
  function renderCompDeck(idx) {
    curComp = idx;
    const c = COMPETITIONS[idx];
    document.getElementById('cd-badge').textContent = c.badge;
    document.getElementById('cd-prize').textContent = c.prize;
    document.getElementById('cd-title').textContent = c.title;
    document.getElementById('cd-desc').textContent = c.desc;
    const cta = document.getElementById('cd-cta');
    if (c.action === 'impact') { cta.textContent = 'Open Impact Report →'; cta.removeAttribute('href'); cta.onclick = openImpact; }
    else { cta.textContent = 'Apply Now & Register ↗'; cta.href = c.url; cta.onclick = null; }
    document.getElementById('cd-save').textContent = saved.includes(c.id) ? '★ Saved' : '☆ Save';
    qEl.querySelectorAll('.comp-q-item').forEach((b, i) => b.classList.toggle('active', i === idx));
  }
  qEl.innerHTML = COMPETITIONS.map((c, i) => `<button class="comp-q-item ${i === 0 ? 'active' : ''}" data-qi="${i}"><strong>${c.title}</strong><span>${c.prize}</span></button>`).join('');
  qEl.querySelectorAll('.comp-q-item').forEach(b => b.addEventListener('click', () => renderCompDeck(Number(b.dataset.qi))));
  document.getElementById('cd-save').addEventListener('click', () => {
    const id = COMPETITIONS[curComp].id;
    saved = saved.includes(id) ? saved.filter(x => x !== id) : [...saved, id];
    localStorage.setItem('iumax_saved', JSON.stringify(saved));
    toast(saved.includes(id) ? 'Saved to Watchlist ★' : 'Removed from Watchlist');
    renderCompDeck(curComp);
  });
  renderCompDeck(0);

  document.getElementById('btn-all-comps').addEventListener('click', () => {
    openModal(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;"><h2 class="h2">All 8 Competitions</h2><button class="sb-toggle" data-close style="width:32px;height:32px;">×</button></div><div style="display:grid;gap:10px;max-height:65vh;overflow-y:auto;">${COMPETITIONS.map(c => `<div style="border:1px solid var(--line);border-radius:14px;padding:14px;"><span class="badge e" style="margin-bottom:6px;">${c.prize}</span><h4 class="h3">${c.title}</h4><p style="font-size:0.82rem;color:var(--muted);margin:4px 0 8px;">${c.desc}</p>${c.url ? `<a class="btn btn-primary btn-sm" href="${c.url}" target="_blank" rel="noopener">Apply ↗</a>` : ''}</div>`).join('')}</div>`);
  });

  const targetTs = Date.now() + (14 * 86400 + 9 * 3600 + 42 * 60) * 1000;
  setInterval(() => {
    let s = Math.max(0, Math.floor((targetTs - Date.now()) / 1000));
    document.getElementById('t-d').textContent = String(Math.floor(s / 86400)).padStart(2, '0'); s %= 86400;
    document.getElementById('t-h').textContent = String(Math.floor(s / 3600)).padStart(2, '0'); s %= 3600;
    document.getElementById('t-m').textContent = String(Math.floor(s / 60)).padStart(2, '0');
    document.getElementById('t-s').textContent = String(s % 60).padStart(2, '0');
  }, 1000);

  /* ---------- Pan-India SVG Atlas + Live Tracks ---------- */
  const mn = document.getElementById('map-nodes');
  function pickHub(h) {
    mn.querySelectorAll('.mnode').forEach(n => n.classList.toggle('active', n.dataset.id === h.id));
    document.getElementById('hub-pill').textContent = h.name;
    document.getElementById('hub-info').innerHTML = `<strong>${h.name}</strong> • <span style="color:var(--emerald);font-family:var(--font-mono);font-size:0.75rem;">${h.m} • ${h.ch}</span><div style="color:var(--muted);font-size:0.78rem;margin-top:3px;">Active: ${h.tr}</div>`;
  }
  mn.innerHTML = HUBS.map(h => `<g class="mnode ${h.id === 'delhi' ? 'active' : ''}" data-id="${h.id}" transform="translate(${h.x},${h.y})"><circle class="r" r="6"/><circle class="c" r="6"/><text class="mlbl" x="10" y="4">${h.name}</text></g>`).join('');
  mn.querySelectorAll('.mnode').forEach(g => g.addEventListener('click', () => pickHub(HUBS.find(h => h.id === g.dataset.id))));
  pickHub(HUBS[0]);

  const lpt = document.getElementById('lp-tracks');
  lpt.innerHTML = LIVE_TRACKS.map((t, i) => `<button class="track-btn ${i === 0 ? 'active' : ''}"><span style="font-size:1.15rem;">${t.i}</span><span><strong style="display:block;font-size:0.84rem;color:var(--ink);">${t.n}</strong><span style="font-size:0.73rem;color:var(--muted);">${t.s}</span></span></button>`).join('');
  lpt.querySelectorAll('.track-btn').forEach(b => b.addEventListener('click', () => { lpt.querySelectorAll('.track-btn').forEach(x => x.classList.remove('active')); b.classList.add('active'); }));

  document.getElementById('me-cities').addEventListener('input', e => {
    const c = Number(e.target.value), locs = c * 12, obs = Math.max(4, Math.ceil(c * 2.1));
    document.getElementById('me-out').textContent = `${obs} Observers`;
    document.getElementById('me-lbl').textContent = `${c} cities • ~${locs} locations`;
    document.getElementById('me-wa').href = `https://wa.me/918383848516?text=${encodeURIComponent(`Live Project Brief: ${c} cities, ~${locs} locations (${obs} observers)`)}`;
  });

  /* ---------- Ecosystems Bento ---------- */
  const eg = document.getElementById('eco-grid');
  function renderEco(cat = 'all') {
    const list = cat === 'all' ? ECOSYSTEMS : ECOSYSTEMS.filter(e => e.cat === cat);
    eg.innerHTML = list.map(e => `
      <article class="card eco-card ${cat === 'all' && e.wide ? 'wide' : ''}" data-ei="${ECOSYSTEMS.indexOf(e)}">
        <div class="eco-media">${e.vid ? `<video src="${e.vid}" poster="${e.img}" muted loop playsinline preload="none"></video>` : `<img src="${e.img}" alt="${e.t}" loading="lazy">`}<span class="eco-tag">${e.tag}</span></div>
        <div class="eco-body"><h3 class="h3" style="font-size:1rem;">${e.t}</h3><p>${e.d}</p></div>
      </article>
    `).join('');
    eg.querySelectorAll('.eco-card').forEach(c => {
      const v = c.querySelector('video');
      if (v) { c.addEventListener('mouseenter', () => v.play().catch(() => {})); c.addEventListener('mouseleave', () => { v.pause(); v.currentTime = 0; }); }
      c.addEventListener('click', () => {
        const it = ECOSYSTEMS[c.dataset.ei];
        openModal(`<span class="badge v" style="margin-bottom:8px;">${it.tag}</span><h2 class="h2" style="margin-bottom:10px;">${it.t}</h2><img src="${it.img}" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:14px;margin-bottom:14px;"><p style="font-size:0.9rem;color:var(--ink-2);margin-bottom:16px;">${it.d}</p><a class="btn btn-primary" href="${it.u}" target="_blank" rel="noopener">Apply / Open Official Form ↗</a>`, true);
      });
    });
  }
  renderEco();
  document.querySelectorAll('#eco-filters .fpill').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('#eco-filters .fpill').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); renderEco(b.dataset.cat);
  }));

  /* ---------- Campus 7-Benefit Slider ---------- */
  const ct = document.getElementById('cp-track'); let cpi = 0;
  ct.innerHTML = BENEFITS.map((b, i) => `<div class="ben-card ${i === 0 ? 'active' : ''}"><span class="badge a" style="margin-bottom:8px;">${b.k}</span><h4 class="h3" style="font-size:0.98rem;margin-bottom:6px;">${b.t}</h4><p style="font-size:0.8rem;color:var(--muted);">${b.d}</p></div>`).join('');
  function goCp(i) {
    cpi = (i + BENEFITS.length) % BENEFITS.length;
    const cw = ct.children[0].offsetWidth + 14;
    ct.style.transform = `translateX(-${Math.min(cpi * cw, Math.max(0, ct.scrollWidth - ct.parentElement.offsetWidth))}px)`;
    document.getElementById('cp-cnt').textContent = `${cpi + 1} / ${BENEFITS.length}`;
    ct.querySelectorAll('.ben-card').forEach((c, idx) => c.classList.toggle('active', idx === cpi));
  }
  document.getElementById('cp-prev').addEventListener('click', () => goCp(cpi - 1));
  document.getElementById('cp-next').addEventListener('click', () => goCp(cpi + 1));

  /* ---------- Immersion Budget ---------- */
  const updIm = () => {
    const s = Number(document.getElementById('im-s').value), d = Number(document.getElementById('im-d').value);
    document.getElementById('im-sl').textContent = `${s} Students`; document.getElementById('im-dl').textContent = `${d} Days`;
    document.getElementById('im-tot').textContent = '₹' + (s * d * 3000).toLocaleString('en-IN');
    document.getElementById('im-br').textContent = `${s} students × ${d} days × ₹3,000/day`;
  };
  ['im-s', 'im-d'].forEach(id => document.getElementById(id).addEventListener('input', updIm));
  document.getElementById('btn-im-wa').addEventListener('click', () => window.open(`https://api.whatsapp.com/send?phone=918383848516&text=${encodeURIComponent(`Immersion Proposal: ${document.getElementById('im-u').value || 'University'} • ${document.getElementById('im-tot').textContent}`)}`, '_blank'));

  /* ---------- AI Speaker Booth Studio ---------- */
  const PROMPTS = {
    impromptu: ['Should AI replace traditional lectures by 2030?', 'Is hustle culture killing creativity for Gen-Z?'],
    pitch: ['Pitch an app solving campus loneliness in 60 seconds.', 'Convince investors to back a zero-waste hostel café.'],
    interview: ['Why should we pick you over 500 equally qualified peers?', 'Tell us about turning a setback into momentum.']
  };
  const FILLERS = ['um', 'uh', 'like', 'basically', 'actually', 'you know', 'so'];
  let bDur = 30, bCat = 'impromptu', bRun = false, bLeft = 30, bTid = null, bDemo = null, bRaw = '', bRec = null, bAn = null, bStr = null, bPh = 0;
  const bcv = document.getElementById('booth-cv'), bctx = bcv.getContext('2d');
  function resizeBooth() { bcv.width = bcv.offsetWidth || 560; bcv.height = 156; }
  resizeBooth();
  const loopB = () => {
    const w = bcv.width, h = bcv.height; bctx.clearRect(0, 0, w, h); bPh += bRun ? 0.14 : 0.03;
    const bars = 42, st = w / bars; let fd = null;
    if (bAn) { fd = new Uint8Array(bAn.frequencyBinCount); bAn.getByteFrequencyData(fd); }
    for (let i = 0; i < bars; i++) {
      const a = bRun ? (fd ? (fd[i % fd.length] / 255) * h * 0.72 : (0.18 + Math.abs(Math.sin(bPh + i * 0.35)) * 0.56) * h) : (0.06 + Math.abs(Math.sin(bPh + i * 0.25)) * 0.06) * h;
      const g = bctx.createLinearGradient(0, h / 2 - a / 2, 0, h / 2 + a / 2); g.addColorStop(0, '#a78bfa'); g.addColorStop(0.5, '#38bdf8'); g.addColorStop(1, '#34d399');
      bctx.fillStyle = g; bctx.beginPath(); bctx.roundRect(i * st + 2, h / 2 - a / 2, st * 0.55, Math.max(5, a), 3); bctx.fill();
    }
    requestAnimationFrame(loopB);
  };
  loopB();

  const pickP = () => { const a = PROMPTS[bCat]; document.getElementById('b-topic').textContent = a[Math.floor(Math.random() * a.length)]; };
  pickP(); document.getElementById('b-new').addEventListener('click', pickP);
  document.querySelectorAll('#b-durs .fpill').forEach(b => b.addEventListener('click', () => { if (bRun) return; document.querySelectorAll('#b-durs .fpill').forEach(x => x.classList.remove('active')); b.classList.add('active'); bDur = Number(b.dataset.d); document.getElementById('b-time').textContent = bDur + 's'; }));
  document.querySelectorAll('#b-cats .fpill').forEach(b => b.addEventListener('click', () => { document.querySelectorAll('#b-cats .fpill').forEach(x => x.classList.remove('active')); b.classList.add('active'); bCat = b.dataset.tc; pickP(); }));

  function hl(t) { let c = 0, s = t.replace(/</g, '&lt;'); FILLERS.forEach(f => { s = s.replace(new RegExp(`\\b(${f})\\b`, 'gi'), m => { c++; return `<span class="fhit">${m}</span>`; }); }); return { html: s, c }; }
  function renderHist() {
    const h = JSON.parse(localStorage.getItem('iumax_hist') || '[]');
    document.getElementById('b-hist').innerHTML = h.length ? h.slice(0, 4).map(x => `<div style="display:flex;justify-content:space-between;padding:8px 10px;background:var(--bg-alt);border-radius:9px;"><span><strong>${x.c}%</strong> • ${x.w} WPM</span><span style="color:var(--amber);font-family:var(--font-mono);">${x.f} fillers</span></div>`).join('') : '<span style="color:var(--muted);">No runs logged yet.</span>';
  }
  renderHist();

  function stopB() {
    bRun = false; clearInterval(bTid); clearInterval(bDemo);
    if (bRec) { try { bRec.stop(); } catch (_) {} bRec = null; }
    if (bStr) { bStr.getTracks().forEach(t => t.stop()); bStr = null; } bAn = null;
    document.getElementById('b-live').style.display = ''; document.getElementById('b-demo').style.display = ''; document.getElementById('b-stop').style.display = 'none';
    document.getElementById('b-stat').textContent = '● Complete';
    const { html, c } = hl(bRaw || 'Solid delivery! Enable mic for word-level transcript analysis.');
    document.getElementById('b-trans').innerHTML = html;
    const wc = bRaw.trim().split(/\s+/).filter(Boolean).length;
    const wpm = wc ? Math.round(wc / Math.max(0.15, (bDur - bLeft) / 60)) : 128;
    const conf = Math.max(58, Math.min(97, 90 - c * 4));
    document.getElementById('b-conf').textContent = conf + '%'; document.getElementById('b-wpm').textContent = String(wpm);
    document.getElementById('b-fill').textContent = String(c); document.getElementById('b-wc').textContent = String(wc || 29);
    document.getElementById('b-tip').innerHTML = c >= 3 ? `<strong>AI Coach:</strong> Swap ${c} filler hits for 0.8s pauses to sound authoritative.` : '<strong>AI Coach:</strong> Sharp, poised pacing!';
    const h = JSON.parse(localStorage.getItem('iumax_hist') || '[]'); h.unshift({ c: conf, w: wpm, f: c }); localStorage.setItem('iumax_hist', JSON.stringify(h.slice(0, 6))); renderHist();
  }
  function startB(lbl) {
    bRun = true; bLeft = bDur; bRaw = ''; document.getElementById('b-stat').textContent = lbl; document.getElementById('b-time').textContent = bLeft + 's';
    document.getElementById('b-live').style.display = 'none'; document.getElementById('b-demo').style.display = 'none'; document.getElementById('b-stop').style.display = '';
    bTid = setInterval(() => { bLeft--; document.getElementById('b-time').textContent = bLeft + 's'; if (bLeft <= 0) stopB(); }, 1000);
  }
  document.getElementById('b-live').addEventListener('click', async () => {
    try { bStr = await navigator.mediaDevices.getUserMedia({ audio: true }); const ac = new (window.AudioContext || window.webkitAudioContext)(); bAn = ac.createAnalyser(); bAn.fftSize = 128; ac.createMediaStreamSource(bStr).connect(bAn); } catch (_) { toast('Mic unavailable — visual mode'); }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) { bRec = new SR(); bRec.continuous = true; bRec.interimResults = true; bRec.onresult = e => { bRaw = Array.from(e.results).map(r => r[0].transcript).join(' '); document.getElementById('b-trans').innerHTML = hl(bRaw).html; }; try { bRec.start(); } catch (_) {} }
    startB('● Recording Live');
  });
  document.getElementById('b-demo').addEventListener('click', () => {
    const tk = "So basically I believe AI will not replace real mentors because, um, confidence comes from human feedback. Like, when you debate live, you know, your voice levels up fast.".split(' ');
    let i = 0; startB('⚡ Demo Run');
    bDemo = setInterval(() => { if (i >= tk.length) return stopB(); bRaw += (i ? ' ' : '') + tk[i++]; document.getElementById('b-trans').innerHTML = hl(bRaw).html; }, 145);
  });
  document.getElementById('b-stop').addEventListener('click', stopB);

  /* ---------- 3D Streak Arena ---------- */
  const acv = document.getElementById('arena-cv'), actx = acv.getContext('2d');
  let demoOn = true, aAng = 0.72, aZoom = 1, aDrag = false, aLX = 0;
  const proj = (x, y, z, cx, cy) => [cx + (x * Math.cos(aAng) - y * Math.sin(aAng)) * aZoom, cy + ((x * Math.sin(aAng) + y * Math.cos(aAng)) * 0.48 - z) * aZoom];
  function drawArena() {
    acv.width = acv.offsetWidth || 620; acv.height = 390;
    const cx = acv.width / 2, cy = 220, sz = 42, pd = 17; actx.clearRect(0, 0, acv.width, acv.height);
    actx.strokeStyle = 'rgba(56,189,248,0.18)';
    for (let i = -4; i <= 4; i++) {
      let a = proj(i * sz, -4 * sz, 0, cx, cy), b = proj(i * sz, 4 * sz, 0, cx, cy); actx.beginPath(); actx.moveTo(a[0], a[1]); actx.lineTo(b[0], b[1]); actx.stroke();
      a = proj(-4 * sz, i * sz, 0, cx, cy); b = proj(4 * sz, i * sz, 0, cx, cy); actx.beginPath(); actx.moveTo(a[0], a[1]); actx.lineTo(b[0], b[1]); actx.stroke();
    }
    const spiral = [[0,0],[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1],[2,-1],[2,0],[2,1],[2,2],[1,2],[0,2],[-1,2],[-2,2],[-2,1],[-2,0],[-2,-1],[-2,-2],[-1,-2]];
    const blocks = [];
    if (demoOn) { let bi = 0; DEMO_PLAYERS.forEach(p => { for (let k = 0; k < p.b && bi < spiral.length; k++) { const [x, y] = spiral[bi++]; blocks.push({ x, y, h: 18 + (6 - p.r) * 8, c: p.col }); } }); }
    document.getElementById('ar-cnt').textContent = `${blocks.length} blocks minted`;
    blocks.sort((u, v) => (u.x * Math.sin(aAng) + u.y * Math.cos(aAng)) - (v.x * Math.sin(aAng) + v.y * Math.cos(aAng)));
    blocks.forEach(b => {
      const bx = b.x * sz, by = b.y * sz;
      const t = [proj(bx - pd, by - pd, b.h, cx, cy), proj(bx + pd, by - pd, b.h, cx, cy), proj(bx + pd, by + pd, b.h, cx, cy), proj(bx - pd, by + pd, b.h, cx, cy)];
      const bt = [proj(bx - pd, by - pd, 0, cx, cy), proj(bx + pd, by - pd, 0, cx, cy), proj(bx + pd, by + pd, 0, cx, cy), proj(bx - pd, by + pd, 0, cx, cy)];
      const poly = (pts, f) => { actx.beginPath(); pts.forEach((pt, idx) => idx ? actx.lineTo(pt[0], pt[1]) : actx.moveTo(pt[0], pt[1])); actx.closePath(); actx.fillStyle = f; actx.fill(); actx.strokeStyle = 'rgba(255,255,255,0.45)'; actx.stroke(); };
      poly([t[2], t[3], bt[3], bt[2]], b.c + '88'); poly([t[1], t[2], bt[2], bt[1]], b.c + 'bb'); poly(t, b.c);
    });
  }
  acv.addEventListener('mousedown', e => { aDrag = true; aLX = e.clientX; }); window.addEventListener('mouseup', () => aDrag = false);
  window.addEventListener('mousemove', e => { if (aDrag) { aAng += (e.clientX - aLX) * 0.008; aLX = e.clientX; drawArena(); } });
  acv.addEventListener('wheel', e => { e.preventDefault(); aZoom = Math.max(0.65, Math.min(1.5, aZoom - e.deltaY * 0.001)); drawArena(); }, { passive: false });
  document.getElementById('ar-demo').addEventListener('click', e => { demoOn = !demoOn; e.currentTarget.textContent = `⚡ Demo Season: ${demoOn ? 'ON' : 'OFF'}`; drawArena(); renderArL(); });
  document.getElementById('ar-reset').addEventListener('click', () => { aAng = 0.72; aZoom = 1; drawArena(); });
  function renderArL() { document.getElementById('ar-leaders').innerHTML = demoOn ? DEMO_PLAYERS.map(p => `<div style="display:flex;justify-content:space-between;padding:8px 10px;background:var(--bg-alt);border-radius:10px;font-size:0.82rem;"><span><strong>#${p.r} ${p.n}</strong></span><span style="color:var(--violet);font-family:var(--font-mono);font-weight:700;">${p.b} blks</span></div>`).join('') : '<span style="color:var(--muted);">No blocks yet.</span>'; }
  renderArL();
  document.getElementById('cert-btn').addEventListener('click', () => {
    const v = document.getElementById('cert-in').value.trim().toUpperCase();
    document.getElementById('cert-out').innerHTML = (v === 'IU-CERT-2026-0001' || v === 'IU-CERT-2026-0042')
      ? `<div style="padding:12px;border-radius:12px;background:var(--emerald-soft);border:1px solid var(--emerald);"><strong>✓ Verified Credential</strong><div style="font-size:0.78rem;margin-top:2px;">${v === 'IU-CERT-2026-0001' ? 'Aarav Mehta • SRCC • 7 Blocks' : 'Priya Nair • NMIMS • 5 Blocks'}</div></div>`
      : `<span style="color:var(--rose);">Not found. Try IU-CERT-2026-0001.</span>`;
  });

  /* ---------- Matchmaker, Committee, Portal & FAQ ---------- */
  const qData = [
    { q: '1. Current profile?', o: ['Undergraduate Student', 'Postgraduate / MBA', 'Founder / Builder', 'Working Professional'] },
    { q: '2. Primary goal?', o: ['Conquer stage fear', 'Live projects & interviews', 'Startup & co-founder', 'Genuine friendships'] },
    { q: '3. Weekly commitment?', o: ['1–2 hrs', '3–5 hrs', '5+ hrs'] }
  ];
  let qA = [];
  function renderQ(s = 0) {
    const bx = document.getElementById('quiz-box');
    if (s >= qData.length) { bx.innerHTML = `<div style="padding:18px;border-radius:14px;background:var(--violet-soft);margin-bottom:14px;"><strong>Your Circle Match Ready!</strong><p style="font-size:0.84rem;color:var(--ink-2);margin-top:4px;">Recommended based on "${qA[1]}" — jump straight into the Application Portal or AI Speaker Booth.</p></div><a class="btn btn-primary" href="#portal">Open Portal</a> <button class="btn btn-outline" id="qr">Retake</button>`; document.getElementById('qr').addEventListener('click', () => { qA = []; renderQ(0); }); return; }
    bx.innerHTML = `<h3 class="h3" style="margin-bottom:12px;">${qData[s].q}</h3><div style="display:flex;flex-direction:column;gap:8px;">${qData[s].o.map(op => `<button class="track-btn"><strong>${op}</strong></button>`).join('')}</div>`;
    bx.querySelectorAll('.track-btn').forEach(b => b.addEventListener('click', () => { qA[s] = b.textContent; renderQ(s + 1); }));
  }
  renderQ(0);

  function renderCm(q = '') {
    document.getElementById('cm-grid').innerHTML = COMMITTEE.filter(m => (m.n + m.r + m.tr).toLowerCase().includes(q.toLowerCase())).map(m => `<div class="card comm-card"><img src="${m.i}" alt="${m.n}" loading="lazy" onerror="this.src='https://interactup.in/assets/images/logo.png'"><strong style="font-family:var(--font-display);font-size:0.96rem;color:var(--ink);">${m.n}</strong><div><span class="badge v" style="margin:6px 0;">${m.r}</span></div><div style="font-size:0.72rem;color:var(--muted);">${m.tr}</div></div>`).join('');
  }
  renderCm(); document.getElementById('cm-q').addEventListener('input', e => renderCm(e.target.value));

  document.getElementById('portal-grid').innerHTML = PORTAL.map(p => `<div class="card portal-card"><div><span class="badge s" style="margin-bottom:8px;">${p.b}</span><h3 class="h3" style="font-size:0.96rem;margin-bottom:5px;">${p.t}</h3><p style="font-size:0.82rem;color:var(--muted);">${p.d}</p></div><a class="btn btn-outline btn-sm" href="${p.u}" target="_blank" rel="noopener">Open Form ↗</a></div>`).join('');
  document.querySelectorAll('.faq-card').forEach(d => d.addEventListener('toggle', () => { const s = d.querySelector('summary span'); if (s) s.textContent = d.open ? '−' : '+'; }));

  /* ---------- Floating Concierge ---------- */
  const dr = document.getElementById('ai-drawer'), ms = document.getElementById('ai-msgs');
  document.getElementById('ai-fab').addEventListener('click', () => dr.classList.toggle('open'));
  document.getElementById('ai-close').addEventListener('click', () => dr.classList.remove('open'));
  document.getElementById('ai-form').addEventListener('submit', e => {
    e.preventDefault(); const inp = document.getElementById('ai-in'); const v = inp.value.trim(); if (!v) return; inp.value = '';
    ms.innerHTML += `<div style="background:var(--violet);color:#fff;padding:8px 12px;border-radius:12px;align-self:flex-end;">${v.replace(/</g,'&lt;')}</div>`;
    const q = v.toLowerCase(); let r = 'Try Ctrl+K to jump anywhere across InteractUp!';
    if (q.includes('fear') || q.includes('speak')) { r = 'Opening AI Speaker Booth for live filler-word coaching.'; switchView('booth'); }
    else if (q.includes('arena') || q.includes('cert')) { r = 'Opening Streak Arena 3D — try IU-CERT-2026-0001.'; switchView('streak'); }
    else if (q.includes('project') || q.includes('audit')) { r = 'Scrolling to the Pan-India Map & Coverage Estimator!'; switchView('home'); setTimeout(() => document.getElementById('sec-projects').scrollIntoView({ behavior: 'smooth' }), 60); }
    setTimeout(() => { ms.innerHTML += `<div style="background:var(--bg-alt);padding:8px 12px;border-radius:12px;align-self:flex-start;">${r}</div>`; ms.scrollTop = ms.scrollHeight; }, 220);
  });

  /* ---------- Count-up ---------- */
  document.querySelectorAll('[data-count]').forEach(el => {
    const t = Number(el.dataset.count), s = el.dataset.suffix || '', t0 = performance.now();
    const go = now => { const p = Math.min(1, (now - t0) / 950); el.textContent = Math.round(t * (1 - Math.pow(1 - p, 3))).toLocaleString('en-IN') + s; if (p < 1) requestAnimationFrame(go); };
    requestAnimationFrame(go);
  });

  const hh = (window.location.hash || '#home').replace('#', '');
  if (document.getElementById('view-' + hh)) switchView(hh);
})();
