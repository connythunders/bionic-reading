/* Tomtens vikarie – ljud.js
 * Chiptune-musik och ljudeffekter, enbart Web Audio API (inga ljudfiler).
 * Melodier: traditionella och upphovsrättsfria
 *   meny  – "O Tannenbaum" (trad. tysk folkmelodi)
 *   flyg  – "Jingle Bells" (J. Pierpont, 1857)
 *   land  – "God Rest Ye Merry Gentlemen" (trad. engelsk)
 *   final – "Deck the Halls" (trad. walesisk)
 */
(function () {
  "use strict";

  var AC = window.AudioContext || window.webkitAudioContext || null;

  var ctx = null;
  var master = null, musicBus = null, sfxBus = null;
  var noiseBuf = null, pulse25 = null, pulse12 = null;

  var MASTER_BAS = 0.25;   // total volym
  var MUSIK_NIVA = 0.4;    // musiken lägre än effekterna
  var SFX_NIVA = 1.0;

  var volym = 1;
  var muted = false;
  try { muted = window.localStorage.getItem("tv-mute") === "1"; } catch (e) { /* ignorera */ }

  /* ---------- Noter ---------- */
  var SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  function midiOf(name) {
    var m = /^([A-G])(#|b)?(-?\d)$/.exec(name);
    if (!m) return null;
    var s = SEMI[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0);
    return 12 * (parseInt(m[3], 10) + 1) + s;
  }
  function freqOf(midi) { return 440 * Math.pow(2, (midi - 69) / 12); }

  /* ---------- Låtar ----------
   * melodi: "NOT:längd" i sextondelar, "-" = paus, "|" = taktstreck.
   * ackord: ett per takt (styr bas och arpeggio).
   * bas/arp: mallar per takt [steg, ton, längd], ton: R=grundton, 3=ters, 5=kvint, O=oktav.
   * trummor: ett tecken per steg: k=bastrumma, s=virvel, h=hi-hat, b=bjällra.
   */
  var LATAR = {
    meny: { // O Tannenbaum, F-dur, 3/4, lugn
      bpm: 80, takt: 12, lead: "triangle", leadGain: 0.30, leadTransp: 12, leadLen: 0.92,
      melodi:
        "F4:3 F4:1 F4:6 G4:2 | A4:3 A4:1 A4:6 A4:2 | G4:2 A4:2 Bb4:4 E4:4 | G4:4 F4:4 -:2 C5:2 |" +
        "C5:2 A4:2 D5:6 C5:2 | C5:2 Bb4:2 Bb4:6 Bb4:2 | Bb4:2 G4:2 C5:6 Bb4:2 | Bb4:2 A4:2 A4:4 C4:4 |" +
        "F4:3 F4:1 F4:6 G4:2 | A4:3 A4:1 A4:6 A4:2 | G4:2 A4:2 Bb4:4 E4:4 | F4:8 C4:4",
      ackord: "F F C7 F F C7 C7 F F F C7 F",
      bas: [[0, "R", 7], [8, "5", 3]], basGain: 0.32,
      arp: [[0, "R", 2], [2, "3", 2], [4, "5", 2], [6, "O", 2], [8, "5", 2], [10, "3", 2]],
      arpWave: "p12", arpGain: 0.035, arpOkt: 4,
      trummor: "....b...b...", trumGain: 0.5
    },
    flyg: { // Jingle Bells, G-dur, 4/4, snabb
      bpm: 168, takt: 16, lead: "p25", leadGain: 0.16, leadTransp: 0, leadLen: 0.85,
      melodi:
        // Vers: "Dashing through the snow ..."
        "D4:4 B4:4 A4:4 G4:4 | D4:12 D4:2 D4:2 | D4:4 B4:4 A4:4 G4:4 | E4:16 |" +
        "E4:4 C5:4 B4:4 A4:4 | F#4:16 | D5:4 D5:4 C5:4 A4:4 | B4:16 |" +
        "D4:4 B4:4 A4:4 G4:4 | D4:16 | D4:4 B4:4 A4:4 G4:4 | E4:12 E4:4 |" +
        "E4:4 C5:4 B4:4 A4:4 | D5:4 D5:4 D5:4 D5:4 | E5:4 D5:4 C5:4 A4:4 | G4:12 -:4 |" +
        // Refräng: "Jingle bells, jingle bells ..."
        "B4:4 B4:4 B4:8 | B4:4 B4:4 B4:8 | B4:4 D5:4 G4:6 A4:2 | B4:16 |" +
        "C5:4 C5:4 C5:6 C5:2 | C5:4 B4:4 B4:4 B4:2 B4:2 | B4:4 A4:4 A4:4 B4:4 | A4:8 D5:8 |" +
        "B4:4 B4:4 B4:8 | B4:4 B4:4 B4:8 | B4:4 D5:4 G4:6 A4:2 | B4:16 |" +
        "C5:4 C5:4 C5:6 C5:2 | C5:4 B4:4 B4:4 B4:2 B4:2 | D5:4 D5:4 C5:4 A4:4 | G4:16",
      ackord: "G G G C C D7 D7 G G G G C C D7 D7 G " +
              "G G G G C G A7 D7 G G G G C G D7 G",
      bas: [[0, "R", 2], [2, "R", 2], [4, "5", 2], [6, "5", 2], [8, "O", 2], [10, "O", 2], [12, "5", 2], [14, "5", 2]],
      basGain: 0.42,
      arp: null,
      trummor: "k.h.s.h.k.k.s.hh", trumGain: 0.9
    },
    land: { // God Rest Ye Merry Gentlemen, e-moll, 4/4, lugn och nyfiken
      bpm: 92, takt: 16, lead: "p12", leadGain: 0.12, leadTransp: 12, leadLen: 0.55,
      melodi:
        "E4:4 B4:4 B4:4 A4:4 | G4:4 F#4:4 E4:4 D4:4 | E4:4 F#4:4 G4:4 A4:4 | B4:12 E4:4 |" +
        "E4:4 B4:4 B4:4 A4:4 | G4:4 F#4:4 E4:4 D4:4 | E4:4 F#4:4 G4:4 A4:4 | B4:12 B4:4 |" +
        "C5:4 A4:4 B4:4 C5:4 | D5:4 E5:4 B4:4 A4:4 | G4:4 E4:4 F#4:4 G4:4 | A4:8 G4:4 A4:4 |" +
        "B4:8 C5:4 B4:4 | B4:4 A4:4 G4:4 F#4:4 | E4:12 E4:4",
      ackord: "Em Em Em B Em Em Em B Am G Em Am Em B Em",
      bas: [[0, "R", 5], [8, "5", 5]], basGain: 0.34,
      arp: [[4, "3", 1], [12, "5", 1]], arpWave: "triangle", arpGain: 0.08, arpOkt: 5,
      trummor: "k...h.......h...", trumGain: 0.4
    },
    final: { // Deck the Halls, G-dur, 4/4, festlig
      bpm: 138, takt: 16, lead: "p25", leadGain: 0.16, leadTransp: 0, leadLen: 0.85,
      melodi:
        "D5:6 C5:2 B4:4 A4:4 | G4:4 A4:4 B4:4 G4:4 | A4:2 B4:2 C5:2 A4:2 B4:6 A4:2 | G4:4 F#4:4 G4:8 |" +
        "D5:6 C5:2 B4:4 A4:4 | G4:4 A4:4 B4:4 G4:4 | A4:2 B4:2 C5:2 A4:2 B4:6 A4:2 | G4:4 F#4:4 G4:8 |" +
        "A4:6 B4:2 C5:4 A4:4 | B4:6 C5:2 D5:4 A4:4 | B4:2 C#5:2 D5:4 E5:2 F#5:2 G5:4 | F#5:4 E5:4 D5:8 |" +
        "D5:6 C5:2 B4:4 A4:4 | G4:4 A4:4 B4:4 G4:4 | A4:2 B4:2 C5:2 A4:2 B4:6 A4:2 | G4:4 F#4:4 G4:8",
      ackord: "G G D7 G G G D7 G D7 G A D G G D7 G",
      bas: [[0, "R", 3], [4, "5", 3], [8, "O", 3], [12, "5", 3]], basGain: 0.42,
      arp: [[0, "R", 1], [2, "3", 1], [4, "5", 1], [6, "O", 1], [8, "R", 1], [10, "3", 1], [12, "5", 1], [14, "O", 1]],
      arpWave: "p12", arpGain: 0.04, arpOkt: 4,
      trummor: "k.h.s.h.k.h.s.hk", trumGain: 0.85
    }
  };

  function ackordToner(namn) {
    var m = /^([A-G])(#|b)?(m)?/.exec(namn);
    var rot = SEMI[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0);
    return { rot: rot, ters: m[3] ? 3 : 4 };
  }
  function intervall(kod, a) {
    return kod === "R" ? 0 : kod === "3" ? a.ters : kod === "5" ? 7 : 12;
  }

  // Bygger händelser per steg för en låt (görs en gång per låt).
  function bygg(namn) {
    var L = LATAR[namn];
    if (L.steg) return L;
    var takter = L.melodi.split("|");
    var ackord = L.ackord.trim().split(/\s+/);
    var total = takter.length * L.takt;
    var ev = [];
    for (var i = 0; i < total; i++) ev.push([]);
    if (ackord.length !== takter.length) console.warn("LJUD: " + namn + " har fel antal ackord");
    var pos = 0;
    takter.forEach(function (t, ti) {
      var sum = 0;
      t.trim().split(/\s+/).forEach(function (tok) {
        var p = tok.split(":"), len = parseInt(p[1], 10);
        if (p[0] !== "-") {
          var md = midiOf(p[0]);
          if (md === null) console.warn("LJUD: okänd not " + tok);
          else ev[pos + sum].push({ i: "lead", f: freqOf(md + L.leadTransp), l: len });
        }
        sum += len;
      });
      if (sum !== L.takt) console.warn("LJUD: " + namn + " takt " + (ti + 1) + " har längd " + sum);
      var a = ackordToner(ackord[ti] || ackord[0]);
      L.bas.forEach(function (b) {
        ev[pos + b[0]].push({ i: "bas", f: freqOf(36 + a.rot + intervall(b[1], a)), l: b[2] });
      });
      if (L.arp) L.arp.forEach(function (b) {
        ev[pos + b[0]].push({ i: "arp", f: freqOf(12 * (L.arpOkt + 1) + a.rot + intervall(b[1], a)), l: b[2] });
      });
      for (var s = 0; s < L.takt; s++) {
        var c = L.trummor.charAt(s);
        if (c && c !== ".") ev[pos + s].push({ i: c });
      }
      pos += L.takt;
    });
    L.steg = ev;
    L.total = total;
    return L;
  }

  /* ---------- Ljudkällor ---------- */
  function vag(osc, typ) {
    if (typ === "p25" && pulse25) osc.setPeriodicWave(pulse25);
    else if (typ === "p12" && pulse12) osc.setPeriodicWave(pulse12);
    else if (typ === "p25" || typ === "p12") osc.type = "square";
    else osc.type = typ;
  }
  function pulsVag(d) {
    var n = 64, re = new Float32Array(n), im = new Float32Array(n);
    for (var k = 1; k < n; k++) {
      re[k] = Math.sin(2 * Math.PI * k * d) / (Math.PI * k);
      im[k] = (1 - Math.cos(2 * Math.PI * k * d)) / (Math.PI * k);
    }
    return ctx.createPeriodicWave(re, im);
  }

  // Generisk ton med enkel envelope och valfri glidning.
  function ton(dest, typ, f, t, dur, g, f2, attack) {
    var o = ctx.createOscillator(), v = ctx.createGain();
    vag(o, typ);
    o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    var a = attack || 0.005;
    v.gain.setValueAtTime(0.0001, t);
    v.gain.linearRampToValueAtTime(g, t + a);
    v.gain.setValueAtTime(g, t + Math.max(a, dur * 0.6));
    v.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(v); v.connect(dest);
    o.start(t); o.stop(t + dur + 0.02);
  }

  function brus(dest, t, dur, g, filtTyp, filtF, q) {
    var s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), v = ctx.createGain();
    s.buffer = noiseBuf;
    fl.type = filtTyp; fl.frequency.value = filtF; fl.Q.value = q || 0.7;
    v.gain.setValueAtTime(g, t);
    v.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(fl); fl.connect(v); v.connect(dest);
    s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.02);
  }

  function trumma(dest, c, t, g) {
    if (c === "k") ton(dest, "sine", 150, t, 0.14, 0.9 * g, 45, 0.002);
    else if (c === "s") { brus(dest, t, 0.12, 0.35 * g, "bandpass", 1800, 0.8); ton(dest, "triangle", 220, t, 0.06, 0.2 * g, 140, 0.002); }
    else if (c === "h") brus(dest, t, 0.035, 0.18 * g, "highpass", 7000);
    else if (c === "b") { brus(dest, t, 0.09, 0.10 * g, "bandpass", 9000, 3); brus(dest, t + 0.03, 0.07, 0.07 * g, "bandpass", 7500, 3); }
  }

  /* ---------- Musik-schemaläggare ---------- */
  var LOOKAHEAD_MS = 25, AHEAD = 0.15;
  var aktivLat = null;      // namn på låten som spelas
  var onskadLat = null;     // önskad låt (även före init)
  var spel = null;          // { L, gain, steg, nasta }
  var timer = null;

  function stegTid(L) { return 60 / L.bpm / 4; }

  function schemalagg() {
    timer = null;
    if (!ctx || !spel) return;
    var L = spel.L, sd = stegTid(L), nu = ctx.currentTime;
    if (spel.nasta < nu - 0.2) spel.nasta = nu + 0.05; // efter paus: hoppa ikapp utan smatter
    while (spel.nasta < nu + AHEAD) {
      var t = spel.nasta, evs = L.steg[spel.steg];
      for (var i = 0; i < evs.length; i++) {
        var e = evs[i];
        if (e.i === "lead") ton(spel.gain, L.lead, e.f, t, e.l * sd * L.leadLen, L.leadGain, 0, 0.008);
        else if (e.i === "bas") ton(spel.gain, "triangle", e.f, t, e.l * sd * 0.9, L.basGain, 0, 0.006);
        else if (e.i === "arp") ton(spel.gain, L.arpWave, e.f, t, e.l * sd * 0.8, L.arpGain, 0, 0.004);
        else trumma(spel.gain, e.i, t, L.trumGain * 0.5);
      }
      spel.steg = (spel.steg + 1) % L.total;
      spel.nasta += sd;
    }
    startaTimer();
  }
  function startaTimer() {
    if (timer === null && spel && ctx && !document.hidden) timer = setTimeout(schemalagg, LOOKAHEAD_MS);
  }
  function stoppaTimer() {
    if (timer !== null) { clearTimeout(timer); timer = null; }
  }

  function bytLat(namn) {
    if (!ctx) return;
    if (namn === aktivLat && spel) return;
    var nu = ctx.currentTime;
    // tona ut gammal låt
    if (spel) {
      var g = spel.gain;
      g.gain.cancelScheduledValues(nu);
      g.gain.setValueAtTime(g.gain.value, nu);
      g.gain.linearRampToValueAtTime(0, nu + 0.4);
      setTimeout(function () { try { g.disconnect(); } catch (e) { /* ok */ } }, 700);
      spel = null;
    }
    stoppaTimer();
    aktivLat = namn;
    if (!namn || !LATAR[namn]) { aktivLat = null; return; }
    var L = bygg(namn);
    var ng = ctx.createGain();
    ng.gain.setValueAtTime(0, nu);
    ng.gain.linearRampToValueAtTime(1, nu + 0.45);
    ng.connect(musicBus);
    spel = { L: L, gain: ng, steg: 0, nasta: nu + 0.08 };
    schemalagg();
  }

  /* ---------- Effekter ---------- */
  var senast = {};
  var SFX = {
    klapp: function (d, t) { // släpp klapp: kort "swish" nedåt
      ton(d, "p25", 700, t, 0.12, 0.18, 260);
      brus(d, t, 0.1, 0.06, "bandpass", 2500, 1);
    },
    traff: function (d, t) { // klapp i skorsten: glad arpeggio
      [1047, 1319, 1568, 2093].forEach(function (f, i) { ton(d, "p25", f, t + i * 0.055, 0.09, 0.16); });
      ton(d, "triangle", 2093, t + 0.22, 0.25, 0.18);
    },
    miss: function (d, t) { // mjuk "bonk" nedåt
      ton(d, "triangle", 330, t, 0.12, 0.35, 250);
      ton(d, "triangle", 247, t + 0.11, 0.18, 0.3, 175);
    },
    mynt: function (d, t) { // pepparkaka: klassiskt mynt-pling
      ton(d, "p25", 988, t, 0.06, 0.16);
      ton(d, "p25", 1319, t + 0.06, 0.2, 0.16);
    },
    skada: function (d, t) { // krock
      brus(d, t, 0.25, 0.35, "lowpass", 1400);
      ton(d, "square", 220, t, 0.3, 0.14, 55);
    },
    powerup: function (d, t) { // stigande arpeggio
      [523, 659, 784, 1047, 659, 784, 1047, 1319].forEach(function (f, i) {
        ton(d, "p25", f, t + i * 0.045, 0.07, 0.13);
      });
      ton(d, "triangle", 1568, t + 0.36, 0.3, 0.2);
    },
    ratt: function (d, t) { // rätt svar: två ljusa toner uppåt
      ton(d, "p25", 784, t, 0.1, 0.15);
      ton(d, "p25", 1175, t + 0.1, 0.22, 0.15);
      ton(d, "triangle", 1568, t + 0.1, 0.25, 0.15);
    },
    fel: function (d, t) { // fel svar: två mjuka toner nedåt
      ton(d, "triangle", 233, t, 0.15, 0.4);
      ton(d, "triangle", 185, t + 0.15, 0.25, 0.4);
      ton(d, "p12", 185, t + 0.15, 0.2, 0.05);
    },
    kop: function (d, t) { // köp: "ka-tjing"
      brus(d, t, 0.04, 0.2, "highpass", 3000);
      ton(d, "p25", 1568, t + 0.05, 0.08, 0.14);
      ton(d, "p25", 2093, t + 0.12, 0.25, 0.14);
    },
    landa: function (d, t) { // glidning ner + mjuk duns
      ton(d, "triangle", 900, t, 0.4, 0.3, 220, 0.02);
      ton(d, "sine", 120, t + 0.38, 0.18, 0.6, 50, 0.003);
      brus(d, t + 0.38, 0.15, 0.12, "lowpass", 800);
    },
    start: function (d, t) { // kort startsignal
      [523, 659, 784].forEach(function (f, i) { ton(d, "p25", f, t + i * 0.08, 0.08, 0.15); });
      ton(d, "p25", 1047, t + 0.24, 0.3, 0.15);
      ton(d, "triangle", 523, t + 0.24, 0.3, 0.25);
    },
    klick: function (d, t) {
      ton(d, "square", 1500, t, 0.03, 0.08, 1200, 0.001);
    },
    fanfar: function (d, t) { // festlig fanfar (G – C – E – G, sedan ackord)
      var s = [[392, 0, 0.1], [523, 0.1, 0.1], [659, 0.2, 0.1], [784, 0.3, 0.25], [659, 0.55, 0.1], [784, 0.65, 0.6]];
      s.forEach(function (n) { ton(d, "p25", n[0], t + n[1], n[2], 0.15); });
      ton(d, "p12", 523, t + 0.65, 0.6, 0.08);
      ton(d, "p12", 659, t + 0.65, 0.6, 0.06);
      ton(d, "triangle", 131, t + 0.3, 0.95, 0.35);
      brus(d, t + 0.65, 0.4, 0.08, "bandpass", 8000, 2);
    },
    varning: function (d, t) { // tvåtonslarm, dämpat
      for (var i = 0; i < 2; i++) {
        ton(d, "triangle", 880, t + i * 0.3, 0.14, 0.3);
        ton(d, "triangle", 660, t + i * 0.3 + 0.15, 0.14, 0.3);
      }
    }
  };

  /* ---------- Volym ---------- */
  function masterNiva() { return muted ? 0 : MASTER_BAS * volym; }
  function uppdateraMaster() {
    if (!master) return;
    var nu = ctx.currentTime;
    master.gain.cancelScheduledValues(nu);
    master.gain.setValueAtTime(master.gain.value, nu);
    master.gain.linearRampToValueAtTime(masterNiva(), nu + 0.08);
  }

  /* ---------- Bakgrund ---------- */
  document.addEventListener("visibilitychange", function () {
    if (!ctx) return;
    if (document.hidden) {
      stoppaTimer();
      try { ctx.suspend(); } catch (e) { /* ok */ }
    } else {
      var p;
      try { p = ctx.resume(); } catch (e) { /* ok */ }
      var vidare = function () {
        if (spel) { spel.nasta = ctx.currentTime + 0.05; startaTimer(); }
      };
      if (p && p.then) p.then(vidare, vidare); else vidare();
    }
  });

  /* ---------- Publikt API ---------- */
  window.LJUD = {
    init: function () {
      if (!AC) return;
      try {
        if (!ctx) {
          ctx = new AC();
          master = ctx.createGain();
          master.gain.value = masterNiva();
          master.connect(ctx.destination);
          musicBus = ctx.createGain(); musicBus.gain.value = MUSIK_NIVA; musicBus.connect(master);
          sfxBus = ctx.createGain(); sfxBus.gain.value = SFX_NIVA; sfxBus.connect(master);
          var len = ctx.sampleRate;
          noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
          var data = noiseBuf.getChannelData(0);
          for (var i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
          try { pulse25 = pulsVag(0.25); pulse12 = pulsVag(0.125); } catch (e) { pulse25 = pulse12 = null; }
        }
        if (ctx.state === "suspended" && !document.hidden) ctx.resume();
        if (onskadLat && !spel) bytLat(onskadLat);
      } catch (e) {
        ctx = null;
      }
    },
    musik: function (namn) {
      onskadLat = (namn && LATAR[namn]) ? namn : null;
      if (ctx) { try { bytLat(onskadLat); } catch (e) { /* tyst */ } }
    },
    sfx: function (namn) {
      if (!ctx || !SFX[namn] || muted) return;
      var nu = ctx.currentTime;
      if (senast[namn] && nu - senast[namn] < 0.04) return; // undvik spam
      senast[namn] = nu;
      try { SFX[namn](sfxBus, nu + 0.005); } catch (e) { /* tyst */ }
    },
    setMute: function (b) {
      muted = !!b;
      try { window.localStorage.setItem("tv-mute", muted ? "1" : "0"); } catch (e) { /* ok */ }
      uppdateraMaster();
    },
    isMute: function () { return muted; },
    setVolym: function (v) {
      v = Number(v);
      if (!isFinite(v)) return;
      volym = Math.max(0, Math.min(1, v));
      uppdateraMaster();
    }
  };
})();
