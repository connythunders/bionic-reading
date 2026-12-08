/*
 * Sannolikhetslära – Matematik nivå 1a. Uppgiftsbank för övningssidan.
 * Exponerar window.SANNOLIKHET_UPPGIFTER = { moment: [ { id, namn, mallar: [ { niva, gen(r) } ] } ] }
 * Slumpen kommer enbart från hjälpobjektet r (r.int, r.pick, r.chance, r.shuffle, r.namn).
 *
 * Tre frågetyper:
 *   sann({...}) – svaret är en sannolikhet. Eleven får svara som bråk (1/6), decimaltal (0,17)
 *                 eller procent (17 %). Ange täljare a och nämnare b (förkortas automatiskt).
 *   tal({...})  – svaret är ett vanligt tal (antal, kronor ...), som i procentsidan.
 *   val(r,{...})– flerval.
 */
(function () {
  'use strict';

  var NBSP = ' ';

  // Avrundar utan flyttalsbrus, t.ex. rd(0.1 + 0.2) = 0.3
  function rd(x, d) {
    if (d === undefined) d = 10;
    if (!isFinite(x)) return x;
    var s = x < 0 ? -1 : 1;
    var a = Math.abs(x);
    var c = Number(a.toPrecision(14));
    var str = String(c);
    if (str.indexOf('e') >= 0) {
      var f = Math.pow(10, d);
      return s * Math.round(c * f) / f;
    }
    return s * Number(Math.round(Number(str + 'e' + d)) + 'e-' + d);
  }

  function gruppera(ip) {
    return ip.length > 3 ? ip.replace(/\B(?=(\d{3})+(?!\d))/g, NBSP) : ip;
  }

  // Svensk formatering: 12 500 och 0,25 (avslutande nollor tas bort)
  function fmt(n, dec) {
    if (dec === undefined) dec = 2;
    var v = rd(n, dec);
    var neg = v < 0;
    v = Math.abs(v);
    var s = v.toFixed(dec);
    if (s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, '');
    var parts = s.split('.');
    return (neg && (parts[0] !== '0' || parts[1]) ? '−' : '') + gruppera(parts[0]) + (parts[1] ? ',' + parts[1] : '');
  }

  function kr(n) {
    var v = rd(n, 2);
    return (Math.abs(v - Math.round(v)) < 1e-9 ? fmt(v, 0) : fmt(v, 2)) + NBSP + 'kr';
  }

  function pr(p, dec) { return fmt(p, dec === undefined ? 1 : dec) + NBSP + '%'; }

  function sgd(a, b) { a = Math.abs(a); b = Math.abs(b); return b ? sgd(b, a % b) : a; }

  // Bråk som text, förkortat: br(2, 12) = "1/6", br(6, 6) = "1", br(0, 5) = "0"
  function br(a, b) {
    if (a === 0) return '0';
    var g = sgd(a, b);
    a /= g; b /= g;
    return b === 1 ? String(a) : a + '/' + b;
  }
  // Bråk utan förkortning (för att visa uträkningen): bro(2, 12) = "2/12"
  function bro(a, b) { return a + '/' + b; }
  // "2/12 = 1/6" om det går att förkorta, annars "1/6"
  function brf(a, b) { var k = br(a, b); return k === bro(a, b) ? k : bro(a, b) + ' = ' + k; }

  // Decimal- och procentform med "=" om exakt, annars "≈"
  function decProc(v) {
    var d = v < 0.01 ? 4 : 3;
    var dex = Math.abs(rd(v, d) - v) < 1e-12, pv = v * 100, pd = v < 0.01 ? 2 : 1;
    var pex = Math.abs(rd(pv, pd) - pv) < 1e-12;
    return (dex ? ' = ' : ' ≈ ') + fmt(v, d) + (pex ? ' = ' : ' ≈ ') + fmt(pv, pd) + NBSP + '%';
  }
  // Sannolikhet i tre former: tre(2,12) = "1/6 ≈ 0,167 ≈ 16,7 %", tre(1,4) = "1/4 = 0,25 = 25 %"
  function tre(a, b) {
    var k = br(a, b);
    if (k === '0') return '0 = 0' + NBSP + '%';
    if (k === '1') return '1 = 100' + NBSP + '%';
    return k + decProc(a / b);
  }
  // Decimaltal i två former: treD(0.855) = "0,855 = 85,5 %"
  function treD(v) {
    var s = decProc(v);
    return s.charAt(1) === '=' ? s.slice(3) : '≈ ' + s.slice(3);
  }

  var EXAKT = 0.001, AVR0 = 0.5, AVR1 = 0.05, AVR2 = 0.005;

  function felLista(fel, svar, tol) {
    if (!fel) return undefined;
    var arr = Array.isArray(fel) ? fel : [fel];
    var ut = [];
    arr.forEach(function (f) {
      if (!f || typeof f.varde !== 'number' || !isFinite(f.varde)) return;
      var v = rd(f.varde);
      if (Math.abs(v - svar) <= 2 * tol + 1e-9) return;
      for (var i = 0; i < ut.length; i++) if (Math.abs(ut[i].varde - v) <= 2 * tol + 1e-9) return;
      ut.push({ varde: v, text: f.text });
    });
    if (!ut.length) return undefined;
    return ut.length === 1 ? ut[0] : ut;
  }

  /* Sannolikhetsfråga.
     o = { f: frågetext (HTML), a, b: svaret som bråket a/b  ELLER  p: svaret som decimaltal,
           l: [ledtrådar], s: [lösningssteg], fel: [{a,b,text} eller {p,text}], calc: räknare tillåten } */
  function sann(o) {
    var v = o.p !== undefined ? rd(o.p) : rd(o.a / o.b);
    var visning = o.p !== undefined ? treD(o.p) : tre(o.a, o.b);
    var fel = (o.fel ? (Array.isArray(o.fel) ? o.fel : [o.fel]) : []).map(function (f) {
      return { varde: f.p !== undefined ? f.p : f.a / f.b, text: f.text };
    });
    var q = {
      fraga: o.f,
      typ: 'tal',
      sannolikhet: true,
      svar: v,
      exaktBrak: o.p === undefined ? br(o.a, o.b) : null,
      svarVisning: visning,
      tolerans: 1e-9,
      enhet: '',
      ledtradar: o.l,
      losning: o.s,
      raknare: !!o.calc
    };
    var vf = felLista(fel, v, 0.002);
    if (vf) q.vanligtFel = vf;
    return q;
  }

  // Vanligt tal-svar (antal, kronor ...)
  function tal(o) {
    var svar = rd(o.svar);
    var tol = o.tol || EXAKT;
    var q = {
      fraga: o.f,
      typ: 'tal',
      svar: svar,
      tolerans: tol,
      enhet: o.enhet === undefined ? '' : o.enhet,
      ledtradar: o.l,
      losning: o.s,
      raknare: !!o.calc
    };
    var vf = felLista(o.fel, svar, tol);
    if (vf) q.vanligtFel = vf;
    return q;
  }

  // Flerval: ratt = rätt alternativ (text), fel/extra = felaktiga alternativ. Max 4 alternativ.
  function val(r, o) {
    o.ratt = String(o.ratt);
    var opts = [o.ratt];
    (o.fel || []).concat(o.extra || []).forEach(function (t) {
      if (opts.length >= (o.antal || 4) || t === undefined || t === null) return;
      t = String(t);
      if (opts.indexOf(t) < 0) opts.push(t);
    });
    var bl = o.ordning ? opts.slice().sort(o.ordning) : r.shuffle(opts);
    return {
      fraga: o.f,
      typ: 'val',
      alternativ: bl,
      ratt: bl.indexOf(o.ratt),
      ledtradar: o.l,
      losning: o.s,
      raknare: !!o.calc
    };
  }

  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  // Räkneord för små tal: 1 → "en", 2 → "två" ...
  var ORD = ['noll', 'en', 'två', 'tre', 'fyra', 'fem', 'sex', 'sju', 'åtta', 'nio', 'tio', 'elva', 'tolv'];
  function ord(n) { return ORD[n] !== undefined ? ORD[n] : String(n); }

  // Färger på kulor/godis o.d. [obestämd sing, plural]
  var FARGER = [['röd', 'röda'], ['blå', 'blå'], ['grön', 'gröna'], ['gul', 'gula'], ['svart', 'svarta'], ['vit', 'vita']];

  // Kortlek: 52 kort, 4 färger med 13 valörer
  var KORT = {
    farger: [['hjärter', 'röd'], ['ruter', 'röd'], ['spader', 'svart'], ['klöver', 'svart']],
    kladda: 12 // knekt, dam, kung i fyra färger
  };

  var H = {
    rd: rd, fmt: fmt, kr: kr, pr: pr, sgd: sgd, br: br, bro: bro, brf: brf, tre: tre, treD: treD,
    sann: sann, tal: tal, val: val, cap: cap, ord: ord, FARGER: FARGER, KORT: KORT,
    EXAKT: EXAKT, AVR0: AVR0, AVR1: AVR1, AVR2: AVR2, NBSP: NBSP
  };

  /* ====== DELAR SOM FYLLS PÅ (genereras i separata block nedan) ====== */
  var M = {};
  /* @@MALLAR@@ */

  window.SANNOLIKHET_HJALP = H;
  window.SANNOLIKHET_UPPGIFTER = {
    moment: [
      /* @@MOMENT@@ */
    ].filter(function (m) { return m.mallar && m.mallar.length; })
  };
})();
