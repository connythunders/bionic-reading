/* Tomtens vikarie – spelmotor.
   Statiskt: inga nätverksanrop, inga namn. Framsteg och rekord sparas bara i webbläsarens localStorage. */
(function () {
  'use strict';

  // ---------- Grunder ----------
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const app = () => $('#app');

  const LJ = window.LJUD || { init() {}, musik() {}, sfx() {}, setMute() {}, isMute() { return true; }, setVolym() {} };
  const ST = window.STORY || {};
  const LANDER = window.LANDER || [];
  const URSPRUNG = window.URSPRUNG || [];
  const SP = window.SPRITES || { palette: {}, sprites: {} };

  const TALARE = {
    gnuttan: ['Gnuttan', 'p_gnuttan'], tomten: ['Tomten', 'p_tomten'], vikarien: ['Du', 'p_vikarien'],
    dunder: ['Dunder', 'p_dunder'], blixten: ['Blixten', 'p_blixten'], berattare: ['', null], pelle: ['Pepparkaks-Pelle', null]
  };
  const EXPRESS = ['australien', 'filippinerna', 'ukraina', 'sverige', 'katalonien', 'mexiko'];
  const UPG = [
    { id: 'turbohavre', ik: '🥣', namn: 'Turbohavre', max: 2, pris: [30, 60], effekt: 'Snabbare styrning och +10 % poäng per nivå' },
    { id: 'magnetbjallra', ik: '🔔', namn: 'Magnetbjällra', max: 2, pris: [25, 50], effekt: 'Drar till sig pepparkakor' },
    { id: 'dubbelsack', ik: '🎒', namn: 'Dubbelsäck', max: 1, pris: [40], effekt: '22 klappar per flygning i stället för 15' },
    { id: 'reflexvast', ik: '🦺', namn: 'Reflexväst', max: 2, pris: [30, 60], effekt: 'Tål en krock per nivå och flygning' },
    { id: 'kompass', ik: '🧭', namn: 'Nordstjärnekompass', max: 1, pris: [35], effekt: 'Pekar ut nästa önskehus och gör skorstenen större' }
  ];

  // ---------- Sprites ----------
  const CACHE = {};
  function sprite(name) {
    if (CACHE[name]) return CACHE[name];
    const def = SP.sprites && SP.sprites[name];
    let frames = [];
    if (def && def.frames && def.frames.length) {
      frames = def.frames.map(rows => {
        const h = rows.length, w = rows[0].length, c = document.createElement('canvas');
        c.width = w; c.height = h; const x = c.getContext('2d');
        rows.forEach((row, y) => { for (let i = 0; i < w; i++) { const ch = row[i]; const col = SP.palette[ch]; if (ch !== '.' && col) { x.fillStyle = col; x.fillRect(i, y, 1, 1); } } });
        return c;
      });
    } else {
      const em = { slade: '🛷', klapp: '🎁', pepparkaka: '🍪', stjarna: '⭐', dronare: '🛸', flygplan: '✈️', uggla: '🦉', moln: '🌩️', skorsten_pil: '🔻' }[name] || '🎅';
      const c = document.createElement('canvas'); const s = name === 'slade' ? 52 : name.startsWith('p_') ? 32 : 16;
      c.width = s; c.height = name === 'slade' ? 22 : s; const x = c.getContext('2d');
      x.font = `${Math.min(c.width, c.height) - 2}px serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(em, c.width / 2, c.height / 2 + 1);
      frames = [c];
    }
    return (CACHE[name] = frames);
  }
  function portrait(canvas, name, frame) {
    const ctx = canvas.getContext('2d'); const fr = name ? sprite(name) : null;
    canvas.width = 32; canvas.height = 32; ctx.imageSmoothingEnabled = false;
    if (!fr) { ctx.fillStyle = '#213673'; ctx.fillRect(0, 0, 32, 32); ctx.font = '20px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('📖', 16, 17); return; }
    const f = fr[(frame || 0) % fr.length]; ctx.drawImage(f, 0, 0, 32, 32);
  }
  function animatePortraits() {
    // blinkning: visar frame 2 en kort stund ibland
    $$('canvas[data-por]').forEach(c => { const fr = sprite(c.dataset.por); if (fr.length > 1 && Math.random() < 0.08) { portrait(c, c.dataset.por, 1); setTimeout(() => portrait(c, c.dataset.por, 0), 160); } });
  }
  setInterval(animatePortraits, 700);
  function porCanvas(name, cls) { return `<canvas class="pix ${cls || ''}" data-por="${esc(name || '')}" width="32" height="32"></canvas>`; }
  function drawPortraits(root) { $$('canvas[data-por]', root || document).forEach(c => portrait(c, c.dataset.por || null, 0)); }

  // ---------- Spara ----------
  const SAVE = 'tv-save';
  let S = null;
  function nytt(lage) {
    const rutt = lage === 'express' ? EXPRESS.slice() : LANDER.map(l => l.id);
    return { v: 1, lage, rutt, steg: 0, fas: 'flyg', pk: 10, stamning: 100, poang: 0, upg: {}, album: albumAlla(), svar: {},
      stats: { traffar: 0, missar: 0, ratt: 0, fel: 0, krockar: 0, pk: 0, basta: 0 } };
  }
  function albumAlla() { try { return JSON.parse(localStorage.getItem('tv-album')) || []; } catch (e) { return []; } }
  function spara() { try { localStorage.setItem(SAVE, JSON.stringify(S)); const a = new Set([...albumAlla(), ...(S.album || [])]); localStorage.setItem('tv-album', JSON.stringify([...a])); } catch (e) { } }
  function ladda() { try { return JSON.parse(localStorage.getItem(SAVE)); } catch (e) { return null; } }
  const land = id => LANDER.find(l => l.id === id);
  const lvl = id => (S.upg[id] || 0);

  function toast(t) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2200); }

  // ---------- Meny ----------
  function meny() {
    LJ.musik('meny');
    const s = ladda();
    const kan = s && s.rutt && s.steg < s.rutt.length && s.fas !== 'klar';
    const best = +localStorage.getItem('tv-best') || 0;
    app().innerHTML = `<div class="screen"><div class="meny">
      <h1 class="logo"><small>ETT JULSPEL</small>${esc(ST.titel || 'Tomtens vikarie')}</h1>
      <canvas class="pix menyhero" id="hero" width="208" height="88"></canvas>
      <p class="undertitel">${esc(ST.undertitel || 'Tomten är sjuk. Julen hänger på dig.')}</p>
      <div class="lagen" role="radiogroup" aria-label="Speltid">
        <button class="lage on" data-lage="hel" role="radio" aria-checked="true"><b>🌍 Hela julnatten</b><small>${LANDER.length} länder · ca 30–35 min</small></button>
        <button class="lage" data-lage="express" role="radio" aria-checked="false"><b>⚡ Expressleverans</b><small>${EXPRESS.length} länder · ca 20 min</small></button>
      </div>
      <div class="menyknappar" style="margin-top:1rem">
        <button class="btn rod stor" id="nyttspel">🎅 Ta jobbet</button>
        ${kan ? `<button class="btn" id="fortsatt">▶ Fortsätt – ${esc((land(s.rutt[s.steg]) || {}).namn || '')} ${s.lage === 'express' ? '(express)' : ''}</button>` : ''}
        <button class="btn liten" id="albumknapp">📒 Julalbumet</button>
      </div>
      ${best ? `<p class="menyfot">🏆 Ditt rekord på den här datorn: ${best} poäng</p>` : ''}
      <details class="larare"><summary>🧑‍🏫 För läraren</summary>${LARARE}</details>
      <p class="menyfot"><a href="../start.html">← Till startsidan</a> · Allt sparas bara i den här webbläsaren.</p>
    </div></div>`;
    let lage = 'hel';
    $$('.lage').forEach(b => b.onclick = () => { lage = b.dataset.lage; $$('.lage').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); }); LJ.sfx('klick'); });
    $('#nyttspel').onclick = () => { if (kan && !confirm('Börja om från början? Din pågående julnatt försvinner.')) return; S = nytt(lage); spara(); LJ.sfx('start'); dialog(ST.intro || [], () => dialog(ST.tutorial || [], () => flyg())); };
    if (kan) $('#fortsatt').onclick = () => { S = s; LJ.sfx('start'); fortsatt(); };
    $('#albumknapp').onclick = () => album(meny);
    // hero: släden
    const hc = $('#hero'), hx = hc.getContext('2d'); hx.imageSmoothingEnabled = false; let f = 0;
    const heroTick = () => { if (!document.body.contains(hc)) return; const fr = sprite('slade'); hx.clearRect(0, 0, 208, 88); hx.drawImage(fr[Math.floor(f / 10) % fr.length], 0, 0 + Math.sin(f / 12) * 3 + 2, 208, 88 * (fr[0].height / fr[0].width) * (208 / 88) > 88 ? 84 : 88 * (fr[0].height / fr[0].width) * (208 / 88)); f++; requestAnimationFrame(heroTick); };
    heroTick();
  }
  function fortsatt() {
    if (S.steg >= S.rutt.length) return finalen();
    if (S.fas === 'land') return landa(); if (S.fas === 'verkstad') return verkstad();
    flyg();
  }

  // ---------- Dialog ----------
  function dialog(lines, done) {
    lines = (lines || []).filter(l => l && l.text);
    if (!lines.length) return done();
    let i = 0;
    app().innerHTML = `<div class="screen dialogscen"><div class="nordpol" aria-hidden="true"><i></i><i></i><i></i><b></b></div><button class="btn liten hoppa" id="hoppa">Hoppa över ⏭</button>
      <div class="dialogruta" id="dr" tabindex="0" role="button" aria-label="Nästa replik">${porCanvas('', 'dpor')}<div><div class="talare" id="tal"></div><div class="repliktext" id="txt" aria-live="polite"></div></div><span class="vidare">Klicka eller tryck mellanslag ▶</span></div></div>`;
    let typing = null, full = '';
    const visa = () => {
      const l = lines[i], t = TALARE[l.vem] || [l.vem, null];
      $('#tal').textContent = t[0] || ''; const c = $('#dr canvas'); c.dataset.por = t[1] || ''; portrait(c, t[1], 0);
      full = l.text; let n = 0; const el = $('#txt'); el.textContent = ''; clearInterval(typing);
      if (l.vem === 'berattare') el.style.fontStyle = 'italic'; else el.style.fontStyle = '';
      typing = setInterval(() => { n += 2; el.textContent = full.slice(0, n); if (n >= full.length) { clearInterval(typing); typing = null; } }, 18);
    };
    const nasta = () => {
      if (typing) { clearInterval(typing); typing = null; $('#txt').textContent = full; return; }
      LJ.sfx('klick'); i++; if (i >= lines.length) { cleanup(); done(); } else visa();
    };
    const key = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); nasta(); } };
    const cleanup = () => { document.removeEventListener('keydown', key); clearInterval(typing); };
    $('#dr').onclick = nasta; document.addEventListener('keydown', key);
    $('#hoppa').onclick = e => { e.stopPropagation(); cleanup(); done(); };
    visa(); $('#dr').focus();
  }

  // ---------- Flygning ----------
  const W = 960, H = 540, GROUND = 470, SL_SCALE = 2.4, SW = 52 * 2.4, SH = 22 * 2.4;
  let F = null, raf = 0;

  function flyg() {
    const L = land(S.rutt[S.steg]); S.fas = 'flyg'; spara();
    const i = LANDER.indexOf(L) >= 0 ? S.rutt.indexOf(L.id) + (S.lage === 'express' ? S.steg : 0) : S.steg; // svårighet
    const diff = S.lage === 'express' ? Math.min(10, S.steg * 2) : S.steg;
    const sack = lvl('dubbelsack') ? 22 : 15;
    app().innerHTML = `<div class="screen flygscen"><div class="canvaswrap" id="cw">
      <canvas id="spel" width="${W}" height="${H}" aria-label="Flygning till ${esc(L.namn)}"></canvas>
      <div class="hud">
        <div class="hudtop">
          <span class="chip stamning">❤️ <span class="bar"><i id="hs"></i></span></span>
          <span class="chip" id="hk">🎁 ${sack}</span>
          <span class="chip" id="hd">🏠 0</span>
          <span class="chip" id="hp">🍪 ${S.pk}</span>
          <span class="chip" id="hpo">⭐ ${S.poang}</span>
          <span class="chip hidden" id="hc"></span>
          <span class="chip hidden" id="hsh"></span>
          <button class="btn liten paus" id="pausknapp" aria-label="Paus">❚❚ Paus</button>
        </div>
        <div class="resa"><span id="hr">Mot ${esc(L.flagga || '')} ${esc(L.namn)}</span><div class="bar"><i id="hrb"></i></div></div>
        <div id="radio"></div>
        <button class="touchknapp" id="tk" aria-label="Släpp klapp">🎁</button>
      </div></div></div>`;
    const cv = $('#spel'), ctx = cv.getContext('2d');
    const fit = () => { const dpr = Math.min(2, window.devicePixelRatio || 1); const r = cv.getBoundingClientRect(); cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr); F && (F.sc = cv.width / W); ctx.imageSmoothingEnabled = false; };
    F = {
      L, env: L.miljo || {}, diff, t: 0, dur: S.lage === 'express' ? 50 : 45, speed: 190 + diff * 9, sc: 1, cv, ctx,
      sl: { x: 170, y: 170, vy: 0, inv: 0 }, houses: [], gifts: [], items: [], obs: [], parts: [], texts: [], warn: [],
      nextX: W + 40, sack, delivered: 0, targets: 0, combo: 0, best: 0, shields: lvl('reflexvast'), star: 0,
      keys: {}, ptr: null, ptrActive: false, paused: false, ending: 0, done: false, legPk: 0, legPo: 0,
      spawnObs: 2.5, spawnItem: 1.2, starAt: rnd(12, 25), stars: Array.from({ length: 90 }, () => [rnd(0, W), rnd(0, GROUND - 120), rnd(.4, 1.6), rnd(0, 6)]),
      snow: (L.miljo || {}).sno ? Array.from({ length: 70 }, () => [rnd(0, W), rnd(0, H), rnd(.8, 2.2), rnd(20, 60)]) : [],
      bg: [], radioCd: 3, lastRadio: '', aur: rnd(0, 6), houseN: 0
    };
    // bakgrundssilhuetter
    for (let x = 0; x < W * 3; x += rnd(60, 140)) F.bg.push({ x, h: rnd(40, 120), w: rnd(60, 160) });
    fit(); window.addEventListener('resize', fit); F.cleanup = () => window.removeEventListener('resize', fit);
    while (F.nextX < W + 400) spawnHouse(true);
    bindInput();
    if (matchMedia('(pointer: coarse)').matches) $('#cw').classList.add('touch');
    LJ.musik('flyg');
    radio('start');
    if (S.steg === 0) visaOverlay(`<h2>${esc(L.flagga || '')} Första leveransen: ${esc(L.namn)}</h2>
      <div class="styrning"><div><b>Styr</b>↑ ↓ / W S, musen eller dra med fingret</div><div><b>Släpp klapp</b>Mellanslag, klick eller 🎁-knappen</div><div><b>Önskehus</b>Sikta på skorstenar med en ✨ ovanför</div><div><b>Undvik</b>Drönare, flygplan, ugglor och stormmoln</div></div>
      <button class="btn rod stor" id="ok">Kör! 🦌</button>`, () => {});
    let last = performance.now();
    cancelAnimationFrame(raf);
    const loop = now => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (!F || F.done) return;
      if (!F.paused) update(dt);
      render();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
  }

  function visaOverlay(html, onOk) {
    F.paused = true;
    const o = document.createElement('div'); o.className = 'overlay'; o.innerHTML = html; $('#cw').appendChild(o);
    const b = $('#ok', o); if (b) { b.focus(); b.onclick = () => { o.remove(); F.paused = false; LJ.sfx('klick'); onOk && onOk(); }; }
    return o;
  }
  function paus() {
    if (!F || F.done || F.paused) return;
    const o = visaOverlay(`<h2>⏸ Paus</h2><p>Renarna passar på att äta lite lav.</p>
      <button class="btn rod stor" id="ok">Fortsätt</button>
      <button class="btn liten" id="ljud">${LJ.isMute() ? '🔇 Ljud av' : '🔊 Ljud på'}</button>
      <button class="btn liten" id="tillmeny">Till menyn (sparas)</button>`);
    $('#ljud', o).onclick = () => { LJ.setMute(!LJ.isMute()); $('#ljud', o).textContent = LJ.isMute() ? '🔇 Ljud av' : '🔊 Ljud på'; ljudTxt(); };
    $('#tillmeny', o).onclick = () => { stopFlight(); meny(); };
  }
  function stopFlight() { if (!F) return; F.done = true; cancelAnimationFrame(raf); F.cleanup && F.cleanup(); unbindInput(); }

  // Input
  let inputBound = null;
  function bindInput() {
    const cv = F.cv;
    const kd = e => {
      if (!F) return;
      const k = e.key.toLowerCase();
      if (F.paused) { const ok = $('.overlay #ok'); if (ok && [' ', 'enter', 'p', 'escape'].includes(k)) { e.preventDefault(); if (k !== 'enter' || document.activeElement !== ok) ok.click(); } return; }
      if (['arrowup', 'arrowdown', 'w', 's', ' '].includes(k)) e.preventDefault();
      if (k === 'p' || k === 'escape') return paus();
      if (k === ' ' || k === 'enter') { if (!e.repeat) drop(); return; }
      F.keys[k] = true; F.ptrActive = false;
    };
    const ku = e => { if (F) F.keys[e.key.toLowerCase()] = false; };
    const toY = e => { const r = cv.getBoundingClientRect(); return (e.clientY - r.top) / r.height * H; };
    let down = null;
    const pm = e => { if (!F) return; if (e.pointerType === 'mouse' || down) { F.ptr = toY(e); F.ptrActive = true; } if (down && Math.abs(e.clientY - down.y) > 12) down.moved = true; };
    const pd = e => {
      if (!F || F.paused) return;
      if (e.pointerType === 'mouse') { F.ptr = toY(e); F.ptrActive = true; drop(); return; }
      document.querySelector('.canvaswrap').classList.add('touch');
      down = { y: e.clientY, t: performance.now(), moved: false }; F.ptr = toY(e); F.ptrActive = true; cv.setPointerCapture && cv.setPointerCapture(e.pointerId);
    };
    const pu = e => { if (down && !down.moved && performance.now() - down.t < 250) drop(); down = null; };
    const vis = () => { if (document.hidden) paus(); };
    document.addEventListener('keydown', kd); document.addEventListener('keyup', ku);
    cv.addEventListener('pointermove', pm); cv.addEventListener('pointerdown', pd); cv.addEventListener('pointerup', pu);
    document.addEventListener('visibilitychange', vis);
    $('#tk').addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); drop(); });
    $('#pausknapp').onclick = paus;
    inputBound = () => { document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); document.removeEventListener('visibilitychange', vis); };
  }
  function unbindInput() { if (inputBound) inputBound(); inputBound = null; }

  function spawnHouse(initial) {
    const e = F.env, w = rnd(80, 150) | 0, h = rnd(60, 150) | 0;
    const church = (e.extra || []).includes('kyrktorn') && F.houseN % 7 === 5;
    const target = !church && !initial ? Math.random() < 0.27 : (!church && Math.random() < 0.3 && F.nextX > W - 50);
    const hs = {
      x: F.nextX, w, h: church ? 150 : h, church,
      wall: pick(e.vaggar || ['#7a3b2e', '#3e5c76', '#6b4e71']), roof: pick(e.takfarger || ['#2b2d42', '#5c2a2a']),
      chimX: (rnd(.2, .7) * w) | 0, target, delivered: false, win: Array.from({ length: 12 }, () => Math.random() < .55)
    };
    if (target) F.targets++;
    F.houses.push(hs); F.houseN++;
    F.nextX += w + rnd(26, 90);
  }
  const roofH = hs => hs.church ? 70 : ({ platt: 6, kupol: 26, pagod: 30, sadel: 30 }[F.env.tak] || 30);
  const chim = hs => { const top = GROUND - hs.h - roofH(hs) * 0.45 - 24; return { x: hs.x + hs.chimX, y: top, w: 16, h: 24 }; };

  function drop() {
    if (!F || F.paused || F.ending) return;
    if (F.sack <= 0) { if (!F.texts.some(t => t.t === 'Säcken är tom!')) { LJ.sfx('fel'); floatText(F.sl.x + 60, F.sl.y, 'Säcken är tom!', '#ff8a8a'); } return; }
    F.sack--; LJ.sfx('klapp');
    F.gifts.push({ x: F.sl.x + 40, y: F.sl.y + 34, vx: -F.speed * 0.1, vy: 40, f: Math.floor(Math.random() * 3) });
  }
  function floatText(x, y, t, c) { F.texts.push({ x, y, t, c: c || '#fff', life: 1.2 }); }
  function burst(x, y, cols, n) { for (let i = 0; i < (n || 14); i++) F.parts.push({ x, y, vx: rnd(-120, 120), vy: rnd(-200, 20), life: rnd(.5, 1), c: pick(cols) }); }

  function radio(kat) {
    const lista = (ST.radio && ST.radio[kat]) || [];
    if (!lista.length || !F) return;
    let l = pick(lista); if (l.text === F.lastRadio && lista.length > 1) l = pick(lista);
    F.lastRadio = l.text; F.radioCd = 7;
    const t = TALARE[l.vem] || TALARE.gnuttan;
    const box = $('#radio'); if (!box) return;
    box.innerHTML = `<div class="radio">${porCanvas(t[1])}<div><b>📻 ${esc(t[0] || 'Radio')}</b><span>${esc(l.text)}</span></div></div>`;
    drawPortraits(box);
    clearTimeout(F.radioTimer); F.radioTimer = setTimeout(() => { if (box) box.innerHTML = ''; }, 3600);
  }

  function update(dt) {
    const f = F, sl = f.sl;
    f.t += dt; f.radioCd -= dt;
    const sp = f.speed * (f.ending ? 1.3 : 1);
    // styrning
    const vmax = 280 * (1 + 0.25 * lvl('turbohavre'));
    let target = 0;
    if (f.keys['arrowup'] || f.keys['w']) target = -vmax;
    else if (f.keys['arrowdown'] || f.keys['s']) target = vmax;
    else if (f.ptrActive && f.ptr != null) { const d = f.ptr - (sl.y + SH / 2); target = clamp(d * 6, -vmax, vmax); }
    sl.vy += (target - sl.vy) * Math.min(1, dt * 10);
    sl.y = clamp(sl.y + sl.vy * dt, 28, 244);
    if (f.ending) sl.x += 260 * dt;
    sl.inv = Math.max(0, sl.inv - dt); f.star = Math.max(0, f.star - dt);

    // hus
    f.houses.forEach(h => h.x -= sp * dt);
    f.nextX -= sp * dt;
    f.houses = f.houses.filter(h => h.x + h.w > -60);
    if (f.t < f.dur) while (f.nextX < W + 300) spawnHouse(false);
    f.bg.forEach(b => b.x -= sp * 0.25 * dt);
    f.bg.forEach(b => { if (b.x + b.w < -20) b.x += W * 3; });

    // klappar
    f.gifts.forEach(g => {
      const py = g.y; g.vy += 760 * dt; g.x += g.vx * dt; g.y += g.vy * dt;
      for (const h of f.houses) {
        const c = chim(h), pad = h.target && lvl('kompass') ? 14 : 8;
        if (g.x > c.x - pad && g.x < c.x + c.w + pad && py <= c.y && g.y >= c.y) {
          g.dead = true;
          if (h.target && !h.delivered) {
            h.delivered = true; f.delivered++; f.combo++; f.best = Math.max(f.best, f.combo);
            const mult = (1 + 0.1 * lvl('turbohavre')) * (f.star ? 2 : 1);
            const pts = Math.round((20 + 5 * Math.min(f.combo, 6)) * mult);
            f.legPo += pts; S.poang += pts; S.pk += 1; f.legPk += 1; S.stamning = Math.min(100, S.stamning + 3);
            S.stats.traffar++; LJ.sfx('traff'); burst(c.x + 8, c.y, ['#ffcc4d', '#fff', '#e63946', '#2fbf71'], 20);
            floatText(c.x, c.y - 10, `+${pts}${f.combo > 2 ? ` ×${f.combo}` : ''}`, '#ffcc4d');
            if (f.combo === 4 || f.combo === 8) { radio('traffserie'); f.shake = .12; floatText(W / 2, 140, f.combo === 8 ? '🔥 OSTOPPBAR! ×8' : '🔥 TRÄFFSERIE ×4', '#ffcc4d'); }
          } else {
            f.combo = 0; S.stats.missar++; LJ.sfx('miss'); floatText(c.x, c.y - 10, h.delivered ? 'Redan levererat' : 'Inget önskehus', '#aab6d6'); burst(c.x + 8, c.y, ['#c9a', '#fff'], 8);
          }
          break;
        }
        if (!g.dead && g.x > h.x && g.x < h.x + h.w && g.y > GROUND - h.h - roofH(h) * 0.5) { g.dead = true; f.combo = 0; S.stats.missar++; LJ.sfx('miss'); burst(g.x, g.y, ['#e63946', '#fff', '#2fbf71'], 10); floatText(g.x, g.y - 14, 'Miss', '#ff8a8a'); }
      }
      if (g.y > GROUND) { g.dead = true; f.combo = 0; S.stats.missar++; LJ.sfx('miss'); burst(g.x, GROUND, ['#fff', '#e63946'], 8); }
    });
    f.gifts = f.gifts.filter(g => !g.dead && g.x > -20);

    // spawna föremål och hinder
    if (f.t < f.dur - 2) {
      f.spawnItem -= dt;
      if (f.spawnItem <= 0) {
        f.spawnItem = rnd(1.4, 2.6);
        const y0 = rnd(50, 230), n = 3 + (Math.random() * 4 | 0), arc = Math.random() < .5;
        for (let k = 0; k < n; k++) f.items.push({ type: 'pk', x: W + 20 + k * 34, y: y0 + (arc ? -Math.sin(k / (n - 1 || 1) * Math.PI) * 40 : 0), r: 11 });
      }
      if (f.t > f.starAt && !f.starGiven) { f.starGiven = true; f.items.push({ type: 'star', x: W + 20, y: rnd(60, 220), r: 13 }); }
      f.spawnObs -= dt;
      if (f.spawnObs <= 0 && f.t > 2.5) {
        f.spawnObs = Math.max(0.9, 3.0 - f.diff * 0.2) * rnd(.7, 1.3);
        const kinds = ['uggla']; if (f.diff >= 1) kinds.push('dronare', 'dronare'); if (f.diff >= 3) kinds.push('flygplan'); if (f.diff >= 2) kinds.push('moln'); if (f.diff >= 6) kinds.push('dronare', 'moln');
        const k = pick(kinds);
        if (k === 'flygplan') { const y = rnd(36, 170); f.warn.push({ y, t: 1.1 }); LJ.sfx('varning'); setTimeout(() => F && !F.done && F.obs.push({ k, x: W + 40, y, vx: -(sp * 1.8 + 120), w: 88, h: 31 }), 1100); }
        else if (k === 'moln') f.obs.push({ k, x: W + 40, y: rnd(30, 210), vx: -(sp * .55), w: 92, h: 43 });
        else if (k === 'dronare') f.obs.push({ k, x: W + 30, y0: rnd(40, 240), y: 0, vx: -(sp * .8 + 40), w: 47, h: 26, ph: rnd(0, 6) });
        else f.obs.push({ k, x: W + 30, y0: rnd(40, 240), y: 0, vx: -(sp * .7 + 20), w: 37, h: 32, ph: rnd(0, 6) });
      }
    }
    // föremål
    const mag = [0, 110, 180][lvl('magnetbjallra')];
    const scx = sl.x + SW / 2, scy = sl.y + SH / 2;
    f.items.forEach(it => {
      it.x -= sp * dt;
      if (mag && it.type === 'pk') { const dx = scx - it.x, dy = scy - it.y, d = Math.hypot(dx, dy); if (d < mag) { it.x += dx / d * 420 * dt; it.y += dy / d * 420 * dt; } }
      if (Math.abs(it.x - scx) < SW / 2 + it.r - 6 && Math.abs(it.y - scy) < SH / 2 + it.r - 2) {
        it.dead = true;
        if (it.type === 'pk') { S.pk++; f.legPk++; S.stats.pk++; S.poang += 5; f.legPo += 5; LJ.sfx('mynt'); burst(it.x, it.y, ['#d68a3a', '#ffcc4d'], 5); }
        else { f.star = 7; sl.inv = 0; LJ.sfx('powerup'); floatText(it.x, it.y - 20, 'STJÄRNGLANS! Dubbla poäng', '#ffcc4d'); burst(it.x, it.y, ['#ffcc4d', '#fff'], 24); }
      }
    });
    f.items = f.items.filter(it => !it.dead && it.x > -30);
    // hinder
    f.obs.forEach(o => {
      o.x += o.vx * dt;
      if (o.k === 'dronare') o.y = o.y0 + Math.sin(f.t * 3 + o.ph) * 28;
      if (o.k === 'uggla') o.y = o.y0 + Math.sin(f.t * 2 + o.ph) * 40;
      const hit = sl.x + 22 < o.x + o.w - 6 && sl.x + SW - 12 > o.x + 6 && sl.y + 10 < o.y + o.h - 4 && sl.y + SH - 4 > o.y + 4;
      if (hit && !o.dead) {
        if (f.star) { o.dead = true; S.poang += 50; f.legPo += 50; burst(o.x + o.w / 2, o.y + o.h / 2, ['#ffcc4d', '#fff', '#a8dadc'], 18); floatText(o.x, o.y, '+50', '#ffcc4d'); LJ.sfx('traff'); }
        else if (!sl.inv) {
          sl.inv = 1.4; f.combo = 0; S.stats.krockar++; o.dead = o.k !== 'moln';
          if (f.shields > 0) { f.shields--; LJ.sfx('powerup'); floatText(sl.x + 60, sl.y - 8, 'Reflexvästen räddade er!', '#a8dadc'); }
          else { S.stamning -= o.k === 'flygplan' ? 22 : 15; LJ.sfx('skada'); f.shake = .35; burst(sl.x + SW / 2, sl.y + SH / 2, ['#e63946', '#fff'], 16); if (f.radioCd < 4) radio(S.stamning < 30 ? 'lagstamning' : 'krock'); else radio('krock'); }
        }
      }
    });
    f.obs = f.obs.filter(o => !o.dead && o.x > -120);
    f.warn.forEach(w => w.t -= dt); f.warn = f.warn.filter(w => w.t > 0);
    // partiklar, text, snö
    f.parts.forEach(p => { p.vy += 500 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt; }); f.parts = f.parts.filter(p => p.life > 0);
    f.texts.forEach(t => { t.y -= 40 * dt; t.life -= dt; }); f.texts = f.texts.filter(t => t.life > 0);
    f.snow.forEach(s => { s[1] += s[3] * dt; s[0] -= sp * 0.3 * dt * s[2] / 2; if (s[1] > H) { s[1] = -4; s[0] = rnd(0, W); } if (s[0] < 0) s[0] += W; });

    if (S.stamning <= 0) return slutStamning();
    if (f.radioCd <= 0 && Math.random() < dt * 0.15) radio(S.stamning < 30 ? 'lagstamning' : 'start');
    if (f.t >= f.dur - 6 && !f.saidEnd) { f.saidEnd = true; radio('slut'); }
    if (f.t >= f.dur && !f.ending && f.gifts.length === 0) { f.ending = 0.001; }
    if (f.ending) { f.ending += dt; if (f.ending > 1.8) return slutFlyg(); }
    hud();
  }

  function hud() {
    const f = F;
    $('#hs').style.width = clamp(S.stamning, 0, 100) + '%';
    $('#hk').textContent = '🎁 ' + f.sack;
    $('#hd').textContent = `🏠 ${f.delivered}`;
    $('#hp').textContent = '🍪 ' + S.pk;
    $('#hpo').textContent = '⭐ ' + S.poang;
    const hc = $('#hc'); hc.classList.toggle('hidden', f.combo < 2); hc.textContent = `🔥 ×${f.combo}`;
    const hsh = $('#hsh'); hsh.classList.toggle('hidden', !f.shields && !f.star); hsh.textContent = f.star ? `✨ ${Math.ceil(f.star)} s` : '🦺 ' + f.shields;
    $('#hrb').style.width = clamp(f.t / f.dur * 100, 0, 100) + '%';
  }

  function slutStamning() {
    stopFlight(); LJ.musik(null); LJ.sfx('fel');
    S.stamning = 60; S.poang = Math.max(0, S.poang - 300); spara();
    dialog(ST.gameover || [{ vem: 'gnuttan', text: 'Julstämningen tog slut! Vi tar om flygningen.' }], () => {
      app().innerHTML = `<div class="screen"><div class="final"><h2 style="font-size:2rem">💔 Julstämningen tog slut</h2>
        <p style="color:var(--mut);margin:.6rem 0 1.2rem">Renarna har fått varm choklad. Ni får 60 % julstämning och försöker igen (−300 poäng).</p>
        <button class="btn rod stor" id="ok">Flyg igen</button></div></div>`;
      $('#ok').onclick = () => flyg();
    });
  }

  function slutFlyg() {
    const f = F; stopFlight();
    const ratio = f.targets ? f.delivered / f.targets : 0;
    const perfekt = f.targets > 0 && f.delivered >= f.targets;
    const bonus = Math.round(ratio * 200) + (perfekt ? 300 : 0); S.poang += bonus;
    S.stats.basta = Math.max(S.stats.basta, f.best);
    S.fas = 'land'; spara();
    LJ.sfx('landa');
    app().innerHTML = `<div class="screen"><div class="final">
      <p style="color:var(--mut);text-transform:uppercase;letter-spacing:.2em;font-weight:800">Landning</p>
      <h2 style="font-size:clamp(2rem,6vw,3rem)">${esc(f.L.flagga || '')} ${esc(f.L.namn)}</h2>
      ${perfekt ? '<p class="belon" style="font-size:1.3rem">🌟 PERFEKT LEVERANS! Alla önskehus fick sina klappar (+300)</p>' : ''}
      <div class="stats">
        <div><b>${f.delivered}/${f.targets}</b>önskehus</div>
        <div><b>+${f.legPk}</b>🍪 pepparkakor</div>
        <div><b>+${f.legPo + bonus}</b>poäng</div>
        <div><b>×${f.best}</b>bästa serie</div>
      </div>
      <button class="btn rod stor" id="ok">Kliv ur släden 🦌</button></div></div>`;
    $('#ok').focus(); $('#ok').onclick = () => landa();
  }

  // ---------- Rendering ----------
  function render() {
    const f = F, c = f.ctx, e = f.env;
    f.shake = Math.max(0, (f.shake || 0) - 1 / 60); const sx = f.shake ? rnd(-6, 6) * f.shake * 3 : 0, sy = f.shake ? rnd(-6, 6) * f.shake * 3 : 0;
    c.setTransform(f.sc, 0, 0, f.sc, sx * f.sc, sy * f.sc); c.imageSmoothingEnabled = false;
    const sky = e.himmel || ['#0b1d3a', '#24427a'];
    const g = c.createLinearGradient(0, 0, 0, GROUND); g.addColorStop(0, sky[0]); g.addColorStop(1, sky[1]);
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    // stjärnor och måne
    f.stars.forEach(s => { c.globalAlpha = .4 + .6 * Math.abs(Math.sin(f.t * 1.5 + s[3])); c.fillStyle = '#fff'; c.fillRect(s[0], s[1], s[2], s[2]); });
    c.globalAlpha = 1;
    c.fillStyle = '#fff6d5'; c.beginPath(); c.arc(820, 80, 30, 0, 7); c.fill(); c.fillStyle = sky[0]; c.beginPath(); c.arc(808, 72, 27, 0, 7); c.fill();
    const ex = e.extra || [];
    if (ex.includes('norrsken')) {
      for (let k = 0; k < 3; k++) {
        c.beginPath(); c.moveTo(0, 120 + k * 22);
        for (let x = 0; x <= W; x += 20) c.lineTo(x, 110 + k * 22 + Math.sin(x / 90 + f.t * .6 + k + f.aur) * 26);
        c.lineTo(W, 0); c.lineTo(0, 0); c.closePath();
        c.fillStyle = ['rgba(47,191,113,.14)', 'rgba(110,220,170,.10)', 'rgba(150,100,220,.08)'][k]; c.fill();
      }
    }
    // bakgrund
    const bgCol = shade(sky[1], -0.25);
    if (ex.includes('berg')) { c.fillStyle = shade(sky[1], -0.15); c.beginPath(); c.moveTo(0, GROUND - 60); f.bg.forEach(b => { c.lineTo(b.x, GROUND - 60 - b.h); c.lineTo(b.x + b.w / 2, GROUND - 60); }); c.lineTo(W, GROUND); c.lineTo(0, GROUND); c.fill(); }
    if (ex.includes('hav')) { c.fillStyle = shade(sky[1], -0.35); c.fillRect(0, GROUND - 70, W, 70); c.fillStyle = 'rgba(255,246,213,.25)'; for (let k = 0; k < 12; k++) c.fillRect((k * 97 - f.t * 30) % W + (k % 2) * 30, GROUND - 60 + k * 5, 26, 2); }
    else { c.fillStyle = bgCol; f.bg.forEach(b => c.fillRect(b.x, GROUND - 40 - b.h * .6, b.w * .5, b.h * .6 + 40)); }
    // mellanlager: palmer, kaktusar
    f.bg.forEach((b, i) => {
      const x = (b.x * 1.6) % (W * 1.5) - 40;
      if (ex.includes('palmer') && i % 3 === 0) palm(c, x, GROUND);
      if (ex.includes('kaktusar') && i % 4 === 1) cactus(c, x, GROUND);
    });
    // mark
    c.fillStyle = e.mark || '#2b3a55'; c.fillRect(0, GROUND, W, H - GROUND);
    if (e.sno) { c.fillStyle = '#e8f1ff'; c.fillRect(0, GROUND, W, 6); }
    // hus
    f.houses.forEach(h => house(c, h));
    // lyktor
    if (ex.includes('lyktor')) for (let k = 0; k < f.houses.length - 1; k++) { const a = f.houses[k], b = f.houses[k + 1]; if (b.x - a.x > 300) continue; const y = GROUND - Math.min(a.h, b.h) + 10; c.strokeStyle = 'rgba(255,255,255,.25)'; c.beginPath(); c.moveTo(a.x + a.w, y); c.quadraticCurveTo((a.x + a.w + b.x) / 2, y + 16, b.x, y); c.stroke(); c.fillStyle = k % 2 ? '#e63946' : '#ffcc4d'; c.beginPath(); c.ellipse((a.x + a.w + b.x) / 2, y + 12, 5, 7, 0, 0, 7); c.fill(); }
    // kompass-pil
    if (lvl('kompass')) { const nt = f.houses.find(h => h.target && !h.delivered && h.x + h.chimX > f.sl.x + 40); if (nt) { const ch = chim(nt); const ar = sprite('skorsten_pil'); c.drawImage(ar[0], ch.x + 8 - 7, ch.y - 34 + Math.sin(f.t * 6) * 3, 14, 14); } }
    // föremål
    f.items.forEach(it => { const fr = sprite(it.type === 'pk' ? 'pepparkaka' : 'stjarna'); const im = fr[Math.floor(f.t * 4) % fr.length]; c.drawImage(im, it.x - it.r, it.y - it.r, it.r * 2, it.r * 2); });
    // klappar
    f.gifts.forEach(g2 => { const fr = sprite('klapp'); c.drawImage(fr[g2.f % fr.length], g2.x - 9, g2.y - 9, 18, 18); });
    // bana (siktlinje)
    if (!f.ending && f.sack > 0) {
      // banan ritas relativt husen: där linjen slutar hamnar klappen
      let x = f.sl.x + 40, y = f.sl.y + 34, vx = -f.speed * 0.1 + f.speed, vy = 40, end = null; c.fillStyle = 'rgba(255,255,255,.55)';
      for (let k = 0; k < 360; k++) {
        const st = 1 / 120; vy += 760 * st; x += vx * st; y += vy * st;
        const h = f.houses.find(hh => x > hh.x - 4 && x < hh.x + hh.w + 4);
        const ch = h && chim(h), hitChim = ch && x > ch.x - 6 && x < ch.x + ch.w + 6 && y >= ch.y;
        if (hitChim || (h && y > GROUND - h.h - roofH(h) * 0.5) || y > GROUND) { end = { x, y: hitChim ? ch.y : y, good: hitChim && h.target && !h.delivered }; break; }
        if (k % 8 === 0) c.fillRect(x - 1.5, y - 1.5, 3, 3);
      }
      if (end) { c.strokeStyle = end.good ? '#2fbf71' : 'rgba(255,255,255,.6)'; c.lineWidth = end.good ? 3 : 2; c.beginPath(); c.arc(end.x, end.y, end.good ? 9 + Math.sin(f.t * 12) * 2 : 6, 0, 7); c.stroke(); }
    }
    // hinder
    f.obs.forEach(o => { const fr = sprite(o.k); const im = fr[Math.floor(f.t * 8) % fr.length]; c.drawImage(im, o.x, o.y, o.w, o.h); });
    f.warn.forEach(w => { c.globalAlpha = Math.abs(Math.sin(w.t * 12)); c.fillStyle = '#e63946'; c.font = 'bold 30px system-ui'; c.textAlign = 'right'; c.fillText('⚠ !', W - 12, w.y + 22); c.globalAlpha = 1; });
    // släden
    const sl = f.sl, fr = sprite('slade');
    if (!(sl.inv && Math.floor(f.t * 12) % 2)) {
      if (f.star) { c.fillStyle = `rgba(255,204,77,${.25 + .15 * Math.sin(f.t * 10)})`; c.beginPath(); c.ellipse(sl.x + SW / 2, sl.y + SH / 2, SW * .68, SH * .8, 0, 0, 7); c.fill(); }
      const im = fr[Math.floor(f.t * 8) % fr.length];
      const dw = im.width * SL_SCALE, dh = im.height * SL_SCALE;
      c.save(); c.translate(sl.x + dw / 2, sl.y + dh / 2); c.rotate(clamp(sl.vy / 2000, -.15, .15)); c.drawImage(im, -dw / 2, -dh / 2, dw, dh); c.restore();
      // glitterspår
      if (Math.random() < .6) f.parts.push({ x: sl.x + 6, y: sl.y + SH * .7 + rnd(-6, 6), vx: -80, vy: rnd(-20, 20), life: .5, c: pick(['#ffcc4d', '#fff', '#a8dadc']) });
    }
    // partiklar och text
    f.parts.forEach(p => { c.globalAlpha = clamp(p.life * 2, 0, 1); c.fillStyle = p.c; c.fillRect(p.x, p.y, 3, 3); }); c.globalAlpha = 1;
    c.font = 'bold 18px system-ui'; c.textAlign = 'center';
    f.texts.forEach(t => { c.globalAlpha = clamp(t.life, 0, 1); c.fillStyle = '#0a1128'; c.fillText(t.t, t.x + 1, t.y + 1); c.fillStyle = t.c; c.fillText(t.t, t.x, t.y); }); c.globalAlpha = 1;
    // snö
    c.fillStyle = 'rgba(255,255,255,.8)'; f.snow.forEach(s => c.fillRect(s[0], s[1], s[2], s[2]));
    if (f.ending) { c.fillStyle = `rgba(10,17,40,${clamp(f.ending / 1.8, 0, 1)})`; c.fillRect(0, 0, W, H); }
  }

  function house(c, h) {
    const e = F.env, top = GROUND - h.h, rh = roofH(h), x = h.x, w = h.w;
    if (h.church) {
      c.fillStyle = h.wall; c.fillRect(x + w * .3, top, w * .4, h.h);
      c.fillStyle = h.roof; c.beginPath(); c.moveTo(x + w * .25, top); c.lineTo(x + w / 2, top - rh); c.lineTo(x + w * .75, top); c.fill();
      c.fillStyle = '#ffcc4d'; c.fillRect(x + w / 2 - 1, top - rh - 14, 2, 14); c.fillRect(x + w / 2 - 5, top - rh - 10, 10, 2);
      c.fillStyle = '#ffe9a8'; c.fillRect(x + w / 2 - 6, top + 20, 12, 20);
      return;
    }
    // vägg
    c.fillStyle = h.wall; c.fillRect(x, top, w, h.h);
    c.fillStyle = 'rgba(0,0,0,.15)'; c.fillRect(x + w - 8, top, 8, h.h);
    // fönster
    const cols = Math.max(2, Math.floor(w / 34)), rows = Math.max(1, Math.floor(h.h / 40));
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
      const lit = h.win[(r * cols + k) % 12] || h.delivered;
      c.fillStyle = lit ? (h.delivered ? '#ffe08a' : '#f6c560') : 'rgba(10,17,40,.6)';
      c.fillRect(x + 10 + k * ((w - 20) / cols), top + 12 + r * 38, 14, 16);
    }
    c.fillStyle = shade(h.wall, -0.35); c.fillRect(x + w / 2 - 8, GROUND - 26, 16, 26);
    // skorsten
    const ch = chim(h);
    c.fillStyle = '#5a3b32'; c.fillRect(ch.x, ch.y, ch.w, ch.h + 12); c.fillStyle = '#3d2722'; c.fillRect(ch.x - 2, ch.y, ch.w + 4, 5);
    // tak
    c.fillStyle = h.roof;
    const t = e.tak || 'sadel';
    if (t === 'platt') { c.fillRect(x - 3, top - rh, w + 6, rh); }
    else if (t === 'kupol') { c.beginPath(); c.ellipse(x + w / 2, top, w / 2, rh, 0, Math.PI, 0); c.fill(); }
    else if (t === 'pagod') { c.beginPath(); c.moveTo(x - 12, top + 2); c.quadraticCurveTo(x + w * .2, top - rh * .5, x + w * .3, top - rh); c.lineTo(x + w * .7, top - rh); c.quadraticCurveTo(x + w * .8, top - rh * .5, x + w + 12, top + 2); c.fill(); }
    else { c.beginPath(); c.moveTo(x - 6, top); c.lineTo(x + w / 2, top - rh); c.lineTo(x + w + 6, top); c.fill(); }
    if (e.sno) { c.fillStyle = '#eef5ff'; if (t === 'platt') c.fillRect(x - 3, top - rh - 3, w + 6, 4); else { c.beginPath(); c.moveTo(x - 6, top); c.lineTo(x + w / 2, top - rh); c.lineTo(x + w + 6, top); c.lineTo(x + w - 2, top - 3); c.lineTo(x + w / 2, top - rh + 5); c.lineTo(x + 2, top - 3); c.fill(); } c.fillRect(ch.x - 2, ch.y - 3, ch.w + 4, 4); }
    if ((e.extra || []).includes('ljusslingor')) for (let k = 0; k < w; k += 10) { c.fillStyle = ['#e63946', '#ffcc4d', '#2fbf71', '#4ea8de'][(k / 10 + Math.floor(F.t * 3)) % 4]; c.fillRect(x + k, top - 2, 3, 3); }
    // önskemarkör
    if (h.target && !h.delivered) {
      const y = ch.y - 16 + Math.sin(F.t * 4 + h.x / 50) * 3;
      c.fillStyle = `rgba(255,204,77,${.35 + .25 * Math.sin(F.t * 6)})`; c.beginPath(); c.arc(ch.x + 8, y, 9, 0, 7); c.fill();
      c.fillStyle = '#fff6d5'; c.font = 'bold 13px system-ui'; c.textAlign = 'center'; c.fillText('✨', ch.x + 8, y + 5);
    } else if (h.delivered) { c.fillStyle = 'rgba(255,224,138,.25)'; c.beginPath(); c.arc(x + w / 2, top + h.h / 2, w * .6, 0, 7); c.fill(); }
  }
  function palm(c, x, y) { c.fillStyle = '#1d2b22'; c.fillRect(x, y - 110, 5, 110); for (let k = 0; k < 5; k++) { c.beginPath(); c.ellipse(x + 2 + Math.cos(k * 1.3) * 22, y - 112 + Math.sin(k * 1.3) * 6, 26, 6, k * 1.3, 0, 7); c.fill(); } }
  function cactus(c, x, y) { c.fillStyle = '#1f3b2a'; c.fillRect(x, y - 70, 12, 70); c.fillRect(x - 12, y - 46, 12, 8); c.fillRect(x - 12, y - 62, 8, 22); c.fillRect(x + 12, y - 38, 12, 8); c.fillRect(x + 16, y - 56, 8, 22); }
  function shade(hex, p) { const n = parseInt(String(hex).replace('#', ''), 16); if (isNaN(n)) return hex; let r = n >> 16 & 255, g = n >> 8 & 255, b = n & 255; const t = p < 0 ? 0 : 255, a = Math.abs(p); r = Math.round((t - r) * a + r); g = Math.round((t - g) * a + g); b = Math.round((t - b) * a + b); return `rgb(${r},${g},${b})`; }

  // ---------- Landning ----------
  function landa() {
    const L = land(S.rutt[S.steg]); S.fas = 'land'; spara();
    LJ.musik('land');
    const e = L.miljo || {}, sky = e.himmel || ['#0b1d3a', '#24427a'];
    document.body.style.background = `linear-gradient(${sky[0]}, ${sky[1]}) fixed`;
    const K = L.karaktar || {};
    app().innerHTML = `<div class="screen landscen"><div class="landkort">
      <div class="landhuvud">${porCanvas(K.sprite || 'p_' + L.id)}<div><h2>${esc(K.namn || '')}</h2><p>${esc(K.roll || '')} · ${esc(L.ort || '')}</p><p style="font-size:.85rem">${esc(L.lokaltid || '')}</p></div><div class="flagga">${esc(L.flagga || '')}</div></div>
      <div class="landkropp" id="lk"></div></div></div>`;
    drawPortraits();
    const lk = $('#lk');
    let i = 0; const hal = L.halsning || [];
    const nasta = () => {
      if (i < hal.length) {
        lk.insertAdjacentHTML('beforeend', `<div class="replik"><b>${esc(K.namn || '')}:</b> ${esc(hal[i])}</div>`); i++;
        if (!$('#vidare')) lk.insertAdjacentHTML('beforeend', '<div class="rad" id="vrad"><button class="btn guld" id="vidare">Fortsätt ▶</button></div>');
        lk.appendChild($('#vrad')); $('#vidare').focus();
        if (i >= hal.length) { $('#vidare').textContent = 'Ta dig an utmaningarna 🎯'; }
        LJ.sfx('klick');
      } else { const v = $('#vrad'); if (v) v.remove(); utmaningar(L, lk); }
    };
    nasta();
    lk.addEventListener('click', e => { if (e.target.id === 'vidare' && $('#vrad')) nasta(); });
  }

  function utmaningar(L, lk) {
    const U = (L.utmaningar || []).slice(0, 3); S.svar = S.svar || {}; const res = S.svar[L.id] = S.svar[L.id] || []; let n = res.length;
    const visa = () => {
      if (n >= U.length) return albumkort(L, lk, res);
      const u = U[n];
      lk.innerHTML = `<div class="utm"><div class="utmhead"><span>Utmaning ${n + 1} av ${U.length}</span><span class="prickar">${U.map((_, k) => `<i class="${res[k] === true ? 'ok' : res[k] === false ? 'fel' : k === n ? 'nu' : ''}"></i>`).join('')}</span></div><div id="ub"></div></div>`;
      const ub = $('#ub');
      const klar = (ok, extra) => {
        res[n] = ok; S.svar[L.id] = res;
        if (ok) { S.poang += 150; S.pk += 5; S.stamning = Math.min(100, S.stamning + 5); S.stats.ratt++; LJ.sfx('ratt'); }
        else { S.stats.fel++; LJ.sfx('fel'); }
        spara();
        ub.insertAdjacentHTML('beforeend', `<div class="feedback ${ok ? 'ok' : 'no'}"><b>${ok ? '✅ Rätt!' : '❌ Inte riktigt.'}</b> ${extra || ''} ${esc(u.forklaring || '')}
          ${ok ? '<div class="belon">+150 poäng · +5 🍪 · +5 julstämning</div>' : ''}</div><div class="rad"><button class="btn guld" id="nx">${n + 1 < U.length ? 'Nästa utmaning ▶' : 'Klart! ▶'}</button></div>`);
        $$('.prickar i')[n].className = ok ? 'ok' : 'fel';
        $('#nx').focus(); $('#nx').onclick = () => { n++; visa(); };
      };
      if (u.typ === 'val') {
        const order = shuffle(u.alternativ.map((a, k) => k));
        ub.innerHTML = `<p class="fraga">${esc(u.fraga)}</p><div class="alts">${order.map(k => `<button class="alt" data-k="${k}">${esc(u.alternativ[k])}</button>`).join('')}</div>`;
        $$('.alt', ub).forEach(b => b.onclick = () => { const k = +b.dataset.k; $$('.alt', ub).forEach(x => { x.disabled = true; if (+x.dataset.k === u.ratt) x.classList.add('ratt'); }); if (k !== u.ratt) b.classList.add('fel'); klar(k === u.ratt); });
      } else if (u.typ === 'santfalskt') {
        ub.innerHTML = `<p class="fraga">Sant eller falskt?</p><p class="replik" style="font-size:1.15rem">”${esc(u.pastaende)}”</p><div class="alts"><button class="alt" data-v="1">👍 Sant</button><button class="alt" data-v="0">👎 Falskt</button></div>`;
        $$('.alt', ub).forEach(b => b.onclick = () => { const v = b.dataset.v === '1'; $$('.alt', ub).forEach(x => { x.disabled = true; if ((x.dataset.v === '1') === u.svar) x.classList.add('ratt'); }); if (v !== u.svar) b.classList.add('fel'); klar(v === u.svar, u.svar ? 'Det är sant.' : 'Det är falskt.'); });
      } else if (u.typ === 'ordning') {
        let valda = []; const items = shuffle(u.poster.map((p, k) => k));
        const draw = () => {
          ub.innerHTML = `<p class="fraga">${esc(u.fraga)}</p><p style="color:var(--mut);margin-bottom:.6rem">Klicka i rätt ordning. Klicka igen för att ångra.</p><div class="alts" style="grid-template-columns:1fr">${items.map(k => { const p = valda.indexOf(k); return `<button class="alt ${p >= 0 ? 'vald' : ''}" data-k="${k}">${p >= 0 ? `<span class="nr">${p + 1}</span>` : ''}${esc(u.poster[k])}</button>`; }).join('')}</div>
            <div class="rad"><button class="btn gron" id="kolla" ${valda.length === u.poster.length ? '' : 'disabled'}>Kontrollera</button></div>`;
          $$('.alt', ub).forEach(b => b.onclick = () => { const k = +b.dataset.k; valda = valda.includes(k) ? valda.filter(x => x !== k) : [...valda, k]; LJ.sfx('klick'); draw(); });
          $('#kolla').onclick = () => {
            const ok = valda.every((k, idx) => k === idx);
            $$('.alt', ub).forEach(b => { b.disabled = true; const k = +b.dataset.k; b.classList.add(valda.indexOf(k) === k ? 'ratt' : 'fel'); });
            $('#kolla').remove();
            klar(ok, ok ? '' : 'Rätt ordning: ' + u.poster.map((p, k) => `${k + 1}. ${esc(p)}`).join(' · ') + '.');
          };
        };
        draw();
      } else if (u.typ === 'para') {
        const vans = u.par.map((p, k) => k), hogs = shuffle(u.par.map((p, k) => k)); let sel = null; const kopp = {};
        const cols = ['#ffcc4d', '#4ea8de', '#2fbf71', '#e07be0', '#ff8a5c'];
        const draw = () => {
          ub.innerHTML = `<p class="fraga">${esc(u.fraga)}</p><p style="color:var(--mut);margin-bottom:.6rem">Klicka på något till vänster och sedan på det som hör ihop till höger.</p>
            <div class="parkol"><div>${vans.map(k => `<button class="alt" data-v="${k}" style="${kopp[k] != null ? `border-color:${cols[k % 5]}` : sel === k ? 'border-color:#fff' : ''}">${esc(u.par[k][0])}</button>`).join('')}</div>
            <div>${hogs.map(k => { const v = Object.keys(kopp).find(a => kopp[a] === k); return `<button class="alt" data-h="${k}" style="${v != null ? `border-color:${cols[v % 5]}` : ''}">${esc(u.par[k][1])}</button>`; }).join('')}</div></div>
            <div class="rad"><button class="btn gron" id="kolla" ${Object.keys(kopp).length === u.par.length ? '' : 'disabled'}>Kontrollera</button><button class="btn liten" id="nollst">Börja om</button></div>`;
          $$('[data-v]', ub).forEach(b => b.onclick = () => { sel = +b.dataset.v; delete kopp[sel]; LJ.sfx('klick'); draw(); });
          $$('[data-h]', ub).forEach(b => b.onclick = () => { if (sel == null) return; const h = +b.dataset.h; Object.keys(kopp).forEach(a => { if (kopp[a] === h) delete kopp[a]; }); kopp[sel] = h; sel = null; LJ.sfx('klick'); draw(); });
          $('#nollst').onclick = () => { Object.keys(kopp).forEach(k => delete kopp[k]); sel = null; draw(); };
          $('#kolla').onclick = () => {
            const ok = vans.every(k => kopp[k] === k);
            $$('[data-v]', ub).forEach(b => { b.disabled = true; const k = +b.dataset.v; b.classList.add(kopp[k] === k ? 'ratt' : 'fel'); b.style.borderColor = ''; });
            $$('[data-h]', ub).forEach(b => { b.disabled = true; b.style.borderColor = ''; });
            $('#kolla').parentNode.remove();
            klar(ok, ok ? '' : 'Rätt par: ' + u.par.map(p => `${esc(p[0])} → ${esc(p[1])}`).join(' · ') + '.');
          };
        };
        draw();
      } else { n++; visa(); }
    };
    visa();
  }

  function albumkort(L, lk, res) {
    const nya = (L.fakta || []).map((f, k) => L.id + ':' + k).filter(id => !S.album.includes(id));
    S.album.push(...nya); spara();
    const ratt = res.filter(Boolean).length;
    LJ.sfx('powerup');
    lk.innerHTML = `<p class="fraga">📒 ${ratt}/${res.length} rätt – nya kort i Julalbumet!</p>
      <div class="kortgrid">${(L.fakta || []).map(f => `<div class="kort nytt"><span class="tag">${esc(L.flagga || '')} ${esc(L.namn)}</span><h4>${esc(f.rubrik)}</h4><p>${esc(f.text)}</p></div>`).join('')}</div>
      <div class="replik" style="margin-top:1rem"><b>${esc((L.karaktar || {}).namn || '')}:</b> ${esc(L.avsked || 'God jul!')}</div>
      <div class="rad"><button class="btn rod stor" id="vidare">Tillbaka till släden 🛷</button></div>`;
    $('#vidare').focus();
    $('#vidare').onclick = () => {
      document.body.style.background = '';
      S.fas = 'verkstad'; spara();
      const efter = (ST.efterLand && ST.efterLand[L.id]) || [];
      dialog(efter, verkstad);
    };
  }

  // ---------- Verkstad ----------
  function verkstad() {
    S.fas = 'verkstad'; spara(); LJ.musik('land');
    const next = land(S.rutt[S.steg + 1]);
    const rep = pick(ST.verkstad || ['Välkommen till verkstaden! Pepparkakor in, prylar ut.']);
    const desc = ST.uppgraderingar || {};
    const draw = () => {
      app().innerHTML = `<div class="screen"><div class="verkstad">
        <h2>🔧 Pepparkaks-Pelles verkstad</h2>
        <p class="pelle">”${esc(rep)}”</p>
        <div class="rutt">${S.rutt.map((id, k) => `<span class="${k <= S.steg ? 'klar' : ''} ${k === S.steg + 1 ? 'nu' : ''}" title="${esc((land(id) || {}).namn)}">${esc((land(id) || {}).flagga || '•')}</span>`).join('')}<span class="${S.steg + 1 >= S.rutt.length ? 'nu' : ''}" title="Nordpolen">🎅</span></div>
        <div class="resurser"><span class="chip">🍪 ${S.pk} pepparkakor</span><span class="chip">❤️ ${Math.round(S.stamning)} % julstämning</span><span class="chip">⭐ ${S.poang} poäng</span></div>
        <div class="upg">
          ${UPG.map(u => { const l = lvl(u.id), max = l >= u.max, pris = max ? 0 : u.pris[l]; return `<div class="upgkort"><div class="ik">${u.ik}</div><h3>${esc(u.namn)}</h3><div class="niva">${Array.from({ length: u.max }, (_, k) => `<i class="${k < l ? 'on' : ''}"></i>`).join('')}</div>
            <p>${esc(desc[u.id] || '')}<br><small>${esc(u.effekt)}</small></p>
            <button class="btn ${max ? '' : 'guld'} liten" data-u="${u.id}" ${max || S.pk < pris ? 'disabled' : ''}>${max ? 'Max' : `Köp – ${pris} 🍪`}</button></div>`; }).join('')}
          <div class="upgkort"><div class="ik">❤️</div><h3>Julstämningslagning</h3><p>${esc(desc.lagning || 'Varm choklad till renarna.')}<br><small>+30 % julstämning</small></p>
            <button class="btn guld liten" id="laga" ${S.pk < 15 || S.stamning >= 100 ? 'disabled' : ''}>Köp – 15 🍪</button></div>
        </div>
        <div class="nasta"><button class="btn rod stor" id="vidare">${next ? `Flyg till ${esc(next.flagga || '')} ${esc(next.namn)} 🦌` : 'Flyg hem till Nordpolen 🎅'}</button>
        <div class="rad" style="justify-content:center"><button class="btn liten" id="alb">📒 Julalbumet</button><button class="btn liten" id="meny">Till menyn (sparas)</button></div></div>
      </div></div>`;
      $$('[data-u]').forEach(b => b.onclick = () => { const u = UPG.find(x => x.id === b.dataset.u); const l = lvl(u.id); S.pk -= u.pris[l]; S.upg[u.id] = l + 1; spara(); LJ.sfx('kop'); toast(`${u.ik} ${u.namn} nivå ${l + 1}!`); draw(); });
      $('#laga').onclick = () => { S.pk -= 15; S.stamning = Math.min(100, S.stamning + 30); spara(); LJ.sfx('kop'); draw(); };
      $('#vidare').onclick = () => { S.steg++; S.fas = 'flyg'; spara(); if (S.steg >= S.rutt.length) finalen(); else flyg(); };
      $('#alb').onclick = () => album(verkstad);
      $('#meny').onclick = meny;
    };
    draw();
  }

  // ---------- Album ----------
  function album(back) {
    const got = [...new Set([...albumAlla(), ...((S && S.album) || [])])];
    const urspr = ((S && S.fas === 'klar') || (ladda() || {}).fas === 'klar' || localStorage.getItem('tv-ursprung') === '1');
    const total = LANDER.reduce((a, l) => a + (l.fakta || []).length, 0);
    app().innerHTML = `<div class="screen" style="justify-content:flex-start"><div class="verkstad">
      <h2>📒 Julalbumet</h2><p class="pelle">${got.length}/${total} landkort${URSPRUNG.length ? ` · ${urspr ? URSPRUNG.length : 0}/${URSPRUNG.length} kort om julens ursprung` : ''}</p>
      ${LANDER.map(L => `<h3 style="margin:1.2rem 0 .5rem">${esc(L.flagga || '')} ${esc(L.namn)}</h3><div class="kortgrid">${(L.fakta || []).map((f, k) => got.includes(L.id + ':' + k)
        ? `<div class="kort"><span class="tag">${esc(L.namn)}</span><h4>${esc(f.rubrik)}</h4><p>${esc(f.text)}</p></div>` : `<div class="kort last">🔒 Landa i ${esc(L.namn)} för att låsa upp</div>`).join('')}</div>`).join('')}
      ${URSPRUNG.length ? `<h3 style="margin:1.6rem 0 .5rem">🎄 Julens ursprung</h3><div class="kortgrid">${URSPRUNG.map(u => urspr
        ? `<div class="kort"><span class="tag">${esc(u.ikon || '')} Julens ursprung</span><h4>${esc(u.rubrik)}</h4><p>${esc(u.text)}</p><p style="font-size:.75rem;opacity:.7;margin-top:.3rem">Källa: ${esc(u.kalla || '')}</p></div>` : '<div class="kort last">🔒 Nå Nordpolen för att låsa upp</div>').join('')}</div>` : ''}
      <div class="nasta"><button class="btn rod" id="tillbaka">← Tillbaka</button></div></div></div>`;
    window.scrollTo(0, 0);
    $('#tillbaka').onclick = back;
  }

  // ---------- Final ----------
  function finalen() {
    S.fas = 'klar'; spara(); localStorage.setItem('tv-ursprung', '1');
    const p = S.poang, tier = p >= (S.lage === 'express' ? 4200 : 7000) ? 'guld' : p >= (S.lage === 'express' ? 2700 : 4500) ? 'silver' : p >= (S.lage === 'express' ? 1500 : 2500) ? 'brons' : 'kaos';
    const best = +localStorage.getItem('tv-best') || 0; const rekord = p > best; if (rekord) localStorage.setItem('tv-best', p);
    LJ.musik('final');
    dialog((ST.final && ST.final[tier]) || [], () => {
      LJ.sfx('fanfar');
      const skala = S.lage === 'express' ? p * 10000 / 6000 : p;
      const ranker = (ST.ranker || []).slice().sort((a, b) => b.min - a.min);
      const rank = ranker.find(r => skala >= r.min) || { titel: 'Vikarie', text: '' };
      const st = S.stats, tr = st.traffar + st.missar;
      app().innerHTML = `<div class="screen"><div class="final">
        <p style="color:var(--mut);text-transform:uppercase;letter-spacing:.25em;font-weight:800">Julnatten är över</p>
        <div class="poang">${p}</div>
        <div class="ranktitel">${{ guld: '🥇', silver: '🥈', brons: '🥉', kaos: '🎄' }[tier]} ${esc(rank.titel)}</div>
        <p style="color:var(--mut);max-width:560px;margin:0 auto">${esc(rank.text)}</p>
        ${rekord ? '<p class="belon" style="margin-top:.5rem">🏆 Nytt rekord på den här datorn!</p>' : ''}
        <div class="stats">
          <div><b>${st.traffar}</b>klappar i skorsten</div>
          <div><b>${tr ? Math.round(st.traffar / tr * 100) : 0} %</b>träffsäkerhet</div>
          <div><b>${st.ratt}/${st.ratt + st.fel}</b>rätt på utmaningar</div>
          <div><b>${st.pk}</b>🍪 plockade</div>
          <div><b>×${st.basta}</b>bästa serie</div>
          <div><b>${st.krockar}</b>krockar</div>
        </div>
        <p style="margin-bottom:1rem">📒 Du har låst upp <b>${S.album.length}</b> landkort och alla kort om <b>julens ursprung</b>.</p>
        <div class="rad" style="justify-content:center"><button class="btn guld" id="alb">📒 Öppna Julalbumet</button><button class="btn rod" id="igen">Spela igen</button></div>
      </div></div>`;
      $('#alb').onclick = () => album(finalen2);
      $('#igen').onclick = meny;
      function finalen2() { meny(); }
    });
  }

  // ---------- Lärartext ----------
  const LARARE = `
    <p><b>Om spelet:</b> Eleverna är tomtens vikarie och flyger släden runt jorden på julnatten. I varje land landar de och klarar tre utmaningar om landets jultraditioner. Rätt svar ger poäng och pepparkakor, som de kan köpa uppgraderingar för. Faktakort samlas i ett julalbum. Spela ensam eller i par. Hela julnatten tar ca 30–35 min och expressversionen ca 20 min.</p>
    <h3>Koppling till Lgr22 (religionskunskap, centralt innehåll åk 7–9)</h3>
    <ul>
      <li>”Likheter och skillnader i religiösa tolkningar och praktiker mellan och inom olika religioner. Huvudinriktningar inom kristendom och andra religioner.” Exempel i spelet: ortodox jul den 7 januari, Simbang Gabi och Las Posadas.</li>
      <li>”Tolkning av och samtal om religiös och livsåskådningsmässig symbolik och mening i Bibeln och andra religiösa urkunder, samt i ritualer och estetiska uttryck.” Exempel i spelet: julberättelsen, parol-stjärnan och Lucia.</li>
      <li>”Från enhetskyrka till religiös mångfald och sekularisering i det svenska samhället. Religionens betydelse i samhället i Sverige jämfört med några andra delar av världen.”</li>
      <li>”Vad religion och livsåskådning kan betyda för människors behov av mening, gemenskap, identitet och förståelse av omvärlden.”</li>
    </ul>
    <h3>Diskussionsfrågor efter spelet (ca 10 min)</h3>
    <ol>
      <li>Välj två länder från spelet. Vilka likheter och skillnader ser ni i hur de firar jul? Vad tror ni förklarar skillnaderna?</li>
      <li>Vilka inslag i spelet är religiösa, vilka är folkliga och vilka är kommersiella? Vilka är svåra att placera, och vad säger det om julen i ett sekulariserat land som Sverige?</li>
      <li>Från Nikolaus till tomten och från julbön till KFC: julen förändras hela tiden. Vad avgör vilka traditioner som lever kvar? Hur firas julen om 50 år?</li>
    </ol>
    <h3>Begränsningar</h3>
    <p>Spelet ger en överblick, inte en fördjupning. Det handlar om kristen, folklig och kommersiell jul. Andra religioner och livsåskådningar tas inte upp, och traditionerna skiljer sig också inom varje land.</p>
    <h3>Styrning</h3>
    <p>Piltangenter, W/S eller musen styr. Mellanslag eller klick släpper en klapp. På plattor drar man med fingret och trycker på 🎁-knappen. P eller Esc pausar.</p>`;

  // ---------- Start ----------
  function snowBg() {
    const cv = $('#snow'); if (!cv || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const x = cv.getContext('2d'); let w, h; const fl = [];
    const size = () => { w = cv.width = innerWidth; h = cv.height = innerHeight; }; size(); addEventListener('resize', size);
    for (let i = 0; i < 80; i++) fl.push({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 2 + .6, s: Math.random() * .6 + .3, d: Math.random() * 6 });
    (function fr() { if (!document.hidden && !$('#spel')) { x.clearRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,.6)'; fl.forEach(p => { p.y += p.s; p.d += .01; p.x += Math.sin(p.d) * .3; if (p.y > h) { p.y = -5; p.x = Math.random() * w; } x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.283); x.fill(); }); } else if ($('#spel')) x.clearRect(0, 0, w, h); requestAnimationFrame(fr); })();
  }

  const ljudBtn = document.createElement('button');
  ljudBtn.className = 'btn liten ljudknapp'; ljudBtn.setAttribute('aria-label', 'Ljud av/på');
  function ljudTxt() { ljudBtn.textContent = LJ.isMute() ? '🔇' : '🔊'; }
  ljudBtn.onclick = e => { e.stopPropagation(); LJ.init(); LJ.setMute(!LJ.isMute()); ljudTxt(); };
  document.addEventListener('DOMContentLoaded', () => {
    document.body.appendChild(ljudBtn); ljudTxt();
    document.addEventListener('pointerdown', () => LJ.init(), { once: true });
    document.addEventListener('keydown', () => LJ.init(), { once: true });
    snowBg(); meny();
  });
  // för automatiska tester
  window.__TV = { get S() { return S; }, get F() { return F; } };
})();
