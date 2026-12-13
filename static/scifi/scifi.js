/* Sci-fi layer: Berry-curvature particle field with the cursor as a Weyl point, page
   titles typed out with a blinking cursor (the name on the main homepage), cross-page
   transitions, and a `~` terminal.
   SHARED FILE: identical copies live in
     OkongOyangO.github.io/assets/js/scifi.js        (main site, the source of truth)
     OkongOyangO.Notes/static/scifi/scifi.js
     OkongOyangO.JournalClub/static/scifi/scifi.js
   Edit the main-site copy, then copy it over. Each site configures it through a
   <script type="application/json" id="scifi-data"> block:
     home, name, bio, employer, scholar, github  — terminal + homepage title
     links: [{title, url}]                        — terminal destinations
     homeUrl, homeTitle, prompt                   — terminal details
     selectors: {title, block}                    — page title to type; areas that are not "empty space"
     loveit: true                                 — force the LoveIt theme's dark mode while the layer is on
   The markup is injected if the page does not already contain it. */
(function () {
  const $ = s => document.querySelector(s);
  const root = document.documentElement;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const KEY = 'yj-scifi';
  let cfg = {};
  try { cfg = JSON.parse($('#scifi-data').textContent); } catch (e) {}
  let scifi = root.classList.contains('scifi');
  const SEL = Object.assign({ title: '.page__title', block: '.page__inner-wrap,.masthead,.sidebar,.page__footer' }, cfg.selectors || {});

  if (!$('#scifi-field')) {
    const wrap = document.createElement('div');
    wrap.innerHTML =
      '<canvas id="scifi-field" aria-hidden="true"></canvas>' +
      '<div id="scifi-hud" aria-hidden="true"></div>' +
      '<div id="scifi-legend">χ = <b id="scifi-chi">+1</b><span class="hint"> · cursor is a Weyl point · click empty space or <kbd>C</kbd> to flip</span> · <kbd>~</kbd> terminal</div>' +
      '<div id="scifi-ctl"><button type="button" class="scifi-btn" id="scifi-open-term" aria-label="Open terminal" title="Terminal (~)">&gt;_</button>' +
      '<button type="button" class="scifi-btn" id="scifi-mode" aria-pressed="true" title="Toggle the sci-fi layer"><span class="dot"></span>Sci-Fi</button></div>' +
      '<section id="scifi-term" role="dialog" aria-label="Terminal" aria-hidden="true"><header><span class="scifi-prompt"></span>' +
      '<button type="button" class="scifi-btn" id="scifi-close-term">esc</button></header><div id="scifi-tout" aria-live="polite"></div>' +
      '<form id="scifi-tform" autocomplete="off"><label for="scifi-tin">❯</label><input id="scifi-tin" spellcheck="false" aria-label="Command"></form></section>';
    wrap.querySelector('.scifi-prompt').textContent = cfg.prompt || 'yiyang@cond-mat:~';
    document.body.prepend(wrap.firstChild);
    while (wrap.firstChild) document.body.appendChild(wrap.firstChild);
  }

  /* ---------- Berry-curvature particle field ---------- */
  const cv = $('#scifi-field'), ctx = cv.getContext('2d');
  let W = 0, H = 0, S = 1, N = 0, px, py, age, life;
  let chi = 1, t = 0, running = false, raf = 0;
  try { if (sessionStorage.getItem('yj-chi') === '-1') chi = -1; } catch (e) {}
  const mouse = { x: 0, y: 0, on: false };
  const ripples = [];
  const COL = ['rgba(255,79,123,.55)', 'rgba(57,208,255,.55)', 'rgba(200,214,240,.28)'];

  function spawn(i) { px[i] = Math.random() * W; py[i] = Math.random() * H; age[i] = 0; life[i] = 80 + Math.random() * 240; }
  function resize() {
    const d = Math.min(devicePixelRatio || 1, innerWidth < 700 ? 1.5 : 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    S = Math.min(W, H) / (2 * Math.PI) * 1.15;
    const n = Math.round(Math.min(innerWidth < 700 ? 900 : 2600, Math.max(500, W * H / 650)));
    if (n !== N) {
      N = n; px = new Float32Array(N); py = new Float32Array(N); age = new Float32Array(N); life = new Float32Array(N);
      for (let i = 0; i < N; i++) spawn(i);
    }
    ctx.fillStyle = '#06080f'; ctx.fillRect(0, 0, W, H);
    if (RM && scifi) still();
  }
  /* stream function ψ(kx,ky): velocity = curl ψ, and Ω = −∇²ψ plays the Berry curvature */
  function field(x, y) {
    const a = (x - W / 2) / S, b = (y - H / 2) / S, p = a + .3 * t, q = .5 * a - .2 * t;
    const s1 = Math.sin(p), c1 = Math.cos(p), sb = Math.sin(b), cb = Math.cos(b),
      s2 = Math.sin(q), c2 = Math.cos(q), s7 = Math.sin(.7 * b), c7 = Math.cos(.7 * b);
    return [s1 * cb - .35 * s2 * s7, -(c1 * sb + .25 * c2 * c7), 2 * s1 * sb + .37 * s2 * c7];
  }
  function pole() {
    if (mouse.on) return [mouse.x, mouse.y];
    return [W / 2 + W * .27 * Math.cos(t * 3), H / 2 + H * .2 * Math.sin(t * 3.9)];
  }
  function step() {
    const [mx, my] = pole(), now = performance.now();
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = 'rgba(6,8,15,.13)'; ctx.fillRect(0, 0, W, H);
    const P = [new Path2D(), new Path2D(), new Path2D()];
    for (let r = ripples.length - 1; r >= 0; r--) if (now - ripples[r].t > 1800) ripples.splice(r, 1);
    for (let i = 0; i < N; i++) {
      const x = px[i], y = py[i], f = field(x, y);
      let vx = f[0] * 1.1, vy = f[1] * 1.1;
      const dx = x - mx, dy = y - my, d2 = dx * dx + dy * dy, r2 = d2 + 1600, k = chi * 320 / r2;
      vx += -dy * k - dx * 80 / r2; vy += dx * k - dy * 80 / r2;
      for (const rp of ripples) {
        const ex = x - rp.x, ey = y - rp.y, dd = Math.sqrt(ex * ex + ey * ey) || 1, R = (now - rp.t) * .55, g = Math.abs(dd - R);
        if (g < 26) { const push = 3.2 * (1 - g / 26) * (1 - (now - rp.t) / 1800); vx += ex / dd * push; vy += ey / dd * push; }
      }
      const nx = x + vx, ny = y + vy, b = f[2] > .35 ? 0 : f[2] < -.35 ? 1 : 2;
      P[b].moveTo(x, y); P[b].lineTo(nx, ny);
      px[i] = nx; py[i] = ny; age[i]++;
      if (age[i] > life[i] || nx < -5 || ny < -5 || nx > W + 5 || ny > H + 5 || d2 < 90) spawn(i);
    }
    ctx.globalCompositeOperation = 'lighter'; ctx.lineWidth = 1.15;
    for (let b = 0; b < 3; b++) { ctx.strokeStyle = COL[b]; ctx.stroke(P[b]); }
    ctx.globalCompositeOperation = 'source-over';
    const c = chi > 0 ? '255,79,123' : '57,208,255';
    ctx.strokeStyle = `rgba(${c},.85)`; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(mx, my, 9 + 2 * Math.sin(now / 300), 0, 7); ctx.stroke();
    ctx.fillStyle = `rgba(${c},.9)`; ctx.beginPath(); ctx.arc(mx, my, 2.5, 0, 7); ctx.fill();
    for (const rp of ripples) {
      const R = (now - rp.t) * .55, a = 1 - (now - rp.t) / 1800;
      ctx.strokeStyle = `rgba(${rp.c},${a * .6})`; ctx.beginPath(); ctx.arc(rp.x, rp.y, R, 0, 7); ctx.stroke();
    }
  }
  function frame() { if (!running) return; t += .004; step(); raf = requestAnimationFrame(frame); }
  function start() { if (running || !scifi || RM || document.hidden) return; running = true; frame(); }
  function stop() { running = false; cancelAnimationFrame(raf); }
  function still() { ctx.fillStyle = '#06080f'; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 70; i++) step(); }

  function flip(x, y) {
    chi = -chi;
    const [mx, my] = pole();
    ripples.push({ x: x ?? mx, y: y ?? my, t: performance.now(), c: chi > 0 ? '255,79,123' : '57,208,255' });
    showChi();
    try { sessionStorage.setItem('yj-chi', String(chi)); } catch (e) {}
    if (RM && scifi) still();
    return chi;
  }
  function showChi() {
    $('#scifi-chi').textContent = chi > 0 ? '+1' : '−1';
    root.style.setProperty('--sf-chi', chi > 0 ? 'var(--sf-plus)' : 'var(--sf-minus)');
  }
  showChi();

  /* ---------- cursor read-out ---------- */
  const hud = $('#scifi-hud');
  const BLOCK = SEL.block + ',#scifi-term,#scifi-ctl,#scifi-legend';
  const fmt = v => (v < 0 ? '−' : '+') + Math.abs(v).toFixed(2);
  addEventListener('pointermove', e => {
    if (!scifi) return;
    mouse.x = e.clientX; mouse.y = e.clientY; mouse.on = true;
    if (e.pointerType !== 'mouse') return;
    const f = field(e.clientX, e.clientY);
    hud.textContent = `k = (${fmt((e.clientX - W / 2) / S / Math.PI)}π, ${fmt(-(e.clientY - H / 2) / S / Math.PI)}π)\nΩ = ${fmt(f[2])}   χ = ${chi > 0 ? '+1' : '−1'}`;
    hud.style.left = Math.min(e.clientX + 18, W - 230) + 'px';
    hud.style.top = Math.min(e.clientY + 18, H - 60) + 'px';
    hud.style.opacity = e.target.closest && e.target.closest(BLOCK) ? 0 : 1;
  });
  document.addEventListener('pointerleave', () => { mouse.on = false; hud.style.opacity = 0; });
  addEventListener('blur', () => { mouse.on = false; });
  addEventListener('pointerdown', e => {
    if (!scifi || (e.target.closest && e.target.closest('a,button,input,label,' + BLOCK))) return;
    mouse.x = e.clientX; mouse.y = e.clientY; mouse.on = true;
    flip(e.clientX, e.clientY);
  });

  /* ---------- title typed out, then a blinking cursor ---------- */
  const NAME = cfg.name || 'Yiyang Jiang';
  const h1 = $(SEL.title);
  const original = h1 ? h1.innerHTML : '';
  const originalClass = h1 ? h1.className : '';
  /* the homepage shows the name; every other page types its own title */
  const TITLE = cfg.home ? NAME : (h1 ? h1.textContent.trim().replace(/\s+/g, ' ') : '');
  const CH = Array.from(TITLE); /* code points, so emoji never split mid-typing */
  const GAP = Math.min(110, 1100 / Math.max(CH.length, 1));
  let typed = null, booted = false, bootTimer = 0;
  function glitch() { if (!h1 || !scifi || RM || !booted) return; h1.classList.remove('glitch'); void h1.offsetWidth; h1.classList.add('glitch'); }
  function mountName() {
    if (!h1 || typed) return;
    h1.setAttribute('data-text', TITLE); h1.setAttribute('aria-label', TITLE);
    /* drop theme entrance animations (e.g. LoveIt's animate__*) so they don't fight the typing */
    h1.className = originalClass.split(/\s+/).filter(c => c && !/^animate__/.test(c)).concat('scifi-title').join(' ');
    h1.innerHTML = '<span class="scifi-typed" aria-hidden="true"></span><span class="scifi-cur" aria-hidden="true">_</span>';
    typed = h1.firstChild;
  }
  function unmountName() {
    if (!h1 || !typed) return;
    clearTimeout(bootTimer); typed = null; booted = false;
    h1.innerHTML = original; h1.removeAttribute('aria-label'); h1.removeAttribute('data-text'); h1.className = originalClass;
  }
  function reveal() { clearTimeout(bootTimer); if (typed) typed.textContent = TITLE; booted = true; }
  function typeName(i = 0) {
    if (booted || !typed) return;
    typed.textContent = CH.slice(0, i).join('');
    if (i >= CH.length) { booted = true; bootTimer = setTimeout(glitch, 450); return; }
    bootTimer = setTimeout(() => typeName(i + 1), i === 0 ? 380 : GAP * (.6 + Math.random() * .8) + (CH[i] === ' ' ? GAP : 0));
  }
  if (h1) {
    h1.addEventListener('mouseenter', glitch);
    h1.addEventListener('click', () => { if (scifi && !booted) reveal(); });
  }

  /* ---------- terminal ---------- */
  const term = $('#scifi-term'), out = $('#scifi-tout'), inp = $('#scifi-tin');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const LINKS = {};
  (cfg.links || []).forEach(l => { LINKS[l.title.toLowerCase().replace(/[^a-z0-9]/g, '')] = [l.url, l.title]; });
  const ALIAS = { pubs: 'publications', notes: 'physicsnotes', jc: 'journalclub', main: 'mainsite', home: 'home' };
  LINKS.home = [cfg.homeUrl || '/', cfg.homeTitle || 'Home'];
  if (cfg.scholar) LINKS.scholar = [cfg.scholar, 'Google Scholar'];
  if (cfg.github) LINKS.github = ['https://github.com/' + cfg.github, 'GitHub'];
  const say = (html, cls = 'd') => { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; out.appendChild(d); out.scrollTop = out.scrollHeight; };
  function interests() {
    const h = [...document.querySelectorAll('.page__content h2, .page__content h3')].find(x => /research interests/i.test(x.textContent));
    const ul = h && h.nextElementSibling && h.nextElementSibling.matches('ul') ? h.nextElementSibling : null;
    return ul ? [...ul.children].map(li => '• ' + esc(li.textContent.trim().replace(/\s+/g, ' '))).join('\n') : 'see the homepage';
  }
  const CMDS = {
    help: () => say('commands:\n  whoami        who is this\n  interests     research topics\n  ls            list destinations\n  open &lt;name&gt;   e.g. open pubs, open notes\n  flip          flip the Weyl point chirality χ\n  scifi on|off  toggle the sci-fi layer\n  clear, exit'),
    whoami: () => say(esc(`${NAME} — ${cfg.bio || ''}\n${cfg.employer || ''}`)),
    interests: () => say(interests()),
    ls: () => say(Object.keys(LINKS).map(k => `  ${k.padEnd(14)} ${esc(LINKS[k][1])}`).join('\n') + '\n  (aliases: pubs, notes, jc)'),
    open: a => {
      const L = LINKS[ALIAS[a] || a];
      if (!L) return say(`no such destination: ${esc(a || '')} — try ls`, 'w');
      say(`→ opening <a href="${esc(L[0])}">${esc(L[1])}</a> …`);
      setTimeout(() => { location.href = L[0]; }, 350);
    },
    flip: () => say(`χ → ${flip() > 0 ? '+1' : '−1'}  · Berry flux through the cursor reversed`),
    scifi: a => { if (a !== 'on' && a !== 'off') return say('usage: scifi on|off', 'w'); setMode(a === 'on'); say(`sci-fi layer ${a}`); },
    clear: () => { out.innerHTML = ''; },
    exit: () => closeTerm(),
    sudo: () => say('permission denied: insufficient Berry phase', 'w')
  };
  Object.keys(LINKS).concat(Object.keys(ALIAS)).forEach(k => { if (!CMDS[k]) CMDS[k] = () => CMDS.open(k); });
  const hist = []; let hi = 0;
  function run(line) {
    say('❯ ' + esc(line), 'e');
    const [c, ...args] = line.trim().split(/\s+/);
    if (!c) return;
    (CMDS[c.toLowerCase()] || (() => say(`command not found: ${esc(c)} — type help`, 'w')))(args.join(' ').toLowerCase());
  }
  $('#scifi-tform').addEventListener('submit', e => {
    e.preventDefault(); const v = inp.value;
    if (v.trim()) { hist.push(v); hi = hist.length; }
    inp.value = ''; run(v);
  });
  inp.addEventListener('keydown', e => {
    if (e.key === 'ArrowUp' && hi > 0) { inp.value = hist[--hi]; e.preventDefault(); }
    else if (e.key === 'ArrowDown') { hi = Math.min(hist.length, hi + 1); inp.value = hist[hi] || ''; e.preventDefault(); }
    else if (e.key === 'Tab') {
      e.preventDefault();
      const parts = inp.value.split(' '), last = parts.pop();
      const pool = parts.length ? Object.keys(LINKS).concat(Object.keys(ALIAS), ['on', 'off']) : Object.keys(CMDS);
      const m = pool.find(k => k.startsWith(last)); if (m) inp.value = [...parts, m].join(' ');
    }
  });
  let greeted = false;
  const termBtn = $('#scifi-open-term');
  function openTerm() {
    term.classList.add('open'); term.setAttribute('aria-hidden', 'false');
    if (!greeted) { greeted = true; say('cond-mat shell v0.1 — type <span class="e">help</span>'); }
    setTimeout(() => inp.focus(), 30);
  }
  function closeTerm() { term.classList.remove('open'); term.setAttribute('aria-hidden', 'true'); termBtn.focus(); }
  termBtn.addEventListener('click', () => term.classList.contains('open') ? closeTerm() : openTerm());
  $('#scifi-close-term').addEventListener('click', closeTerm);
  addEventListener('keydown', e => {
    const typing = e.target.closest && e.target.closest('input,textarea,[contenteditable]');
    if (e.key === 'Escape' && term.classList.contains('open')) { closeTerm(); return; }
    if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === '`' || e.key === '~') { e.preventDefault(); openTerm(); }
    else if ((e.key === 'c' || e.key === 'C') && scifi) flip();
    else if (scifi && !booted && e.key === 'Enter') reveal();
  });

  /* ---------- page transitions ----------
     Browsers with cross-document view transitions (Chrome/Edge, Safari 18.2+) use the
     @view-transition rule the head script adds; the CSS animates old/new snapshots.
     Others get a short fade-out before leaving. Both get a scan line on arrival. */
  const VT = 'PageRevealEvent' in window;
  function setVT(on) {
    let st = document.getElementById('scifi-vt');
    if (on && !RM && !st) { st = document.createElement('style'); st.id = 'scifi-vt'; st.textContent = '@view-transition{navigation:auto}'; document.head.appendChild(st); }
    if (!on && st) st.remove();
  }
  function scan() {
    if (!scifi || RM) return;
    const l = document.createElement('div'); l.className = 'scifi-scan'; l.setAttribute('aria-hidden', 'true');
    document.body.appendChild(l); l.addEventListener('animationend', () => l.remove());
  }
  if (!VT) {
    document.addEventListener('click', e => {
      if (!scifi || RM || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest && e.target.closest('a[href]');
      if (!a || a.target === '_blank' || a.hasAttribute('download') || a.origin !== location.origin) return;
      if (a.pathname === location.pathname && a.hash) return;
      if (/\.(pdf|zip|bib|png|jpe?g|gif|svg|txt|tex)$/i.test(a.pathname)) return;
      e.preventDefault();
      root.classList.add('scifi-leave');
      setTimeout(() => { location.href = a.href; }, 220);
    });
  }
  addEventListener('pageshow', e => { root.classList.remove('scifi-leave'); if (e.persisted) scan(); });

  /* ---------- theme sync (LoveIt keeps light/dark on <body theme>) ---------- */
  function syncTheme() {
    if (!cfg.loveit) return;
    const b = document.body;
    if (scifi) {
      b.setAttribute('theme', 'dark');
      if (!b.__scifiTheme) {
        b.__scifiTheme = true;
        new MutationObserver(() => {
          if (root.classList.contains('scifi') && b.getAttribute('theme') !== 'dark') b.setAttribute('theme', 'dark');
        }).observe(b, { attributes: true, attributeFilter: ['theme'] });
      }
    } else if (typeof window.applyTheme === 'function') window.applyTheme();
  }

  /* ---------- mode switch ---------- */
  const modeBtn = $('#scifi-mode');
  function setMode(on, save = true) {
    scifi = on;
    root.classList.toggle('scifi', on);
    modeBtn.setAttribute('aria-pressed', String(on));
    if (save) { try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch (e) {} }
    setVT(on); syncTheme();
    if (on) {
      resize(); mountName();
      if (RM) { still(); reveal(); } else { start(); typeName(); }
    } else { stop(); unmountName(); hud.style.opacity = 0; }
  }
  modeBtn.addEventListener('click', () => setMode(!scifi));
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  addEventListener('resize', () => { if (scifi) resize(); });

  setMode(scifi, false);
  root.classList.add('scifi-ready');
  scan();
})();
