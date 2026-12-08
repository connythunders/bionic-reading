/* Mysteriet på Stiernhöök – spelmotor.
   Helt statisk: inga nätverksanrop, inga namn. Framsteg sparas bara i elevens egen webbläsare (localStorage). */
(function () {
  'use strict';

  const CASES = ['aulan', 'ladugarden', 'sigillet'];

  // Gemensam campuskarta (schematisk, väst–öst enligt underlaget). viewBox 0 0 1000 640.
  const PLACES = {
    stiftsgarden: { name: 'Stiftsgården', sub: 'vid Siljan', x: 205, y: 210, icon: '🏡' },
    kyrkan:       { name: 'Rättviks kyrka', sub: 'på udden', x: 120, y: 360, icon: '⛪' },
    hokbacken:    { name: 'Hökbacken', sub: 'Stiernhööksstenen', x: 232, y: 455, icon: '🪨' },
    strand:       { name: 'Siljans strand', sub: 'brygga & camping', x: 110, y: 560, icon: '🌊' },
    masen:        { name: 'Masen', sub: 'restaurang · aula · gym', x: 420, y: 250, icon: '🍽️' },
    internat:     { name: 'Internatet', sub: 'Logen · Plogen · Harven', x: 505, y: 135, icon: '🛏️' },
    kullan:       { name: 'Kullan', sub: 'f.d. lanthushållsskola', x: 365, y: 380, icon: '🏚️' },
    tunet:        { name: 'Tunet', sub: 'huvudbyggnad · infotek', x: 480, y: 470, icon: '🏫' },
    hagen:        { name: 'Skogshagen', sub: 'hästhagar', x: 880, y: 70, icon: '🌲' },
    ladugarden:   { name: 'Ladugården', sub: '75 kor · robot', x: 790, y: 190, icon: '🐄' },
    farhuset:     { name: 'Fårhuset', sub: 'gotlandsfår', x: 935, y: 255, icon: '🐑' },
    djurhuset:    { name: 'Djurhuset', sub: '150 arter', x: 690, y: 300, icon: '🦎' },
    stallet:      { name: 'Stallet', sub: 'hästar · grisar', x: 870, y: 360, icon: '🐴' },
    maskinhallen: { name: 'Maskinhallen', sub: 'traktorer · simulator', x: 760, y: 410, icon: '🚜' },
    teknikhuset:  { name: 'Teknikhuset', sub: 'café · idrottshall', x: 690, y: 515, icon: '🔧' },
    korhuset:     { name: 'Körhuset', sub: 'manege · domartorn', x: 870, y: 530, icon: '🏇' },
    vaxthusen:    { name: 'Växthusen', sub: 'tre växthus', x: 950, y: 445, icon: '🌱' }
  };
  const TYPES = { fysiskt: { i: '🧤', n: 'Fysiskt spår' }, vittne: { i: '🗣️', n: 'Vittnesmål' }, dokument: { i: '📜', n: 'Dokument' }, digitalt: { i: '💾', n: 'Digitalt' } };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = s => esc(s).replace(/\n/g, '<br>');
  const norm = s => String(s).toLowerCase().normalize('NFC').replace(/[\s.,:;!?'"\-–—_/()]/g, '');

  let C, S, KEY, CLUES = new Map(), tick = null, tab = 'karta', modalForced = false, filter = 'alla';

  // ---------- Laddning ----------
  const id = new URLSearchParams(location.search).get('fall');
  if (!CASES.includes(id)) {
    $('#app').innerHTML = `<div class="start"><h1>Fallet hittades inte</h1><p><a href="index.html">← Tillbaka till fallen</a></p></div>`;
    return;
  }
  const sc = document.createElement('script');
  sc.src = `fall-${id}.js`;
  sc.onload = () => { C = window.MM_CASE; init(); };
  sc.onerror = () => { $('#app').innerHTML = `<div class="start"><h1>Kunde inte ladda fallet</h1><p><a href="index.html">← Tillbaka</a></p></div>`; };
  document.head.appendChild(sc);

  function init() {
    document.title = `${C.title} – Mysteriet på Stiernhöök`;
    document.documentElement.style.setProperty('--accent', C.accent || '#e2b714');
    document.documentElement.style.setProperty('--accent-soft', hexA(C.accent || '#e2b714', 0.16));
    const fs = localStorage.getItem('mm-fs'); if (fs) document.documentElement.style.setProperty('--fs', fs + 'px');
    // index över ledtrådar
    Object.entries(C.locations).forEach(([lid, L]) => L.spots.forEach(s => { if (s.clue) CLUES.set(s.clue.id, { ...s.clue, where: PLACES[lid].name }); }));
    C.suspects.forEach(p => p.questions.forEach(q => { if (q.clue) CLUES.set(q.clue.id, { ...q.clue, where: 'Förhör: ' + p.name }); }));
    KEY = 'mm-stiernhook-' + C.id;
    load();
    snow();
    S.started && !S.finished ? renderGame() : (S.finished ? renderGame(true) : renderStart());
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modalForced) closeModal(); });
  }

  function fresh() {
    return { v: 1, started: false, limit: 2400, elapsed: 0, found: [], spots: [], asked: [], visited: [], hints: 0, attempts: 0,
      wrong: [], notes: '', stars: [], matrix: {}, finished: false, result: null, vera: [], seen: [] };
  }
  function load() { try { S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { S = fresh(); } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* privat läge */ } }
  const has = id => S.found.includes(id);
  const ok = req => !req || req.every(has);

  // ---------- Startskärm ----------
  function renderStart() {
    const resumed = S.found.length > 0;
    $('#app').innerHTML = `
    <div class="start">
      <a href="index.html" class="btn ghost small">← Alla fall</a>
      <p class="series" style="margin-top:1.4rem">Mysteriet på Stiernhöök · ${esc(C.difficulty)}</p>
      <h1>${esc(C.icon)} ${esc(C.title)}</h1>
      <p class="tagline">${esc(C.tagline)}</p>
      <div class="dossier">
        <div class="meta"><span>📅 ${esc(C.setting.date)}</span><span>🕙 ${esc(C.setting.time)}</span><span>❄️ ${esc(C.setting.weather)}</span></div>
        ${C.briefing.map(p => `<p>${fmt(p)}</p>`).join('')}
        <div class="victim">
          <div class="big">🕯️</div>
          <div><h3>${esc(C.victim.name)}${C.victim.age ? ', ' + esc(C.victim.age) + ' år' : ''}</h3>
            <small>${esc(C.victim.role)}</small>
            <small>Hittad: ${esc(C.victim.found)}</small>
            <small>Dödsorsak: ${esc(C.victim.cause)}</small></div>
        </div>
      </div>
      <div class="setup">
        <h2>Så utreder ni</h2>
        <div class="howto">
          <div><b>🗺️ Karta</b>Besök platser på campus och undersök dem. Vissa är låsta tills ni hittat rätt ledtråd.</div>
          <div><b>👥 Förhör</b>Ställ frågor till de misstänkta. Nya frågor dyker upp när ni hittar bevis.</div>
          <div><b>📓 Anteckningar</b>Alla ledtrådar samlas här. Använd misstankematrisen och tidslinjen.</div>
          <div><b>⚖️ Anklaga</b>Peka ut VEM, VARFÖR och välj TRE bevis. Ni har två försök.</div>
        </div>
        ${resumed ? '' : `<div class="timepick" role="radiogroup" aria-label="Speltid">
          <strong style="margin-right:.3rem">Speltid:</strong>
          ${[[1800, '30 min'], [2400, '40 min'], [0, 'Utan tidsgräns']].map(([v, n]) => `<label><input type="radio" name="lim" value="${v}" ${v === 2400 ? 'checked' : ''}> ${n}</label>`).join('')}
        </div>`}
        <button class="btn primary" id="go">${resumed ? '▶ Fortsätt utredningen' : '🔍 Starta utredningen'}</button>
        ${resumed ? `<button class="btn ghost" id="reset" style="margin-left:.5rem">Börja om</button><p class="resume">Ni har hittat ${S.found.length} ledtrådar. Tiden fortsätter där ni slutade.</p>` : ''}
      </div>
    </div>`;
    $('#go').onclick = () => {
      if (!resumed) { const r = $('input[name=lim]:checked'); S.limit = r ? +r.value : 2400; }
      S.started = true; save(); renderGame();
      if (!resumed) setTimeout(() => vera(`Bra att ni är på plats! Börja vid ${PLACES[C.startLocation].name}. Ring mig när ni vet vem det är – och ha bevisen redo.`, 'start'), 600);
    };
    if ($('#reset')) $('#reset').onclick = reset;
  }

  function reset() {
    if (!confirm('Vill ni börja om fallet från början? Alla ledtrådar och anteckningar raderas.')) return;
    localStorage.removeItem(KEY); S = fresh(); clearInterval(tick); renderStart(); window.scrollTo(0, 0);
  }

  // ---------- Spelvy ----------
  function renderGame(showResult) {
    $('#app').innerHTML = `
    <header class="topbar">
      <div class="title"><span>${esc(C.icon)}</span>${esc(C.title)} <small>Mysteriet på Stiernhöök</small></div>
      <div class="progress" title="Hittade ledtrådar"><span id="pc"></span><div class="bar"><i id="pb"></i></div></div>
      <div class="timer" id="timer" aria-label="Tid"></div>
      <button class="btn small ghost" id="fsminus" aria-label="Mindre text">A−</button>
      <button class="btn small ghost" id="fsplus" aria-label="Större text">A+</button>
      <button class="btn small" id="hintbtn">💡 Tips</button>
      <button class="btn small primary" id="accbtn">⚖️ Anklaga</button>
    </header>
    <nav class="tabs" role="tablist">
      ${[['karta', '🗺️ Karta'], ['misstankta', '👥 Misstänkta'], ['anteckningar', '📓 Anteckningar'], ['tidslinje', '🕒 Tidslinje']]
        .map(([k, n]) => `<button class="tab" role="tab" data-tab="${k}" aria-selected="${k === tab}">${n}<span class="dot hidden"></span></button>`).join('')}
    </nav>
    <main class="panel"><section id="view" role="tabpanel"></section></main>`;
    $$('.tab').forEach(b => b.onclick = () => { tab = b.dataset.tab; $$('.tab').forEach(t => t.setAttribute('aria-selected', t === b)); renderTab(); });
    $('#hintbtn').onclick = openHints;
    $('#accbtn').onclick = () => S.finished ? showFinal() : openAccuse(false);
    $('#fsminus').onclick = () => fontSize(-1);
    $('#fsplus').onclick = () => fontSize(1);
    renderTab(); updateHud();
    clearInterval(tick);
    if (!S.finished) tick = setInterval(onTick, 1000);
    if (showResult) showFinal();
  }

  function fontSize(d) {
    const cur = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--fs')) || 16;
    const n = Math.max(14, Math.min(22, cur + d * 2));
    document.documentElement.style.setProperty('--fs', n + 'px'); localStorage.setItem('mm-fs', n);
  }

  function onTick() {
    if (document.hidden || S.finished) return;
    S.elapsed++;
    if (S.elapsed % 5 === 0) save();
    updateTimer();
    if (S.limit) {
      const left = S.limit - S.elapsed;
      if (left === 1200) vera('Halvvägs i tid (20 minuter kvar). Har ni förhört alla misstänkta? Titta på tidslinjen – stämmer alibina?', 't20');
      if (left === 600) vera('Tio minuter kvar! Börja fundera på motiv och vilka tre bevis som är starkast.', 't10');
      if (left === 300) vera('Fem minuter! Åklagaren väntar. Gör er redo att anklaga.', 't5');
      if (left <= 0 && !$('.modal-bg.forced')) { save(); openAccuse(true); }
    }
  }
  function updateTimer() {
    const el = $('#timer'); if (!el) return;
    const t = S.limit ? Math.max(0, S.limit - S.elapsed) : S.elapsed;
    el.textContent = (S.limit ? '⏳ ' : '⏱ ') + String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0');
    el.classList.toggle('warn', !!S.limit && t <= 600 && t > 180);
    el.classList.toggle('crit', !!S.limit && t <= 180);
  }
  function updateHud() {
    updateTimer();
    $('#pc').textContent = `🔎 ${S.found.length}/${CLUES.size}`;
    $('#pb').style.width = (100 * S.found.length / CLUES.size) + '%';
    const newQ = C.suspects.some(p => p.questions.some(q => q.requires && ok(q.requires) && !S.asked.includes(p.id + '/' + q.id)));
    dot('misstankta', newQ);
    dot('anteckningar', S.found.some(f => !S.seen.includes(f)));
  }
  function dot(t, on) { const d = $(`.tab[data-tab="${t}"] .dot`); if (d) d.classList.toggle('hidden', !on); }

  function renderTab() {
    const v = $('#view');
    if (tab === 'karta') v.innerHTML = mapView();
    if (tab === 'misstankta') v.innerHTML = suspectsView();
    if (tab === 'anteckningar') { v.innerHTML = notesView(); S.seen = S.found.slice(); save(); updateHud(); }
    if (tab === 'tidslinje') v.innerHTML = timelineView();
    bindTab();
  }
  function bindTab() {
    $$('.place[data-loc]').forEach(g => {
      const go = () => openLocation(g.dataset.loc);
      g.addEventListener('click', go);
      g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
    $$('.scard').forEach(b => b.onclick = () => openSuspect(b.dataset.p));
    $$('.clue .star').forEach(b => b.onclick = () => { const i = b.dataset.c; S.stars = S.stars.includes(i) ? S.stars.filter(x => x !== i) : [...S.stars, i]; save(); renderTab(); });
    $$('.filters button').forEach(b => b.onclick = () => { filter = b.dataset.f; renderTab(); });
    $$('.mx').forEach(b => b.onclick = () => {
      const k = b.dataset.k, cyc = { '': 'y', y: 'n', n: '' };
      S.matrix[k] = cyc[S.matrix[k] || '']; save();
      b.className = 'mx ' + (S.matrix[k] || ''); b.textContent = { '': '?', y: '✓', n: '✗' }[S.matrix[k]];
    });
    const ta = $('.mynotes'); if (ta) ta.oninput = () => { S.notes = ta.value; save(); };
  }

  // ---------- Karta ----------
  function locState(lid) {
    const L = C.locations[lid];
    if (!L) return 'off';
    if (L.locked && !ok(L.locked.requires)) return 'locked';
    const left = L.spots.filter(s => !S.spots.includes(s.id)).length;
    return left ? (S.visited.includes(lid) ? 'open' : 'new') : 'done';
  }
  function mapView() {
    const pins = Object.entries(PLACES).map(([lid, P]) => {
      const st = locState(lid), L = C.locations[lid];
      const done = L ? L.spots.filter(s => S.spots.includes(s.id)).length : 0;
      const col = { off: '#3a4a60', locked: '#5b4a6e', new: C.accent, open: C.accent, done: '#3fb950' }[st];
      const tag = st === 'off' ? '' : st === 'locked' ? '🔒 låst' : `${done}/${L.spots.length} undersökta`;
      const attrs = st === 'off' ? 'class="place off" aria-hidden="true"' : `class="place" data-loc="${lid}" tabindex="0" role="button" aria-label="${esc(P.name)}, ${esc(tag)}"`;
      return `<g ${attrs} transform="translate(${P.x},${P.y})">
        ${st === 'new' ? `<circle class="halo" r="30" fill="none" stroke="${col}" stroke-width="3"/>` : ''}
        <g class="pin"><rect x="-22" y="-22" width="44" height="44" rx="12" fill="#0f1b2c" stroke="${col}" stroke-width="${st === 'off' ? 1.5 : 3}"/>
        <text y="8" text-anchor="middle" font-size="22">${st === 'locked' ? '🔒' : P.icon}</text>
        ${st === 'done' ? '<circle cx="18" cy="-18" r="8" fill="#3fb950"/><text x="18" y="-14.5" text-anchor="middle" font-size="10" fill="#fff" font-weight="800">✓</text>' : ''}</g>
        <text class="label" y="40" text-anchor="middle">${esc(P.name)}</text>
        ${st === 'off' ? '' : `<text class="sub" y="54" text-anchor="middle">${esc(tag)}</text>`}
      </g>`;
    }).join('');
    return `<p class="maphint">Klicka på en plats för att undersöka den. Riksväg 70 delar campus i <b>västra</b> (skola och internat) och <b>östra området</b> (naturbruk och teknik).</p>
    <div class="map mapwrap">${mapSvg(pins)}</div>
    <div class="maplegend"><span>✨ Ny plats</span><span>🔒 Låst – hitta rätt ledtråd</span><span>✓ Färdigundersökt</span><span style="opacity:.6">Grå = inte del av det här fallet</span></div>`;
  }
  function mapSvg(pins) {
    const trees = [[820, 40], [850, 95], [905, 35], [940, 90], [975, 55], [800, 110], [960, 130], [990, 20], [760, 60], [920, 140]]
      .map(([x, y]) => `<path d="M${x} ${y - 14} l9 18 h-18z M${x} ${y - 6} l11 20 h-22z" fill="#1f4a3a"/>`).join('');
    const fields = `<rect x="905" y="300" width="80" height="80" rx="6" fill="#1a3326" opacity=".7"/><rect x="640" y="200" width="70" height="50" rx="6" fill="#1a3326" opacity=".6"/>`;
    return `<svg viewBox="0 0 1000 640" role="img" aria-label="Karta över Stiernhööksgymnasiets campus">
      <defs>
        <pattern id="waves" width="40" height="16" patternUnits="userSpaceOnUse"><path d="M0 8 q10 -6 20 0 t20 0" fill="none" stroke="#1d3a57" stroke-width="1.4"/></pattern>
        <radialGradient id="land" cx="60%" cy="40%" r="80%"><stop offset="0" stop-color="#1e2e42"/><stop offset="1" stop-color="#152233"/></radialGradient>
      </defs>
      <rect width="1000" height="640" fill="url(#land)"/>
      <path d="M0 0 H175 Q200 80 170 150 Q150 230 190 300 Q160 330 95 335 Q60 360 85 395 Q150 410 165 445 Q130 520 175 600 L170 640 H0Z" fill="#0c1a2b"/>
      <path d="M0 0 H175 Q200 80 170 150 Q150 230 190 300 Q160 330 95 335 Q60 360 85 395 Q150 410 165 445 Q130 520 175 600 L170 640 H0Z" fill="url(#waves)"/>
      <path d="M175 0 Q200 80 170 150 Q150 230 190 300 Q160 330 95 335 Q60 360 85 395 Q150 410 165 445 Q130 520 175 600 L170 640" fill="none" stroke="#c9d6e3" stroke-opacity=".35" stroke-width="3"/>
      <text x="40" y="200" class="area" style="fill:rgba(140,180,220,.35)">SILJAN</text>
      ${fields}${trees}
      <!-- Dalabanan -->
      <path d="M300 0 Q285 320 300 640" fill="none" stroke="#6b7a8c" stroke-width="5"/>
      <path d="M300 0 Q285 320 300 640" fill="none" stroke="#152233" stroke-width="2.5" stroke-dasharray="7 9"/>
      <text transform="translate(282 330) rotate(-90)" class="sub" text-anchor="middle">DALABANAN</text>
      <!-- Riksväg 70 -->
      <path d="M612 0 Q595 320 612 640" fill="none" stroke="#3b4a5e" stroke-width="22"/>
      <path d="M612 0 Q595 320 612 640" fill="none" stroke="#e8c34a" stroke-width="2" stroke-dasharray="16 14" opacity=".7"/>
      <g transform="translate(612 600)"><rect x="-18" y="-12" width="36" height="24" rx="4" fill="#2b6cb0" stroke="#fff" stroke-width="2"/><text y="5" text-anchor="middle" fill="#fff" font-weight="800" font-size="13">70</text></g>
      <!-- Vägar -->
      <path d="M604 185 Q700 175 790 160 T1000 120" fill="none" stroke="#2f3d50" stroke-width="9"/>
      <text x="930" y="118" class="sub" transform="rotate(-6 930 118)">Dalhallavägen</text>
      <path d="M606 580 Q750 570 1000 595" fill="none" stroke="#2f3d50" stroke-width="9"/>
      <text x="770" y="590" class="sub">Hedslundsvägen</text>
      <path d="M603 430 Q540 430 480 420 Q420 400 420 300" fill="none" stroke="#2f3d50" stroke-width="7"/>
      <text x="530" y="420" class="sub">Masvägen</text>
      <path d="M300 300 Q250 330 160 370" fill="none" stroke="#2f3d50" stroke-width="6"/>
      <path d="M205 210 Q190 280 160 350" fill="none" stroke="#2f3d50" stroke-width="5"/>
      <path d="M160 380 Q150 470 120 560" fill="none" stroke="#2f3d50" stroke-width="3" stroke-dasharray="4 5"/>
      <rect x="520" y="490" width="60" height="40" rx="4" fill="#223247"/><text x="550" y="515" class="sub" text-anchor="middle">P</text>
      <rect x="840" y="580" width="80" height="35" rx="18" fill="none" stroke="#3a5070" stroke-width="2"/>
      <text x="460" y="40" class="area" text-anchor="middle">VÄSTRA OMRÅDET</text>
      <text x="800" y="630" class="area" text-anchor="middle">ÖSTRA OMRÅDET</text>
      <g transform="translate(960 600)"><circle r="20" fill="#0f1b2c" stroke="#3a5070"/><path d="M0 -14 L6 4 L0 0 L-6 4Z" fill="#e9eef5"/><text y="15" text-anchor="middle" class="sub" style="font-size:9px">N</text></g>
      <text x="440" y="630" class="sub" text-anchor="middle">↓ Rättviks centrum ca 1 km</text>
      ${pins}
    </svg>`;
  }

  // ---------- Plats ----------
  function openLocation(lid) {
    const L = C.locations[lid], P = PLACES[lid];
    if (L.locked && !ok(L.locked.requires)) {
      return modal(`<header><div class="ic">🔒</div><div><h2>${esc(P.name)}</h2><p>${esc(P.sub)}</p></div></header>
        <div class="body"><p>${fmt(L.locked.text)}</p></div>`);
    }
    if (!S.visited.includes(lid)) { S.visited.push(lid); save(); }
    const draw = (openId) => {
      const spots = L.spots.map(s => {
        const done = S.spots.includes(s.id), locked = !ok(s.requires), opened = done || openId === s.id;
        const sx = done ? '✓ Undersökt' : locked ? '🔒 ' + (s.lockedText || 'Ni behöver mer information') : s.puzzle ? '🧩 Pussel' : 'Undersök →';
        let inner = '';
        if (opened) {
          inner = `<div class="spot-open">${fmt(s.text)}`;
          if (s.puzzle && !done) {
            inner += `<div class="puzzle"><p><b>🧩 ${fmt(s.puzzle.prompt)}</b></p>
              <form data-s="${s.id}"><input autocomplete="off" aria-label="Svar" placeholder="Skriv svaret …"><button class="btn primary small">Testa</button>
              ${s.puzzle.hint ? `<button type="button" class="btn ghost small ph">Ledtråd</button>` : ''}</form><div class="fb"></div></div>`;
          }
          if (s.puzzle && done && s.puzzle.solvedText) inner += `<p style="margin-top:.6rem">${fmt(s.puzzle.solvedText)}</p>`;
          if (done && s.clue) inner += clueCard(s.clue);
          inner += '</div>';
        }
        return `<div class="spot ${done ? 'done' : ''} ${locked ? 'locked' : ''}" ${locked || opened ? '' : `role="button" tabindex="0" data-s="${s.id}"`}>
          <span class="si">${esc(s.icon || '🔍')}</span><span><span class="st">${esc(s.label)}</span><br><span class="sx">${esc(sx)}</span></span><span></span>${inner}</div>`;
      }).join('');
      return `<header><div class="ic">${P.icon}</div><div><h2>${esc(P.name)}</h2><p>${esc(P.sub)}</p></div></header>
        <div class="body"><p class="intro">${fmt(L.intro)}</p><div class="spots">${spots}</div></div>`;
    };
    const bind = () => {
      $$('.modal .spot[data-s]').forEach(el => {
        const go = () => {
          const s = L.spots.find(x => x.id === el.dataset.s);
          if (!s.puzzle) { S.spots.push(s.id); if (s.clue) giveClue(s.clue); save(); }
          rerender(s.id);
        };
        el.onclick = go; el.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } };
      });
      $$('.modal .puzzle form').forEach(f => {
        const s = L.spots.find(x => x.id === f.dataset.s), inp = $('input', f), fb = $('.fb', f.parentNode);
        setTimeout(() => inp.focus(), 50);
        f.onsubmit = e => {
          e.preventDefault();
          if (s.puzzle.answers.some(a => norm(a) === norm(inp.value)) && inp.value.trim()) {
            S.spots.push(s.id); if (s.clue) giveClue(s.clue); save(); rerender(s.id);
          } else { fb.innerHTML = '<span class="bad">Inte rätt. Läs ledtrådarna igen.</span>'; f.parentNode.classList.remove('shake'); void f.offsetWidth; f.parentNode.classList.add('shake'); }
        };
        const ph = $('.ph', f); if (ph) ph.onclick = () => { fb.innerHTML = '💡 ' + fmt(s.puzzle.hint); };
      });
    };
    const rerender = (openId) => { const m = $('.modal'); const sy = $('.modal-bg').scrollTop; m.innerHTML = closeBtn() + draw(openId); bindClose(); bind(); $('.modal-bg').scrollTop = sy; refreshBehind(); };
    modal(draw(null)); bind();
  }
  function clueCard(c) {
    const t = TYPES[c.type] || TYPES.fysiskt;
    return `<div class="cluecard"><span class="ci">${t.i}</span><div><small>Ny ledtråd i anteckningsblocket · ${t.n}${c.time ? ' · kl. ' + esc(c.time) : ''}</small><div class="ct">${esc(c.title)}</div><div>${fmt(c.text)}</div></div></div>`;
  }

  function giveClue(c) {
    if (has(c.id)) return;
    S.found.push(c.id);
    toast('🔎', 'Ny ledtråd!', c.title);
    const n = S.found.length, tot = CLUES.size;
    if (n === 1) setTimeout(() => vera('Er första ledtråd! Allt hamnar i anteckningsblocket. Ledtrådar med klockslag syns i tidslinjen.', 'first'), 1500);
    if (n === Math.ceil(tot / 2)) setTimeout(() => vera('Ni har hittat hälften av ledtrådarna. Glöm inte att konfrontera de misstänkta med det ni hittat – nya frågor dyker upp under Misstänkta.', 'half'), 1500);
    if (n === tot) setTimeout(() => vera('Imponerande – ni har hittat varenda ledtråd! Dags att anklaga.', 'all'), 1500);
    updateHud();
  }
  function refreshBehind() { if ($('#view')) { renderTab(); } updateHud(); }

  // ---------- Misstänkta ----------
  function suspectsView() {
    return `<p class="maphint">Klicka på en person för att förhöra hen. 🔎 = fråga som låsts upp av en ledtråd.</p>
    <div class="suspects">${C.suspects.map(p => {
      const nq = p.questions.filter(q => q.requires && ok(q.requires) && !S.asked.includes(p.id + '/' + q.id)).length;
      return `<button class="scard" data-p="${p.id}">${nq ? `<span class="badge">${nq} ny</span>` : ''}
        <div class="avatar">${esc(p.emoji)}</div><h3>${esc(p.name)}</h3><p>${esc(p.role)}${p.age ? ', ' + esc(p.age) + ' år' : ''}</p></button>`;
    }).join('')}</div>`;
  }
  function openSuspect(pid) {
    const p = C.suspects.find(x => x.id === pid);
    const draw = () => {
      const asked = p.questions.filter(q => S.asked.includes(p.id + '/' + q.id));
      const avail = p.questions.filter(q => ok(q.requires) && !S.asked.includes(p.id + '/' + q.id));
      const lockedN = p.questions.filter(q => !ok(q.requires)).length;
      return `<header><div class="avatar" style="margin:0">${esc(p.emoji)}</div><div><h2>${esc(p.name)}</h2><p>${esc(p.role)}${p.age ? ', ' + esc(p.age) + ' år' : ''}</p></div></header>
      <div class="body"><p>${fmt(p.bio)}</p><div class="alibi"><b>Påstår:</b> ${fmt(p.alibi)}</div>
        <div class="chat">${asked.map(q => `<div class="bubble me">${fmt(q.q)}</div><div class="bubble them"><b>${esc(p.name.split(' ')[0])}</b>${fmt(q.a)}${q.clue ? clueCard(q.clue) : ''}</div>`).join('')}</div>
        <div class="chat" style="margin-top:1rem">${avail.map(q => `<button class="qbtn ${q.requires ? 'ev new' : ''}" data-q="${q.id}">${fmt(q.q)}</button>`).join('')}
        ${!avail.length ? `<p class="empty">${lockedN ? `Fler frågor låses upp när ni hittar fler bevis (${lockedN} kvar).` : 'Ni har ställt alla frågor.'}</p>` : (lockedN ? `<p class="sx" style="color:var(--muted);font-size:.85rem">🔒 ${lockedN} fråga/frågor till låses upp av bevis.</p>` : '')}</div></div>`;
    };
    const bind = () => $$('.modal .qbtn').forEach(b => b.onclick = () => {
      const q = p.questions.find(x => x.id === b.dataset.q);
      S.asked.push(p.id + '/' + q.id); if (q.clue) giveClue(q.clue); save();
      const m = $('.modal'); m.innerHTML = closeBtn() + draw(); bindClose(); bind(); refreshBehind();
      const bubbles = $$('.modal .bubble.them'); if (bubbles.length) bubbles[bubbles.length - 1].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
    modal(draw()); bind();
  }

  // ---------- Anteckningar ----------
  function notesView() {
    const list = S.found.map(i => CLUES.get(i)).filter(Boolean).filter(c => filter === 'alla' || (filter === 'stjarna' ? S.stars.includes(c.id) : c.type === filter));
    const fl = [['alla', 'Alla'], ['stjarna', '⭐ Viktiga'], ...Object.entries(TYPES).map(([k, t]) => [k, t.i + ' ' + t.n])];
    return `<div class="notes-grid"><div>
      <h3 class="h">Ledtrådar (${S.found.length}/${CLUES.size})</h3>
      <div class="filters">${fl.map(([k, n]) => `<button data-f="${k}" class="${filter === k ? 'on' : ''}">${n}</button>`).join('')}</div>
      <div class="cluelist">${list.length ? list.map(c => `<div class="clue"><span>${(TYPES[c.type] || TYPES.fysiskt).i}</span>
        <div><div class="ct">${esc(c.title)}</div><div>${fmt(c.text)}</div><small>${esc(c.where)}${c.time ? ' · kl. ' + esc(c.time) : ''}</small></div>
        <button class="star ${S.stars.includes(c.id) ? 'on' : ''}" data-c="${c.id}" aria-label="Markera som viktig">⭐</button></div>`).join('') : '<p class="empty">Inga ledtrådar här än. Undersök platser på kartan!</p>'}</div>
    </div><div>
      <h3 class="h">Misstankematris</h3>
      <p style="color:var(--muted);font-size:.85rem;margin-bottom:.5rem">Klicka för att växla ? → ✓ → ✗</p>
      <table class="matrix"><thead><tr><th>Misstänkt</th><th>Motiv</th><th>Möjlighet</th><th>Alibi håller</th></tr></thead><tbody>
      ${C.suspects.map(p => `<tr><td>${esc(p.emoji)} ${esc(p.name)}</td>${['motiv', 'moj', 'alibi'].map(k => { const key = p.id + ':' + k, v = S.matrix[key] || ''; return `<td><button class="mx ${v}" data-k="${key}" aria-label="${esc(p.name)} ${k}">${{ '': '?', y: '✓', n: '✗' }[v]}</button></td>`; }).join('')}</tr>`).join('')}
      </tbody></table>
      <h3 class="h" style="margin-top:1.4rem">Egna anteckningar</h3>
      <textarea class="mynotes" placeholder="Teorier, frågor, misstankar …">${esc(S.notes)}</textarea>
    </div></div>`;
  }

  // ---------- Tidslinje ----------
  function timelineView() {
    const items = S.found.map(i => CLUES.get(i)).filter(c => c && c.time);
    const evening = Array.from(CLUES.values()).some(c => c.time && +c.time.slice(0, 2) >= 12);
    const mins = t => { const h = +t.slice(0, 2), m = +t.slice(3); return (evening && h < 12 ? h + 24 : h) * 60 + m; };
    items.sort((a, b) => mins(a.time) - mins(b.time));
    const total = Array.from(CLUES.values()).filter(c => c.time).length;
    return `<p class="maphint">Ledtrådar med klockslag hamnar här i tidsordning (${items.length}/${total}). Leta efter luckor och alibin som inte går ihop.</p>
    ${items.length ? `<div class="timeline">${items.map(c => `<div class="tl"><time>${esc(c.time)}</time><span class="tt">${S.stars.includes(c.id) ? '⭐ ' : ''}${esc(c.timeText || c.title)}</span><small>${esc(c.title)} · ${esc(c.where)}</small></div>`).join('')}</div>`
      : '<p class="empty">Inga tidsangivelser ännu.</p>'}`;
  }

  // ---------- Tips ----------
  function openHints() {
    const draw = () => `<header><div class="ic">💡</div><div><h2>Tips från Vera</h2><p>Varje tips kostar 5 poäng</p></div></header>
      <div class="body">${C.hints.slice(0, S.hints).map((h, i) => `<div class="verabox"><b>Tips ${i + 1}:</b> ${fmt(h)}</div>`).join('') || '<p>Har ni kört fast? Vera kan ge er en knuff i rätt riktning.</p>'}
      ${S.hints < C.hints.length && !S.finished ? `<button class="btn primary" id="nexthint" style="margin-top:.8rem">Visa tips ${S.hints + 1} av ${C.hints.length} (−5 poäng)</button>` : '<p style="margin-top:.8rem;color:var(--muted)">Inga fler tips.</p>'}</div>`;
    modal(draw());
    const bind = () => { const b = $('#nexthint'); if (b) b.onclick = () => { S.hints++; save(); $('.modal').innerHTML = closeBtn() + draw(); bindClose(); bind(); }; };
    bind();
  }

  // ---------- Anklagelse ----------
  function openAccuse(forced) {
    const A = { step: 0, who: null, why: null, ev: [] };
    const sol = C.solution;
    const draw = () => {
      const steps = `<div class="steps">${[0, 1, 2].map(i => `<span class="${i <= A.step ? 'on' : ''}"></span>`).join('')}</div>`;
      let body = '';
      if (A.step === 0) body = `<h3 class="h">1. Vem är gärningspersonen?</h3><div class="picks">${C.suspects.map(p => `<button class="pick ${A.who === p.id ? 'on' : ''}" data-who="${p.id}" ${S.wrong.includes(p.id) ? 'disabled style="opacity:.4"' : ''}><div class="em">${esc(p.emoji)}</div><b>${esc(p.name)}</b><br><small>${esc(p.role)}</small></button>`).join('')}</div>`;
      if (A.step === 1) body = `<h3 class="h">2. Varför gjorde hen det?</h3><div class="picks list">${sol.motives.map(m => `<button class="pick ${A.why === m.id ? 'on' : ''}" data-why="${m.id}">${fmt(m.text)}</button>`).join('')}</div>`;
      if (A.step === 2) {
        const found = S.found.map(i => CLUES.get(i)).filter(Boolean);
        body = `<h3 class="h">3. Välj de tre starkaste bevisen (${A.ev.length}/3)</h3>
        ${found.length < 3 ? '<p class="bad">Ni har för få ledtrådar – välj så många ni kan.</p>' : ''}
        <div class="picks list">${found.map(c => `<button class="pick ${A.ev.includes(c.id) ? 'on' : ''}" data-ev="${c.id}">${(TYPES[c.type] || TYPES.fysiskt).i} <b>${esc(c.title)}</b><br><small>${esc(c.text)}</small></button>`).join('')}</div>`;
      }
      const canNext = (A.step === 0 && A.who) || (A.step === 1 && A.why) || (A.step === 2 && (A.ev.length === 3 || (S.found.length < 3 && A.ev.length === S.found.length)));
      return `<header><div class="ic">⚖️</div><div><h2>${forced ? 'Tiden är ute!' : 'Anklaga'}</h2><p>${forced ? 'Vera behöver ert svar nu.' : `Försök ${S.attempts + 1} av 2`}</p></div></header>
        <div class="body">${steps}${body}
        <div style="display:flex;justify-content:space-between;margin-top:1.2rem;gap:.5rem">
          <button class="btn ghost" id="aback">${A.step === 0 ? (forced ? '' : 'Avbryt') : '← Tillbaka'}</button>
          <button class="btn primary" id="anext" ${canNext ? '' : 'disabled'}>${A.step === 2 ? '⚖️ Anklaga!' : 'Nästa →'}</button></div></div>`;
    };
    const bind = () => {
      $$('.modal [data-who]').forEach(b => b.onclick = () => { A.who = b.dataset.who; re(); });
      $$('.modal [data-why]').forEach(b => b.onclick = () => { A.why = b.dataset.why; re(); });
      $$('.modal [data-ev]').forEach(b => b.onclick = () => { const i = b.dataset.ev; A.ev = A.ev.includes(i) ? A.ev.filter(x => x !== i) : (A.ev.length < 3 ? [...A.ev, i] : A.ev); re(); });
      const back = $('#aback'); if (!A.step && forced) back.style.visibility = 'hidden';
      back.onclick = () => { if (A.step) { A.step--; re(); } else closeModal(); };
      $('#anext').onclick = () => { if (A.step < 2) { A.step++; re(); } else judge(A, forced); };
    };
    const re = () => { $('.modal').innerHTML = (forced ? '' : closeBtn()) + draw(); if (!forced) bindClose(); bind(); };
    modal(draw(), forced); bind();
  }

  function judge(A, forced) {
    const sol = C.solution, right = A.who === sol.culprit;
    if (!right && S.attempts === 0 && !forced) {
      S.attempts = 1; S.wrong.push(A.who); save();
      const p = C.suspects.find(x => x.id === A.who);
      modal(`<header><div class="ic">📞</div><div><h2>Vera ringer upp …</h2><p>Försök 1 av 2</p></div></header>
        <div class="body"><div class="verabox">”Jag har kontrollerat ${esc(p.name)}. ${fmt(sol.innocent[A.who] || 'Hen har ett alibi som håller.')} Ni har <b>ett försök kvar</b> – och det kostar 15 poäng. Gå tillbaka till bevisen.”</div>
        <button class="btn primary" id="cont">Fortsätt utreda</button></div>`);
      $('#cont').onclick = closeModal;
      return;
    }
    const motiveOk = !!sol.motives.find(m => m.id === A.why && m.correct);
    const evOk = A.ev.filter(e => sol.keyEvidence.includes(e)).length;
    let pts = (right ? 50 : 0) + (motiveOk ? 20 : 0) + evOk * 10 - S.hints * 5 - S.attempts * 15;
    pts = Math.max(0, Math.min(100, pts));
    S.finished = true;
    S.result = { right, motiveOk, evOk, pts, who: A.who, why: A.why, ev: A.ev, time: S.elapsed };
    save(); clearInterval(tick);
    try { const d = JSON.parse(localStorage.getItem('mm-stiernhook-done') || '{}'); d[C.id] = Math.max(d[C.id] || 0, pts); localStorage.setItem('mm-stiernhook-done', JSON.stringify(d)); } catch (e) { }
    showFinal();
  }

  function showFinal() {
    const R = S.result, sol = C.solution; if (!R) return;
    const culprit = C.suspects.find(p => p.id === sol.culprit);
    const rank = R.pts >= 90 ? ['Mästerdetektiv', '⭐⭐⭐'] : R.pts >= 70 ? ['Kriminalinspektör', '⭐⭐☆'] : R.pts >= 45 ? ['Polisaspirant', '⭐☆☆'] : ['Praktikant på stationen', '☆☆☆'];
    const t = R.time;
    modal(`<header><div class="ic">${R.right ? '🏆' : '🕯️'}</div><div><h2>${R.right ? 'Fallet är löst!' : 'Gärningspersonen gick fri …'}</h2><p>${esc(C.title)}</p></div></header>
      <div class="body"><div class="result">
        <div class="stars">${rank[1]}</div><div class="score">${R.pts}</div><div class="rank">${rank[0]}</div>
        <div class="breakdown">
          <div><span>Rätt gärningsperson</span><span class="${R.right ? 'ok' : 'bad'}">${R.right ? '+50' : '0'}</span></div>
          <div><span>Rätt motiv</span><span class="${R.motiveOk ? 'ok' : 'bad'}">${R.motiveOk ? '+20' : '0'}</span></div>
          <div><span>Starka bevis (${R.evOk}/3)</span><span class="${R.evOk ? 'ok' : 'bad'}">+${R.evOk * 10}</span></div>
          ${S.hints ? `<div><span>Tips (${S.hints} st)</span><span class="bad">−${S.hints * 5}</span></div>` : ''}
          ${S.attempts ? `<div><span>Felaktig anklagelse</span><span class="bad">−15</span></div>` : ''}
          <div><span>Ledtrådar hittade</span><span>${S.found.length}/${CLUES.size}</span></div>
          <div><span>Tid</span><span>${Math.floor(t / 60)} min ${t % 60} s</span></div>
        </div>
      </div>
      <h3 class="h">Lösningen: ${esc(culprit.emoji)} ${esc(culprit.name)}</h3>
      <div class="reveal">${sol.reveal.map(p => `<p>${fmt(p)}</p>`).join('')}</div>
      <p style="margin:.6rem 0"><b>Motiv:</b> ${fmt(sol.motives.find(m => m.correct).text)}</p>
      <p><b>Nyckelbevis:</b></p><ul style="margin:0 0 1rem 1.2rem">${sol.keyEvidence.map(k => { const c = CLUES.get(k); return `<li>${has(k) ? '✅' : '❌'} ${esc(c.title)}${R.ev.includes(k) ? ' <b class="ok">(ni valde)</b>' : ''}</li>`; }).join('')}</ul>
      ${sol.epilogue ? `<div class="verabox">${fmt(sol.epilogue)}</div>` : ''}
      <div style="display:flex;gap:.6rem;flex-wrap:wrap;margin-top:1rem">
        <a class="btn primary" href="index.html">Spela ett annat fall</a>
        <button class="btn ghost" id="again">Spela igen</button>
        <button class="btn ghost" id="stay">Titta på bevisen</button>
      </div></div>`);
    $('#again').onclick = reset;
    $('#stay').onclick = closeModal;
  }

  // ---------- Modal, toast, Vera ----------
  function closeBtn() { return '<button class="close" aria-label="Stäng">✕</button>'; }
  function bindClose() { const b = $('.modal .close'); if (b) b.onclick = closeModal; }
  function modal(html, forced) {
    closeModal(true);
    modalForced = !!forced;
    const bg = document.createElement('div');
    bg.className = 'modal-bg' + (forced ? ' forced' : '');
    bg.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${forced ? '' : closeBtn()}${html}</div>`;
    if (!forced) bg.addEventListener('mousedown', e => { if (e.target === bg) closeModal(); });
    document.body.appendChild(bg); bindClose();
    const f = $('.modal button, .modal [tabindex]', bg); if (f) f.focus({ preventScroll: true });
  }
  function closeModal(silent) {
    $$('.modal-bg').forEach(m => m.remove());
    modalForced = false;
    if (silent !== true && $('#view')) { renderTab(); updateHud(); }
  }
  function toast(icon, title, text, cls) {
    const t = document.createElement('div');
    t.className = 'toast ' + (cls || '');
    t.innerHTML = `<span class="ti">${icon}</span><div><b>${esc(title)}</b>${fmt(text)}</div>`;
    const box = $('#toasts'); box.appendChild(t);
    while (box.children.length > 3) box.firstElementChild.remove();
    setTimeout(() => { t.style.transition = 'opacity .4s'; t.style.opacity = '0'; setTimeout(() => t.remove(), 400); }, cls === 'vera' ? 9000 : 3800);
  }
  function vera(text, key) {
    if (key && S.vera.includes(key)) return;
    if (key) { S.vera.push(key); save(); }
    toast('📱', 'Inspektör Vera Siljegren', text, 'vera');
  }

  function hexA(hex, a) { const n = parseInt(hex.replace('#', ''), 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; }

  function snow() {
    const cv = $('#snow'); if (!cv || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = cv.getContext('2d'); let W, H; const flakes = [];
    const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
    size(); addEventListener('resize', size);
    for (let i = 0; i < 70; i++) flakes.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2 + .6, s: Math.random() * .6 + .25, d: Math.random() * 6 });
    (function frame() {
      if (!document.hidden) {
        ctx.clearRect(0, 0, W, H); ctx.fillStyle = 'rgba(255,255,255,.55)';
        flakes.forEach(f => { f.y += f.s; f.d += .01; f.x += Math.sin(f.d) * .3; if (f.y > H) { f.y = -5; f.x = Math.random() * W; } ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill(); });
      }
      requestAnimationFrame(frame);
    })();
  }
})();
