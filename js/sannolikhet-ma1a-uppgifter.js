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
    for (var k = 1; k <= 4; k++) if (Math.abs(rd(v, k) - v) < 1e-12) { d = k; break; }
    var dex = Math.abs(rd(v, d) - v) < 1e-12, pv = v * 100;
    var pd = Math.abs(rd(pv, 2) - pv) < 1e-12 ? 2 : (v < 0.01 ? 2 : 1);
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
    var vf = felLista(fel, v, 1e-7);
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
    /* ---- frag-1.js ---- */
  /* ===================== frag-1: grund, komplement, frekvens ===================== */
  var F1 = (function () {
    var NB = H.NBSP;
    function pct(x) { return H.fmt(x, 2) + NB + '%'; }
    function dec(x) { return H.fmt(x, 3); }
    // Olika namn (så långt det går)
    function namnOlika(r, k) {
      var ut = [];
      for (var i = 0; i < 60 && ut.length < k; i++) {
        var n = r.namn();
        if (ut.indexOf(n) < 0) ut.push(n);
      }
      var res = ['Amira', 'Elias', 'Sara', 'Noah', 'Maja', 'Omar'];
      for (var j = 0; ut.length < k; j++) if (ut.indexOf(res[j]) < 0) ut.push(res[j]);
      return ut;
    }
    // Saker av tre sorter (för påsar, lådor o.d.)
    var SAKER = [
      { intro: 'I en påse finns', drag: 'Du tar en kula utan att titta.',
        s: [['röda kulor', 'en röd kula', 'röd'], ['blå kulor', 'en blå kula', 'blå'], ['gröna kulor', 'en grön kula', 'grön']] },
      { intro: 'I en skål finns', drag: 'Du tar en godisbit utan att titta.',
        s: [['lakritsbitar', 'en lakritsbit', 'lakrits'], ['jordgubbsbitar', 'en jordgubbsbit', 'jordgubb'], ['citronbitar', 'en citronbit', 'citron']] },
      { intro: 'I en låda hos en elektriker ligger', drag: 'Elektrikern tar en säkring utan att titta.',
        s: [['säkringar på 10 A', 'en säkring på 10 A', '10 A'], ['säkringar på 16 A', 'en säkring på 16 A', '16 A'], ['säkringar på 20 A', 'en säkring på 20 A', '20 A']] },
      { intro: 'I en burk på ett bygge finns', drag: 'En snickare tar en skruv utan att titta.',
        s: [['träskruvar', 'en träskruv', 'träskruv'], ['gipsskruvar', 'en gipsskruv', 'gipsskruv'], ['betongskruvar', 'en betongskruv', 'betongskruv']] },
      { intro: 'I en låda på en vårdavdelning ligger', drag: 'En undersköterska tar ett par handskar utan att titta.',
        s: [['par handskar i storlek S', 'ett par i storlek S', 'S'], ['par handskar i storlek M', 'ett par i storlek M', 'M'], ['par handskar i storlek L', 'ett par i storlek L', 'L']] },
      { intro: 'I en ask på en frisörsalong finns', drag: 'Frisören tar ett hårspänne utan att titta.',
        s: [['svarta hårspännen', 'ett svart hårspänne', 'svart'], ['bruna hårspännen', 'ett brunt hårspänne', 'brunt'], ['guldfärgade hårspännen', 'ett guldfärgat hårspänne', 'guldfärgat']] }
    ];
    function saker(r) {
      var S = r.pick(SAKER);
      var c = [r.int(2, 9), r.int(2, 9), r.int(2, 9)];
      var n = c[0] + c[1] + c[2];
      var lista = c[0] + ' ' + S.s[0][0] + ', ' + c[1] + ' ' + S.s[1][0] + ' och ' + c[2] + ' ' + S.s[2][0];
      return { S: S, c: c, n: n, text: S.intro + ' ' + lista + '. ' + S.drag };
    }
    var KORTINTRO = 'En vanlig kortlek har 52 kort i fyra färger: hjärter, ruter, spader och klöver. Hjärter och ruter är röda, spader och klöver är svarta. Varje färg har 13 kort (2–10, knekt, dam, kung och ess).';
    var TARN = [
      ['en sexa', 'sexa', 1, '6'],
      ['en etta', 'etta', 1, '1'],
      ['ett jämnt tal', 'jämnt tal', 3, '2, 4 och 6'],
      ['ett udda tal', 'udda tal', 3, '1, 3 och 5'],
      ['ett tal som är mindre än 3', 'mindre än 3', 2, '1 och 2'],
      ['ett tal som är större än 4', 'större än 4', 2, '5 och 6'],
      ['ett tal som är större än 2', 'större än 2', 4, '3, 4, 5 och 6'],
      ['en femma eller en sexa', 'femma eller sexa', 2, '5 och 6'],
      ['högst 4 (alltså 4 eller mindre)', 'högst 4', 4, '1, 2, 3 och 4'],
      ['ett tal som går att dela med 3', 'delbart med 3', 2, '3 och 6'],
      ['minst 5 (alltså 5 eller mer)', 'minst 5', 2, '5 och 6']
    ];
    return { NB: NB, pct: pct, dec: dec, namnOlika: namnOlika, saker: saker, KORTINTRO: KORTINTRO, TARN: TARN };
  })();

  /* ---------------------------------------------------------------- grund */
  M.grund = (function () {
    var NB = F1.NB, tre = H.tre, brf = H.brf, br = H.br;
    var KORT = [
      ['ett hjärterkort', 'hjärter', 13, 'Varje färg har 13 kort, så det finns 13 hjärterkort.', 'hjärterkort'],
      ['ett spaderkort', 'spader', 13, 'Varje färg har 13 kort, så det finns 13 spaderkort.', 'spaderkort'],
      ['ett ess', 'ess', 4, 'Det finns ett ess i varje färg, alltså 4 ess.', 'ess'],
      ['en kung', 'kung', 4, 'Det finns en kung i varje färg, alltså 4 kungar.', 'kungar'],
      ['en dam', 'dam', 4, 'Det finns en dam i varje färg, alltså 4 damer.', 'damer'],
      ['ett rött kort', 'rött kort', 26, 'Hjärter och ruter är röda: 13 + 13 = 26 kort.', 'röda kort'],
      ['ett svart kort', 'svart kort', 26, 'Spader och klöver är svarta: 13 + 13 = 26 kort.', 'svarta kort'],
      ['ett klätt kort (knekt, dam eller kung)', 'klätt kort', 12, 'Knekt, dam och kung finns i fyra färger: 3 · 4 = 12 kort.', 'klädda kort'],
      ['hjärter kung', 'hjärter kung', 1, 'Det finns bara en hjärter kung.', 'hjärter kung'],
      ['spader ess', 'spader ess', 1, 'Det finns bara ett spader ess.', 'spader ess']
    ];
    return [
      // E1 tärning
      { niva: 1, gen: function (r) {
        var h = r.pick(F1.TARN), k = h[2];
        return H.sann({
          f: r.namn() + ' kastar en vanlig sexsidig tärning en gång. Hur stor är sannolikheten att det blir <b>' + h[0] + '</b>?',
          a: k, b: 6,
          l: ['Sannolikhet = antal gynnsamma utfall / antal möjliga utfall.', 'Möjliga utfall: 1, 2, 3, 4, 5 och 6. Vilka av dem ger ' + h[0] + '?'],
          s: ['En vanlig tärning har 6 möjliga utfall: 1, 2, 3, 4, 5, 6.', 'Gynnsamma utfall: ' + h[3] + '. Det är ' + k + ' st.',
            'P(' + h[1] + ') = ' + brf(k, 6), 'Svar: ' + tre(k, 6)],
          fel: [{ a: 6 - k, b: 6, text: 'Du har räknat de utfall som <i>inte</i> ger ' + h[0] + '. Räkna de gynnsamma utfallen.' },
            { a: k, b: 6 - k, text: 'Nämnaren ska vara antalet möjliga utfall, alltså 6. Du har delat med de utfall som inte passar.' }]
        });
      } },
      // E2 påse/låda med tre sorter
      { niva: 1, gen: function (r) {
        var o = F1.saker(r), i = r.int(0, 2), ci = o.c[i], n = o.n, so = o.S.s[i];
        return H.sann({
          f: o.text + ' Hur stor är sannolikheten att det blir <b>' + so[1] + '</b>?',
          a: ci, b: n,
          l: ['Sannolikhet = antal gynnsamma utfall / antal möjliga utfall. Alla saker har samma chans att bli valda.', 'Räkna först hur många det finns totalt: ' + o.c[0] + ' + ' + o.c[1] + ' + ' + o.c[2] + '. Hur många ' + so[0] + ' finns det?'],
          s: ['Möjliga utfall: ' + o.c[0] + ' + ' + o.c[1] + ' + ' + o.c[2] + ' = ' + n + ' st.', 'Gynnsamma utfall (' + so[2] + '): ' + ci + ' st.',
            'P(' + so[2] + ') = ' + brf(ci, n), 'Svar: ' + tre(ci, n)],
          fel: [{ a: ci, b: n - ci, text: 'Nämnaren ska vara alla möjliga utfall, alltså ' + n + '. Du har delat med de andra sorterna.' },
            { a: 1, b: 3, text: 'Det finns tre sorter, men de är inte lika många. Räkna med antalet av varje sort.' }]
        });
      } },
      // E3 kortlek
      { niva: 1, gen: function (r) {
        var h = r.pick(KORT), k = h[2];
        var fel = [{ a: k, b: 52 - k, text: 'Nämnaren ska vara alla möjliga utfall, alltså 52 kort.' }];
        if (k > 1) fel.push({ a: 1, b: 52, text: 'Det finns fler än ett kort som passar. ' + h[3] });
        return H.sann({
          f: F1.KORTINTRO + ' ' + r.namn() + ' blandar leken och drar ett kort. Hur stor är sannolikheten att det blir <b>' + h[0] + '</b>?',
          a: k, b: 52,
          l: ['Sannolikhet = antal gynnsamma utfall / antal möjliga utfall. Det finns 52 möjliga kort.', 'Hur många ' + h[4] + ' finns det i leken?'],
          s: ['Möjliga utfall: 52 kort.', h[3], 'P(' + h[1] + ') = ' + brf(k, 52), 'Svar: ' + tre(k, 52)],
          fel: fel
        });
      } },
      // E4 begrepp (flerval)
      { niva: 1, gen: function (r) {
        var nm = r.namn();
        var V = [
          { f: 'Vilket av talen kan <b>inte</b> vara en sannolikhet?',
            ratt: r.pick(['1,2', '−0,3', '130' + NB + '%', '5/4', '1,05']),
            fel: r.shuffle(['0', '1', '0,75', '3/8', '45' + NB + '%', '100' + NB + '%', '0,05', '2/3']),
            s: ['En sannolikhet ligger alltid mellan 0 och 1 (mellan 0 % och 100 %).', 'Ett tal som är större än 1 eller mindre än 0 kan inte vara en sannolikhet.'] },
          { f: 'Sannolikheten för en händelse är <b>0</b>. Vad betyder det?',
            ratt: 'Händelsen är omöjlig.',
            fel: ['Händelsen är säker.', 'Händelsen är lika trolig som otrolig.', 'Händelsen har inte hänt ännu, men kommer snart.'],
            s: ['Sannolikheten 0 betyder att händelsen aldrig kan inträffa.', 'Exempel: att få en sjua med en vanlig sexsidig tärning.'] },
          { f: 'Sannolikheten för en händelse är <b>1</b>. Vad betyder det?',
            ratt: 'Händelsen är säker.',
            fel: ['Händelsen är omöjlig.', 'Händelsen inträffar en gång.', 'Händelsen är lika trolig som otrolig.'],
            s: ['Sannolikheten 1 (= 100 %) betyder att händelsen alltid inträffar.', 'Exempel: att få ett tal från 1 till 6 med en vanlig tärning.'] },
          { f: 'Vilken händelse har sannolikheten <b>1/2</b>?',
            ratt: 'Att få krona när du singlar ett mynt.',
            fel: ['Att få en sexa med en vanlig tärning.', 'Att dra ett hjärterkort ur en vanlig kortlek.', 'Att få ett tal större än 6 med en vanlig tärning.'],
            s: ['Ett mynt har två lika troliga sidor: krona och klave.', 'P(krona) = 1/2. (P(sexa) = 1/6, P(hjärter) = 13/52 = 1/4, P(större än 6) = 0.)'] },
          { f: 'Vilken händelse är <b>omöjlig</b>?',
            ratt: 'Att få en sjua med en vanlig sexsidig tärning.',
            fel: ['Att få en sexa med en vanlig tärning.', 'Att dra ett ess ur en vanlig kortlek.', 'Att få krona tre gånger i rad med ett mynt.'],
            s: ['Omöjlig betyder att sannolikheten är 0.', 'En vanlig tärning har bara talen 1–6. Det finns ingen sjua. De andra händelserna kan hända.'] },
          { f: nm + ' säger: ”Sannolikheten är 0,5.” Vad betyder det?',
            ratt: 'Det är lika troligt att det händer som att det inte händer.',
            fel: ['Det händer säkert.', 'Det händer nästan aldrig.', 'Det händer 5 gånger av 100.'],
            s: ['0,5 = 1/2 = 50 %.', 'Händelsen inträffar i hälften av fallen, i genomsnitt.'] }
        ];
        var v = r.pick(V);
        return H.val(r, {
          f: v.f, ratt: v.ratt, fel: v.fel,
          l: ['En sannolikhet är ett tal från 0 till 1. 0 = omöjligt, 1 = säkert.', 'Tänk på talen 0, 1/2 och 1. Vad betyder de för en händelse?'],
          s: v.s.concat(['Svar: ' + v.ratt])
        });
      } },
      // E5 lyckohjul och lottning
      { niva: 1, gen: function (r) {
        var n = r.int(8, 30), k = r.int(1, n - 1), typ = r.int(0, 3), f, kort;
        if (typ === 0) {
          n = r.pick([6, 8, 10, 12, 16, 20]); k = r.int(1, n - 1);
          f = 'Ett lyckohjul är delat i ' + n + ' lika stora delar. ' + k + ' av delarna ger vinst. ' + r.namn() + ' snurrar hjulet en gång. Hur stor är sannolikheten för <b>vinst</b>?'; kort = 'vinst';
        } else if (typ === 1) {
          f = 'På en restaurang arbetar ' + n + ' personer. ' + k + ' av dem arbetar i köket och resten i matsalen. Chefen lottar vem som får en extra ledig dag. Alla har samma chans. Hur stor är sannolikheten att det blir <b>någon i köket</b>?'; kort = 'köket';
        } else if (typ === 2) {
          f = 'I en klass på barn- och fritidsprogrammet går ' + n + ' elever. ' + k + ' av dem har körkort. Läraren lottar fram en elev. Hur stor är sannolikheten att eleven <b>har körkort</b>?'; kort = 'körkort';
        } else {
          f = 'På en bilverkstad står ' + n + ' bilar. ' + k + (k === 1 ? ' av dem är en elbil.' : ' av dem är elbilar.') + ' En mekaniker väljer en bil på måfå (slumpmässigt). Hur stor är sannolikheten att det blir <b>en elbil</b>?'; kort = 'elbil';
        }
        return H.sann({
          f: f, a: k, b: n,
          l: ['Alla har samma chans. Sannolikhet = gynnsamma / möjliga.', 'Det finns ' + n + ' möjliga utfall. ' + k + ' av dem är gynnsamma.'],
          s: ['Möjliga utfall: ' + n + '.', 'Gynnsamma utfall: ' + k + '.', 'P(' + kort + ') = ' + brf(k, n), 'Svar: ' + tre(k, n)],
          fel: [{ a: n - k, b: n, text: 'Du har räknat de utfall som inte är gynnsamma. Räkna de ' + k + ' som passar.' },
            { a: k, b: n - k, text: 'Nämnaren ska vara alla möjliga utfall, alltså ' + n + '.' }]
        });
      } },
      // E6 bråk till procent
      { niva: 1, gen: function (r) {
        var b = r.pick([2, 4, 5, 10, 20, 25, 50]), a = r.int(1, b - 1);
        var ctx = r.pick(['att bussen är sen', 'att det snöar i morgon', 'att en kund vill ha en påse', 'att en patient behöver hjälp vid måltiden',
          'att ett frö gror', 'att en bil på besiktningen får en anmärkning', 'att en kund vill boka en ny tid hos frisören', 'att en ko på gården kalvar i natt']);
        var p = a * 100 / b;
        return H.tal({
          f: 'Sannolikheten ' + ctx + ' är <b>' + a + '/' + b + '</b>. Skriv sannolikheten i procent.',
          svar: p, tol: H.EXAKT, enhet: '%',
          l: ['Procent betyder hundradelar. Förläng bråket så att nämnaren blir 100.', 'Vad ska du multiplicera ' + b + ' med för att få 100? Multiplicera täljaren ' + a + ' med samma tal.'],
          s: ['Förläng med ' + (100 / b) + ': ' + a + '/' + b + ' = ' + p + '/100', p + '/100 = ' + p + NB + '%', 'Svar: ' + p + NB + '%'],
          fel: [{ varde: a, text: 'Du har skrivit täljaren. Förläng bråket så att nämnaren blir 100.' },
            { varde: a / b, text: 'Det är sannolikheten i decimalform. Multiplicera med 100 för att få procent.' }]
        });
      } },
      // C1 "eller" med tre sorter
      { niva: 2, gen: function (r) {
        var o = F1.saker(r), ix = r.shuffle([0, 1, 2]), i = ix[0], j = ix[1], k = ix[2];
        var si = o.S.s[i], sj = o.S.s[j], sk = o.S.s[k], g = o.c[i] + o.c[j], n = o.n;
        return H.sann({
          f: o.text + ' Hur stor är sannolikheten att det blir <b>' + si[1] + ' eller ' + sj[1] + '</b>?',
          a: g, b: n,
          l: ['Både ' + si[0] + ' och ' + sj[0] + ' är gynnsamma utfall. Lägg ihop dem.', 'Gynnsamma: ' + o.c[i] + ' + ' + o.c[j] + '. Möjliga: ' + o.c[0] + ' + ' + o.c[1] + ' + ' + o.c[2] + '.'],
          s: ['Möjliga utfall: ' + o.c[0] + ' + ' + o.c[1] + ' + ' + o.c[2] + ' = ' + n + '.', 'Gynnsamma utfall: ' + o.c[i] + ' (' + si[2] + ') + ' + o.c[j] + ' (' + sj[2] + ') = ' + g + '.',
            'P(' + si[2] + ' eller ' + sj[2] + ') = ' + brf(g, n), 'Svar: ' + tre(g, n)],
          fel: [{ a: o.c[i], b: n, text: 'Du har bara räknat med ' + si[0] + '. Även ' + sj[0] + ' är gynnsamma.' },
            { a: o.c[j], b: n, text: 'Du har bara räknat med ' + sj[0] + '. Även ' + si[0] + ' är gynnsamma.' },
            { a: o.c[k], b: n, text: 'Du har räknat med ' + sk[0] + ', men det är den sorten som <i>inte</i> ska vara med.' },
            { a: 2, b: 3, text: 'Två av tre sorter – men sorterna är olika många. Räkna med antalet.' }]
        });
      } },
      // C2 okänt antal
      { niva: 2, gen: function (r) {
        var P = r.pick([[1, 2], [1, 3], [1, 4], [1, 5], [2, 5], [3, 4], [2, 3], [3, 5], [3, 8], [1, 6]]);
        var a = P[0], b = P[1], m = r.int(2, 8);
        if (r.chance(0.5)) {
          var k = a * m, tot = b * m;
          var c = r.pick([
            ['I en påse finns röda och vita kulor. Det finns ' + k + ' röda kulor.', 'att dra en röd kula', 'Hur många kulor finns det sammanlagt i påsen?', 'kulor', 'röda'],
            ['En förening säljer lotter. Det finns ' + k + ' vinstlotter.', 'att en lott vinner', 'Hur många lotter finns det sammanlagt?', 'lotter', 'vinstlotter'],
            ['I ett lager finns svarta och vita arbetsskor. Det finns ' + k + ' par svarta skor.', 'att ett slumpvis valt par är svart', 'Hur många par skor finns det sammanlagt?', 'par', 'svarta']
          ]);
          return H.tal({
            f: c[0] + ' Sannolikheten ' + c[1] + ' är <b>' + a + '/' + b + '</b>. ' + c[2],
            svar: tot, tol: H.EXAKT, enhet: c[3],
            l: ['P = antal ' + c[4] + ' / antal totalt. Du vet P och antal ' + c[4] + '.', a + '/' + b + ' = ' + k + '/?  Förläng bråket så att täljaren blir ' + k + '.'],
            s: ['P = ' + c[4] + ' / totalt, alltså ' + a + '/' + b + ' = ' + k + '/totalt.', 'Täljaren ' + a + ' ska bli ' + k + ': förläng med ' + m + '.',
              a + '/' + b + ' = ' + (a * m) + '/' + (b * m), 'Svar: ' + tot + ' ' + c[3]],
            fel: [{ varde: b, text: 'Nämnaren ' + b + ' är inte hela antalet. Förläng bråket så att täljaren blir ' + k + '.' },
              { varde: tot - k, text: 'Det är antalet som inte är ' + c[4] + '. Frågan gäller hur många det finns sammanlagt.' },
              { varde: k * b, text: 'Du har multiplicerat ' + k + ' med ' + b + '. Förläng i stället bråket ' + a + '/' + b + ' så att täljaren blir ' + k + '.' }]
          });
        }
        var N = b * m, cnt = a * m;
        var d = r.pick([
          ['I en kartong finns ' + N + ' ägg, bruna och vita.', 'att ett slumpvis valt ägg är brunt', 'Hur många bruna ägg finns det?', 'ägg', 'bruna', 'Det är antalet vita ägg.'],
          ['I en hink i en blomsterbutik står ' + N + ' tulpaner, gula och röda.', 'att en slumpvis vald tulpan är gul', 'Hur många gula tulpaner finns det?', 'tulpaner', 'gula', 'Det är antalet röda tulpaner.'],
          ['På en avdelning finns ' + N + ' patienter. Några av dem använder rullstol.', 'att en slumpvis vald patient använder rullstol', 'Hur många patienter använder rullstol?', 'patienter', 'med rullstol', 'Det är antalet patienter utan rullstol.']
        ]);
        return H.tal({
          f: d[0] + ' Sannolikheten ' + d[1] + ' är <b>' + a + '/' + b + '</b>. ' + d[2],
          svar: cnt, tol: H.EXAKT, enhet: d[3],
          l: ['P = antal gynnsamma / antal totalt. Antal gynnsamma = P · totalt.', 'Räkna ' + a + '/' + b + ' av ' + N + ': dela ' + N + ' med ' + b + ' och multiplicera med ' + a + '.'],
          s: ['Antal ' + d[4] + ' = ' + a + '/' + b + ' · ' + N, N + ' / ' + b + ' = ' + m, m + ' · ' + a + ' = ' + cnt, 'Svar: ' + cnt + ' ' + d[3]],
          fel: [{ varde: N - cnt, text: d[5] },
            { varde: a, text: 'Täljaren ' + a + ' är inte antalet. Räkna ' + a + '/' + b + ' av ' + N + '.' }]
        });
      } },
      // C3 kortlek, kombinerade händelser
      { niva: 2, gen: function (r) {
        var L = [
          ['ett ess eller en kung', 'ess eller kung', 8, '4 ess + 4 kungar = 8 kort.', 4, 'Du har bara räknat en av valörerna. Både ess och kungar är gynnsamma.'],
          ['ett rött ess', 'rött ess', 2, 'Hjärter ess och ruter ess = 2 kort.', 4, 'Alla ess är inte röda. Bara hjärter ess och ruter ess.'],
          ['ett svart klätt kort', 'svart klätt kort', 6, 'Knekt, dam och kung i spader och klöver: 3 · 2 = 6 kort.', 12, 'Bara hälften av de klädda korten är svarta.'],
          ['ett klätt spaderkort (knekt, dam eller kung i spader)', 'klätt spaderkort', 3, 'Spader knekt, spader dam och spader kung = 3 kort.', 13, 'Alla spader är inte klädda. Bara knekt, dam och kung.'],
          ['ett kort med valören 2, 3, 4 eller 5', '2, 3, 4 eller 5', 16, '4 valörer i 4 färger: 4 · 4 = 16 kort.', 4, 'Varje valör finns i fyra färger.'],
          ['ett rött kort som inte är klätt', 'rött, inte klätt', 20, '26 röda kort − 6 röda klädda kort = 20 kort.', 26, 'Du har inte tagit bort de röda klädda korten (knekt, dam och kung i hjärter och ruter).'],
          ['en tia eller ett ess', 'tia eller ess', 8, '4 tior + 4 ess = 8 kort.', 4, 'Du har bara räknat en av valörerna. Både tior och ess är gynnsamma.']
        ];
        var h = r.pick(L), k = h[2];
        return H.sann({
          f: F1.KORTINTRO + ' ' + r.namn() + ' blandar leken och drar ett kort. Hur stor är sannolikheten att det blir <b>' + h[0] + '</b>?',
          a: k, b: 52,
          l: ['Räkna noga hur många av de 52 korten som passar. Gör gärna en lista.', 'Tänk på färger (hjärter, ruter, spader, klöver) och valörer (2–10, knekt, dam, kung, ess). Varje valör finns 4 gånger.'],
          s: ['Möjliga utfall: 52 kort.', 'Gynnsamma: ' + h[3], 'P(' + h[1] + ') = ' + brf(k, 52), 'Svar: ' + tre(k, 52)],
          fel: [{ a: h[4], b: 52, text: h[5] }, { a: k, b: 52 - k, text: 'Nämnaren ska vara alla 52 korten.' }]
        });
      } },
      // C4 jämföra två påsar/lotterier
      { niva: 2, gen: function (r) {
        var lott = r.chance(0.5), x1, n1, x2, n2;
        for (var t = 0; t < 200; t++) {
          if (lott) {
            n1 = 50 * r.int(2, 10); x1 = 5 * r.int(2, Math.floor(n1 / 25));
            if (r.chance(0.2)) { var kk = r.pick([2, 3]); n2 = n1 * kk; x2 = x1 * kk; if (n2 > 1000) { n2 = n1 / 2; x2 = x1 / 2; } }
            else { n2 = 50 * r.int(2, 10); x2 = 5 * r.int(2, Math.floor(n2 / 25)); }
          } else {
            var a1 = r.int(2, 8), b1 = r.int(2, 10);
            if (r.chance(0.2)) { var q = r.pick([2, 3]); x1 = a1; n1 = a1 + b1; x2 = a1 * q; n2 = n1 * q; }
            else { x1 = a1; n1 = a1 + b1; x2 = r.int(2, 12); n2 = x2 + r.int(2, 14); }
          }
          if (x1 * n2 === x2 * n1) break;
          if (Math.abs(x1 / n1 - x2 / n2) > 0.015 && x1 !== x2 && n1 !== n2) break;
        }
        var A = lott ? 'Lotteri A' : 'Påse A', B = lott ? 'Lotteri B' : 'Påse B';
        var lika = x1 * n2 === x2 * n1;
        var ratt = lika ? 'Lika stor chans i båda' : (x1 / n1 > x2 / n2 ? A : B);
        var f = lott
          ? 'Två föreningar säljer lotter. Lotteri A har ' + n1 + ' lotter, varav ' + x1 + ' vinstlotter. Lotteri B har ' + n2 + ' lotter, varav ' + x2 + ' vinstlotter. Du köper en lott. I vilket lotteri är chansen <b>störst</b> att vinna?'
          : 'Påse A innehåller ' + x1 + ' röda och ' + (n1 - x1) + ' svarta kulor. Påse B innehåller ' + x2 + ' röda och ' + (n2 - x2) + ' svarta kulor. Du ska dra en kula utan att titta och vill få en röd. Vilken påse ger <b>störst</b> chans?';
        var g = lott ? 'vinst' : 'röd';
        var p1 = x1 / n1, p2 = x2 / n2;
        function vis(x, n) { var s = H.br(x, n), d = H.rd(x / n, 3); return H.bro(x, n) + (s !== H.bro(x, n) ? ' = ' + s : '') + (Math.abs(d - x / n) < 1e-12 ? ' = ' : ' ≈ ') + F1.dec(x / n); }
        return H.val(r, {
          f: f, ratt: ratt, fel: [A, B, 'Lika stor chans i båda'], extra: ['Det går inte att avgöra'],
          ordning: function (u, v) { var o = [A, B, 'Lika stor chans i båda', 'Det går inte att avgöra']; return o.indexOf(u) - o.indexOf(v); },
          l: ['Det räcker inte att jämföra antalet ' + (lott ? 'vinstlotter' : 'röda kulor') + '. Räkna ut sannolikheten för båda.', 'P(' + g + ', A) = ' + x1 + '/' + n1 + ' och P(' + g + ', B) = ' + x2 + '/' + n2 + '. Gör om till decimaltal och jämför.'],
          s: [(lott ? '' : 'Påse A har ' + x1 + ' + ' + (n1 - x1) + ' = ' + n1 + ' kulor. Påse B har ' + x2 + ' + ' + (n2 - x2) + ' = ' + n2 + ' kulor. ') + 'Räkna sannolikheten i båda.',
            'P(' + g + ', A) = ' + vis(x1, n1), 'P(' + g + ', B) = ' + vis(x2, n2),
            lika ? 'Sannolikheterna är lika stora.' : (p1 > p2 ? 'A har störst sannolikhet.' : 'B har störst sannolikhet.'), 'Svar: ' + ratt]
        });
      } },
      // C5 nummerlappar 1–N
      { niva: 2, gen: function (r) {
        var N = r.pick([20, 25, 30, 40, 50]);
        var ev = [], K = r.int(5, N - 4);
        if (N % 2 === 0) ev.push(['ett jämnt tal', 'jämnt', N / 2, 'Varannat tal är jämnt: ' + N + ' / 2 = ' + (N / 2) + ' tal.']);
        var d5 = []; for (var i = 5; i <= N; i += 5) d5.push(i);
        ev.push(['ett tal som går att dela med 5', 'delbart med 5', d5.length, 'Talen ' + d5.join(', ') + ': ' + d5.length + ' st.']);
        var s7 = []; for (i = 7; i <= N; i += 10) s7.push(i);
        ev.push(['ett tal som slutar på siffran 7', 'slutar på 7', s7.length, 'Talen ' + s7.join(', ') + ': ' + s7.length + ' st.']);
        ev.push(['ett tal som är större än ' + K, 'större än ' + K, N - K, 'Talen ' + (K + 1) + ' till ' + N + ': ' + N + ' − ' + K + ' = ' + (N - K) + ' st.']);
        var d10 = []; for (i = 10; i <= N; i += 10) d10.push(i);
        ev.push(['ett tal i tiotabellen (10, 20, 30 …)', 'tiotabellen', d10.length, 'Talen ' + d10.join(', ') + ': ' + d10.length + ' st.']);
        var d3 = Math.floor(N / 3);
        ev.push(['ett tal som går att dela med 3', 'delbart med 3', d3, 'Talen 3, 6, 9 … ' + (3 * d3) + ': ' + N + ' / 3 ' + (N % 3 ? '≈ ' + H.fmt(N / 3, 1) + ', alltså ' : '= ') + d3 + ' st.']);
        var e = r.pick(ev), k = e[2];
        var ctx = r.pick([
          'I en burk ligger ' + N + ' lappar med talen 1 till ' + N + '. Du drar en lapp utan att titta.',
          'I ett lopp har löparna nummerlappar från 1 till ' + N + '. En löpare lottas fram och får ett pris.',
          'En idrottsförening har ' + N + ' medlemmar med medlemsnummer 1 till ' + N + '. En medlem lottas fram.',
          'På en vårdcentral får ' + N + ' patienter var sin kölapp med nummer 1 till ' + N + '. Ett nummer lottas fram. Den patienten får svara på en enkät.'
        ]);
        var fel = [{ a: k, b: N - k, text: 'Nämnaren ska vara alla möjliga utfall, alltså ' + N + '.' }];
        if (k > 1) fel.push({ a: 1, b: N, text: 'Det finns fler än ett tal som passar. Räkna alla.' });
        return H.sann({
          f: ctx + ' Hur stor är sannolikheten att det blir <b>' + e[0] + '</b>?',
          a: k, b: N,
          l: ['Det finns ' + N + ' möjliga utfall. Räkna de gynnsamma.', 'Skriv upp de tal från 1 till ' + N + ' som passar, och räkna dem.'],
          s: ['Möjliga utfall: ' + N + '.', 'Gynnsamma: ' + e[3], 'P(' + e[1] + ') = ' + brf(k, N), 'Svar: ' + tre(k, N)],
          fel: fel
        });
      } },
      // A1 hur många ska läggas till
      { niva: 3, gen: function (r) {
        var k = r.int(3, 5), x = r.int(2, 6), y = r.int(1, (k - 1) * x - 1), t = (k - 1) * x - y;
        var c = r.pick([['röda kulor', 'blå kulor', 'en påse', 'röd kula', 'röd', 'blå', 'blå kula'],
          ['lakritsbitar', 'jordgubbsbitar', 'en godisskål', 'lakritsbit', 'lakrits', 'jordgubb', 'jordgubbsbit'],
          ['mässingsskruvar', 'stålskruvar', 'en låda', 'mässingsskruv', 'mässing', 'stål', 'stålskruv'],
          ['ekologiska äpplen', 'vanliga äpplen', 'en fruktkorg', 'ekologiskt äpple', 'ekologiskt', 'vanligt', 'vanligt äpple']]);
        var tot = k * x;
        return H.tal({
          f: 'I ' + c[2] + ' finns ' + x + ' ' + c[0] + ' och ' + y + ' ' + (y === 1 ? c[6] : c[1]) + '. Man vill att sannolikheten att ta ' + (c[3].indexOf('äpple') >= 0 ? 'ett ' : 'en ') + c[3] + ' utan att titta ska bli <b>1/' + k + '</b>. Hur många ' + c[1] + ' måste man lägga till?',
          svar: t, tol: H.EXAKT, enhet: 'st',
          l: ['Antalet ' + c[0] + ' ändras inte. P = 1/' + k + ' betyder att totalen ska vara ' + k + ' gånger så stor som antalet ' + c[0] + '.', 'Totalt behövs ' + k + ' · ' + x + ' saker. Hur många finns det nu? Skillnaden ska läggas till.'],
          s: ['P(' + c[4] + ') = ' + x + '/totalt = 1/' + k + ' ger totalt = ' + k + ' · ' + x + ' = ' + tot + '.', 'Nu finns ' + x + ' + ' + y + ' = ' + (x + y) + ' st.',
            'Lägg till ' + tot + ' − ' + (x + y) + ' = ' + t + ' st.', 'Kontroll: ' + x + '/' + tot + ' = 1/' + k + '.', 'Svar: ' + t + ' st'],
          fel: [{ varde: tot, text: 'Det är hur många det ska finnas totalt. Dra bort de ' + (x + y) + ' som redan finns.' },
            { varde: tot - x, text: 'Det är hur många ' + c[1] + ' som behövs totalt. Det finns redan ' + y + '.' }]
        });
      } },
      // A2 hur många från början
      { niva: 3, gen: (function () {
        var P1 = [[1, 4], [1, 3], [1, 5], [2, 5], [1, 6], [3, 10]], P2 = [[1, 2], [1, 3], [2, 5], [3, 5], [2, 3], [3, 4]];
        var kand = [];
        P1.forEach(function (p) { P2.forEach(function (q) {
          for (var m = 2; m <= 12; m++) {
            var den = q[0] * p[1] - p[0] * q[1];
            if (den <= 0) continue;
            var num = m * (q[1] - q[0]) * p[1];
            if (num % den) continue;
            var n = num / den;
            if (n < 6 || n > 60 || (n * p[0]) % p[1]) continue;
            kand.push([p, q, m, n]);
          }
        }); });
        return function (r) {
          var c = r.pick(kand), p = c[0], q = c[1], m = c[2], n = c[3], R = n * p[0] / p[1];
          var o = r.pick([['en låda', 'röda och vita kulor', 'röda kulor', 'en röd kula', 'kulor'],
            ['en burk', 'gula och gröna bollar', 'gula bollar', 'en gul boll', 'bollar'],
            ['en back', 'röda och gröna äpplen', 'röda äpplen', 'ett rött äpple', 'äpplen']]);
          return H.tal({
            f: 'I ' + o[0] + ' finns bara ' + o[1] + '. Sannolikheten att ta ' + o[3] + ' utan att titta är <b>' + p[0] + '/' + p[1] + '</b>. Man lägger till ' + m + ' ' + o[2] + '. Nu är sannolikheten att ta ' + o[3] + ' <b>' + q[0] + '/' + q[1] + '</b>. Hur många ' + o[4] + ' fanns det från början?',
            svar: n, tol: H.EXAKT, enhet: o[4], calc: true,
            l: ['Kalla antalet från början för n. Då är ' + p[0] + '/' + p[1] + ' av n ' + o[2] + '. Efteråt finns det n + ' + m + ' totalt.', 'Pröva tal för n som går att dela med ' + p[1] + '. Räkna (antal ' + o[2] + ' + ' + m + ') / (n + ' + m + ') och se när det blir ' + q[0] + '/' + q[1] + '.'],
            s: ['Från början: n ' + o[4] + ', varav ' + p[0] + '/' + p[1] + ' · n är ' + o[2] + '.', 'Efter: (antal ' + o[2] + ' + ' + m + ') / (n + ' + m + ') ska vara ' + q[0] + '/' + q[1] + '.',
              'Pröva n = ' + n + ': ' + o[2] + ' = ' + p[0] + '/' + p[1] + ' · ' + n + ' = ' + R + '.', 'Efter: (' + R + ' + ' + m + ') / (' + n + ' + ' + m + ') = ' + H.brf(R + m, n + m) + '. Det stämmer.', 'Svar: ' + n + ' ' + o[4]],
            fel: [{ varde: n + m, text: 'Det är antalet efter att ' + m + ' lagts till. Frågan gäller antalet från början.' },
              { varde: R, text: 'Det är antalet ' + o[2] + ' från början. Frågan gäller alla ' + o[4] + '.' }]
          });
        };
      })() },
      // A3 resonemang: är utfallen lika sannolika?
      { niva: 3, gen: function (r) {
        var nm = r.namn();
        var hj = r.pick([[180, 90, 90, '1/2'], [240, 60, 60, '2/3'], [270, 45, 45, '3/4'], [200, 80, 80, '5/9'], [216, 72, 72, '3/5']]);
        var tv = r.pick([[3, '1, 1, 1, 2, 3, 4', 4, '3/6 = 1/2', '1/4'], [2, '1, 1, 2, 3, 4, 5', 5, '2/6 = 1/3', '1/5'], [4, '1, 1, 1, 1, 2, 3', 3, '4/6 = 2/3', '1/3']]);
        var V = [
          { f: 'Ett lyckohjul har tre färger. Den röda delen är ' + hj[0] + '°, den blå ' + hj[1] + '° och den gröna ' + hj[2] + '°. ' + nm + ' säger: ”Det finns tre färger, så P(röd) = 1/3.” Har ' + nm + ' rätt?',
            ratt: 'Nej. Färgerna är inte lika stora. P(röd) = ' + hj[0] + '/360 = ' + hj[3] + '.',
            fel: ['Ja. Tre färger ger P(röd) = 1/3.', 'Nej. P(röd) = 1/' + hj[0] + '.', 'Ja, alla färger på ett lyckohjul har samma chans.'],
            s: ['Formeln gynnsamma/möjliga gäller bara när utfallen är lika sannolika.', 'Här är röd mycket större än de andra färgerna.', 'P(röd) = ' + hj[0] + '/360 = ' + hj[3] + '.'] },
          { f: 'Ett fotbollslag kan vinna, spela oavgjort eller förlora. ' + nm + ' säger: ”Det finns tre utfall, så sannolikheten att laget vinner är 1/3.” Vad stämmer?',
            ratt: 'Det är fel. De tre utfallen är inte lika sannolika. Det beror till exempel på hur bra lagen är.',
            fel: ['Det är rätt. Tre utfall ger alltid 1/3 var.', 'Det är fel. Sannolikheten är 1/2, för laget vinner eller inte.', 'Det är rätt, men bara om laget spelar på hemmaplan.'],
            s: ['Gynnsamma/möjliga gäller bara när alla utfall är lika sannolika.', 'Vinst, oavgjort och förlust är inte lika sannolika. Man kan till exempel använda statistik från tidigare matcher för att uppskatta sannolikheten.'] },
          { f: nm + ' singlar två mynt. ' + nm + ' säger: ”Det kan bli 0, 1 eller 2 krona. Alltså är P(exakt en krona) = 1/3.” Vad stämmer?',
            ratt: 'Det är fel. Utfallen är KK, KL, LK och LL. Exakt en krona i 2 av 4, så P = 1/2.',
            fel: ['Det är rätt. Tre möjligheter ger 1/3.', 'Det är fel. P(exakt en krona) = 1/4.', 'Det är fel. P(exakt en krona) = 2/3.'],
            s: ['Skriv alla lika sannolika utfall (K = krona, L = klave): KK, KL, LK, LL.', 'Exakt en krona: KL och LK, alltså 2 av 4.', 'P(exakt en krona) = 2/4 = 1/2.'] },
          { f: 'En specialtärning har sidorna ' + tv[1] + '. ' + nm + ' säger: ”Det finns ' + tv[2] + ' olika tal, så P(etta) = ' + tv[4] + '.” Vad stämmer?',
            ratt: 'Det är fel. Tärningen har 6 lika sannolika sidor och ' + tv[0] + ' av dem är ettor. P(etta) = ' + tv[3] + '.',
            fel: ['Det är rätt. Det finns ' + tv[2] + ' olika tal.', 'Det är fel. P(etta) = 1/6, som på en vanlig tärning.', 'Det är fel. P(etta) = ' + tv[0] + '/' + tv[2] + '.'],
            s: ['Det är sidorna som är lika sannolika, inte de olika talen.', 'Tärningen har 6 sidor. ' + H.cap(H.ord(tv[0])) + ' av dem visar 1.', 'P(etta) = ' + tv[3] + '.'] },
          { f: nm + ' köper en lott i ett lotteri med 500 lotter och 10 vinster. ' + nm + ' säger: ”Antingen vinner jag eller inte. Chansen är 50 %.” Vad stämmer?',
            ratt: 'Det är fel. Vinst och nitlott är inte lika sannolika. P(vinst) = 10/500 = 2 %.',
            fel: ['Det är rätt. Två utfall ger 50 %.', 'Det är fel. P(vinst) = 10 %.', 'Det är fel. P(vinst) = 1/500.'],
            s: ['Två utfall betyder inte att de är lika sannolika.', 'Alla 500 lotter har samma chans. 10 av dem vinner.', 'P(vinst) = 10/500 = 1/50 = 0,02 = 2 %.'] }
        ];
        var v = r.pick(V);
        return H.val(r, {
          f: v.f, ratt: v.ratt, fel: v.fel,
          l: ['Formeln gynnsamma / möjliga fungerar bara när alla utfall är <b>lika sannolika</b>.', 'Fråga dig: har alla utfall verkligen samma chans? Räkna med de delar som är lika sannolika.'],
          s: v.s.concat(['Svar: ' + v.ratt])
        });
      } },
      // C6 lyckohjul med grader (flyttad från A)
      { niva: 2, gen: function (r) {
        if (r.chance(0.5)) {
          var a, b;
          for (var t = 0; t < 50; t++) { a = r.pick([30, 45, 60, 90, 120, 135, 150, 180]); b = r.pick([30, 45, 60, 72, 90, 120]); if (a + b <= 315 && a !== b) break; }
          var g = 360 - a - b, inteRod = r.chance(0.4);
          var gyn = inteRod ? 360 - a : g, namnH = inteRod ? 'inte röd' : 'grön';
          return H.sann({
            f: 'Ett lyckohjul har tre färger. Den röda delen har vinkeln ' + a + '° och den blå delen ' + b + '°. Resten av hjulet är grönt. Hur stor är sannolikheten att pilen stannar på <b>' + (inteRod ? 'en färg som inte är röd' : 'grönt') + '</b>?',
            a: gyn, b: 360, calc: true,
            l: ['Ett helt varv är 360°. Sannolikheten är färgens vinkel / 360°.', inteRod ? 'Inte röd = blå eller grön: 360° − ' + a + '°.' : 'Grön vinkel = 360° − ' + a + '° − ' + b + '°.'],
            s: [inteRod ? 'Vinkeln för inte röd: 360° − ' + a + '° = ' + gyn + '°.' : 'Grön vinkel: 360° − ' + a + '° − ' + b + '° = ' + g + '°.',
              'P(' + namnH + ') = ' + gyn + '/360', gyn + '/360 = ' + H.br(gyn, 360), 'Svar: ' + tre(gyn, 360)],
            fel: [{ a: 1, b: 3, text: 'Färgerna är inte lika stora. Räkna med vinklarna.' },
              { a: inteRod ? a : (a + b), b: 360, text: inteRod ? 'Det är sannolikheten för röd. Du ska räkna det som <i>inte</i> är rött.' : 'Det är sannolikheten för röd eller blå. Du ska räkna den gröna delen.' },
              { a: gyn, b: 100, text: 'Ett varv är 360°, inte 100. Dela med 360.' }]
          });
        }
        var c, m, k;
        for (var u = 0; u < 50; u++) { m = r.pick([4, 5, 6, 8, 9, 10, 12]); k = r.pick([1, 2, 3]); if (360 % (m * k) === 0) break; }
        var tot = 360 / m, per = tot / k;
        c = k === 1 ? 'en vinstdel' : H.ord(k) + ' lika stora vinstdelar';
        return H.tal({
          f: 'En förening gör ett lyckohjul till en marknad. Hjulet ska ha ' + c + '. Sannolikheten för vinst ska vara <b>1/' + m + '</b>. Hur många grader ska ' + (k === 1 ? 'vinstdelen' : 'varje vinstdel') + ' vara?',
          svar: per, tol: H.EXAKT, enhet: '°', calc: true,
          l: ['Ett helt varv är 360°. P(vinst) = vinstdelarnas vinkel / 360°.', 'Vinstdelarna ska tillsammans vara 1/' + m + ' av 360°.' + (k > 1 ? ' Dela sedan på ' + k + '.' : '')],
          s: ['Vinkel för vinst totalt = 1/' + m + ' · 360° = ' + tot + '°.'].concat(k > 1 ? [tot + '° / ' + k + ' = ' + per + '° per vinstdel.'] : []).concat(['Kontroll: ' + (k > 1 ? k + ' · ' + per + '° = ' + tot + '°, och ' : '') + tot + '/360 = 1/' + m + '.', 'Svar: ' + per + '°']),
          fel: [{ varde: tot, text: k > 1 ? 'Det är vinkeln för alla vinstdelar tillsammans. Dela på ' + k + '.' : 'Rätt metod.' },
            { varde: 100 / m / k, text: 'Ett varv är 360°, inte 100. Räkna med 360°.' }]
        });
      } },
      // A5 kortlek med borttagna kort eller "eller" med överlapp
      { niva: 3, gen: function (r) {
        var V = [
          ['Alla klädda kort (knekt, dam och kung) har tagits bort ur leken.', 'ett hjärterkort', 'hjärter', 10, 40, 'Kvar: 52 − 12 = 40 kort. Hjärter kvar: 13 − 3 = 10.', 13, 52, 'Du har räknat med hela leken. 12 klädda kort är borttagna, och 3 av dem var hjärter.'],
          ['Alla ess har tagits bort ur leken.', 'en kung', 'kung', 4, 48, 'Kvar: 52 − 4 = 48 kort. Alla 4 kungar finns kvar.', 4, 52, 'Du har räknat med 52 kort. 4 ess är borttagna, så det finns 48 kvar.'],
          ['Alla spader har tagits bort ur leken.', 'ett rött kort', 'rött', 26, 39, 'Kvar: 52 − 13 = 39 kort. Alla 26 röda kort finns kvar.', 26, 52, 'Du har räknat med 52 kort. 13 spader är borttagna.'],
          ['Alla hjärter har tagits bort ur leken.', 'ett ess', 'ess', 3, 39, 'Kvar: 52 − 13 = 39 kort. Ess kvar: 4 − 1 = 3 (hjärter ess är borta).', 4, 39, 'Hjärter ess är borttaget. Det finns bara 3 ess kvar.'],
          ['Leken är hel.', 'ett hjärterkort eller ett klätt kort', 'hjärter eller klätt', 22, 52, '13 hjärter + 12 klädda − 3 klädda hjärter (räknade två gånger) = 22 kort.', 25, 52, 'Du har räknat hjärter knekt, dam och kung två gånger. Dra bort dem en gång.'],
          ['Leken är hel.', 'ett rött kort eller ett ess', 'rött eller ess', 28, 52, '26 röda + 4 ess − 2 röda ess (räknade två gånger) = 28 kort.', 30, 52, 'Du har räknat de röda essen två gånger. Dra bort dem en gång.'],
          ['Leken är hel.', 'ett spaderkort eller en kung', 'spader eller kung', 16, 52, '13 spader + 4 kungar − 1 spader kung (räknad två gånger) = 16 kort.', 17, 52, 'Du har räknat spader kung två gånger. Dra bort den en gång.']
        ];
        var v = r.pick(V);
        return H.sann({
          f: F1.KORTINTRO + ' ' + v[0] + ' ' + r.namn() + ' blandar och drar ett kort. Hur stor är sannolikheten att det blir <b>' + v[1] + '</b>?',
          a: v[3], b: v[4], calc: true,
          l: ['Räkna först hur många kort som finns i leken, och sedan hur många som är gynnsamma. Se upp så att inget kort räknas två gånger.', 'Gör en lista: vilka kort är borta, och vilka kort passar? Ett kort som passar på två sätt räknas bara en gång.'],
          s: [v[5], 'P(' + v[2] + ') = ' + H.brf(v[3], v[4]), 'Svar: ' + tre(v[3], v[4])],
          fel: [{ a: v[6], b: v[7], text: v[8] }]
        });
      } }
    ];
  })();

  /* ---------------------------------------------------------------- komplement */
  M.komplement = (function () {
    var NB = F1.NB, tre = H.tre, brf = H.brf;
    return [
      // E1 bråk
      { niva: 1, gen: function (r) {
        var b = r.pick([4, 5, 8, 10, 12, 20]), a = r.int(1, b - 1);
        while (H.sgd(a, b) !== 1) a = r.int(1, b - 1);
        var c = r.pick([['det regnar i morgon', 'det inte regnar i morgon', 'regn'],
          ['bussen är sen', 'bussen inte är sen', 'sen'],
          ['en kund betalar med kort', 'kunden inte betalar med kort', 'kort'],
          ['en patient behöver extra tid vid besöket', 'patienten inte behöver extra tid', 'extra tid'],
          ['traktorn startar på första försöket', 'traktorn inte startar på första försöket', 'startar'],
          ['det blir en kund i salongen inom tio minuter', 'det inte blir någon kund inom tio minuter', 'kund']]);
        return H.sann({
          f: 'Sannolikheten att ' + c[0] + ' är <b>' + a + '/' + b + '</b>. Hur stor är sannolikheten att ' + c[1] + '?',
          a: b - a, b: b,
          l: ['Händelsen och dess komplement har tillsammans sannolikheten 1. P(inte A) = 1 − P(A).', '1 = ' + b + '/' + b + '. Räkna ' + b + '/' + b + ' − ' + a + '/' + b + '.'],
          s: ['P(inte ' + c[2] + ') = 1 − P(' + c[2] + ')', '1 − ' + a + '/' + b + ' = ' + b + '/' + b + ' − ' + a + '/' + b + ' = ' + H.bro(b - a, b), (H.br(b - a, b) !== H.bro(b - a, b) ? H.bro(b - a, b) + ' = ' + H.br(b - a, b) : 'Bråket går inte att förkorta.'), 'Svar: ' + tre(b - a, b)],
          fel: [{ a: a, b: b, text: 'Det är sannolikheten att ' + c[0] + '. Frågan gäller motsatsen: 1 − ' + a + '/' + b + '.' }]
        });
      } },
      // E2 procent
      { niva: 1, gen: function (r) {
        var x = r.int(1, 15);
        var c = r.pick([['en levererad glödlampa är trasig', 'glödlampan är hel', 'trasig'],
          ['en slumpvis vald bil på verkstaden har fel på bromsarna', 'bilen inte har fel på bromsarna', 'bromsfel'],
          ['ett ägg i en kartong är sprucket', 'ägget är helt', 'sprucket'],
          ['en kund lämnar tillbaka en vara', 'kunden behåller varan', 'retur'],
          ['en svetsfog spricker vid kontrollen', 'svetsfogen håller', 'spricker'],
          ['en patient får en biverkning av ett läkemedel', 'patienten inte får någon biverkning', 'biverkning']]);
        var p = H.rd((100 - x) / 100);
        return H.sann({
          f: 'Sannolikheten att ' + c[0] + ' är <b>' + x + NB + '%</b>. Hur stor är sannolikheten att ' + c[1] + '?',
          p: p,
          l: ['Händelsen och dess komplement har tillsammans sannolikheten 100 %.', 'Räkna 100 % − ' + x + ' %.'],
          s: ['P(inte ' + c[2] + ') = 1 − P(' + c[2] + ') = 100 % − P(' + c[2] + ')', '100 % − ' + x + ' % = ' + (100 - x) + ' %', 'Svar: ' + H.treD(p)],
          fel: [{ p: x / 100, text: 'Det är sannolikheten att ' + c[0] + '. Frågan gäller motsatsen.' }]
        });
      } },
      // E3 tärning "inte"
      { niva: 1, gen: function (r) {
        var h = r.pick(F1.TARN), k = h[2];
        return H.sann({
          f: r.namn() + ' kastar en vanlig sexsidig tärning en gång. Hur stor är sannolikheten att det <b>inte</b> blir ' + h[0] + '?',
          a: 6 - k, b: 6,
          l: ['Räkna först P(' + h[1] + '). Använd sedan P(inte A) = 1 − P(A).', 'Utfall som ger ' + h[1] + ': ' + h[3] + '. Hur många utfall blir kvar av 6?'],
          s: ['Utfall som ger ' + h[0] + ': ' + h[3] + '. P(' + h[1] + ') = ' + k + '/6.', 'P(inte ' + h[1] + ') = 1 − ' + k + '/6 = ' + H.brf(6 - k, 6), 'Svar: ' + tre(6 - k, 6)],
          fel: [{ a: k, b: 6, text: 'Det är sannolikheten att det blir ' + h[0] + '. Frågan gäller att det <i>inte</i> blir det.' }]
        });
      } },
      // E4 vad är komplementhändelsen?
      { niva: 1, gen: function (r) {
        var V = [
          ['Du kastar en tärning och får en sexa.', 'Du får inte en sexa.', ['Du får en etta.', 'Du får ett udda tal.', 'Du får två sexor.'], 'Komplementet är allt annat än en sexa: 1, 2, 3, 4 eller 5.'],
          ['Bussen är sen.', 'Bussen är inte sen (den är i tid eller tidig).', ['Bussen är tidig.', 'Bussen är mycket sen.', 'Bussen kommer inte alls.'], 'Komplementet är allt som inte är sent, alltså i tid eller tidig.'],
          ['Du kastar en tärning två gånger och får minst en sexa.', 'Du får ingen sexa på de två kasten.', ['Du får exakt en sexa.', 'Du får två sexor.', 'Du får högst en sexa.'], 'Motsatsen till ”minst en” är ”ingen”.'],
          ['Du kastar en tärning och får högst 2.', 'Du får minst 3.', ['Du får minst 2.', 'Du får 3.', 'Du får högst 3.'], 'Högst 2 är 1 och 2. Allt annat är 3, 4, 5 och 6, alltså minst 3.'],
          ['Alla tre lamporna i en trappa lyser.', 'Minst en av lamporna lyser inte.', ['Ingen av lamporna lyser.', 'Exakt en lampa lyser inte.', 'Alla tre lamporna är trasiga.'], 'Motsatsen till ”alla lyser” är att minst en inte lyser. Det kan vara en, två eller tre som inte lyser.'],
          ['Du singlar två mynt och får krona på båda.', 'Du får klave på minst ett av mynten.', ['Du får klave på båda mynten.', 'Du får exakt en klave.', 'Du får krona på ett av mynten.'], 'Utfallen är KK, KL, LK, LL. Allt utom KK har minst en klave.'],
          ['Laget vinner matchen.', 'Laget spelar oavgjort eller förlorar.', ['Laget förlorar.', 'Laget spelar oavgjort.', 'Laget vinner nästa match.'], 'Det finns tre utfall. Allt som inte är vinst är oavgjort eller förlust.']
        ];
        var v = r.pick(V);
        return H.val(r, {
          f: 'Händelse A: <b>' + v[0] + '</b> Vilken är komplementhändelsen till A (det som händer när A inte händer)?',
          ratt: v[1], fel: v[2],
          l: ['Komplementhändelsen är <i>allt annat</i> som kan hända. Antingen händer A eller komplementet – aldrig båda, och alltid ett av dem.', 'Tänk: vilka utfall finns det? Ta bort de utfall som hör till A. Det som är kvar är komplementet.'],
          s: [v[3], 'A och komplementet tillsammans är alla utfall. P(A) + P(inte A) = 1.', 'Svar: ' + v[1]]
        });
      } },
      // E5 decimaltal
      { niva: 1, gen: function (r) {
        var x = H.rd(r.int(5, 95) / 100);
        var c = r.pick([['skytten sätter straffen', 'skytten missar straffen', 'mål'],
          ['trafikljuset är rött när du kommer fram', 'trafikljuset inte är rött', 'rött'],
          (function () { var t = r.namn(); return [t + ' hinner med tåget', t + ' inte hinner med tåget', 'hinner']; })(),
          ['det blir snö på julafton', 'det inte blir snö på julafton', 'snö'],
          ['en kund handlar för mer än 500 kr', 'kunden handlar för högst 500 kr', 'mer än 500 kr'],
          ['en ko på gården ger mer än 30 liter mjölk en dag', 'kon ger högst 30 liter den dagen', 'mer än 30 liter']]);
        var p = H.rd(1 - x);
        return H.sann({
          f: 'Sannolikheten att ' + c[0] + ' är <b>' + H.fmt(x, 2) + '</b>. Hur stor är sannolikheten att ' + c[1] + '?',
          p: p,
          l: ['P(inte A) = 1 − P(A).', 'Räkna 1 − ' + H.fmt(x, 2) + '. Tänk 1,00 − ' + H.fmt(x, 2) + '.'],
          s: ['Det är komplementhändelsen till att ' + c[0] + '.', 'P = 1 − ' + H.fmt(x, 2) + ' = ' + H.fmt(p, 2), 'Svar: ' + H.treD(p)],
          fel: [{ p: x, text: 'Det är sannolikheten att ' + c[0] + '. Frågan gäller motsatsen: 1 − ' + H.fmt(x, 2) + '.' }]
        });
      } },
      // E6 kortlek "inte"
      { niva: 1, gen: function (r) {
        var h = r.pick([['ett hjärterkort', 'hjärter', 13], ['ett ess', 'ess', 4], ['ett klätt kort (knekt, dam eller kung)', 'klätt', 12], ['en kung', 'kung', 4], ['hjärter ess', 'hjärter ess', 1], ['ett klöverkort', 'klöver', 13]]);
        var k = h[2];
        return H.sann({
          f: F1.KORTINTRO + ' Du drar ett kort ur en blandad lek. Hur stor är sannolikheten att det <b>inte</b> blir ' + h[0] + '?',
          a: 52 - k, b: 52,
          l: ['Räkna först hur många kort som ger ' + h[1] + '. Resten av korten är gynnsamma.', 'P(' + h[1] + ') = ' + k + '/52. Då är P(inte ' + h[1] + ') = (52 − ' + k + ')/52.'],
          s: ['P(' + h[1] + ') = ' + k + '/52', 'P(inte ' + h[1] + ') = 1 − ' + k + '/52 = ' + H.brf(52 - k, 52), 'Svar: ' + tre(52 - k, 52)],
          fel: [{ a: k, b: 52, text: 'Det är sannolikheten att det blir ' + h[0] + '. Frågan gäller att det inte blir det.' }]
        });
      } },
      // C1 tre utfall
      { niva: 2, gen: function (r) {
        var c = r.pick([['En fotbollsmatch kan sluta med vinst, oavgjort eller förlust för hemmalaget.', 'vinst', 'oavgjort', 'förlust'],
          ['Ett paket kommer i tid, en dag sent eller mer än en dag sent.', 'i tid', 'en dag sent', 'mer än en dag sent'],
          ['En kund i en butik betalar med kort, med mobilen eller med kontanter. Ingen betalar på något annat sätt.', 'kort', 'mobil', 'kontanter'],
          ['När du kommer fram till ett trafikljus är det grönt, gult eller rött.', 'grönt', 'gult', 'rött'],
          ['En patient på en vårdcentral blir klar på mindre än 20 minuter, på 20–40 minuter eller på mer än 40 minuter.', 'mindre än 20 min', '20–40 min', 'mer än 40 min']]);
        var p1 = r.int(15, 60), p2 = r.int(5, 85 - p1), p3 = 100 - p1 - p2;
        var ix = r.shuffle([1, 2, 3]), P = [0, p1, p2, p3];
        var A = ix[0], B = ix[1], X = ix[2];
        var svar = H.rd(P[X] / 100);
        return H.sann({
          f: c[0] + ' P(' + c[A] + ') = ' + H.fmt(P[A] / 100, 2) + ' och P(' + c[B] + ') = ' + H.fmt(P[B] / 100, 2) + '. Hur stor är <b>P(' + c[X] + ')</b>?',
          p: svar,
          l: ['De tre utfallen täcker alla möjligheter. Summan av sannolikheterna är 1.', 'P(' + c[X] + ') = 1 − ' + H.fmt(P[A] / 100, 2) + ' − ' + H.fmt(P[B] / 100, 2)],
          s: ['Alla tre sannolikheter tillsammans är 1.', 'P(' + c[A] + ' eller ' + c[B] + ') = ' + H.fmt(P[A] / 100, 2) + ' + ' + H.fmt(P[B] / 100, 2) + ' = ' + H.fmt((P[A] + P[B]) / 100, 2),
            'P(' + c[X] + ') = 1 − ' + H.fmt((P[A] + P[B]) / 100, 2) + ' = ' + H.fmt(svar, 2), 'Svar: ' + H.treD(svar)],
          fel: [{ p: H.rd(1 - P[A] / 100), text: 'Du har bara dragit bort P(' + c[A] + '). Dra också bort P(' + c[B] + ').' },
            { p: H.rd(1 - P[B] / 100), text: 'Du har bara dragit bort P(' + c[B] + '). Dra också bort P(' + c[A] + ').' },
            { p: H.rd((P[A] + P[B]) / 100), text: 'Det är sannolikheten för ' + c[A] + ' eller ' + c[B] + '. Dra bort den från 1.' }]
        });
      } },
      // C2 komplement + antal
      { niva: 2, gen: function (r) {
        var c = r.pick([['En elfirma testar jordfelsbrytare. Sannolikheten att en jordfelsbrytare klarar testet är', 'Firman testar', 'jordfelsbrytare', 'inte klarar testet'],
          ['På en däckverkstad kontrolleras däck. Sannolikheten att ett däck blir godkänt är', 'En vecka kontrolleras', 'däck', 'inte blir godkända'],
          ['På en vårdcentral är sannolikheten att en patient kommer i tid till sin bokade tid', 'En månad har vårdcentralen', 'bokade patienter', 'inte kommer i tid'],
          ['I ett bageri är sannolikheten att ett bröd blir godkänt i kvalitetskontrollen', 'En dag bakas', 'bröd', 'inte blir godkända'],
          ['På ett lager är sannolikheten att en beställning packas rätt', 'En vecka packas', 'beställningar', 'inte packas rätt']]);
        var q = r.pick([2, 4, 5, 8, 10, 12, 15, 20]), pr = 100 - q;
        var step = 100 / H.sgd(q, 100), N = step * r.int(Math.ceil(100 / step), Math.floor(800 / step));
        var ant = N * q / 100;
        return H.tal({
          f: c[0] + ' <b>' + pr + NB + '%</b>. ' + c[1] + ' ' + N + ' ' + c[2] + '. Hur många av dem kan man förvänta sig ' + c[3] + '?',
          svar: ant, tol: H.EXAKT, enhet: 'st',
          l: ['Räkna först sannolikheten för motsatsen: 100 % − ' + pr + ' %.', (100 - pr) + ' % av ' + N + ' = ' + H.fmt(q / 100, 2) + ' · ' + N + '.'],
          s: ['P(' + c[3] + ') = 100 % − ' + pr + ' % = ' + q + ' %', 'Förväntat antal = sannolikheten · antalet', H.fmt(q / 100, 2) + ' · ' + N + ' = ' + ant, 'Svar: ' + ant + ' st'],
          fel: [{ varde: N * pr / 100, text: 'Det är antalet för ' + pr + ' %. Frågan gäller de andra: använd ' + q + ' %.' },
            { varde: q, text: 'Det är procenttalet. Räkna ' + q + ' % av ' + N + '.' }]
        });
      } },
      // C3 minst/högst via komplement
      { niva: 2, gen: function (r) {
        var V = [];
        var k = r.int(2, 5);
        V.push(['Du kastar en vanlig sexsidig tärning. Hur stor är sannolikheten att du får <b>minst ' + k + '</b>?', 'mindre än ' + k + (k > 2 ? ' (talen 1–' + (k - 1) + ')' : ' (talet 1)'), k - 1, 6, 'minst ' + k]);
        var h = r.int(2, 5);
        V.push(['Du kastar en vanlig sexsidig tärning. Hur stor är sannolikheten att du får <b>högst ' + h + '</b>?', 'mer än ' + h + (h < 5 ? ' (talen ' + (h + 1) + '–6)' : ' (talet 6)'), 6 - h, 6, 'högst ' + h]);
        var N = r.pick([20, 30, 40, 50]);
        V.push(['I en burk ligger ' + N + ' lappar med talen 1 till ' + N + '. Du drar en lapp. Hur stor är sannolikheten att talet <b>inte</b> finns i tiotabellen (10, 20, 30 …)?', 'talet finns i tiotabellen (' + N / 10 + ' tal)', N / 10, N, 'inte tiotabellen']);
        V.push([F1.KORTINTRO + ' Du drar ett kort. Hur stor är sannolikheten att kortet varken är klätt (knekt, dam, kung) eller ett ess?', 'klätt eller ess (12 + 4 = 16 kort)', 16, 52, 'varken klätt eller ess']);
        var M2 = r.pick([10, 12, 15, 20]);
        V.push(['Ett lyckohjul har ' + M2 + ' lika stora fält med talen 1 till ' + M2 + '. Hur stor är sannolikheten att hjulet <b>inte</b> stannar på 1 eller 2?', 'att det blir 1 eller 2 (2 fält)', 2, M2, 'inte 1 eller 2']);
        var v = r.pick(V), kk = v[2], n = v[3];
        return H.sann({
          f: v[0], a: n - kk, b: n,
          l: ['Det kan vara enklare att räkna motsatsen först. P(A) = 1 − P(inte A).', 'Motsatsen är: ' + v[1] + '. Den har sannolikheten ' + kk + '/' + n + '.'],
          s: ['Motsatsen: ' + v[1] + '. P = ' + kk + '/' + n + '.', 'P(' + v[4] + ') = 1 − ' + kk + '/' + n + ' = ' + H.brf(n - kk, n), 'Svar: ' + tre(n - kk, n)],
          fel: [{ a: kk, b: n, text: 'Det är sannolikheten för motsatsen. Dra bort den från 1.' }]
        });
      } },
      // C4 tre sorter med bråk
      { niva: 2, gen: function (r) {
        var P = r.pick([[1, 2, 1, 3], [1, 4, 1, 3], [1, 4, 1, 5], [1, 2, 1, 5], [1, 3, 1, 6], [2, 5, 1, 4], [1, 2, 1, 8], [3, 10, 2, 5], [1, 6, 1, 4], [2, 3, 1, 4]]);
        var a1 = P[0], b1 = P[1], a2 = P[2], b2 = P[3];
        var L = b1 * b2 / H.sgd(b1, b2), x1 = a1 * L / b1, x2 = a2 * L / b2, rest = L - x1 - x2;
        var c = r.pick([['I en påse finns röda, blå och gröna kulor.', 'röd', 'blå', 'grön', 'Du tar en kula utan att titta.'],
          ['Ett lyckohjul ger vinst, ny snurr eller nitlott.', 'vinst', 'ny snurr', 'nitlott', 'Du snurrar en gång.'],
          ['I en godisskål finns godisbitar med smak av lakrits, jordgubb och citron.', 'lakrits', 'jordgubb', 'citron', 'Du tar en bit utan att titta.'],
          ['Kunderna på en restaurang beställer kött, fisk eller vegetariskt.', 'kött', 'fisk', 'vegetariskt', 'Nästa kund beställer en rätt.']]);
        return H.sann({
          f: c[0] + ' ' + c[4] + ' P(' + c[1] + ') = ' + a1 + '/' + b1 + ' och P(' + c[2] + ') = ' + a2 + '/' + b2 + '. Hur stor är <b>P(' + c[3] + ')</b>?',
          a: rest, b: L,
          l: ['Summan av alla sannolikheter är 1. P(' + c[3] + ') = 1 − P(' + c[1] + ') − P(' + c[2] + ').', 'Skriv bråken med samma nämnare, ' + L + ': ' + a1 + '/' + b1 + ' = ' + x1 + '/' + L + ' och ' + a2 + '/' + b2 + ' = ' + x2 + '/' + L + '.'],
          s: ['Gemensam nämnare ' + L + ': ' + a1 + '/' + b1 + ' = ' + x1 + '/' + L + ', ' + a2 + '/' + b2 + ' = ' + x2 + '/' + L, '1 = ' + L + '/' + L,
            'P(' + c[3] + ') = ' + L + '/' + L + ' − ' + x1 + '/' + L + ' − ' + x2 + '/' + L + ' = ' + H.brf(rest, L), 'Svar: ' + tre(rest, L)],
          fel: [{ a: L - x1, b: L, text: 'Du har bara dragit bort P(' + c[1] + '). Dra också bort P(' + c[2] + ').' },
            { a: L - x2, b: L, text: 'Du har bara dragit bort P(' + c[2] + '). Dra också bort P(' + c[1] + ').' },
            { a: x1 + x2, b: L, text: 'Det är P(' + c[1] + ' eller ' + c[2] + '). Dra bort det från 1.' },
            { a: 1, b: 3, text: 'De tre sorterna är inte lika sannolika. Använd sannolikheterna du fått.' }]
        });
      } },
      // C5 antal från komplement
      { niva: 2, gen: function (r) {
        var P = r.pick([[5, 6], [3, 4], [4, 5], [9, 10], [7, 8], [2, 3], [11, 12], [19, 20]]);
        var a = P[0], b = P[1], m = r.int(2, 9), N = b * m, tr = (b - a) * m;
        var c = r.pick([['I en låda finns ' + N + ' säkringar.', 'en slumpvis vald säkring är hel', 'Hur många säkringar är trasiga?', 'säkringar', 'hela'],
          ['I en back finns ' + N + ' ägg.', 'ett slumpvis valt ägg är helt', 'Hur många ägg är spruckna?', 'ägg', 'hela'],
          ['I ett lager finns ' + N + ' mobilskal.', 'ett slumpvis valt mobilskal är felfritt', 'Hur många mobilskal har fel?', 'mobilskal', 'felfria'],
          ['I en verktygsbod finns ' + N + ' borrar.', 'en slumpvis vald borr är vass', 'Hur många borrar är slöa?', 'borrar', 'vassa']]);
        return H.tal({
          f: c[0] + ' Sannolikheten att ' + c[1] + ' är <b>' + a + '/' + b + '</b>. ' + c[2],
          svar: tr, tol: H.EXAKT, enhet: c[3],
          l: ['Räkna först sannolikheten för motsatsen: 1 − ' + a + '/' + b + '.', '1 − ' + a + '/' + b + ' = ' + (b - a) + '/' + b + '. Räkna ' + (b - a) + '/' + b + ' av ' + N + '.'],
          s: ['P(motsatsen) = 1 − ' + a + '/' + b + ' = ' + (b - a) + '/' + b, N + ' / ' + b + ' = ' + m, m + ' · ' + (b - a) + ' = ' + tr, 'Svar: ' + tr + ' ' + c[3]],
          fel: [{ varde: a * m, text: 'Det är antalet som är ' + c[4] + '. Frågan gäller de andra.' },
            { varde: b - a, text: 'Det är täljaren i bråket. Räkna ' + (b - a) + '/' + b + ' av ' + N + '.' }]
        });
      } },
      // C6 minst en (bråk) – standarduppgift, därför C
      { niva: 2, gen: function (r) {
        var typ = r.int(0, 2), f, a, b, ing, ingT, fel = [];
        var nm = r.namn();
        if (typ === 0) {
          var n = r.int(2, 4), d = Math.pow(2, n);
          f = nm + ' singlar ett mynt ' + H.ord(n) + ' gånger. Hur stor är sannolikheten att det blir <b>minst en krona</b>?';
          a = d - 1; b = d; ing = 'ingen krona (klave alla ' + H.ord(n) + ' gångerna)'; ingT = '(1/2)' + (n === 2 ? '²' : n === 3 ? '³' : '⁴') + ' = 1/' + d;
          fel.push({ a: 1, b: d, text: 'Det är P(ingen krona). Dra bort det från 1.' });
          fel.push({ a: 1, b: 2, text: 'Varje kast har P(krona) = 1/2, men med flera kast ökar chansen att få minst en krona.' });
        } else if (typ === 1) {
          var m = r.int(2, 3), d6 = Math.pow(6, m), f5 = Math.pow(5, m);
          var sida = r.pick([['sexa', 'sexor'], ['etta', 'ettor'], ['femma', 'femmor']]);
          f = nm + ' kastar en vanlig sexsidig tärning ' + H.ord(m) + ' gånger. Hur stor är sannolikheten att det blir <b>minst en ' + sida[0] + '</b>?';
          a = d6 - f5; b = d6; ing = 'ingen ' + sida[0] + ' på något kast'; ingT = '(5/6)' + (m === 2 ? '²' : '³') + ' = ' + f5 + '/' + d6;
          fel.push({ a: m, b: 6, text: 'Du har lagt ihop ' + H.ord(m) + ' gånger 1/6. Det blir fel, eftersom det kan bli ' + sida[1] + ' på flera kast. Räkna 1 − P(ingen ' + sida[0] + ').' });
          fel.push({ a: f5, b: d6, text: 'Det är P(ingen ' + sida[0] + '). Dra bort det från 1.' });
          fel.push({ a: 1, b: d6, text: 'Det är sannolikheten att alla kast blir ' + sida[1] + '. Frågan gäller minst en.' });
        } else {
          f = F1.KORTINTRO + ' ' + nm + ' drar ett kort, tittar på det och lägger tillbaka det. Sedan blandar ' + nm + ' och drar ett kort till. Hur stor är sannolikheten att <b>minst ett</b> av korten är ett hjärterkort?';
          a = 7; b = 16; ing = 'inget hjärterkort på något av dragen'; ingT = '3/4 · 3/4 = 9/16';
          fel.push({ a: 1, b: 2, text: 'Du har lagt ihop 1/4 + 1/4. Det blir fel, eftersom båda korten kan vara hjärter. Räkna 1 − P(inget hjärterkort).' });
          fel.push({ a: 9, b: 16, text: 'Det är P(inget hjärterkort). Dra bort det från 1.' });
          fel.push({ a: 1, b: 16, text: 'Det är sannolikheten att båda är hjärter. Frågan gäller minst ett.' });
        }
        return H.sann({
          f: f, a: a, b: b, calc: true,
          l: ['”Minst en” är svårt att räkna direkt. Räkna motsatsen: P(minst en) = 1 − P(ingen).', 'Motsatsen är ' + ing + '. Multiplicera sannolikheten för ”inte” i varje steg.'],
          s: ['Motsatsen till ”minst en” är ' + ing + '.', 'P(motsatsen) = ' + ingT, 'P(minst en) = 1 − ' + H.bro(b - a, b) + ' = ' + H.brf(a, b), 'Svar: ' + tre(a, b)],
          fel: fel
        });
      } },
      // A2 minst en (procent)
      { niva: 3, gen: function (r) {
        var p = r.pick([2, 3, 4, 5, 8, 10]), n = r.int(2, 4);
        var c = r.pick([['En lampa i en förpackning är trasig med sannolikheten', 'En förpackning innehåller ' + n + ' lampor.', 'minst en lampa är trasig', 'lampa är trasig', 'ingen lampa är trasig'],
          ['Ett tåg är försenat med sannolikheten', r.namn() + ' åker tåg ' + n + ' dagar.', 'tåget är försenat minst en av dagarna', 'dag med försening', 'tåget är i tid alla dagarna'],
          ['Ett ägg är sprucket med sannolikheten', 'Du köper ' + n + ' ägg.', 'minst ett ägg är sprucket', 'sprucket ägg', 'inget ägg är sprucket'],
          ['En brandvarnare ger falsklarm en viss månad med sannolikheten', 'Ett hus har ' + n + ' brandvarnare.', 'minst en brandvarnare ger falsklarm den månaden', 'falsklarm', 'ingen ger falsklarm'],
          ['En skruv i en leverans är felaktig med sannolikheten', 'En snickare tar ' + n + ' skruvar.', 'minst en skruv är felaktig', 'felaktig skruv', 'ingen skruv är felaktig']]);
        var q = H.rd(1 - p / 100), qn = Math.pow(q, n), svar = 1 - qn;
        var upph = n === 2 ? '²' : n === 3 ? '³' : '⁴';
        return H.sann({
          f: c[0] + ' <b>' + p + NB + '%</b>. ' + c[1] + ' Allt är oberoende av varandra. Hur stor är sannolikheten att <b>' + c[2] + '</b>?',
          p: svar, calc: true,
          l: ['Räkna motsatsen: P(minst en) = 1 − P(ingen).', 'P(ingen) = ' + H.fmt(q, 2) + upph + ' eftersom varje gång har sannolikheten ' + H.fmt(q, 2) + ' för ”inte”.'],
          s: ['Motsatsen: ' + c[4] + '.', 'P(' + c[4] + ') = ' + H.fmt(q, 2) + upph + ' ≈ ' + H.fmt(qn, 4), 'P(' + c[2] + ') = 1 − ' + H.fmt(qn, 4) + ' ≈ ' + H.fmt(svar, 4), 'Svar: ' + H.treD(svar)],
          fel: [{ p: n * p / 100, text: 'Du har lagt ihop ' + H.ord(n) + ' gånger ' + p + ' %. Det blir lite för mycket, eftersom det kan hända flera gånger. Räkna 1 − P(ingen).' },
            { p: qn, text: 'Det är P(' + c[4] + '). Dra bort det från 1.' },
            { p: Math.pow(p / 100, n), text: 'Det är sannolikheten att det händer <i>alla</i> gånger. Frågan gäller minst en gång.' }]
        });
      } },
      // A3 resonemang: lägga ihop eller 1 − P(ingen)?
      { niva: 3, gen: function (r) {
        var nm = r.namn();
        var V = [
          { f: nm + ' ska kasta en vanlig tärning 6 gånger. ' + nm + ' säger: ”Chansen för minst en sexa är 6 · 1/6 = 1. Jag får säkert en sexa.” Vad stämmer?',
            ratt: 'Det är fel. Det kan hända att det inte blir någon sexa alls. P(minst en sexa) = 1 − (5/6)⁶ ≈ 0,67.',
            fel: ['Det är rätt. Sex kast med 1/6 varje gång blir 1.', 'Det är fel. Chansen är fortfarande 1/6.', 'Det är fel. Chansen är 6/36 = 1/6.'],
            s: ['Man får inte lägga ihop sannolikheterna, för det kan bli sexa på flera kast.', 'P(ingen sexa) = (5/6)⁶ ≈ 0,335.', 'P(minst en sexa) = 1 − 0,335 ≈ 0,67.'] },
          { f: nm + ' ska kasta en vanlig tärning 3 gånger. ' + nm + ' säger: ”Chansen för minst en sexa är 3 · 1/6 = 1/2.” Vad stämmer?',
            ratt: 'Det är fel. P(minst en sexa) = 1 − (5/6)³ = 91/216 ≈ 0,42.',
            fel: ['Det är rätt. 3 · 1/6 = 1/2.', 'Det är fel. Chansen är 1/6, som vid ett kast.', 'Det är fel. Chansen är (1/6)³ = 1/216.'],
            s: ['Att lägga ihop blir fel, eftersom det kan bli sexa på flera kast.', 'P(ingen sexa) = (5/6)³ = 125/216.', 'P(minst en sexa) = 1 − 125/216 = 91/216 ≈ 0,42.'] },
          { f: nm + ' singlar ett mynt 2 gånger. ' + nm + ' säger: ”1/2 + 1/2 = 1, så jag får säkert minst en krona.” Vad stämmer?',
            ratt: 'Det är fel. Det kan bli klave båda gångerna. P(minst en krona) = 1 − 1/4 = 3/4.',
            fel: ['Det är rätt. Två kast med 1/2 blir 1.', 'Det är fel. P(minst en krona) = 1/2.', 'Det är fel. P(minst en krona) = 1/4.'],
            s: ['Utfallen är KK, KL, LK, LL. Bara LL saknar krona.', 'P(ingen krona) = 1/2 · 1/2 = 1/4.', 'P(minst en krona) = 1 − 1/4 = 3/4.'] },
          { f: 'På ett lager är varje lampa trasig med sannolikheten 10 %, oberoende av varandra. ' + nm + ' tar 10 lampor och säger: ”10 · 10 % = 100 %. Minst en är säkert trasig.” Vad stämmer?',
            ratt: 'Det är fel. P(minst en trasig) = 1 − 0,9¹⁰ ≈ 0,65 = 65 %.',
            fel: ['Det är rätt. 10 · 10 % = 100 %.', 'Det är fel. Sannolikheten är 10 %, som för en lampa.', 'Det är fel. Sannolikheten är 0,1¹⁰, nästan 0.'],
            s: ['Att lägga ihop blir fel, eftersom flera lampor kan vara trasiga samtidigt.', 'P(ingen trasig) = 0,9¹⁰ ≈ 0,349.', 'P(minst en trasig) = 1 − 0,349 ≈ 0,65.'] },
          { f: 'En brandvarnare fungerar med sannolikheten 0,9. I en lägenhet sitter två brandvarnare som fungerar oberoende av varandra. ' + nm + ' säger: ”Chansen att minst en fungerar är 0,9 + 0,9 = 1,8.” Vad stämmer?',
            ratt: 'Det är fel. En sannolikhet kan inte vara större än 1. P(minst en fungerar) = 1 − 0,1 · 0,1 = 0,99.',
            fel: ['Det är rätt. Två brandvarnare ger dubbelt så stor chans.', 'Det är fel. Chansen är 0,9 · 0,9 = 0,81.', 'Det är fel. Chansen är 0,9, som för en brandvarnare.'],
            s: ['En sannolikhet ligger alltid mellan 0 och 1, så 1,8 är omöjligt.', 'P(båda fungerar inte) = 0,1 · 0,1 = 0,01.', 'P(minst en fungerar) = 1 − 0,01 = 0,99. (0,81 är P(båda fungerar).)'] }
        ];
        var v = r.pick(V);
        return H.val(r, {
          f: v.f, ratt: v.ratt, fel: v.fel, calc: true,
          l: ['Får man lägga ihop sannolikheterna här? Tänk på att det kan hända flera gånger.', 'Räkna med komplementet: P(minst en) = 1 − P(ingen).'],
          s: v.s.concat(['Svar: ' + v.ratt])
        });
      } },
      // A4 hur många försök behövs?
      { niva: 3, gen: function (r) {
        var V = [
          ['Du kastar en vanlig tärning flera gånger.', 'minst en sexa', 5 / 6, '5/6', 50],
          ['Du kastar en vanlig tärning flera gånger.', 'minst en sexa', 5 / 6, '5/6', 75],
          ['Du singlar ett mynt flera gånger.', 'minst en krona', 1 / 2, '1/2', 90],
          ['Du singlar ett mynt flera gånger.', 'minst en krona', 1 / 2, '1/2', 95],
          ['Varje skraplott vinner med sannolikheten 20 %.', 'minst en vinst', 0.8, '0,8', 50],
          ['Varje skraplott vinner med sannolikheten 20 %.', 'minst en vinst', 0.8, '0,8', 60],
          ['Ett frö gror med sannolikheten 70 %. En trädgårdsmästare sår flera frön i samma kruka.', 'att minst ett frö gror', 0.3, '0,3', 99],
          ['Ett frö gror med sannolikheten 60 %. En trädgårdsmästare sår flera frön i samma kruka.', 'att minst ett frö gror', 0.4, '0,4', 95]
        ];
        var v = r.pick(V), q = v[2], L = v[4] / 100, n = 1;
        var qs = v[3].indexOf('/') >= 0 ? '(' + v[3] + ')' : v[3];
        while (1 - Math.pow(q, n) <= L) n++;
        var enh = /skraplott/.test(v[0]) ? 'lotter' : /frö/.test(v[0]) ? 'frön' : 'gånger';
        var fraga = /skraplott/.test(v[0]) ? 'Hur många lotter måste du minst köpa' : /frö/.test(v[0]) ? 'Hur många frön måste hen minst så' : 'Hur många gånger måste du minst ' + (/mynt/.test(v[0]) ? 'singla' : 'kasta');
        var pPrev = 1 - Math.pow(q, n - 1), pN = 1 - Math.pow(q, n);
        return H.tal({
          f: v[0] + ' ' + fraga + ' för att sannolikheten ' + (/^att /.test(v[1]) ? '' : 'för ') + '<b>' + v[1] + '</b> ska bli <b>mer än ' + v[4] + NB + '%</b>? Allt är oberoende.',
          svar: n, tol: H.EXAKT, enhet: enh, calc: true,
          l: ['P(minst en) = 1 − P(ingen). Med n försök är P(ingen) = ' + qs + ' upphöjt till n.', 'Pröva n = 1, 2, 3 … på räknaren. Räkna 1 − ' + qs + '^n tills det blir mer än ' + H.fmt(L, 2) + '.'],
          s: ['P(minst en med n försök) = 1 − ' + qs + '^n', 'n = ' + (n - 1) + ': 1 − ' + qs + '^' + (n - 1) + ' ≈ ' + H.fmt(pPrev, 3) + ' (inte mer än ' + H.fmt(L, 2) + ')',
            'n = ' + n + ': 1 − ' + qs + '^' + n + ' ≈ ' + H.fmt(pN, 3) + ' (mer än ' + H.fmt(L, 2) + ')', 'Svar: ' + n + ' ' + enh],
          fel: [{ varde: n - 1, text: 'Med ' + (n - 1) + ' blir sannolikheten bara ≈ ' + H.fmt(pPrev, 3) + '. Det räcker inte.' },
            { varde: Math.ceil(L / (1 - q)), text: 'Du har lagt ihop sannolikheterna. Räkna i stället 1 − P(ingen) för olika antal.' }]
        });
      } },
      // A5 generellt samband: P(minst en) = 1 − (1 − p)^n
      { niva: 3, gen: function (r) {
        var nm = r.namn();
        if (r.chance(0.4)) {
          var V = [
            ['en vanlig sexsidig tärning kastas n gånger', 'minst en sexa', '1/6', '5/6', '(5/6)'],
            ['ett mynt singlas n gånger', 'minst en krona', '1/2', '1/2', '(1/2)'],
            ['en maskin tillverkar n detaljer och varje detalj blir felaktig med sannolikheten 0,03', 'minst en felaktig detalj', '0,03', '0,97', '0,97'],
            ['en brandvarnare ger falsklarm en viss dag med sannolikheten 0,01, och man följer den i n dagar', 'falsklarm minst en av dagarna', '0,01', '0,99', '0,99']
          ];
          var v = r.pick(V), pp = v[2].indexOf('/') >= 0 ? '(' + v[2] + ')' : v[2];
          return H.val(r, {
            f: 'Anta att ' + v[0] + '. Allt är oberoende. Vilken formel ger sannolikheten för <b>' + v[1] + '</b>?',
            ratt: '1 − ' + v[4] + '<sup>n</sup>',
            fel: ['n · ' + v[2], pp + '<sup>n</sup>', v[4] + '<sup>n</sup>', '1 − ' + pp + '<sup>n</sup>'],
            l: ['Räkna motsatsen först. Vad är motsatsen till ”' + v[1] + '”?', 'P(inte) = ' + v[3] + ' varje gång. P(inte någon gång på n försök) = ' + v[4] + '<sup>n</sup>.'],
            s: ['Motsatsen till ”minst en” är ”ingen”.', 'Varje gång är P(inte) = 1 − ' + v[2] + ' = ' + v[3] + '. För n oberoende försök multiplicerar man: P(ingen) = ' + v[4] + '<sup>n</sup>.',
              'P(minst en) = 1 − P(ingen) = 1 − ' + v[4] + '<sup>n</sup>.', 'n · ' + v[2] + ' är fel: den kan bli större än 1 när n är stort.', 'Svar: 1 − ' + v[4] + '<sup>n</sup>']
          });
        }
        var W = [
          [3, 'Varje detalj som en maskin gör blir felaktig med sannolikheten', 'Maskinen gör', 'detaljer', 'minst en detalj är felaktig', [20, 30, 40, 50]],
          [2, 'En dator i en kassa hänger sig en viss dag med sannolikheten', 'Butiken har öppet', 'dagar', 'datorn hänger sig minst en av dagarna', [30, 50, 60]],
          [5, 'Ett frö gror inte med sannolikheten', nm + ' sår', 'frön', 'minst ett av fröna inte gror', [10, 15, 20]],
          [10, 'En buss är sen med sannolikheten', nm + ' åker bussen', 'gånger', 'bussen är sen minst en av gångerna', [10, 15, 20]]
        ];
        var w = r.pick(W), p = w[0], n = r.pick(w[5]), q = H.rd(1 - p / 100), qn = Math.pow(q, n), svar = 1 - qn;
        return H.sann({
          f: w[1] + ' <b>' + p + NB + '%</b>. ' + w[2] + ' ' + n + ' ' + w[3] + '. Allt är oberoende. Använd formeln P(minst en) = 1 − (1 − p)<sup>n</sup> och räkna ut sannolikheten att <b>' + w[4] + '</b>.',
          p: svar, calc: true,
          l: ['Här är p = ' + H.fmt(p / 100, 2) + ' och n = ' + n + '. 1 − p är sannolikheten för ”inte” varje gång.', 'Räkna 1 − ' + H.fmt(q, 2) + '<sup>' + n + '</sup> på räknaren (använd knappen för upphöjt till, ofta ^ eller x<sup>y</sup>).'],
          s: ['1 − p = 1 − ' + H.fmt(p / 100, 2) + ' = ' + H.fmt(q, 2), 'P(ingen) = ' + H.fmt(q, 2) + '<sup>' + n + '</sup> ≈ ' + H.fmt(qn, 4), 'P(minst en) = 1 − ' + H.fmt(qn, 4) + ' ≈ ' + H.fmt(svar, 4),
            'Rimlighet: svaret ska vara mindre än n · p = ' + n + ' · ' + p + ' % = ' + (n * p) + ' %, eftersom det kan hända flera gånger.', 'Svar: ' + H.treD(svar)],
          fel: [{ p: Math.min(1, n * p / 100), text: 'Du har räknat n · p. Det blir för mycket, eftersom det kan hända flera gånger. Använd 1 − (1 − p)<sup>n</sup>.' },
            { p: qn, text: 'Det är P(ingen gång). Dra bort det från 1.' }]
        });
      } }
    ];
  })();

  /* ---------------------------------------------------------------- frekvens */
  M.frekvens = (function () {
    var NB = F1.NB, tre = H.tre, brf = H.brf;
    return [
      // E1 relativ frekvens
      { niva: 1, gen: function (r) {
        var nm = r.namn(), V = [
          function () { var n = r.pick([20, 40, 50, 60, 80, 100]), c = r.int(Math.round(n * 0.2), Math.round(n * 0.8)); return [nm + ' kastar en kapsyl ' + n + ' gånger. Den landar med ovansidan upp ' + c + ' gånger.', 'ovansidan upp', n, c]; },
          function () { var n = r.pick([20, 25, 40, 50]), c = r.int(Math.round(n * 0.3), Math.round(n * 0.8)); return [nm + ' kastar ett häftstift ' + n + ' gånger. Det landar med spetsen uppåt ' + c + ' gånger.', 'spetsen uppåt', n, c]; },
          function () { var n = r.pick([20, 25, 30, 40]), c = r.int(Math.round(n * 0.4), n - 2); return [nm + ' tar ' + n + ' straffkast i basket och sätter ' + c + ' av dem.', 'träff', n, c]; },
          function () { var n = r.pick([40, 50, 60, 80]), c = r.int(2, Math.round(n * 0.2)); return ['En butik kontrollerar ' + n + ' kunders kvitton. ' + c + ' av kvittona har fel.', 'fel på kvittot', n, c]; },
          function () { var n = r.pick([50, 60, 80, 100]), c = r.int(4, Math.round(n * 0.3)); return ['En besiktningsstation kontrollerar ' + n + ' bilar. ' + c + ' av bilarna har fel på belysningen.', 'fel på belysningen', n, c]; }
        ];
        var d = r.pick(V)(), n = d[2], c = d[3];
        return H.sann({
          f: d[0] + ' Vad är den <b>relativa frekvensen</b> för ' + d[1] + '? (Relativ frekvens = hur stor andel av gångerna det hände.)',
          a: c, b: n,
          l: ['Relativ frekvens = antal gånger det hände / antal försök.', 'Det hände ' + c + ' gånger av ' + n + '.'],
          s: ['Relativ frekvens = antal gånger / antal försök', c + '/' + n + (H.br(c, n) !== H.bro(c, n) ? ' = ' + H.br(c, n) : ''), 'Den relativa frekvensen är en uppskattning av sannolikheten.', 'Svar: ' + tre(c, n)],
          fel: [{ a: n - c, b: n, text: 'Du har räknat de gånger det <i>inte</i> hände. Räkna ' + c + ' av ' + n + '.' },
            { a: c, b: n - c, text: 'Nämnaren ska vara alla försök, alltså ' + n + '.' }]
        });
      } },
      // E2 förväntat antal: tärning eller mynt
      { niva: 1, gen: function (r) {
        var nm = r.namn(), typ = r.int(0, 2), N, ans, f, ps, pv;
        if (typ === 0) { N = 6 * r.int(5, 100); ans = N / 6; f = nm + ' kastar en vanlig tärning ' + N + ' gånger. Hur många sexor kan ' + nm + ' förvänta sig?'; ps = '1/6'; pv = 'P(sexa) = 1/6'; }
        else if (typ === 1) { N = 3 * r.int(10, 100); ans = N / 3; f = nm + ' kastar en vanlig tärning ' + N + ' gånger. Hur många gånger kan ' + nm + ' förvänta sig en etta eller en tvåa?'; ps = '2/6'; pv = 'P(etta eller tvåa) = 2/6 = 1/3'; }
        else { N = 2 * r.int(10, 250); ans = N / 2; f = nm + ' singlar ett mynt ' + N + ' gånger. Hur många gånger kan ' + nm + ' förvänta sig krona?'; ps = '1/2'; pv = 'P(krona) = 1/2'; }
        return H.tal({
          f: f, svar: ans, tol: H.EXAKT, enhet: 'st',
          l: ['Förväntat antal = sannolikheten · antal försök.', pv + '. Räkna ' + ps + ' · ' + N + '.'],
          s: [pv, 'Förväntat antal = ' + ps + ' · ' + N + ' = ' + ans, 'Det blir inte exakt så varje gång, men ungefär.', 'Svar: ' + ans + ' st'],
          fel: [{ varde: N - ans, text: 'Det är antalet gånger det <i>inte</i> blir så. Räkna ' + ps + ' · ' + N + '.' },
            { varde: typ === 2 ? N / 6 : N / 2, text: typ === 2 ? 'Ett mynt har två sidor, så P(krona) = 1/2.' : 'En tärning har sex sidor. Använd rätt sannolikhet.' }]
        });
      } },
      // E3 förväntat antal i yrken (procent)
      { niva: 1, gen: function (r) {
        var c = r.pick([[2, 'Av skruvarna i en leverans är', 'felaktiga', 'skruvar', 'felaktiga skruvar', 'En leverans innehåller'],
          [5, 'Av kunderna i en butik betalar', 'kontant', 'kunder', 'kunder som betalar kontant', 'En dag kommer'],
          [4, 'Av de bokade patienterna på en vårdcentral uteblir', '', 'bokade patienter', 'patienter som uteblir', 'En månad har vårdcentralen'],
          [10, 'Av fröna i en påse gror', 'inte', 'frön', 'frön som inte gror', 'En odlare sår'],
          [30, 'Av mejlen till ett företag är', 'skräppost', 'mejl', 'skräppostmejl', 'En vecka får företaget'],
          [20, 'Av kunderna på en frisörsalong köper', 'schampo', 'kunder', 'kunder som köper schampo', 'En månad har salongen']]);
        var p = c[0], step = 100 / H.sgd(p, 100), N = step * r.int(Math.ceil(50 / step), Math.floor(600 / step)), ans = N * p / 100;
        var t = c[1] + ' ' + p + NB + '%' + (c[2] ? ' ' + c[2] : '') + '.';
        return H.tal({
          f: t + ' ' + c[5] + ' ' + N + ' ' + c[3] + '. Hur många ' + c[4] + ' kan man förvänta sig?',
          svar: ans, tol: H.EXAKT, enhet: 'st',
          l: ['Förväntat antal = sannolikheten · antalet.', p + ' % = ' + H.fmt(p / 100, 2) + '. Räkna ' + H.fmt(p / 100, 2) + ' · ' + N + '.'],
          s: ['Sannolikheten är ' + p + ' % = ' + H.fmt(p / 100, 2) + '.', 'Förväntat antal = ' + H.fmt(p / 100, 2) + ' · ' + N + ' = ' + ans, 'Svar: ' + ans + ' st'],
          fel: [{ varde: p, text: 'Det är procenttalet. Räkna ' + p + ' % av ' + N + '.' },
            { varde: N * p, text: 'Du har glömt att dela med 100. ' + p + ' % = ' + H.fmt(p / 100, 2) + '.' },
            { varde: N - ans, text: 'Det är de övriga. Räkna ' + p + ' % av ' + N + '.' }]
        });
      } },
      // E4 stora talens lag (flerval)
      { niva: 1, gen: function (r) {
        var nm = r.namn(), N = 6 * r.pick([10, 20, 50, 100]);
        var V = [
          { f: 'Vad händer med den relativa frekvensen för krona om du singlar ett vanligt mynt väldigt många gånger?',
            ratt: 'Den kommer allt närmare 0,5.', fel: ['Den blir exakt 0,5 efter 100 kast.', 'Den blir större och större.', 'Den hoppar upp och ner lika mycket hela tiden.'],
            s: ['Det kallas stora talens lag.', 'Ju fler försök, desto närmare kommer den relativa frekvensen sannolikheten, här 0,5.'] },
          { f: nm + ' singlar ett vanligt mynt 10 gånger och får krona 7 gånger. Vad är rimligast att säga?',
            ratt: 'Det kan hända med ett vanligt mynt. 10 kast är för få för att dra slutsatser.', fel: ['Myntet är falskt.', 'Nästa kast blir säkert klave.', 'Sannolikheten för krona är 0,7 för det här myntet.'],
            s: ['Med få försök kan resultatet skilja sig mycket från sannolikheten.', 'Man behöver många fler kast för att kunna säga något om myntet.'] },
          { f: 'En tärning kastas ' + N + ' gånger. Det förväntade antalet sexor är ' + (N / 6) + '. Vad betyder det?',
            ratt: 'Det blir ungefär ' + (N / 6) + ' sexor. Ofta lite fler eller lite färre.', fel: ['Det blir exakt ' + (N / 6) + ' sexor.', 'Det blir minst ' + (N / 6) + ' sexor.', 'Det blir högst ' + (N / 6) + ' sexor.'],
            s: ['Förväntat antal = 1/6 · ' + N + ' = ' + (N / 6) + '.', 'Det är ett ungefärligt värde. Det verkliga antalet varierar på grund av slumpen.'] },
          { f: 'Hur kan man uppskatta sannolikheten att en kapsyl landar med ovansidan upp?',
            ratt: 'Kasta den många gånger och räkna andelen gånger den landar så.', fel: ['Den är 1/2, eftersom en kapsyl har två sidor.', 'Kasta den en gång och se hur den landar.', 'Det går inte att uppskatta.'],
            s: ['Kapsylens sidor är inte lika, så vi kan inte anta 1/2.', 'Gör många försök. Den relativa frekvensen blir en uppskattning av sannolikheten.'] },
          { f: nm + ' har kastat en vanlig tärning ' + N + ' gånger. Hur många sexor är rimligt?',
            ratt: 'Ungefär ' + (N / 6) + ', men troligen inte exakt ' + (N / 6) + '.', fel: ['Exakt ' + (N / 6) + '.', 'Ungefär ' + (N / 2) + '.', 'Ungefär ' + (N / 10) + '.'],
            s: ['Förväntat antal = 1/6 · ' + N + ' = ' + (N / 6) + '.', 'Slumpen gör att det oftast blir lite fler eller lite färre.'] }
        ];
        var v = r.pick(V);
        return H.val(r, {
          f: v.f, ratt: v.ratt, fel: v.fel,
          l: ['Tänk på stora talens lag: med många försök kommer den relativa frekvensen nära sannolikheten.', 'Med få försök kan slumpen ge stora skillnader. Förväntat antal är ett ungefärligt värde.'],
          s: v.s.concat(['Svar: ' + v.ratt])
        });
      } },
      // E5 lyckohjul/kort förväntat antal
      { niva: 1, gen: function (r) {
        var nm = r.namn(), f, ans, ps, pv, N;
        if (r.chance(0.6)) {
          var n = r.pick([4, 5, 8, 10]), k = r.int(1, n - 1); N = n * r.int(5, 40);
          ans = N * k / n; ps = H.br(k, n); pv = 'P(vinst) = ' + H.brf(k, n);
          f = 'Ett lyckohjul har ' + n + ' lika stora fält. ' + (k === 1 ? 'Ett' : H.cap(H.ord(k))) + ' av fälten ger vinst. Under en marknad snurrar besökarna hjulet ' + N + ' gånger. Hur många vinster kan man förvänta sig?';
        } else {
          var e = r.pick([['hjärter', 13, '1/4', 4], ['ess', 4, '1/13', 13], ['rött kort', 26, '1/2', 2]]); N = e[3] * r.int(4, 30);
          ans = N / e[3]; ps = e[2]; pv = 'P(' + e[0] + ') = ' + e[1] + '/52 = ' + e[2];
          f = nm + ' drar ett kort ur en vanlig kortlek med 52 kort, lägger tillbaka det och blandar. Det gör ' + nm + ' ' + N + ' gånger. Hur många gånger kan ' + nm + ' förvänta sig ' + (e[0] === 'ess' ? 'ett ess' : e[0] === 'hjärter' ? 'ett hjärterkort' : 'ett rött kort') + '?';
        }
        return H.tal({
          f: f, svar: ans, tol: H.EXAKT, enhet: 'st',
          l: ['Förväntat antal = sannolikheten · antal försök.', pv + '. Räkna ' + ps + ' · ' + N + '.'],
          s: [pv, 'Förväntat antal = ' + ps + ' · ' + N + ' = ' + H.fmt(ans), 'Svar: ' + H.fmt(ans) + ' st'],
          fel: [{ varde: N - ans, text: 'Det är antalet gånger utan träff. Räkna ' + ps + ' · ' + N + '.' }]
        });
      } },
      // E6 statistisk sannolikhet i procent
      { niva: 1, gen: function (r) {
        var V = [
          function () { var c = r.int(3, 15); return ['I juni förra året (30 dagar) regnade det ' + c + ' av dagarna.', 'att det regnar en dag i juni', 30, c]; },
          function () { var n = r.pick([100, 200, 250, 400]), c = r.int(5, Math.round(n * 0.25)); return ['En busslinje körde ' + n + ' turer förra månaden. ' + c + ' av turerna var mer än fem minuter sena.', 'att en tur är mer än fem minuter sen', n, c]; },
          function () { var n = r.pick([50, 80, 100, 200]), c = r.int(Math.round(n * 0.3), Math.round(n * 0.8)); return ['En frisörsalong hade ' + n + ' kunder en vecka. ' + c + ' av dem bokade en ny tid innan de gick.', 'att en kund bokar en ny tid', n, c]; },
          function () { var n = r.pick([40, 50, 80, 100]), c = r.int(2, Math.round(n * 0.1)); return ['På en gård har korna kalvat ' + n + ' gånger. ' + c + ' av kalvningarna gav tvillingar.', 'för tvillingar vid en kalvning', n, c]; }
        ];
        var d = r.pick(V)(), n = d[2], c = d[3];
        return H.sann({
          f: d[0] + ' Använd uppgifterna för att uppskatta sannolikheten ' + d[1] + '. Svara gärna i procent.',
          a: c, b: n,
          l: ['Uppskatta sannolikheten med den relativa frekvensen: antal gånger / antal totalt.', 'Räkna ' + c + '/' + n + ' och gör om till procent.'],
          s: ['Relativ frekvens = ' + c + '/' + n, c + '/' + n + ' ' + H.tre(c, n).replace(/^[^ ]+ /, ''), 'Det är en uppskattning. Nästa period kan det bli lite annorlunda.', 'Svar: ' + tre(c, n)],
          fel: [{ a: n - c, b: n, text: 'Du har räknat de gånger det inte hände.' },
            { a: c, b: 100, text: 'Antalet är inte 100. Dela ' + c + ' med ' + n + '.' }]
        });
      } },
      // E7 simulering i kalkylprogram
      { niva: 1, gen: function (r) {
        var nm = r.namn(), N = r.pick([500, 1000, 2000, 5000]);
        var V = [
          ['kast med en vanlig tärning', 'SLUMP.MELLAN(1;6)', 'Talet 6 betyder sexa.', 'sexa', 1, 6, 'kast'],
          ['kast med ett mynt', 'SLUMP.MELLAN(1;2)', 'Talet 1 betyder krona och 2 betyder klave.', 'krona', 1, 2, 'kast'],
          ['snurr med ett lyckohjul som har 10 lika stora fält', 'SLUMP.MELLAN(1;10)', 'Talen 1, 2 och 3 betyder vinst.', 'vinst', 3, 10, 'snurr']
        ];
        var v = r.pick(V), teo = v[4] / v[5], c = Math.round(N * teo) + r.int(-Math.round(N * 0.02), Math.round(N * 0.02));
        var intro = nm + ' simulerar ' + H.fmt(N, 0) + ' ' + v[0] + ' i ett kalkylprogram. Funktionen ' + v[1] + ' ger ett slumpat heltal från 1 till ' + v[5] + '. ' + v[2] + ' Det blir ' + v[3] + ' ' + H.fmt(c, 0) + ' gånger.';
        if (r.chance(0.55)) {
          return H.sann({
            f: intro + ' Vad är den <b>relativa frekvensen</b> för ' + v[3] + ' i simuleringen?',
            a: c, b: N, calc: true,
            l: ['Relativ frekvens = antal gånger det hände / antal försök.', 'Räkna ' + c + '/' + N + '.'],
            s: ['Relativ frekvens = ' + H.fmt(c, 0) + '/' + H.fmt(N, 0), 'Teoretiskt är P(' + v[3] + ') = ' + tre(v[4], v[5]) + '. Simuleringen hamnar nära.', 'Svar: ' + tre(c, N)],
            fel: [{ a: N - c, b: N, text: 'Du har räknat de gånger det <i>inte</i> blev ' + v[3] + '.' },
              { a: v[4], b: v[5], text: 'Det är den teoretiska sannolikheten. Frågan gäller resultatet i simuleringen: ' + c + '/' + N + '.' }]
          });
        }
        return H.val(r, {
          f: intro + ' Vad visar simuleringen?',
          ratt: 'Den relativa frekvensen ' + F1.dec(c / N) + ' ligger nära den teoretiska sannolikheten ' + tre(v[4], v[5]) + '.',
          fel: ['Kalkylprogrammet räknar fel, eftersom det inte blev ' + v[3] + ' exakt ' + H.fmt(N * teo, 0) + ' gånger.', 'Simuleringen visar att den teoretiska sannolikheten är fel.', 'Med färre kast hade resultatet blivit säkrare.'],
          l: ['Med många försök kommer den relativa frekvensen nära sannolikheten (stora talens lag).', 'Räkna ' + c + '/' + N + ' och jämför med ' + H.br(v[4], v[5]) + '.'],
          s: ['Relativ frekvens: ' + c + '/' + N + ' ≈ ' + F1.dec(c / N) + '.', 'Teoretisk sannolikhet: ' + tre(v[4], v[5]) + '.', 'En liten skillnad beror på slumpen. Fler kast ger oftast ännu mindre skillnad.', 'Svar: Den relativa frekvensen ligger nära den teoretiska sannolikheten.'],
          calc: true
        });
      } },
      // C1 uppskatta och förvänta
      { niva: 2, gen: function (r) {
        var c = r.pick([
          [[3, 4], [2, 5], ['Omar satte', 'av', 'straffkast i basket på träningen.', 'Hur många av sina nästa', 'straffkast kan NAMN förvänta sig att sätta?', 'straffkast']],
          [[9, 10], [5, 10], ['I ett test grodde', 'av', 'frön.', 'En trädgårdsmästare sår', 'frön av samma sort. Hur många kan man förvänta sig gror?', 'frön']],
          [[3, 20], [4, 8], ['Förra månaden var', 'av', 'bussturer sena.', 'Nästa månad körs', 'turer. Hur många kan man förvänta sig blir sena?', 'turer']],
          [[3, 20], [4, 8], ['I en butik köpte', 'av', 'kunder en kasse.', 'I morgon kommer ungefär', 'kunder. Hur många kan man förvänta sig köper en kasse?', 'kunder']],
          [[1, 25], [5, 6], ['På en vårdcentral uteblev', 'av', 'bokade patienter.', 'Nästa månad är', 'patienter bokade. Hur många kan man förvänta sig uteblir?', 'patienter']]]);
        var a = c[0][0], b = c[0][1], t = c[2];
        var m1 = r.int(c[1][0], c[1][1] + 4), n1 = b * m1, c1 = a * m1;
        var m2 = r.int(2, 30); while (m2 === m1) m2++;
        var N2 = b * m2, ans = a * m2;
        var nmC = r.namn();
        var f = (t[0] === 'Omar satte' ? nmC + ' satte ' : t[0] + ' ') + c1 + ' ' + t[1] + ' ' + n1 + ' ' + t[2] + ' ' + t[3] + ' ' + N2 + ' ' + t[4].replace('NAMN', nmC);
        return H.tal({
          f: f, svar: ans, tol: H.EXAKT, enhet: t[5], calc: true,
          l: ['Uppskatta sannolikheten med den relativa frekvensen. Förväntat antal = sannolikheten · antalet.', 'P ≈ ' + c1 + '/' + n1 + ' = ' + H.br(c1, n1) + '. Räkna ' + H.br(c1, n1) + ' · ' + N2 + '.'],
          s: ['Relativ frekvens: ' + H.brf(c1, n1) + (H.rd(c1 / n1, 3) === c1 / n1 ? ' = ' : ' ≈ ') + F1.dec(c1 / n1), 'Förväntat antal = ' + H.br(c1, n1) + ' · ' + N2 + ' = ' + ans, 'Svar: ' + ans + ' ' + t[5]],
          fel: [{ varde: c1, text: 'Det var antalet förra gången. Nu är antalet ' + N2 + ', så räkna ' + H.br(c1, n1) + ' · ' + N2 + '.' },
            { varde: N2 - ans, text: 'Det är de övriga. Räkna ' + H.br(c1, n1) + ' · ' + N2 + '.' }]
        });
      } },
      // C2 tabell med kategorier
      { niva: 2, gen: function (r) {
        var V = [
          ['En bilverkstad har gått igenom bilar som kom in för service.', ['Inga fel', 'Fel på bromsarna', 'Fel på belysningen'], 'bilar', 'Ingen bil hade båda felen.', 'att nästa bil har något fel', [1, 2], 'något fel'],
          ['En restaurang har räknat vad gästerna beställde en kväll.', ['Kött', 'Fisk', 'Vegetariskt'], 'gäster', 'Varje gäst beställde en rätt.', 'att nästa gäst beställer fisk eller vegetariskt', [1, 2], 'fisk eller vegetariskt'],
          ['En frisörsalong har räknat vad kunderna gjorde en månad.', ['Bara klippning', 'Färgning', 'Permanent'], 'kunder', 'Varje kund gjorde bara en sak.', 'att nästa kund vill ha färgning eller permanent', [1, 2], 'färgning eller permanent'],
          ['En elfirma har sammanställt sina uppdrag ett år.', ['Nyinstallation', 'Felsökning', 'Byte av elcentral'], 'uppdrag', 'Varje uppdrag hör till en grupp.', 'att nästa uppdrag inte är en nyinstallation', [1, 2], 'inte nyinstallation'],
          ['En djurklinik har räknat vilka djur som kom in en vecka.', ['Hundar', 'Katter', 'Andra djur'], 'djur', 'Varje djur hör till en grupp.', 'att nästa djur är en hund eller en katt', [0, 1], 'hund eller katt']
        ];
        var v = r.pick(V), c = [r.int(20, 80), r.int(5, 40), r.int(5, 40)], n = c[0] + c[1] + c[2];
        var g = c[v[5][0]] + c[v[5][1]];
        var tab = '<br>' + v[1].map(function (x, i) { return x + ': <b>' + c[i] + '</b> ' + v[2] + '.'; }).join('<br>') + '<br>';
        var ute = [0, 1, 2].filter(function (i) { return v[5].indexOf(i) < 0; })[0];
        return H.sann({
          f: v[0] + ' ' + v[3] + tab + 'Uppskatta sannolikheten ' + v[4] + '.',
          a: g, b: n, calc: true,
          l: ['Använd relativ frekvens: gynnsamma / totalt. Räkna först totalen.', 'Totalt: ' + c[0] + ' + ' + c[1] + ' + ' + c[2] + '. Gynnsamma: ' + v[1][v[5][0]].toLowerCase() + ' + ' + v[1][v[5][1]].toLowerCase() + '.'],
          s: ['Totalt: ' + c[0] + ' + ' + c[1] + ' + ' + c[2] + ' = ' + n + ' ' + v[2] + '.', 'Gynnsamma: ' + c[v[5][0]] + ' + ' + c[v[5][1]] + ' = ' + g + '.',
            'P(' + v[6] + ') ≈ ' + brf(g, n), 'Svar: ' + tre(g, n)],
          fel: [{ a: c[v[5][0]], b: n, text: 'Du har bara räknat med en grupp. Även ”' + v[1][v[5][1]].toLowerCase() + '” är gynnsam.' },
            { a: c[v[5][1]], b: n, text: 'Du har bara räknat med en grupp. Även ”' + v[1][v[5][0]].toLowerCase() + '” är gynnsam.' },
            { a: g, b: c[ute], text: 'Nämnaren ska vara alla ' + v[2] + ', alltså ' + n + '.' },
            { a: c[ute], b: n, text: 'Det är gruppen ”' + v[1][ute].toLowerCase() + '”, som inte ska vara med.' }]
        });
      } },
      // C3 lyckohjul med grader och förväntat antal
      { niva: 2, gen: function (r) {
        var a, b, gr, N, ans, k;
        for (var t = 0; t < 100; t++) {
          a = r.pick([60, 72, 90, 120, 150]); b = r.pick([45, 60, 90, 108, 120]);
          gr = 360 - a - b; if (gr < 30) continue;
          k = r.int(0, 2); var deg = [a, b, gr][k];
          N = r.pick([60, 72, 80, 90, 100, 120, 144, 150, 180, 200, 240, 300, 360]);
          if ((N * deg) % 360 === 0) { ans = N * deg / 360; break; }
        }
        var D = [a, b, gr][k], fn = ['röd', 'blå', 'grön'][k];
        return H.tal({
          f: 'Ett lyckohjul har tre färger: röd del ' + a + '°, blå del ' + b + '° och resten grön. Hjulet snurras ' + N + ' gånger. Hur många gånger kan man förvänta sig att det stannar på <b>' + fn + '</b>?',
          svar: ans, tol: H.EXAKT, enhet: 'gånger', calc: true,
          l: ['Räkna först P(' + fn + ') = vinkeln / 360°. Förväntat antal = P · antal snurr.', (k === 2 ? 'Grön vinkel = 360° − ' + a + '° − ' + b + '° = ' + gr + '°. ' : '') + 'P(' + fn + ') = ' + D + '/360. Räkna ' + D + '/360 · ' + N + '.'],
          s: (k === 2 ? ['Grön vinkel: 360° − ' + a + '° − ' + b + '° = ' + gr + '°.'] : []).concat(['P(' + fn + ') = ' + D + '/360 = ' + H.br(D, 360), 'Förväntat antal = ' + H.br(D, 360) + ' · ' + N + ' = ' + ans, 'Svar: ' + ans + ' gånger']),
          fel: [{ varde: N / 3, text: 'De tre färgerna är inte lika stora. Använd vinkeln.' },
            { varde: N * D / 100, text: 'Ett varv är 360°, inte 100. Räkna ' + D + '/360.' }]
        });
      } },
      // C4 vilken uppskattning är mest pålitlig?
      { niva: 2, gen: function (r) {
        var nm = F1.namnOlika(r, 3);
        var ns = r.shuffle([r.pick([10, 12, 20]), r.pick([40, 50, 60]), r.pick([300, 400, 500, 1000])]);
        var sak = r.pick([['kastade en kapsyl', 'kapsylen landar med ovansidan upp'], ['kastade ett häftstift', 'häftstiftet landar med spetsen uppåt'], ['kastade en plastmugg', 'muggen landar på sidan']]);
        var rows = nm.map(function (x, i) {
          var c = Math.round(ns[i] * (0.3 + 0.4 * (r.int(0, 100) / 100)));
          return x + ' ' + sak[0] + ' ' + ns[i] + ' gånger. Det hände ' + c + ' gånger (' + H.fmt(c / ns[i], 2) + ').';
        });
        var bi = ns.indexOf(Math.max.apply(null, ns));
        return H.val(r, {
          f: 'Tre elever ville uppskatta sannolikheten att ' + sak[1] + '.<br>' + rows.join('<br>') + '<br>Vems uppskattning är mest pålitlig?',
          ratt: nm[bi], fel: nm.filter(function (x, i) { return i !== bi; }), extra: ['Alla är lika pålitliga'],
          l: ['Tänk på stora talens lag.', 'Vem har gjort flest försök?'],
          s: ['Ju fler försök, desto närmare kommer den relativa frekvensen den verkliga sannolikheten (stora talens lag).', nm[bi] + ' gjorde flest försök: ' + ns[bi] + ' st.', 'Svar: ' + nm[bi]]
        });
      } },
      // C5 komplement + förväntat
      { niva: 2, gen: function (r) {
        var c = r.pick([[92, 'I genomsnitt gror', 'av fröna. En odlare sår', 'frön', 'inte gror'],
          [95, 'Ett flygbolag vet att', 'av dem som bokat kommer till flyget. Ett plan har', 'bokade resenärer', 'inte kommer'],
          [85, 'I en butik betalar', 'av kunderna med kort. En dag kommer', 'kunder', 'inte betalar med kort'],
          [98, 'Av äggen från en gård är', 'hela. En dag packas', 'ägg', 'är spruckna'],
          [90, 'En snickerifabrik vet att', 'av brädorna är raka. En leverans har', 'brädor', 'inte är raka']]);
        var p = c[0], q = 100 - p, step = 100 / H.sgd(q, 100), N = step * r.int(Math.ceil(100 / step), Math.floor(800 / step)), ans = N * q / 100;
        return H.tal({
          f: c[1] + ' ' + p + NB + '% ' + c[2] + ' ' + N + ' ' + c[3] + '. Hur många kan man förvänta sig ' + c[4] + '?',
          svar: ans, tol: H.EXAKT, enhet: 'st', calc: true,
          l: ['Räkna först sannolikheten för motsatsen: 100 % − ' + p + ' %.', q + ' % av ' + N + ' = ' + H.fmt(q / 100, 2) + ' · ' + N + '.'],
          s: ['Sannolikheten för motsatsen: 100 % − ' + p + ' % = ' + q + ' %', 'Förväntat antal = ' + H.fmt(q / 100, 2) + ' · ' + N + ' = ' + ans, 'Svar: ' + ans + ' st'],
          fel: [{ varde: N * p / 100, text: 'Det är antalet för ' + p + ' %. Frågan gäller de andra, ' + q + ' %.' },
            { varde: q, text: 'Det är procenttalet. Räkna ' + q + ' % av ' + N + '.' }]
        });
      } },
      // C6 hur många försök för ett visst förväntat antal? (flyttad från A)
      { niva: 2, gen: function (r) {
        if (r.chance(0.5)) {
          var b = r.pick([5, 8, 10, 20, 25]), T = r.int(4, 30), ans = T * b;
          return H.tal({
            f: 'En förening säljer lotter. Varje lott vinner med sannolikheten <b>1/' + b + '</b>. Föreningen har köpt in ' + T + ' vinster. Hur många lotter ska de sälja för att det förväntade antalet vinster ska bli ' + T + '?',
            svar: ans, tol: H.EXAKT, enhet: 'lotter', calc: true,
            l: ['Förväntat antal = P · antal lotter. Här vet du förväntat antal och P.', '1/' + b + ' · n = ' + T + '. Vilket tal n ger det?'],
            s: ['1/' + b + ' · n = ' + T, 'n = ' + T + ' · ' + b + ' = ' + ans, 'Kontroll: 1/' + b + ' · ' + ans + ' = ' + T, 'Svar: ' + ans + ' lotter'],
            fel: [{ varde: T / b, text: 'Du har delat. Om var ' + b + ':e lott vinner behövs ' + b + ' gånger fler lotter än vinster.' },
              { varde: T + b, text: 'Du har adderat. Multiplicera ' + T + ' med ' + b + '.' }]
          });
        }
        var c = r.pick([[3, 'En webbutik vet att', 'av kunderna lämnar tillbaka sin vara.', 'returer', 'kunder'],
          [8, 'En besiktningsstation vet att', 'av bilarna underkänns på bromsarna.', 'underkända bilar', 'bilar'],
          [4, 'En vårdcentral vet att', 'av de bokade patienterna uteblir.', 'patienter som uteblir', 'bokade patienter'],
          [5, 'Ett café vet att', 'av kunderna köper en kanelbulle.', 'sålda kanelbullar', 'kunder']]);
        var p = c[0], g = p / H.sgd(p, 100), T = g * r.int(Math.ceil(4 / g), Math.floor(40 / g)), ans = T * 100 / p;
        return H.tal({
          f: c[1] + ' <b>' + p + NB + '%</b> ' + c[2] + ' Hur många ' + c[4] + ' behövs för att man ska förvänta sig ' + T + ' ' + c[3] + '?',
          svar: ans, tol: H.EXAKT, enhet: c[4], calc: true,
          l: ['Förväntat antal = P · antalet. Här vet du förväntat antal och P.', H.fmt(p / 100, 2) + ' · n = ' + T + ', så n = ' + T + ' / ' + H.fmt(p / 100, 2) + '.'],
          s: [H.fmt(p / 100, 2) + ' · n = ' + T, 'n = ' + T + ' / ' + H.fmt(p / 100, 2) + ' = ' + H.fmt(ans), 'Kontroll: ' + p + ' % av ' + H.fmt(ans) + ' = ' + T, 'Svar: ' + H.fmt(ans) + ' ' + c[4]],
          fel: [{ varde: T * p / 100, text: 'Du har räknat ' + p + ' % av ' + T + '. Men ' + T + ' är förväntat antal. Dela ' + T + ' med ' + H.fmt(p / 100, 2) + '.' },
            { varde: T * p, text: 'Du har multiplicerat med ' + p + '. Dela i stället ' + T + ' med ' + H.fmt(p / 100, 2) + '.' }]
        });
      } },
      // A2 uppskatta ett okänt antal
      { niva: 3, gen: function (r) {
        if (r.chance(0.5)) {
          var Mk = r.pick([40, 50, 60, 80, 100]), m = r.pick([4, 5, 8, 10]), k = r.int(5, 12), F = m * k, T = Mk * k;
          return H.tal({
            f: 'En fiskevårdare vill uppskatta hur många gäddor det finns i en sjö. Hen fångar ' + Mk + ' gäddor, märker dem och släpper tillbaka dem. En vecka senare fångar hen ' + F + ' gäddor. ' + m + ' av dem är märkta. Ungefär hur många gäddor finns det i sjön?',
            svar: T, tol: H.EXAKT, enhet: 'gäddor', calc: true,
            l: ['Andelen märkta i den andra fångsten bör vara ungefär samma som andelen märkta i hela sjön.', m + '/' + F + ' av fångsten är märkta. ' + Mk + ' märkta gäddor ska alltså vara ' + m + '/' + F + ' av alla i sjön.'],
            s: ['Andel märkta i fångsten: ' + H.brf(m, F) + '.', 'I sjön: ' + Mk + ' märkta är ungefär ' + H.br(m, F) + ' av alla.', 'Antal gäddor ≈ ' + Mk + ' · ' + F + ' / ' + m + ' = ' + T, 'Det är en uppskattning – slumpen gör att det verkliga antalet kan vara annorlunda.', 'Svar: ungefär ' + T + ' gäddor'],
            fel: [{ varde: Mk + F, text: 'Du har lagt ihop fångsterna. Använd andelen märkta: ' + m + ' av ' + F + '.' },
              { varde: Mk * m / F, text: 'Du har räknat åt fel håll. Andelen märkta i sjön är liten, så sjön har många fler än ' + Mk + ' gäddor.' }]
          });
        }
        var N = r.pick([20, 30, 40, 50]), kk = r.pick([5, 6, 10]), D = N * kk, R = r.int(Math.round(N * 0.2), Math.round(N * 0.7)), noise = r.int(-2, 2), c = R * kk + noise;
        var est = Math.round(N * c / D);
        return H.tal({
          f: 'I en låda finns ' + N + ' kulor. Några är röda och resten vita. ' + r.namn() + ' drar en kula, tittar på färgen och lägger tillbaka den. Det gör hen ' + D + ' gånger och får röd ' + c + ' gånger. Uppskatta hur många röda kulor det finns i lådan. Svara med ett heltal.',
          svar: est, tol: H.AVR0, enhet: 'röda kulor', calc: true,
          l: ['Den relativa frekvensen för röd är en uppskattning av andelen röda kulor i lådan.', 'Räkna ' + c + '/' + D + ' och multiplicera med ' + N + '.'],
          s: ['Relativ frekvens för röd: ' + c + '/' + D + ' ≈ ' + F1.dec(c / D), 'Antal röda ≈ ' + F1.dec(c / D) + ' · ' + N + ' ≈ ' + H.fmt(N * c / D, 1), 'Det måste vara ett heltal.', 'Svar: ungefär ' + est + ' röda kulor'],
          fel: [{ varde: c, text: 'Det är antalet dragningar med röd. Det är fler dragningar än kulor i lådan. Räkna andelen och multiplicera med ' + N + '.' },
            { varde: N - est, text: 'Det är ungefär antalet vita kulor.' }]
        });
      } },
      // A3 resonemang om frekvens och slump
      { niva: 3, gen: function (r) {
        var nm = r.namn(), n = r.int(4, 7), N = 6 * r.pick([10, 20]), obs = N / 6 + r.int(3, 5);
        var V = [
          { f: 'Ett mynt har gett krona ' + n + ' gånger i rad. ' + nm + ' säger: ”Nu måste nästa kast bli klave.” Vad stämmer?',
            ratt: 'Det är fel. Myntet minns inte tidigare kast. P(klave) är fortfarande 1/2.',
            fel: ['Det är rätt. Det måste jämna ut sig.', 'Det är fel. Nästa kast blir säkert krona igen.', 'Det är rätt. P(klave) är nu större än 1/2.'],
            s: ['Varje kast är oberoende av de tidigare.', 'Stora talens lag gäller för väldigt många kast, inte för nästa kast.'] },
          { f: 'Ett företag testade 20 laddare. 2 av dem var trasiga. Företaget säger: ”Exakt 500 av våra 5 000 laddare är trasiga.” Vad stämmer?',
            ratt: 'Det är bara en uppskattning. Med 20 testade kan den verkliga andelen vara ganska annorlunda.',
            fel: ['Det stämmer exakt, eftersom 2/20 = 10 %.', 'Det blir 2 · 5 000 = 10 000 trasiga.', 'Man kan aldrig räkna med relativ frekvens.'],
            s: ['2/20 = 10 %, och 10 % av 5 000 = 500. Det är en rimlig uppskattning.', 'Men urvalet är litet. Med fler testade laddare blir uppskattningen säkrare. Ordet ”exakt” är fel.'] },
          { f: nm + ' kastade en vanlig tärning ' + N + ' gånger och fick ' + obs + ' sexor. ' + nm + ' säger: ”Jag borde ha fått ' + (N / 6) + '. Tärningen är falsk.” Vad stämmer?',
            ratt: 'Det går inte att säga. Skillnaden kan bero på slumpen. Fler kast behövs.',
            fel: ['Det stämmer. Tärningen är falsk.', 'Det stämmer, eftersom man alltid får exakt ' + (N / 6) + ' sexor.', 'Tärningen är falsk, men åt andra hållet: den ger för få sexor.'],
            s: ['Förväntat antal är ' + (N / 6) + ', men det verkliga antalet varierar.', 'En skillnad på ' + (obs - N / 6) + ' sexor efter ' + N + ' kast kan lätt bero på slumpen.'] },
          { f: 'En väderapp sa att risken för regn var 10 %. Det regnade. ' + nm + ' säger: ”Appen hade fel.” Vad stämmer?',
            ratt: 'Inte nödvändigtvis. 10 % betyder att det regnar ungefär en dag av tio vid sådant väder.',
            fel: ['Ja, appen hade fel. 10 % betyder att det inte regnar.', 'Ja, appen borde ha sagt 100 %.', 'Nej, 10 % betyder att det regnar 10 % av dagen.'],
            s: ['10 % är en sannolikhet, inte ett löfte.', 'Om appen säger 10 % många gånger ska det regna ungefär var tionde gång. Man behöver många prognoser för att bedöma appen.'] },
          { f: 'En ny salva testades på 4 patienter. 3 av dem blev bättre. ' + nm + ' säger: ”Salvan hjälper 75 % av alla patienter.” Vad stämmer?',
            ratt: 'Det är för få patienter för att säga något säkert. Det kan bero på slumpen.',
            fel: ['Det stämmer, eftersom 3/4 = 75 %.', 'Salvan hjälper 3 % av alla.', 'Salvan hjälper alla, eftersom de flesta blev bättre.'],
            s: ['3/4 = 75 %, men urvalet är bara 4 patienter.', 'Med så få försök kan den relativa frekvensen ligga långt från den verkliga sannolikheten. Man behöver testa på många fler.'] }
        ];
        var v = r.pick(V);
        return H.val(r, {
          f: v.f, ratt: v.ratt, fel: v.fel,
          l: ['Tänk på stora talens lag och på att slumpen ger variation, särskilt med få försök.', 'Fråga dig: hur många försök bygger påståendet på? Påverkar tidigare utfall nästa utfall?'],
          s: v.s.concat(['Svar: ' + v.ratt])
        });
      } },
      // A4 slå ihop två försöksserier
      { niva: 3, gen: function (r) {
        var nm = F1.namnOlika(r, 2), n1, n2, c1, c2;
        for (var t = 0; t < 100; t++) {
          n1 = r.pick([20, 30, 40, 50]); n2 = r.pick([60, 80, 100, 150]);
          c1 = r.int(Math.round(n1 * 0.2), Math.round(n1 * 0.8)); c2 = r.int(Math.round(n2 * 0.2), Math.round(n2 * 0.8));
          if (Math.abs(c1 / n1 - c2 / n2) > 0.08) break;
        }
        var sak = r.pick([['kastar en kapsyl', 'kapsylen landar med ovansidan upp'], ['tar straffkast i basket', 'det blir träff'], ['kastar ett häftstift', 'häftstiftet landar med spetsen uppåt']]);
        var C = c1 + c2, N = n1 + n2, med = (c1 / n1 + c2 / n2) / 2;
        return H.sann({
          f: nm[0] + ' och ' + nm[1] + ' ' + sak[0] + '. ' + nm[0] + ' gör ' + n1 + ' försök och lyckas ' + c1 + ' gånger. ' + nm[1] + ' gör ' + n2 + ' försök och lyckas ' + c2 + ' gånger. De slår ihop alla sina försök. Vad blir den relativa frekvensen för att ' + sak[1] + '?',
          a: C, b: N, calc: true,
          l: ['Slå ihop alla lyckade försök och alla försök. Ta inte medelvärdet av de två frekvenserna – de har gjort olika många försök.', 'Lyckade: ' + c1 + ' + ' + c2 + '. Försök: ' + n1 + ' + ' + n2 + '.'],
          s: ['Lyckade totalt: ' + c1 + ' + ' + c2 + ' = ' + C, 'Försök totalt: ' + n1 + ' + ' + n2 + ' = ' + N, 'Relativ frekvens = ' + H.brf(C, N), 'Medelvärdet av ' + H.fmt(c1 / n1, 3) + ' och ' + H.fmt(c2 / n2, 3) + ' blir fel, eftersom ' + nm[1] + ' har gjort fler försök och ska väga tyngre.', 'Svar: ' + tre(C, N)],
          fel: [{ p: med, text: 'Du har tagit medelvärdet av de två frekvenserna. Men de har gjort olika många försök. Räkna alla lyckade / alla försök.' },
            { a: c1, b: n1, text: 'Det är bara ' + nm[0] + 's frekvens. Slå ihop båda.' },
            { a: c2, b: n2, text: 'Det är bara ' + nm[1] + 's frekvens. Slå ihop båda.' }]
        });
      } },
      // A5 förväntat antal i två steg
      { niva: 3, gen: function (r) {
        var V = [
          [[30, 40, 20], [[1, 2], [1, 4], [3, 4]], 'kunderna på ett café köper kaffe', 'av dem som köper kaffe tar också en kaka', 'Under en dag kommer', 'kunder. Hur många kan man förvänta sig köper både kaffe och kaka?', 'kunder'],
          [[40, 60, 20], [[1, 4], [1, 2], [3, 5]], 'kunderna på en frisörsalong färgar håret', 'av dem som färgar håret köper också ett schampo', 'En månad har salongen', 'kunder. Hur många kan man förvänta sig både färgar håret och köper ett schampo?', 'kunder'],
          [[20, 25, 40], [[3, 4], [1, 2], [2, 5]], 'bilarna på en verkstad har något fel', 'av bilarna med fel har fel på bromsarna', 'En månad kommer', 'bilar. Hur många kan man förvänta sig har fel på bromsarna?', 'bilar'],
          [[10, 20, 25], [[1, 2], [2, 5], [1, 5]], 'patienterna på en akutmottagning läggs in', 'av dem som läggs in behöver operation', 'En vecka kommer', 'patienter. Hur många kan man förvänta sig behöver operation?', 'patienter']
        ];
        var v = r.pick(V), p = r.pick(v[0]), fr = r.pick(v[1]);
        // N så att N·p/100 är delbart med fr[1]
        var g = 100 * fr[1] / H.sgd(p * fr[0], 100 * fr[1]);
        var step = g; while ((step * p / 100) % fr[1] !== 0 || (step * p) % 100 !== 0) step += g;
        var N = step * r.int(Math.max(1, Math.ceil(100 / step)), Math.max(1, Math.floor(1000 / step)));
        var s1 = N * p / 100, ans = s1 * fr[0] / fr[1];
        return H.tal({
          f: H.cap(p + NB + '% av ' + v[2] + '. ') + fr[0] + '/' + fr[1] + ' ' + v[3] + '. ' + v[4] + ' ' + N + ' ' + v[5],
          svar: ans, tol: H.EXAKT, enhet: v[6], calc: true,
          l: ['Räkna i två steg. Först hur många som klarar steg 1, sedan hur många av dem som klarar steg 2.', p + ' % av ' + N + ' = ? Ta sedan ' + fr[0] + '/' + fr[1] + ' av det.'],
          s: ['Steg 1: ' + H.fmt(p / 100, 2) + ' · ' + N + ' = ' + s1, 'Steg 2: ' + fr[0] + '/' + fr[1] + ' · ' + s1 + ' = ' + H.fmt(ans), 'Man kan också räkna ' + H.fmt(p / 100, 2) + ' · ' + fr[0] + '/' + fr[1] + ' · ' + N + ' = ' + H.fmt(ans) + '.', 'Svar: ' + H.fmt(ans) + ' ' + v[6]],
          fel: [{ varde: s1, text: 'Det är bara steg 1. Ta också ' + fr[0] + '/' + fr[1] + ' av ' + s1 + '.' },
            { varde: N * fr[0] / fr[1], text: 'Du har tagit ' + fr[0] + '/' + fr[1] + ' av alla ' + N + '. Det gäller bara dem i steg 1.' }]
        });
      } }
    ];
  })();

  /* ---- frag-2.js ---- */
  /* Moment 4–6: utfallsrum, oberoende, beroende */
  (function () {
    var rd = H.rd, br = H.br, bro = H.bro, brf = H.brf, tre = H.tre, treD = H.treD, fmt = H.fmt, cap = H.cap, ord = H.ord;

    // Procent av ett decimaltal: pc(0.25) = "25 %"
    function pc(p, dec) { return H.pr(rd(p * 100, 4), dec === undefined ? 1 : dec); }
    // Decimaltal: d(0.06) = "0,06"
    function d(p, dec) { return fmt(p, dec === undefined ? 4 : dec); }
    function ap(v, dec) { dec = dec || 4; return (Math.abs(rd(v, dec) - v) < 1e-12 ? ' = ' : ' ≈ ') + d(v, dec); }
    function apc(v, dec) { dec = dec === undefined ? 1 : dec; return (Math.abs(rd(v * 100, dec) - v * 100) < 1e-9 ? ' = ' : ' ≈ ') + pc(v, dec); }
    function upph(x, n) { var v = 1; for (var i = 0; i < n; i++) v *= x; return v; }
    function namn2(r) {
      var a = r.namn(), b = r.namn(), i = 0;
      while (b === a && i < 40) { b = r.namn(); i++; }
      if (b === a) b = a === 'Kim' ? 'Sam' : 'Kim';
      return [a, b];
    }
    // Alla ordnade par (x, y) med x, y = 1..6 som uppfyller fn
    function par(fn, m1, m2) {
      var ut = [];
      for (var x = 1; x <= (m1 || 6); x++) for (var y = 1; y <= (m2 || 6); y++) if (fn(x, y)) ut.push('(' + x + ', ' + y + ')');
      return ut;
    }
    function antal(fn, m1, m2) { return par(fn, m1, m2).length; }
    function lista(arr) { return arr.length > 12 ? arr.slice(0, 10).join(', ') + ' …' : arr.join(', '); }
    function ellerLista(arr) { return arr.length === 1 ? String(arr[0]) : arr.slice(0, -1).join(', ') + ' eller ' + arr[arr.length - 1]; }

    // Händelser för en vanlig tärning: [text, gynnsamma värden]
    var TARN = [
      ['en sexa', [6]], ['en etta', [1]], ['en trea', [3]], ['ett jämnt tal', [2, 4, 6]], ['ett udda tal', [1, 3, 5]],
      ['ett tal större än 4', [5, 6]], ['ett tal mindre än 3', [1, 2]], ['ett tal som är högst 4', [1, 2, 3, 4]],
      ['ett tal som är minst 3', [3, 4, 5, 6]]
    ];
    // Färger i neutrum (fält)
    var NFARG = [['rött', 'röda'], ['blått', 'blå'], ['grönt', 'gröna'], ['gult', 'gula'], ['svart', 'svarta'], ['vitt', 'vita']];

    // Sammanhang med två oberoende händelser A och B (procent)
    var PAR2 = [
      function () { return { lo: 1, hi: 4, intro: 'Ett café har två kaffemaskiner. De går sönder oberoende av varandra.', A: 'maskin 1 går sönder under en viss månad', B: 'maskin 2 går sönder samma månad', bada: 'båda maskinerna går sönder', exakt: 'exakt en av maskinerna går sönder', ingen: 'ingen av maskinerna går sönder', minst: 'minst en av maskinerna går sönder' }; },
      function () { return { lo: 1, hi: 4, intro: 'I ett trapphus sitter två lampor. De går sönder oberoende av varandra.', A: 'lampa 1 är trasig efter ett år', B: 'lampa 2 är trasig efter ett år', bada: 'båda lamporna är trasiga efter ett år', exakt: 'exakt en av lamporna är trasig efter ett år', ingen: 'ingen av lamporna är trasig efter ett år', minst: 'minst en av lamporna är trasig efter ett år' }; },
      function (r) { var n = r.namn(); return { lo: 1, hi: 5, intro: n + ' åker två olika bussar till jobbet. Förseningarna är oberoende av varandra.', A: 'den första bussen är sen', B: 'den andra bussen är sen', bada: 'båda bussarna är sena', exakt: 'exakt en av bussarna är sen', ingen: 'ingen av bussarna är sen', minst: 'minst en av bussarna är sen' }; },
      function (r) { var n = namn2(r); return { lo: 5, hi: 9, intro: n[0] + ' och ' + n[1] + ' skjuter varsin straff i en fotbollsmatch. Skotten är oberoende av varandra.', A: n[0] + ' gör mål', B: n[1] + ' gör mål', bada: 'båda gör mål', exakt: 'exakt en av dem gör mål', ingen: 'ingen av dem gör mål', minst: 'minst en av dem gör mål' }; },
      function () { return { lo: 4, hi: 9, intro: 'På en plantskola sår man ett frö av sort 1 och ett frö av sort 2. Fröna gror oberoende av varandra.', A: 'fröet av sort 1 gror', B: 'fröet av sort 2 gror', bada: 'båda fröna gror', exakt: 'exakt ett av fröna gror', ingen: 'inget av fröna gror', minst: 'minst ett av fröna gror' }; },
      function () { return { lo: 1, hi: 3, intro: 'En bilverkstad kontrollerar bromsar och belysning. Anta att felen uppstår oberoende av varandra.', A: 'en bil har fel på bromsarna', B: 'en bil har fel på belysningen', bada: 'en bil har fel på både bromsar och belysning', exakt: 'en bil har fel på exakt en av de två sakerna', ingen: 'en bil inte har något av felen', minst: 'en bil har minst ett av felen' }; },
      function () { return { lo: 1, hi: 4, intro: 'Två kunder har bokat tid hos en frisör. Kunderna kommer i tid eller sent oberoende av varandra.', A: 'den första kunden kommer sent', B: 'den andra kunden kommer sent', bada: 'båda kunderna kommer sent', exakt: 'exakt en av kunderna kommer sent', ingen: 'ingen av kunderna kommer sent', minst: 'minst en av kunderna kommer sent' }; }
    ];
    function par2(r) { return r.pick(PAR2)(r); }
    // Två olika procentsatser (tiotal)
    function tvaP(r, lo, hi) {
      var a = r.int(lo || 1, hi || 9), b = r.int(lo || 1, hi || 9), i = 0;
      while (b === a && i < 20) { b = r.int(lo || 1, hi || 9); i++; }
      if (b === a) b = a === (hi || 9) ? a - 1 : a + 1;
      return [a / 10, b / 10];
    }
    function upp(n) { var S = '⁰¹²³⁴⁵⁶⁷⁸⁹'; return n === 1 ? '' : String(n).split('').map(function (c) { return S.charAt(+c); }).join(''); }
    function q2(p, n) { return '(' + d(p) + ')' + upp(n); }

    // Påsar/lådor för dragning utan återläggning
    var URN = [
      function (r) {
        var c = r.shuffle(H.FARGER).slice(0, 2);
        return { intro: function (R, B) { return 'I en påse finns ' + R + ' ' + c[0][1] + ' och ' + B + ' ' + c[1][1] + ' kulor.'; },
          okand: function (R) { return 'I en påse finns ' + R + ' ' + c[0][1] + ' kulor och några ' + c[1][1] + ' kulor.'; },
          fragaB: 'Hur många ' + c[1][1] + ' kulor finns i påsen?',
          tar: function (n, k) { return n + ' tar ' + ord(k) + ' kulor ur påsen utan att titta, en i taget. Kulorna läggs inte tillbaka.'; },
          sg: 'kula', pl: 'kulor', def: 'kulan', defPl: 'kulorna', a: c[0], b: c[1],
          bland: 'en ' + c[0][0] + ' och en ' + c[1][0] + ' kula', lika: 'båda kulorna har samma färg' };
      },
      function () {
        return { intro: function (R, B) { return 'I en låda ligger ' + R + ' svarta och ' + B + ' vita strumpor. Strumporna ligger lösa, inte i par.'; },
          okand: function (R) { return 'I en låda ligger ' + R + ' svarta strumpor och några vita strumpor. Strumporna ligger lösa, inte i par.'; },
          fragaB: 'Hur många vita strumpor finns i lådan?',
          tar: function (n, k) { return n + ' tar ' + ord(k) + ' strumpor ur lådan i mörkret, en i taget, utan att lägga tillbaka någon.'; },
          sg: 'strumpa', pl: 'strumpor', def: 'strumpan', defPl: 'strumporna', a: ['svart', 'svarta'], b: ['vit', 'vita'],
          bland: 'en svart och en vit strumpa', lika: 'strumporna har samma färg' };
      },
      function () {
        return { intro: function (R, B) { return 'I en låda hos en elektriker ligger ' + R + ' trasiga och ' + B + ' hela säkringar som har blandats ihop.'; },
          okand: function (R) { return 'I en låda hos en elektriker ligger ' + R + ' trasiga säkringar och några hela säkringar.'; },
          fragaB: 'Hur många hela säkringar finns i lådan?',
          tar: function (n, k) { return 'Elektrikern ' + n + ' tar ' + ord(k) + ' säkringar på måfå, en i taget, utan att lägga tillbaka.'; },
          sg: 'säkring', pl: 'säkringar', def: 'säkringen', defPl: 'säkringarna', a: ['trasig', 'trasiga'], b: ['hel', 'hela'],
          bland: 'en trasig och en hel säkring', lika: 'båda säkringarna är av samma sort (båda trasiga eller båda hela)' };
      },
      function () {
        return { intro: function (R, B) { return 'I en hink på ett bygge ligger ' + R + ' långa och ' + B + ' korta skruvar.'; },
          okand: function (R) { return 'I en hink på ett bygge ligger ' + R + ' långa skruvar och några korta skruvar.'; },
          fragaB: 'Hur många korta skruvar finns i hinken?',
          tar: function (n, k) { return 'Snickaren ' + n + ' tar ' + ord(k) + ' skruvar utan att titta, en i taget, utan att lägga tillbaka.'; },
          sg: 'skruv', pl: 'skruvar', def: 'skruven', defPl: 'skruvarna', a: ['lång', 'långa'], b: ['kort', 'korta'],
          bland: 'en lång och en kort skruv', lika: 'båda skruvarna har samma längd' };
      },
      function () {
        return { intro: function (R, B) { return 'På en vårdavdelning arbetar ' + R + ' undersköterskor och ' + B + ' sjuksköterskor.'; },
          okand: function (R) { return 'På en vårdavdelning arbetar ' + R + ' undersköterskor och några sjuksköterskor.'; },
          fragaB: 'Hur många sjuksköterskor arbetar på avdelningen?',
          tar: function (n, k) { return cap(ord(k)) + ' av dem lottas till en kurs, en i taget. Samma person kan inte lottas två gånger.'; },
          etikett: true, sg: 'person', pl: 'personer', def: 'personen', defPl: 'personerna', a: ['undersköterska', 'undersköterskor'], b: ['sjuksköterska', 'sjuksköterskor'],
          bland: 'en undersköterska och en sjuksköterska', lika: 'båda personerna har samma yrke' };
      },
      function () {
        return { intro: function (R, B) { return 'I en burk på klassens lotteri ligger ' + R + ' vinstlotter och ' + B + ' nitlotter.'; },
          okand: function (R) { return 'I en burk på klassens lotteri ligger ' + R + ' vinstlotter och några nitlotter.'; },
          fragaB: 'Hur många nitlotter finns i burken?',
          tar: function (n, k) { return n + ' drar ' + ord(k) + ' lotter ur burken, en i taget. Lotterna läggs inte tillbaka.'; },
          sg: 'lott', pl: 'lotter', def: 'lotten', defPl: 'lotterna', a: ['en vinstlott', 'vinstlotter'], b: ['en nitlott', 'nitlotter'],
          bland: 'en vinstlott och en nitlott', lika: 'båda lotterna är av samma sort (två vinster eller två nitar)' };
      }
    ];
    function urn(r) { return r.pick(URN)(r); }

    /* ====================== 4. UTFALLSRUM ====================== */
    M.utfallsrum = [
      // E1: summa av två tärningar
      { niva: 1, gen: function (r) {
        var s = r.int(2, 12), n = r.namn();
        var lis = par(function (x, y) { return x + y === s; }), c = lis.length;
        var u = antal(function (x, y) { return x <= y && x + y === s; });
        var f = r.chance(0.5)
          ? n + ' kastar två vanliga sexsidiga tärningar. Vad är sannolikheten att summan blir <b>' + s + '</b>?'
          : 'I ett brädspel kastar ' + n + ' två vanliga sexsidiga tärningar. ' + n + ' behöver summan <b>' + s + '</b>. Vad är sannolikheten för det?';
        var fel = [{ a: 1, b: 11, text: 'Det finns 11 möjliga summor (2–12), men de är inte lika sannolika. Räkna i stället med de 36 utfallen i tabellen.' }];
        if (u !== c) fel.push({ a: u, b: 36, text: 'Du har nog bara räknat till exempel (1, 2) men inte (2, 1). Tärningarna är två olika tärningar, så det är två olika utfall.' });
        return H.sann({
          f: f, a: c, b: 36,
          l: ['Gör en tabell med 6 · 6 = 36 rutor. Alla rutor är lika sannolika.', 'Skriv upp paren (första tärningen, andra tärningen) som ger summan ' + s + '. Tänk på att (1, 2) och (2, 1) är olika utfall.'],
          s: ['Två tärningar ger 6 · 6 = 36 lika sannolika utfall.', 'Utfall med summan ' + s + ': ' + lis.join(', ') + '. Det är ' + c + ' st.', 'P(summan ' + s + ') = ' + brf(c, 36), 'Svar: ' + tre(c, 36)],
          fel: fel
        });
      } },
      // E2: mynt och tärning
      { niva: 1, gen: function (r) {
        var ev = r.pick(TARN), sida = r.pick(['krona', 'klave']), k = ev[1].length, n = r.namn();
        var fel = [{ a: k, b: 6, text: 'Du har bara räknat med tärningen. Myntet måste också visa ' + sida + '. Det finns 2 · 6 = 12 utfall.' },
          { a: 1, b: 2, text: 'Du har bara räknat med myntet. Tärningen måste också visa ' + ev[0] + '.' }];
        if (3 + k < 6) fel.push({ a: 3 + k, b: 6, text: 'Du har adderat 1/2 och ' + br(k, 6) + '. Båda sakerna ska hända. Räkna de gynnsamma utfallen av 12 (eller multiplicera).' });
        return H.sann({
          f: n + ' singlar slant och kastar en vanlig sexsidig tärning. Vad är sannolikheten att myntet visar <b>' + sida + '</b> och att tärningen visar <b>' + ev[0] + '</b>?',
          a: k, b: 12,
          l: ['Myntet har 2 utfall och tärningen 6. Hur många utfall blir det tillsammans?', 'Det finns 2 · 6 = 12 utfall. Räkna de utfall där myntet visar ' + sida + ' och tärningen visar ' + ev[0] + '.'],
          s: ['Utfallsrummet har 2 · 6 = 12 lika sannolika utfall.', 'Gynnsamma utfall: ' + ev[1].map(function (v) { return '(' + sida + ', ' + v + ')'; }).join(', ') + '. Det är ' + k + ' st.', 'P = ' + brf(k, 12), 'Svar: ' + tre(k, 12)],
          fel: fel
        });
      } },
      // E3: multiplikationsprincipen, två steg
      { niva: 1, gen: function (r) {
        var A = r.int(2, 6), B = r.int(2, 7), n = r.namn();
        var ctx = r.pick([
          ['På lunchmenyn finns ' + A + ' varmrätter och ' + B + ' efterrätter. En gäst väljer en varmrätt och en efterrätt.', 'Hur många olika kombinationer kan gästen välja?', 'varmrätt', 'efterrätter'],
          ['En frisörsalong erbjuder ' + A + ' olika klippningar och ' + B + ' olika hårfärger. En kund väljer en klippning och en färg.', 'Hur många olika kombinationer finns det?', 'klippning', 'färger'],
          ['Ett kök kan beställas med ' + A + ' sorters luckor och ' + B + ' sorters handtag.', 'Hur många olika kombinationer av lucka och handtag finns det?', 'lucka', 'handtag'],
          ['En bilmodell finns i ' + A + ' färger och med ' + B + ' olika fälgar.', 'Hur många olika varianter av bilen kan man beställa?', 'färg', 'fälgar'],
          [n + ' har ' + A + ' par arbetsbyxor och ' + B + ' arbetströjor.', 'På hur många olika sätt kan ' + n + ' klä sig med ett par byxor och en tröja?', 'par byxor', 'tröjor'],
          ['På fritids kan varje barn välja en av ' + A + ' inomhusaktiviteter och en av ' + B + ' utomhusaktiviteter.', 'Hur många olika kombinationer kan ett barn välja?', 'inomhusaktivitet', 'utomhusaktiviteter'],
          ['En mobil finns i ' + A + ' färger och med ' + B + ' olika minnesstorlekar.', 'Hur många olika varianter av mobilen finns det?', 'färg', 'minnesstorlekar']
        ]);
        return H.tal({
          f: ctx[0] + ' ' + ctx[1], svar: A * B, tol: H.EXAKT,
          l: ['Multiplikationsprincipen: antal val i steg 1 · antal val i steg 2.', 'För varje ' + ctx[2] + ' finns det ' + B + ' ' + ctx[3] + ' att välja mellan. Räkna ' + A + ' · ' + B + '.'],
          s: ['Steg 1 har ' + A + ' val och steg 2 har ' + B + ' val.', 'Varje val i steg 1 kan kombineras med alla ' + B + ' val i steg 2.', 'Antal kombinationer = ' + A + ' · ' + B + ' = ' + (A * B), 'Svar: ' + (A * B)],
          fel: [{ varde: A + B, text: 'Du har adderat. Varje val i första steget kan kombineras med alla ' + B + ' valen i andra steget. Multiplicera: ' + A + ' · ' + B + '.' }]
        });
      } },
      // E4: antal utfall för två slumpförsök
      { niva: 1, gen: function (r) {
        var hjul = r.int(3, 10), sid = r.pick([4, 8, 10, 12]);
        var DEV = [
          { t: 'kastar en vanlig sexsidig tärning', n: 6 },
          { t: 'singlar slant', n: 2 },
          { t: 'snurrar ett lyckohjul med ' + hjul + ' lika stora fält (numrerade 1–' + hjul + ')', n: hjul },
          { t: 'kastar en tärning med ' + sid + ' sidor (1–' + sid + ')', n: sid },
          { t: 'drar en kortlek-färg, alltså hjärter, ruter, spader eller klöver, genom att dra ett kort', n: 4 }
        ];
        var i = r.int(0, 3), j = r.int(0, 4), g = 0;
        while ((j === i || (i === 3 && j === 3)) && g < 20) { j = r.int(0, 4); g++; }
        if (j === i) j = (i + 1) % 4;
        var d1 = DEV[i], d2 = DEV[j], n = r.namn();
        if (j === 4) d2 = { t: 'drar ett kort ur en kortlek och tittar bara på färgen (hjärter, ruter, spader eller klöver)', n: 4 };
        return H.tal({
          f: n + ' ' + d1.t + ' och ' + d2.t + '. Hur många olika utfall finns det i utfallsrummet?',
          svar: d1.n * d2.n, tol: H.EXAKT,
          l: ['Räkna först hur många utfall varje försök har. Använd sedan multiplikationsprincipen.', 'Första försöket har ' + d1.n + ' utfall och det andra ' + d2.n + '. Räkna ' + d1.n + ' · ' + d2.n + '.'],
          s: ['Första försöket: ' + d1.n + ' utfall.', 'Andra försöket: ' + d2.n + ' utfall.', 'Varje utfall i första försöket kan kombineras med alla i det andra: ' + d1.n + ' · ' + d2.n + ' = ' + (d1.n * d2.n), 'Svar: ' + (d1.n * d2.n) + ' utfall'],
          fel: [{ varde: d1.n + d2.n, text: 'Du har adderat. Varje utfall i första försöket kombineras med alla utfall i det andra, så du ska multiplicera.' }]
        });
      } },
      // E5: båda tärningarna uppfyller samma villkor
      { niva: 1, gen: function (r) {
        var n = r.namn();
        if (r.chance(0.25)) {
          return H.sann({
            f: n + ' kastar två vanliga sexsidiga tärningar. Vad är sannolikheten att <b>båda tärningarna visar samma tal</b>?',
            a: 6, b: 36,
            l: ['Det finns 36 utfall. Vilka utfall har samma tal på båda tärningarna?', 'Samma tal: (1, 1), (2, 2) ... Hur många sådana finns det?'],
            s: ['Två tärningar ger 6 · 6 = 36 utfall.', 'Samma tal: (1, 1), (2, 2), (3, 3), (4, 4), (5, 5), (6, 6). Det är 6 st.', 'P(samma tal) = ' + brf(6, 36), 'Svar: ' + tre(6, 36)],
            fel: [{ a: 1, b: 36, text: 'Det är bara sannolikheten för till exempel två sexor. Samma tal kan vara 1–1, 2–2, … 6–6, alltså 6 utfall.' }]
          });
        }
        var ev = r.pick(TARN), k = ev[1].length;
        var lis = par(function (x, y) { return ev[1].indexOf(x) >= 0 && ev[1].indexOf(y) >= 0; });
        var fel = [{ a: k, b: 6, text: 'Det är sannolikheten för en tärning. Här ska båda tärningarna visa ' + ev[0] + '.' }];
        if (2 * k !== k * k) fel.push({ a: 2 * k, b: 36, text: 'Du har adderat ' + k + ' + ' + k + '. Varje gynnsamt tal på första tärningen kan kombineras med ' + k + (k === 1 ? ' gynnsamt tal' : ' gynnsamma tal') + ' på den andra, så det blir ' + k + ' · ' + k + ' utfall.' });
        return H.sann({
          f: n + ' kastar två vanliga sexsidiga tärningar. Vad är sannolikheten att <b>båda</b> tärningarna visar ' + ev[0] + '?',
          a: k * k, b: 36,
          l: ['Använd tabellen med 36 utfall. Räkna rutorna där båda tärningarna är gynnsamma.', 'Första tärningen har ' + k + (k === 1 ? ' gynnsamt tal' : ' gynnsamma tal') + ' och den andra också ' + k + '. Antal gynnsamma utfall = ' + k + ' · ' + k + '.'],
          s: ['Två tärningar ger 36 utfall.', 'Gynnsamma utfall: ' + lista(lis) + ' – ' + (k * k) + ' st (' + k + ' · ' + k + ').', 'P = ' + brf(k * k, 36), 'Svar: ' + tre(k * k, 36)],
          fel: fel
        });
      } },
      // E6: två mynt / två barn – exakt, minst, båda, ingen
      { niva: 1, gen: function (r) {
        var n = r.namn();
        var C = r.pick([
          { intro: n + ' singlar två mynt.', v: [['krona', 'krona'], ['klave', 'klave']], bada: 'båda mynten visar #', exakt: 'exakt ett mynt visar #', minst: 'minst ett mynt visar #', ingen: 'inget mynt visar #', fork: ['krona', 'klave'] },
          { intro: 'På en gård ska två kalvar födas. Anta att tjur och kviga är lika sannolikt.', v: [['kviga', 'kvigor'], ['tjur', 'tjurar']], bada: 'båda kalvarna blir #', exakt: 'exakt en av kalvarna blir #', minst: 'minst en av kalvarna blir #', ingen: 'ingen av kalvarna blir #', fork: ['kviga', 'tjur'] },
          { intro: 'Ett par väntar tvillingar som inte är enäggstvillingar. Anta att pojke och flicka är lika sannolikt.', v: [['flicka', 'flickor'], ['pojke', 'pojkar']], bada: 'båda barnen blir #', exakt: 'exakt ett av barnen blir #', minst: 'minst ett av barnen blir #', ingen: 'inget av barnen blir #', fork: ['flicka', 'pojke'] },
          { intro: 'Två kunder bokar tid hos en frisör. Varje kund väljer förmiddag eller eftermiddag, med lika stor chans.', v: [['förmiddag', 'förmiddag'], ['eftermiddag', 'eftermiddag']], bada: 'båda kunderna väljer #', exakt: 'exakt en av kunderna väljer #', minst: 'minst en av kunderna väljer #', ingen: 'ingen av kunderna väljer #', fork: ['förmiddag', 'eftermiddag'] }
        ]);
        var vi = r.int(0, 1), X = C.v[vi], Y = C.v[1 - vi];
        var typ = r.pick(['bada', 'exakt', 'minst', 'ingen']);
        var txt = C[typ].replace('#', typ === 'bada' ? X[1] : X[0]);
        var ant = { bada: 1, exakt: 2, minst: 3, ingen: 1 }[typ];
        var x = X[0], y = Y[0];
        var utf = [x + '–' + x, x + '–' + y, y + '–' + x, y + '–' + y];
        var gyn = { bada: [utf[0]], exakt: [utf[1], utf[2]], minst: [utf[0], utf[1], utf[2]], ingen: [utf[3]] }[typ];
        var fel = [];
        if (typ === 'exakt') fel.push({ a: 1, b: 3, text: 'Du har nog räknat med tre utfall (två, ett, inget). Men "en av varje" kan hända på två sätt: ' + utf[1] + ' och ' + utf[2] + '. Det finns 4 utfall.' });
        if (typ === 'minst') fel.push({ a: 2, b: 3, text: 'Du har nog räknat med tre utfall. Men "en av varje" kan hända på två sätt, så det finns 4 utfall.' });
        if (typ === 'bada' || typ === 'ingen') fel.push({ a: 1, b: 3, text: 'Det finns inte 3 utan 4 lika sannolika utfall: ' + utf.join(', ') + '.' });
        if (typ === 'bada') fel.push({ a: 1, b: 2, text: 'Det är sannolikheten för bara en av dem. Här ska båda uppfylla villkoret, och det är bara 1 av 4 utfall.' });
        return H.sann({
          f: C.intro + ' Vad är sannolikheten att <b>' + txt + '</b>?', a: ant, b: 4,
          l: ['Skriv upp alla utfall. Ordningen spelar roll: första–andra.', 'Utfallen är ' + utf.join(', ') + '. Vilka av dem passar?'],
          s: ['Utfallsrummet: ' + utf.join(', ') + ' (2 · 2 = 4 lika sannolika utfall).', 'Gynnsamma: ' + gyn.join(', ') + '. Det är ' + ant + ' st.', 'P = ' + brf(ant, 4), 'Svar: ' + tre(ant, 4)],
          fel: fel
        });
      } },

      // C1: summa minst/högst/mer än/mindre än
      { niva: 2, gen: function (r) {
        var typ = r.int(0, 3), s, fn, fnK, fnG, txt, n = r.namn();
        if (typ === 0) { s = r.int(4, 11); txt = 'minst ' + s; fn = function (x, y) { return x + y >= s; }; fnG = function (x, y) { return x + y > s; }; }
        else if (typ === 1) { s = r.int(3, 10); txt = 'högst ' + s; fn = function (x, y) { return x + y <= s; }; fnG = function (x, y) { return x + y < s; }; }
        else if (typ === 2) { s = r.int(4, 10); txt = 'större än ' + s; fn = function (x, y) { return x + y > s; }; fnG = function (x, y) { return x + y >= s; }; }
        else { s = r.int(4, 11); txt = 'mindre än ' + s; fn = function (x, y) { return x + y < s; }; fnG = function (x, y) { return x + y <= s; }; }
        fnK = function (x, y) { return !fn(x, y); };
        var c = antal(fn), k = antal(fnK), g = antal(fnG);
        var summor = [];
        for (var t = 2; t <= 12; t++) if (fn(t - 1 > 6 ? 6 : 1, t - (t - 1 > 6 ? 6 : 1))) summor.push(t);
        var cnt = summor.map(function (t) { return 6 - Math.abs(t - 7); });
        var fel = [{ a: k, b: 36, text: 'Du har räknat motsatsen (komplementet). Läs igen: summan ska vara ' + txt + '.' }];
        if (typ <= 1) fel.push({ a: g, b: 36, text: 'Du har inte räknat med summan ' + s + '. "' + cap(txt.split(' ')[0]) + ' ' + s + '" betyder att ' + s + ' också räknas.' });
        else fel.push({ a: g, b: 36, text: 'Du har räknat med summan ' + s + '. "' + cap(txt.replace(' ' + s, '')) + ' ' + s + '" betyder att ' + s + ' inte räknas.' });
        return H.sann({
          f: n + ' kastar två vanliga sexsidiga tärningar och adderar talen. Vad är sannolikheten att summan blir <b>' + txt + '</b>?',
          a: c, b: 36,
          l: ['Gör en 6 · 6-tabell med summorna. Räkna rutorna som passar. Ibland går det fortare att räkna motsatsen.', 'Antal utfall per summa: 2→1, 3→2, 4→3, 5→4, 6→5, 7→6, 8→5, 9→4, 10→3, 11→2, 12→1. Vilka summor är ' + txt + '?'],
          s: ['Det finns 36 lika sannolika utfall.', 'Summor som är ' + txt + ': ' + summor.join(', ') + '.', 'Antal utfall: ' + cnt.join(' + ') + ' = ' + c, 'P = ' + brf(c, 36), 'Svar: ' + tre(c, 36)],
          fel: fel
        });
      } },
      // C2: skillnad mellan tärningarna
      { niva: 2, gen: function (r) {
        var dd = r.int(0, 5), n = r.namn();
        var lis = par(function (x, y) { return Math.abs(x - y) === dd; }), c = lis.length;
        var u = antal(function (x, y) { return x <= y && y - x === dd; });
        var fel = [];
        if (u !== c) fel.push({ a: u, b: 36, text: 'Du har nog bara räknat till exempel (1, ' + (1 + dd) + ') men inte (' + (1 + dd) + ', 1). Det är två olika utfall.' });
        fel.push({ a: 1, b: 6, text: 'Det finns 6 möjliga skillnader (0–5), men de är inte lika sannolika. Räkna i tabellen med 36 utfall.' });
        return H.sann({
          f: n + ' kastar två vanliga sexsidiga tärningar och räknar ut skillnaden mellan det större och det mindre talet. Vad är sannolikheten att skillnaden blir <b>' + dd + '</b>?' + (dd === 0 ? ' (Skillnaden är 0 om båda visar samma tal.)' : ''),
          a: c, b: 36,
          l: ['Gör en tabell med 36 rutor och skriv skillnaden i varje ruta.', 'Leta efter par där talen skiljer sig med ' + dd + ', till exempel (1, ' + (1 + dd) + ')' + (dd > 0 ? ' och (' + (1 + dd) + ', 1)' : '') + '.'],
          s: ['Det finns 36 lika sannolika utfall.', 'Utfall med skillnaden ' + dd + ': ' + lis.join(', ') + '.', 'Det är ' + c + ' st. P = ' + brf(c, 36), 'Svar: ' + tre(c, 36)],
          fel: fel
        });
      } },
      // C3: multiplikationsprincipen, tre steg
      { niva: 2, gen: function (r) {
        var A = r.int(2, 5), B = r.int(2, 6), C = r.int(2, 4), n = r.namn(), f, svar, steg;
        if (r.chance(0.25)) {
          var L = r.pick([['A–C', 3], ['A–D', 4], ['A–E', 5], ['A–F', 6]]);
          f = 'Ett larm på en byggarbetsplats har en kod. Koden består av en bokstav (' + L[0] + ') följd av två siffror (0–9). Siffrorna får vara lika. Hur många olika koder finns det?';
          svar = L[1] * 100; steg = [L[1], 10, 10];
        } else {
          var ctx = r.pick([
            'På lunchmenyn finns ' + A + ' förrätter, ' + B + ' varmrätter och ' + C + ' efterrätter. En gäst väljer en av varje. Hur många olika menyer kan gästen sätta ihop?',
            'En bilmodell finns med ' + A + ' olika motorer, i ' + B + ' färger och med ' + C + ' sorters fälgar. Hur många olika varianter av bilen kan man beställa?',
            'En frisörsalong erbjuder ' + A + ' klippningar, ' + B + ' hårfärger och ' + C + ' sorters styling. En kund väljer en av varje. Hur många olika kombinationer finns det?',
            'På ett café väljer man en av ' + A + ' brödsorter, ett av ' + B + ' pålägg och en av ' + C + ' drycker. Hur många olika frukostar kan man välja?',
            n + ' har ' + A + ' par skor, ' + B + ' par byxor och ' + C + ' jackor. På hur många olika sätt kan ' + n + ' välja skor, byxor och jacka?'
          ]);
          f = ctx; svar = A * B * C; steg = [A, B, C];
        }
        var fel = [{ varde: steg[0] + steg[1] + steg[2], text: 'Du har adderat. Använd multiplikationsprincipen: ' + steg.join(' · ') + '.' },
          { varde: steg[0] * steg[1], text: 'Du har glömt det tredje steget. Multiplicera alla tre: ' + steg.join(' · ') + '.' }];
        return H.tal({
          f: f, svar: svar, tol: H.EXAKT,
          l: ['Det finns tre steg. Multiplicera antalet val i varje steg.', 'Räkna ' + steg.join(' · ') + '.'],
          s: ['Steg 1: ' + steg[0] + ' val, steg 2: ' + steg[1] + ' val, steg 3: ' + steg[2] + ' val.', 'Multiplikationsprincipen: ' + steg.join(' · ') + ' = ' + svar, 'Svar: ' + fmt(svar)],
          fel: fel
        });
      } },
      // C4: slumpvalda kombinationer – andel gynnsamma
      { niva: 2, gen: function (r) {
        var n = r.namn(), A = r.int(3, 6), B = r.int(3, 6), k = r.int(1, A - 1), m = r.int(1, B - 1);
        function av(x, t) { return (x === 1 ? 'en' : String(x)) + ' ' + t; }
        var ctx = r.pick([
          ['Köket lottar fram dagens lunch: en av ' + A + ' soppor och en av ' + B + ' varmrätter. ' + cap(av(k, 'av sopporna')) + ' och ' + av(m, 'av varmrätterna') + ' är vegetariska.', 'både soppan och varmrätten blir vegetariska', 'vegetariska soppor', 'vegetariska varmrätter', 'soppor', 'varmrätter'],
          [n + ' tar en tröja och ett par byxor i mörkret. Det finns ' + A + ' tröjor, varav ' + (k === 1 ? 'en är svart' : k + ' är svarta') + ', och ' + B + ' par byxor, varav ' + (m === 1 ? 'ett par är svart' : m + ' par är svarta') + '.', n + ' får både svart tröja och svarta byxor', 'svarta tröjor', 'svarta byxor', 'tröjor', 'byxor'],
          ['På en verkstad lottas en av ' + A + ' mekaniker och en av ' + B + ' lyftar till en bil. ' + (k === 1 ? 'En av mekanikerna är lärling' : k + ' av mekanikerna är lärlingar') + ' och ' + (m === 1 ? 'en av lyftarna är ny' : m + ' av lyftarna är nya') + '.', 'bilen får en lärling och en ny lyft', 'lärlingar', 'nya lyftar', 'mekaniker', 'lyftar'],
          ['Fritids lottar en av ' + A + ' lekar inne och en av ' + B + ' lekar ute. ' + cap(av(k, 'av innelekarna')) + ' och ' + av(m, 'av utelekarna') + ' är bollekar.', 'både innelek och utelek blir bollekar', 'bollekar inne', 'bollekar ute', 'innelekar', 'utelekar']
        ]);
        var fel = [{ a: m, b: B, text: 'Du har bara räknat med det andra steget. Båda delarna ska passa.' },
          { a: k + m, b: A + B, text: 'Du har adderat. Antal kombinationer får du med multiplikation: ' + A + ' · ' + B + ' = ' + (A * B) + ' och gynnsamma ' + k + ' · ' + m + ' = ' + (k * m) + '.' }];
        return H.sann({
          f: ctx[0] + ' Alla val är lika sannolika. Vad är sannolikheten att <b>' + ctx[1] + '</b>?',
          a: k * m, b: A * B,
          l: ['Räkna alla kombinationer med multiplikationsprincipen. Räkna sedan de gynnsamma kombinationerna på samma sätt.', 'Alla: ' + A + ' · ' + B + '. Gynnsamma: ' + k + ' · ' + m + '.'],
          s: ['Antal möjliga kombinationer: ' + A + ' · ' + B + ' = ' + (A * B) + '.', 'Gynnsamma kombinationer: ' + k + ' · ' + m + ' = ' + (k * m) + ' (antal ' + ctx[2] + ' gånger antal ' + ctx[3] + ').', 'P = ' + brf(k * m, A * B), 'Svar: ' + tre(k * m, A * B)],
          fel: fel
        });
      } },
      // C5: krona ELLER händelse på tärningen
      { niva: 2, gen: function (r) {
        var ev = r.pick(TARN), k = ev[1].length, sida = r.pick(['krona', 'klave']), annan = sida === 'krona' ? 'klave' : 'krona', n = r.namn();
        var c = 6 + k;
        return H.sann({
          f: n + ' singlar slant och kastar en vanlig sexsidig tärning. ' + n + ' vinner om myntet visar <b>' + sida + '</b> eller om tärningen visar <b>' + ev[0] + '</b> (eller båda). Vad är sannolikheten att ' + n + ' vinner?',
          a: c, b: 12,
          l: ['Skriv upp alla 12 utfall. Räkna de utfall där minst ett av villkoren gäller. Räkna inget utfall två gånger.', 'Alla 6 utfall med ' + sida + ' är vinster. Lägg till utfallen med ' + annan + ' där tärningen visar ' + ev[0] + '.'],
          s: ['Utfallsrummet har 2 · 6 = 12 utfall.', 'Med ' + sida + ': 6 vinstutfall.', 'Med ' + annan + ': vinst bara om tärningen visar ' + ev[0] + ', ' + k + ' utfall.', 'Totalt ' + c + ' vinstutfall. P = ' + brf(c, 12), 'Svar: ' + tre(c, 12)],
          fel: (6 + 2 * k <= 12 ? [{ a: 6 + 2 * k, b: 12, text: 'Du har räknat utfallen där båda villkoren gäller två gånger, till exempel (' + sida + ', ' + ev[1][0] + '). Räkna varje utfall bara en gång.' }] : []).concat([
            { a: k, b: 12, text: 'Det är sannolikheten att båda villkoren gäller. ' + n + ' vinner redan om ett av villkoren gäller.' }])
        });
      } },
      // C6: minst en / exakt en av ett visst tal med två tärningar
      { niva: 2, gen: function (r) {
        var v = r.int(1, 6), n = r.namn(), minst = r.chance(0.5);
        var vt = ['', 'etta', 'tvåa', 'trea', 'fyra', 'femma', 'sexa'][v], vtp = ['', 'ettor', 'tvåor', 'treor', 'fyror', 'femmor', 'sexor'][v];
        var lis = par(function (x, y) { return minst ? (x === v || y === v) : ((x === v) !== (y === v)); });
        var c = lis.length;
        var intro = v === 6 && r.chance(0.5) ? 'I ett brädspel behöver man en sexa för att få ut en pjäs. ' + n + ' kastar två vanliga sexsidiga tärningar.' : n + ' kastar två vanliga sexsidiga tärningar.';
        var fel = minst
          ? [{ a: 12, b: 36, text: 'Du har räknat (' + v + ', ' + v + ') två gånger. Räkna varje utfall bara en gång.' }, { a: 1, b: 36, text: 'Det är sannolikheten att båda visar ' + vt + '. "Minst en" betyder en eller två.' }]
          : [{ a: 11, b: 36, text: 'Du har tagit med (' + v + ', ' + v + '). Där finns två ' + vtp + ', inte exakt en.' }, { a: 12, b: 36, text: 'Du har räknat 6 + 6. Men (' + v + ', ' + v + ') har två ' + vtp + ' och ska inte räknas.' }];
        return H.sann({
          f: intro + ' Vad är sannolikheten att få <b>' + (minst ? 'minst en ' : 'exakt en ') + vt + '</b>?', a: c, b: 36,
          l: ['Använd 6 · 6-tabellen. Markera raden och kolumnen för ' + v + '.', minst ? 'Raden har 6 rutor och kolumnen 6 rutor, men rutan (' + v + ', ' + v + ') hör till båda.' : 'Exakt en: ta bort rutan (' + v + ', ' + v + ') där båda visar ' + v + '.'],
          s: ['Det finns 36 utfall.', (minst ? 'Minst en ' : 'Exakt en ') + vt + ': ' + lista(lis) + ' – ' + c + ' st.', minst ? '6 + 6 − 1 = 11, eftersom (' + v + ', ' + v + ') bara ska räknas en gång.' : '6 + 6 − 2 = 10, eftersom (' + v + ', ' + v + ') inte ska vara med.', 'P = ' + brf(c, 36), 'Svar: ' + tre(c, 36)],
          fel: fel
        });
      } },

      // A1: jämföra vadslagning om summor
      { niva: 3, gen: function (r) {
        var SETS = [[7], [6], [8], [6, 8], [2, 12], [5, 9], [4, 10], [3, 11], [2, 3, 12], [10, 11, 12], [2, 3, 4], [5], [9], [4, 5], [9, 10], [11, 12], [7, 11]];
        var s1 = r.pick(SETS), s2 = r.pick(SETS), g = 0;
        function disj(a, b) { return a.every(function (x) { return b.indexOf(x) < 0; }); }
        while (!disj(s1, s2) && g < 50) { s2 = r.pick(SETS); g++; }
        if (!disj(s1, s2)) { s1 = [7]; s2 = [6, 8]; }
        function cnt(s) { return s.reduce(function (t, x) { return t + 6 - Math.abs(x - 7); }, 0); }
        function upps(s) { return s.map(function (x) { return 'summan ' + x + ': ' + (6 - Math.abs(x - 7)); }).join(', '); }
        var c1 = cnt(s1), c2 = cnt(s2), nn = namn2(r);
        var ratt = c1 > c2 ? nn[0] + ' har större chans' : c2 > c1 ? nn[1] + ' har större chans' : 'De har lika stor chans';
        return H.val(r, {
          f: nn[0] + ' och ' + nn[1] + ' kastar två vanliga sexsidiga tärningar. ' + nn[0] + ' vinner om summan blir ' + ellerLista(s1) + '. ' + nn[1] + ' vinner om summan blir ' + ellerLista(s2) + '. Annars kastar de igen. Vem har störst chans att vinna ett kast?',
          ratt: ratt,
          fel: [nn[0] + ' har större chans', nn[1] + ' har större chans', 'De har lika stor chans', 'Det går inte att avgöra – det är bara tur'],
          l: ['Summorna är inte lika sannolika. Räkna hur många av de 36 utfallen som ger varje summa.', 'Antal utfall: 2→1, 3→2, 4→3, 5→4, 6→5, 7→6, 8→5, 9→4, 10→3, 11→2, 12→1. Addera för varje person.'],
          s: [nn[0] + ' (' + upps(s1) + '): ' + c1 + ' utfall, P = ' + brf(c1, 36) + '.', nn[1] + ' (' + upps(s2) + '): ' + c2 + ' utfall, P = ' + brf(c2, 36) + '.', 'Att någon har fler summor betyder inte automatiskt större chans – det är antalet utfall som räknas.', 'Svar: ' + ratt + '.']
        });
      } },
      // A2: kodlås – antal koder och tid
      { niva: 3, gen: function (r) {
        var n = r.namn(), h = r.chance(0.6) ? 3 : 4, t, svar, enh, omr, kod = upph(10, h);
        if (h === 3) { t = r.pick([3, 6, 9, 12, 15]); svar = kod * t / 60; enh = 'minuter'; omr = '60 s = 1 min'; }
        else { t = r.pick([9, 18, 27, 36]); svar = kod * t / 3600; enh = 'timmar'; omr = '3 600 s = 1 h'; }
        var sak = r.pick(['ett verktygsskåp', 'en cykel', 'ett skåp i omklädningsrummet', 'en släpvagn']);
        var sek = kod * t;
        return H.tal({
          f: 'Ett kodlås på ' + sak + ' har ' + ord(h) + ' hjul med siffrorna 0–9. ' + n + ' har glömt koden och prövar alla koder i tur och ordning. Varje försök tar ' + t + ' sekunder. Hur lång tid tar det <b>högst</b> att hitta rätt kod? Svara i ' + enh + '.',
          svar: svar, tol: H.EXAKT, enhet: enh, calc: true,
          l: ['Räkna först antalet koder med multiplikationsprincipen. "Högst" betyder att rätt kod är den sista som prövas.', 'Antal koder = ' + Array(h + 1).join('10 · ').slice(0, -3) + ' = ' + fmt(kod) + '. Multiplicera med ' + t + ' s och gör om: ' + omr + '.'],
          s: ['Varje hjul har 10 siffror: ' + Array(h + 1).join('10 · ').slice(0, -3) + ' = ' + fmt(kod) + ' koder (från ' + Array(h + 1).join('0') + ' till ' + Array(h + 1).join('9') + ').', 'I värsta fall prövas alla: ' + fmt(kod) + ' · ' + t + ' s = ' + fmt(sek) + ' s.', fmt(sek) + ' s / ' + (h === 3 ? '60' : '3 600') + ' = ' + fmt(svar) + ' ' + enh, 'Svar: ' + fmt(svar) + ' ' + enh],
          fel: [{ varde: sek, text: 'Det är tiden i sekunder. Gör om till ' + enh + '.' },
            { varde: 10 * h * t / (h === 3 ? 60 : 3600), text: 'Du har räknat 10 · ' + h + ' koder. Det ska vara 10 · 10 · … (multiplikationsprincipen), alltså ' + fmt(kod) + ' koder.' },
            { varde: svar / 2, text: 'Det är tiden i genomsnitt (halva koderna). Frågan gäller längsta tiden, när alla koder måste prövas.' }]
        });
      } },
      // A3: två olika tärningar
      { niva: 3, gen: function (r) {
        var m = r.pick([4, 8, 10]), n = r.namn(), typ = r.int(0, 2), s, fn, txt, K;
        var tot = m * 6;
        if (typ === 0) { s = r.int(4, m + 4); txt = 'exakt ' + s; fn = function (x, y) { return x + y === s; }; }
        else if (typ === 1) { s = r.int(5, m + 4); txt = 'minst ' + s; fn = function (x, y) { return x + y >= s; }; }
        else { s = r.int(4, m + 3); txt = 'högst ' + s; fn = function (x, y) { return x + y <= s; }; }
        var c = antal(fn, m, 6);
        K = tot - c;
        var lis = par(fn, m, 6);
        var fel = [{ a: c, b: 36, text: 'Du har räknat med 36 utfall som för två vanliga tärningar. Här har den ena tärningen ' + m + ' sidor, så det finns ' + m + ' · 6 = ' + tot + ' utfall.' }];
        if (K > 0) fel.push({ a: K, b: tot, text: 'Du har räknat motsatsen. Summan ska vara ' + txt + '.' });
        return H.sann({
          f: 'I ett rollspel kastar ' + n + ' en tärning med ' + m + ' sidor (talen 1–' + m + ') och en vanlig sexsidig tärning. Alla sidor är lika sannolika. Vad är sannolikheten att summan blir <b>' + txt + '</b>?',
          a: c, b: tot, calc: true,
          l: ['Gör en tabell med ' + m + ' rader och 6 kolumner. Hur många rutor blir det?', 'Det finns ' + m + ' · 6 = ' + tot + ' utfall. Skriv summan i varje ruta och räkna de rutor där summan är ' + txt + '.'],
          s: ['Utfallsrummet: ' + m + ' · 6 = ' + tot + ' lika sannolika utfall (första talet kommer från tärningen med ' + m + ' sidor).', 'Gynnsamma: ' + lista(lis) + ' – ' + c + ' st.', 'P = ' + brf(c, tot), 'Svar: ' + tre(c, tot)],
          fel: fel
        });
      } },
      // A4: okänd storhet – hur många alternativ behövs?
      { niva: 3, gen: function (r) {
        var a = r.int(3, 8), N = r.int(3 * a + 1, 12 * a), svar = Math.ceil(N / a);
        var ctx = r.pick([
          ['En frisörsalong erbjuder ' + a + ' olika klippningar. Salongen vill att kunderna ska kunna välja mellan minst ' + N + ' olika kombinationer av klippning och hårfärg.', 'Hur många hårfärger måste salongen erbjuda som minst?', 'hårfärger'],
          ['En restaurang har ' + a + ' varmrätter. Restaurangen vill kunna erbjuda minst ' + N + ' olika kombinationer av varmrätt och efterrätt.', 'Hur många efterrätter behövs som minst?', 'efterrätter'],
          ['En bilhandlare säljer en modell med ' + a + ' olika motorer. Handlaren vill kunna erbjuda minst ' + N + ' olika varianter av motor och färg.', 'Hur många färger behövs som minst?', 'färger'],
          ['En butik säljer t-tröjor i ' + a + ' olika modeller. Butiken vill kunna erbjuda minst ' + N + ' olika kombinationer av modell och tryck.', 'Hur många olika tryck behövs som minst?', 'tryck']
        ]);
        var fel = [];
        if (N % a !== 0) fel.push({ varde: Math.floor(N / a), text: 'Med ' + Math.floor(N / a) + ' ' + ctx[2] + ' blir det bara ' + a + ' · ' + Math.floor(N / a) + ' = ' + (a * Math.floor(N / a)) + ' kombinationer. Det räcker inte – avrunda uppåt.' });
        fel.push({ varde: N - a, text: 'Du har subtraherat. Antal kombinationer = ' + a + ' · antal ' + ctx[2] + ', så du ska dela.' });
        return H.tal({
          f: ctx[0] + ' ' + ctx[1], svar: svar, tol: H.EXAKT, calc: true,
          l: ['Antal kombinationer = ' + a + ' · x, där x är antalet ' + ctx[2] + '. Produkten ska vara minst ' + N + '.', 'Räkna ' + N + ' / ' + a + '. Blir det inte ett heltal måste du avrunda uppåt.'],
          s: ['Kombinationer: ' + a + ' · x ≥ ' + N + '.', N + ' / ' + a + (N % a === 0 ? ' = ' : ' ≈ ') + fmt(N / a, 2) + '.', 'Kontroll: ' + a + ' · ' + svar + ' = ' + (a * svar) + ' ≥ ' + N + (svar > 1 ? ', men ' + a + ' · ' + (svar - 1) + ' = ' + (a * (svar - 1)) + ' < ' + N : '') + '.', 'Svar: ' + svar + ' ' + ctx[2]],
          fel: fel
        });
      } },
      // A5: produkten av två tärningar
      { niva: 3, gen: function (r) {
        var typ = r.int(0, 3), n = r.namn(), fn, txt, fel = [], k;
        if (typ === 0) { txt = 'ett jämnt tal'; fn = function (x, y) { return (x * y) % 2 === 0; }; }
        else if (typ === 1) { txt = 'ett udda tal'; fn = function (x, y) { return (x * y) % 2 === 1; }; }
        else if (typ === 2) { txt = 'delbar med 3'; fn = function (x, y) { return (x * y) % 3 === 0; }; }
        else { k = r.pick([10, 12, 15, 18, 20]); txt = 'större än ' + k; fn = function (x, y) { return x * y > k; }; }
        var c = antal(fn), lis = par(fn);
        if (typ <= 1) fel.push({ a: 1, b: 2, text: 'Jämna och udda produkter är inte lika vanliga. Produkten blir udda bara om båda talen är udda.' });
        if (typ === 2) fel.push({ a: 1, b: 3, text: 'Produkten är delbar med 3 om minst en av tärningarna visar 3 eller 6. Räkna i tabellen.' });
        fel.push({ a: 36 - c, b: 36, text: 'Du har räknat motsatsen.' });
        var tips = typ <= 1 ? 'Produkten är udda bara när båda talen är udda: 3 · 3 = 9 utfall.' : typ === 2 ? 'Produkten är INTE delbar med 3 när ingen tärning visar 3 eller 6: 4 · 4 = 16 utfall.' : 'Skriv upp produkterna i en 6 · 6-tabell och räkna rutorna där produkten är större än ' + k + '.';
        var steg = typ === 0 ? 'Udda produkt: 3 · 3 = 9 utfall. Jämn produkt: 36 − 9 = 27 utfall.' : typ === 1 ? 'Udda · udda = udda. Udda tal: 1, 3, 5. Antal: 3 · 3 = 9 utfall.' : typ === 2 ? 'Inte delbar med 3: båda tärningarna visar 1, 2, 4 eller 5, alltså 4 · 4 = 16. Delbar: 36 − 16 = 20 utfall.' : 'Gynnsamma: ' + lis.join(', ') + ' – ' + c + ' st.';
        return H.sann({
          f: 'I ett spel kastar ' + n + ' två vanliga sexsidiga tärningar och <b>multiplicerar</b> talen. Vad är sannolikheten att produkten blir <b>' + txt + '</b>?',
          a: c, b: 36, calc: true,
          l: ['Använd en 6 · 6-tabell med produkterna, eller räkna motsatsen och använd komplement.', tips],
          s: ['Det finns 36 lika sannolika utfall.', steg, 'P = ' + brf(c, 36), 'Svar: ' + tre(c, 36)],
          fel: fel
        });
      } }
    ];

    /* ====================== 5. OBEROENDE ====================== */
    function forsok(r, typ) {
      if (typ === 0) { var ev = r.pick(TARN); return { intro: 'kastar en vanlig sexsidig tärning', ev: 'tärningen visar ' + ev[0], a: ev[1].length, b: 6 }; }
      if (typ === 1) { var s = r.pick(['krona', 'klave']); return { intro: 'singlar slant', ev: 'myntet visar ' + s, a: 1, b: 2 }; }
      if (typ === 2) {
        var n = r.int(4, 10), k = r.int(1, n - 1), c = r.pick(NFARG);
        return { intro: 'snurrar ett lyckohjul med ' + n + ' lika stora fält (' + (k === 1 ? 'ett av dem är ' + c[0] : k + ' av dem är ' + c[1]) + ')', ev: 'hjulet stannar på ett ' + c[0] + ' fält', a: k, b: n };
      }
      var kort = r.pick([['kortet är hjärter', 13], ['kortet är ett ess', 4], ['kortet är rött', 26], ['kortet är en kung', 4], ['kortet är klätt (knekt, dam eller kung)', 12]]);
      return { intro: 'drar ett kort ur en vanlig kortlek med 52 kort', ev: kort[0], a: kort[1], b: 52 };
    }

    M.oberoende = [
      // E1: två olika slumpförsök – multiplicera
      { niva: 1, gen: function (r) {
        var t = r.shuffle([0, 1, 2, 3]), f1 = forsok(r, t[0]), f2 = forsok(r, t[1]), n = r.namn();
        var a = f1.a * f2.a, b = f1.b * f2.b, v1 = f1.a / f1.b, v2 = f2.a / f2.b;
        var fel = [{ a: f1.a, b: f1.b, text: 'Det är bara sannolikheten för det första. Båda sakerna ska hända.' }];
        if (v1 + v2 <= 1) fel.push({ p: v1 + v2, text: 'Du har adderat. När båda händelserna ska inträffa multiplicerar du sannolikheterna.' });
        return H.sann({
          f: n + ' ' + f1.intro + ' och ' + f2.intro + '. Vad är sannolikheten att <b>' + f1.ev + '</b> och att <b>' + f2.ev + '</b>?',
          a: a, b: b,
          l: ['Försöken påverkar inte varandra. De är oberoende. Då gäller P(A och B) = P(A) · P(B).', 'P(' + f1.ev + ') = ' + brf(f1.a, f1.b) + ' och P(' + f2.ev + ') = ' + brf(f2.a, f2.b) + '. Multiplicera.'],
          s: ['P(' + f1.ev + ') = ' + brf(f1.a, f1.b), 'P(' + f2.ev + ') = ' + brf(f2.a, f2.b), 'Oberoende händelser: ' + br(f1.a, f1.b) + ' · ' + br(f2.a, f2.b) + ' = ' + br(a, b), 'Svar: ' + tre(a, b)],
          fel: fel
        });
      } },
      // E2: med återläggning
      { niva: 1, gen: function (r) {
        var c = r.shuffle(H.FARGER).slice(0, 2), R = r.int(2, 7), B = r.int(2, 7), N = R + B, n = r.namn();
        var vilken = r.int(0, 2), a, b = N * N, txt, steg;
        if (vilken === 0) { a = R * R; txt = 'båda kulorna är ' + c[0][1]; steg = bro(R, N) + ' · ' + bro(R, N); }
        else if (vilken === 1) { a = B * B; txt = 'båda kulorna är ' + c[1][1]; steg = bro(B, N) + ' · ' + bro(B, N); }
        else { a = R * B; txt = 'den första kulan är ' + c[0][0] + ' och den andra är ' + c[1][0]; steg = bro(R, N) + ' · ' + bro(B, N); }
        var X = vilken === 1 ? B : R;
        var fel = [{ a: X, b: N, text: 'Det är sannolikheten för en dragning. Det är två dragningar, så multiplicera.' }];
        if (vilken < 2) fel.push({ a: X * (X - 1), b: N * (N - 1), text: 'Du har räknat som om kulan inte läggs tillbaka. Här läggs den tillbaka, så sannolikheten är densamma i båda dragningarna.' });
        return H.sann({
          f: 'I en påse finns ' + R + ' ' + c[0][1] + ' och ' + B + ' ' + c[1][1] + ' kulor. ' + n + ' drar en kula, tittar på färgen och <b>lägger tillbaka</b> den. Sedan drar ' + n + ' en kula till. Vad är sannolikheten att <b>' + txt + '</b>?',
          a: a, b: b,
          l: ['Kulan läggs tillbaka. Då är dragningarna oberoende och sannolikheten är densamma båda gångerna.', 'Det finns ' + N + ' kulor varje gång. Multiplicera sannolikheterna för de två dragningarna.'],
          s: ['Påsen har ' + N + ' kulor vid båda dragningarna.', 'P = ' + steg + ' = ' + brf(a, b), 'Svar: ' + tre(a, b)],
          fel: fel
        });
      } },
      // E3: procent – båda händelserna
      { niva: 1, gen: function (r) {
        var C = par2(r), p = tvaP(r, C.lo, C.hi), pA = p[0], pB = p[1], v = rd(pA * pB);
        var fel = [{ p: pA, text: 'Det är bara sannolikheten för den första händelsen. Båda ska inträffa.' }];
        if (pA + pB <= 1) fel.push({ p: rd(pA + pB), text: 'Du har adderat. Att båda inträffar är mindre sannolikt än var för sig – multiplicera.' });
        return H.sann({
          f: C.intro + ' Sannolikheten att ' + C.A + ' är ' + pc(pA) + '. Sannolikheten att ' + C.B + ' är ' + pc(pB) + '. Vad är sannolikheten att <b>' + C.bada + '</b>?',
          p: v,
          l: ['Händelserna är oberoende. Multiplicera sannolikheterna. Gör om procent till decimaltal först.', pc(pA) + ' = ' + d(pA) + ' och ' + pc(pB) + ' = ' + d(pB) + '. Räkna ' + d(pA) + ' · ' + d(pB) + '.'],
          s: [pc(pA) + ' = ' + d(pA) + ', ' + pc(pB) + ' = ' + d(pB), 'P(båda) = ' + d(pA) + ' · ' + d(pB) + ' = ' + d(v), 'Rimligt: båda tillsammans är mindre sannolikt än var och en för sig.', 'Svar: ' + treD(v)],
          fel: fel
        });
      } },
      // E4: oberoende eller beroende?
      { niva: 1, gen: function (r) {
        var nm = r.namn();
        var SC = [
          ['Du kastar en tärning två gånger. A = sexa på första kastet. B = sexa på andra kastet.', true, 'Tärningen minns inte vad den visade förra gången.'],
          ['Du drar två kort ur en kortlek och lägger inte tillbaka det första. A = första kortet är ett ess. B = andra kortet är ett ess.', false, 'Om första kortet är ett ess finns bara 3 ess kvar bland 51 kort.'],
          ['Du drar en kula ur en påse, lägger tillbaka den och drar igen. A = första kulan är röd. B = andra kulan är röd.', true, 'Kulan läggs tillbaka, så påsen är likadan vid andra dragningen.'],
          ['Två elever lottas till två uppdrag, en i taget. Samma elev kan inte väljas två gånger. A = ' + nm + ' väljs först. B = ' + nm + ' väljs som nummer två.', false, 'Om ' + nm + ' redan har valts kan ' + nm + ' inte väljas igen. Då blir P(B) = 0.'],
          ['Två personer i olika städer singlar varsitt mynt. A = första myntet visar krona. B = andra myntet visar krona.', true, 'Mynten påverkar inte varandra.'],
          ['En elektriker tar två säkringar ur en låda och lägger inte tillbaka någon. A = första säkringen är trasig. B = andra säkringen är trasig.', false, 'Om den första är trasig finns det en trasig säkring mindre kvar i lådan.'],
          ['A = det regnar i Göteborg i dag. B = det regnar i Göteborg i morgon.', false, 'Vädret en dag påverkar ofta vädret nästa dag. Regn kommer ofta flera dagar i rad.'],
          ['Du snurrar ett lyckohjul två gånger. A = hjulet stannar på rött första gången. B = hjulet stannar på rött andra gången.', true, 'Hjulet ser likadant ut varje gång. Första snurret påverkar inte det andra.'],
          ['A = en person röker. B = samma person får lungcancer.', false, 'Rökning ökar risken för lungcancer, så P(B) ändras om A har inträffat.']
        ];
        var sc = r.pick(SC);
        var OB = 'Oberoende – A påverkar inte sannolikheten för B', BE = 'Beroende – om A har hänt ändras sannolikheten för B';
        return H.val(r, {
          f: 'Är händelserna A och B oberoende eller beroende?<br>' + sc[0],
          ratt: sc[1] ? OB : BE,
          fel: [sc[1] ? BE : OB, 'Beroende – allt som händer efter varandra är beroende', 'Oberoende – det är ju slumpen som avgör'],
          extra: ['Det går inte att säga något om det'],
          l: ['Fråga dig: ändras sannolikheten för B om du vet att A har hänt?', 'Tänk på om något tas bort (utan återläggning) eller om situationen är likadan andra gången.'],
          s: [sc[2], sc[1] ? 'Sannolikheten för B är densamma oavsett A. Händelserna är oberoende.' : 'Sannolikheten för B ändras när A har hänt. Händelserna är beroende.', 'Svar: ' + (sc[1] ? 'oberoende' : 'beroende') + '.']
        });
      } },
      // E5: spelarens misstag
      { niva: 1, gen: function (r) {
        var n = r.namn(), typ = r.int(0, 2), m = r.int(3, 7), a, b, f, fel;
        if (typ === 0) {
          a = 1; b = 2;
          f = n + ' har singlat slant ' + m + ' gånger och fått krona varje gång. Vad är sannolikheten att det blir <b>krona</b> nästa gång?';
          fel = [{ a: 1, b: upph(2, m + 1), text: 'Det är sannolikheten att få krona ' + (m + 1) + ' gånger i rad, räknat innan första kastet. Nu har de första kasten redan hänt. Myntet minns inget.' }];
        } else if (typ === 1) {
          a = 1; b = 6;
          f = n + ' har kastat en vanlig tärning ' + m + ' gånger utan att få någon sexa. Vad är sannolikheten att nästa kast blir en <b>sexa</b>?';
          fel = [{ a: Math.min(m + 1, 5), b: 6, text: 'Chansen ökar inte för att det var länge sedan. Tärningen minns inte de tidigare kasten.' }];
        } else {
          var f2 = r.int(5, 10);
          a = 1; b = f2;
          f = 'Ett lyckohjul har ' + f2 + ' lika stora fält och ett av dem ger vinst. ' + n + ' har snurrat ' + m + ' gånger utan vinst. Vad är sannolikheten att det blir <b>vinst</b> nästa snurr?';
          fel = [{ a: 1, b: f2 - m > 1 ? f2 - m : 2, text: 'Hjulet ändras inte. Varje snurr är oberoende av de tidigare, så chansen är densamma som vanligt.' }];
        }
        return H.sann({
          f: f, a: a, b: b,
          l: ['Är kasten/snurren oberoende? Påverkar det som har hänt nästa försök?', 'Nästa försök är som ett helt nytt försök. Vad är sannolikheten för ett enda försök?'],
          s: ['Varje försök är oberoende av de tidigare.', 'Det som har hänt ändrar inte sannolikheten. Att tro det kallas "spelarens misstag".', 'Svar: ' + tre(a, b)],
          fel: fel
        });
      } },
      // E6: samma sak flera gånger i rad
      { niva: 1, gen: function (r) {
        var n = r.namn(), typ = r.int(0, 2), a, b, k, txt, ggr;
        if (typ === 0) { k = r.int(2, 4); a = 1; b = 2; txt = 'singlar slant ' + k + ' gånger. Vad är sannolikheten att det blir <b>krona alla ' + k + ' gångerna</b>?'; }
        else if (typ === 1) { k = r.int(2, 3); var ev = r.pick(TARN); a = ev[1].length; b = 6; txt = 'kastar en vanlig tärning ' + k + ' gånger. Vad är sannolikheten att tärningen visar <b>' + ev[0] + ' varje gång</b>?'; }
        else { k = r.int(2, 3); b = r.pick([4, 5, 8, 10]); a = 1; txt = 'snurrar ett lyckohjul med ' + b + ' lika stora fält ' + k + ' gånger. Ett av fälten är vinst. Vad är sannolikheten att det blir <b>vinst alla ' + k + ' gångerna</b>?'; }
        var gd = H.sgd(a, b); a /= gd; b /= gd;
        var A = upph(a, k), B = upph(b, k);
        ggr = Array(k + 1).join(br(a, b) + ' · ').slice(0, -3);
        var fel = [{ a: a, b: b, text: 'Det är sannolikheten för ett enda försök. Det ska hända ' + k + ' gånger i rad – multiplicera.' }];
        if (k * a <= b) fel.push({ a: k * a, b: b, text: 'Du har adderat. Det blir mindre och mindre troligt för varje gång, så du ska multiplicera.' });
        return H.sann({
          f: n + ' ' + txt, a: A, b: B,
          l: ['Försöken är oberoende. Multiplicera sannolikheten för varje försök.', 'P för ett försök är ' + br(a, b) + '. Räkna ' + ggr + '.'],
          s: ['Ett försök: P = ' + br(a, b) + '.', k + ' försök i rad, oberoende: ' + ggr + ' = ' + brf(A, B), 'Svar: ' + tre(A, B)],
          fel: fel
        });
      } },

      // C1: exakt en av två (två grenar)
      { niva: 2, gen: function (r) {
        var C = par2(r), p = tvaP(r, C.lo, C.hi), pA = p[0], pB = p[1];
        var g1 = rd(pA * (1 - pB)), g2 = rd((1 - pA) * pB), v = rd(g1 + g2);
        return H.sann({
          f: C.intro + ' Sannolikheten att ' + C.A + ' är ' + pc(pA) + '. Sannolikheten att ' + C.B + ' är ' + pc(pB) + '. Vad är sannolikheten att <b>' + C.exakt + '</b>?',
          p: v, calc: true,
          l: ['Rita ett träddiagram. "Exakt en" kan hända på två sätt: bara den första, eller bara den andra. Addera de två grenarna.', 'Gren 1: ' + d(pA) + ' · ' + d(1 - pB) + '. Gren 2: ' + d(1 - pA) + ' · ' + d(pB) + '.'],
          s: ['Komplement: P(inte A) = 1 − ' + d(pA) + ' = ' + d(1 - pA) + ', P(inte B) = 1 − ' + d(pB) + ' = ' + d(1 - pB) + '.', 'Bara A: ' + d(pA) + ' · ' + d(1 - pB) + ' = ' + d(g1), 'Bara B: ' + d(1 - pA) + ' · ' + d(pB) + ' = ' + d(g2), 'Addera grenarna: ' + d(g1) + ' + ' + d(g2) + ' = ' + d(v), 'Svar: ' + treD(v)],
          fel: [{ p: g1, text: 'Du har bara räknat en gren. "Exakt en" kan också vara att bara den andra händelsen inträffar. Addera båda grenarna.' },
            { p: rd(pA * pB), text: 'Det är sannolikheten att båda inträffar. "Exakt en" betyder att den ena inträffar men inte den andra.' },
            { p: g2, text: 'Du har bara räknat en gren. Addera grenen där bara den första händelsen inträffar.' }]
        });
      } },
      // C2: med återläggning – en av varje färg
      { niva: 2, gen: function (r) {
        var c = r.shuffle(H.FARGER).slice(0, 2), R = r.int(2, 7), B = r.int(2, 7), N = R + B, n = r.namn();
        var ctx = r.pick([
          ['I en påse finns ' + R + ' ' + c[0][1] + ' och ' + B + ' ' + c[1][1] + ' kulor. ' + n + ' drar en kula, tittar och <b>lägger tillbaka</b> den. Sedan drar ' + n + ' en kula till.', 'en ' + c[0][0] + ' och en ' + c[1][0] + ' kula (i vilken ordning som helst)', c[0][0], c[1][0]],
          ['En lärare har ' + R + ' lappar med "fotboll" och ' + B + ' lappar med "innebandy" i en mössa. Läraren drar en lapp, läser den och <b>lägger tillbaka</b> den. Sedan dras en lapp till.', 'en fotbollslapp och en innebandylapp (i vilken ordning som helst)', 'fotboll', 'innebandy']
        ]);
        var g = R * B, a = 2 * g, b = N * N;
        return H.sann({
          f: ctx[0] + ' Vad är sannolikheten att det blir <b>' + ctx[1] + '</b>?',
          a: a, b: b, calc: true,
          l: ['Rita ett träddiagram med två steg. "En av varje" kan komma i två ordningar.', 'Gren 1: ' + ctx[2] + ' sedan ' + ctx[3] + ' = ' + bro(R, N) + ' · ' + bro(B, N) + '. Gren 2: ' + ctx[3] + ' sedan ' + ctx[2] + ' = ' + bro(B, N) + ' · ' + bro(R, N) + '. Addera.'],
          s: ['Med återläggning: samma sannolikheter i båda stegen.', 'Först ' + ctx[2] + ', sedan ' + ctx[3] + ': ' + bro(R, N) + ' · ' + bro(B, N) + ' = ' + bro(g, b), 'Först ' + ctx[3] + ', sedan ' + ctx[2] + ': ' + bro(B, N) + ' · ' + bro(R, N) + ' = ' + bro(g, b), 'Summa: ' + brf(a, b), 'Svar: ' + tre(a, b)],
          fel: [{ a: g, b: b, text: 'Du har bara räknat en ordning. Det kan också komma i omvänd ordning – addera båda grenarna.' },
            { a: a, b: N * (N - 1), text: 'Du har räknat som om lappen/kulan inte läggs tillbaka. Här läggs den tillbaka, så nämnaren är ' + N + ' båda gångerna.' }]
        });
      } },
      // C3: ingen av två (komplement · komplement)
      { niva: 2, gen: function (r) {
        var C = par2(r), p = tvaP(r, C.lo, C.hi), pA = p[0], pB = p[1], v = rd((1 - pA) * (1 - pB));
        var fel = [{ p: rd(pA * pB), text: 'Det är sannolikheten att båda inträffar. Här ska ingen av dem inträffa – använd 1 − P för varje.' },
          { p: rd(1 - pA * pB), text: 'Det är sannolikheten att inte båda inträffar. "Ingen" betyder att varken den ena eller den andra inträffar.' }];
        if (1 - pA - pB > 0) fel.push({ p: rd(1 - pA - pB), text: 'Du har subtraherat båda från 1. Räkna i stället P(inte A) · P(inte B).' });
        return H.sann({
          f: C.intro + ' Sannolikheten att ' + C.A + ' är ' + pc(pA) + '. Sannolikheten att ' + C.B + ' är ' + pc(pB) + '. Vad är sannolikheten att <b>' + C.ingen + '</b>?',
          p: v, calc: true,
          l: ['Räkna först komplementen: P(inte A) = 1 − P(A). Multiplicera sedan, eftersom händelserna är oberoende.', 'P(inte A) = 1 − ' + d(pA) + ' och P(inte B) = 1 − ' + d(pB) + '.'],
          s: ['P(inte A) = 1 − ' + d(pA) + ' = ' + d(1 - pA), 'P(inte B) = 1 − ' + d(pB) + ' = ' + d(1 - pB), 'P(ingen) = ' + d(1 - pA) + ' · ' + d(1 - pB) + ' = ' + d(v), 'Svar: ' + treD(v)],
          fel: fel
        });
      } },
      // C4: tre gånger i rad med procent
      { niva: 2, gen: function (r) {
        var n = r.namn(), alla = r.chance(0.6), p = alla ? r.pick([0.6, 0.7, 0.8, 0.9, 0.95]) : r.pick([0.6, 0.7, 0.8, 0.9]), ctx;
        ctx = r.pick([
          [n + ' spelar basket och sätter ett straffkast med sannolikheten ' + pc(p) + '. ' + n + ' skjuter tre straffkast. Kasten är oberoende.', 'alla tre straffkasten sitter', 'inget av straffkasten sitter', 'sitter', 'missar'],
          ['Ett frö gror med sannolikheten ' + pc(p) + '. ' + n + ' sår tre frön. Fröna gror oberoende av varandra.', 'alla tre fröna gror', 'inget av fröna gror', 'gror', 'gror inte'],
          [n + ' tar bussen till skolan. Bussen är i tid med sannolikheten ' + pc(p) + ' varje dag, oberoende av andra dagar. Titta på tre dagar.', 'bussen är i tid alla tre dagarna', 'bussen är sen alla tre dagarna', 'i tid', 'sen'],
          ['En maskin i ett bageri startar utan problem med sannolikheten ' + pc(p) + ' varje morgon, oberoende av andra dagar. Titta på tre morgnar.', 'maskinen startar utan problem alla tre morgnarna', 'maskinen krånglar alla tre morgnarna', 'utan problem', 'krånglar']
        ]);
        var q = alla ? p : rd(1 - p), v = rd(q * q * q);
        var fel = [{ p: q, text: 'Det är sannolikheten för en gång. Det ska hända tre gånger – multiplicera tre gånger.' },
          { p: rd(q * q), text: 'Du har bara multiplicerat två gånger. Det är tre försök: ' + d(q) + ' · ' + d(q) + ' · ' + d(q) + '.' }];
        if (!alla) fel.push({ p: rd(1 - p * p * p), text: 'Det är sannolikheten att inte alla tre lyckas. Här ska det misslyckas alla tre gångerna.' });
        return H.sann({
          f: ctx[0] + ' Vad är sannolikheten att <b>' + (alla ? ctx[1] : ctx[2]) + '</b>?',
          p: v, calc: true,
          l: [alla ? 'Oberoende försök: multiplicera sannolikheten för varje gång.' : 'Räkna först sannolikheten att det misslyckas en gång (komplement). Multiplicera sedan tre gånger.', alla ? 'Räkna ' + d(p) + ' · ' + d(p) + ' · ' + d(p) + '.' : 'P(' + ctx[4] + ' en gång) = 1 − ' + d(p) + ' = ' + d(q) + '. Räkna ' + d(q) + ' · ' + d(q) + ' · ' + d(q) + '.'],
          s: [alla ? 'P(' + ctx[3] + ' en gång) = ' + d(p) : 'P(' + ctx[4] + ' en gång) = 1 − ' + d(p) + ' = ' + d(q), 'Tre oberoende gånger: ' + d(q) + ' · ' + d(q) + ' · ' + d(q) + ' = ' + d(v, 6), 'Svar: ' + treD(v)],
          fel: fel
        });
      } },
      // C5: lyckohjul två gånger – samma färg
      { niva: 2, gen: function (r) {
        var cols = r.shuffle(NFARG).slice(0, r.chance(0.5) ? 2 : 3), n = r.namn(), N = 0, ks = [];
        cols.forEach(function () { var k = r.int(1, 4); ks.push(k); N += k; });
        var a = 0; ks.forEach(function (k) { a += k * k; });
        var b = N * N;
        var besk = cols.map(function (c, i) { return ks[i] + ' ' + (ks[i] === 1 ? c[0] : c[1]); });
        var grenar = cols.map(function (c, i) { return bro(ks[i], N) + ' · ' + bro(ks[i], N); });
        var fel = [{ a: ks[0] * ks[0], b: b, text: 'Du har bara räknat en färg (två ' + cols[0][1] + '). Samma färg kan vara vilken som helst av färgerna – addera alla grenarna.' }];
        if (a * cols.length !== N * N) fel.push({ a: 1, b: cols.length, text: 'Färgerna har olika många fält, så de är inte lika sannolika. Räkna gren för gren.' });
        return H.sann({
          f: 'Ett lyckohjul har ' + N + ' lika stora fält: ' + ellerLista(besk).replace(' eller ', ' och ') + '. ' + n + ' snurrar hjulet två gånger. Vad är sannolikheten att hjulet stannar på <b>samma färg båda gångerna</b>?',
          a: a, b: b, calc: true,
          l: ['Snurren är oberoende. Rita ett träddiagram. Samma färg kan hända på ' + cols.length + ' sätt – en gren per färg.', 'Räkna ' + grenar.join(' + ') + '.'],
          s: cols.map(function (c, i) { return 'Två ' + c[1] + ': ' + bro(ks[i], N) + ' · ' + bro(ks[i], N) + ' = ' + bro(ks[i] * ks[i], b); })
            .concat(['Addera grenarna: ' + bro(a, b) + (br(a, b) !== bro(a, b) ? ' = ' + br(a, b) : ''), 'Svar: ' + tre(a, b)]),
          fel: fel
        });
      } },
      // C6: välj rätt uträkning
      { niva: 2, gen: function (r) {
        var C = par2(r), p = tvaP(r, C.lo, C.hi), A = d(p[0]), B = d(p[1]);
        var X = {
          bada: A + ' · ' + B,
          exakt: A + ' · (1 − ' + B + ') + (1 − ' + A + ') · ' + B,
          ingen: '(1 − ' + A + ') · (1 − ' + B + ')',
          minst: '1 − (1 − ' + A + ') · (1 − ' + B + ')'
        };
        var typ = r.pick(['bada', 'exakt', 'ingen', 'minst']);
        var andra = ['bada', 'exakt', 'ingen', 'minst'].filter(function (t) { return t !== typ; }).map(function (t) { return X[t]; });
        var falska = [A + ' + ' + B, A + ' · (1 − ' + B + ')', '1 − ' + A + ' · ' + B];
        var forkl = { bada: 'Båda ska inträffa: multiplicera P(A) · P(B).', exakt: 'Exakt en: två grenar, "A men inte B" och "B men inte A". Addera dem.', ingen: 'Ingen: multiplicera komplementen P(inte A) · P(inte B).', minst: 'Minst en: 1 − P(ingen) = 1 − P(inte A) · P(inte B).' };
        return H.val(r, {
          f: C.intro + ' Sannolikheten att ' + C.A + ' är ' + pc(p[0]) + '. Sannolikheten att ' + C.B + ' är ' + pc(p[1]) + '. Vilken uträkning ger sannolikheten att <b>' + C[typ] + '</b>?',
          ratt: X[typ],
          fel: r.shuffle([andra[0], andra[1], andra[2], falska[0], falska[1], falska[2]]),
          l: ['Rita ett träddiagram med fyra grenar: båda, bara A, bara B, ingen. Vilka grenar passar frågan?', 'P(inte A) = 1 − ' + A + ' och P(inte B) = 1 − ' + B + '. Multiplicera längs en gren och addera grenar.'],
          s: [forkl[typ], 'Uträkning: ' + X[typ], 'Svar: ' + X[typ]]
        });
      } },

      // A1: minst en av n (komplement)
      { niva: 3, gen: function (r) {
        var nm = r.namn();
        if (r.chance(0.25)) {
          var k = r.int(2, 4), A = upph(5, k), B = upph(6, k);
          var fel = [{ a: k, b: 6, text: 'Du har adderat 1/6 ' + k + ' gånger. Då räknas fall med flera sexor flera gånger. Använd komplement: 1 − (5/6)' + upp(k) + '.' },
            { a: A, b: B, text: 'Det är sannolikheten att inte få någon sexa. Svaret är 1 minus det.' }];
          return H.sann({
            f: nm + ' kastar en vanlig tärning ' + k + ' gånger. Vad är sannolikheten att få <b>minst en sexa</b>?',
            a: B - A, b: B, calc: true,
            l: ['"Minst en" = 1 − P(ingen). Räkna först sannolikheten att inte få någon sexa.', 'P(ingen sexa på ett kast) = 5/6. På ' + k + ' kast: (5/6)' + upp(k) + ' = ' + A + '/' + B + '.'],
            s: ['P(ingen sexa på ett kast) = 5/6', 'P(ingen sexa på ' + k + ' kast) = (5/6)' + upp(k) + ' = ' + A + '/' + B, 'P(minst en sexa) = 1 − ' + A + '/' + B + ' = ' + brf(B - A, B), 'Svar: ' + tre(B - A, B)],
            fel: fel
          });
        }
        var ctx = r.pick([
          function () { var p = r.pick([0.02, 0.03, 0.05, 0.1]), n = r.pick([6, 10, 12]); return { p: p, n: n, f: 'Varje ägg i en kartong är sprucket med sannolikheten ' + pc(p) + ', oberoende av de andra äggen. En kartong har ' + n + ' ägg. Vad är sannolikheten att <b>minst ett ägg</b> är sprucket?', x: 'ett ägg är helt', y: 'inget ägg är sprucket' }; },
          function () { var p = r.pick([0.1, 0.15, 0.2, 0.25, 0.3]), n = r.int(3, 5); return { p: p, n: n, f: 'I en klädbutik köper varje kund som provar en viss jacka den med sannolikheten ' + pc(p) + '. ' + cap(ord(n)) + ' kunder provar jackan och bestämmer sig oberoende av varandra. Vad är sannolikheten att <b>minst en kund</b> köper jackan?', x: 'en kund inte köper', y: 'ingen kund köper' }; },
          function () { var p = r.pick([0.6, 0.7, 0.8]), n = r.int(2, 4); return { p: p, n: n, f: 'Ett frö gror med sannolikheten ' + pc(p) + '. ' + nm + ' sår ' + n + ' frön i en kruka. Fröna gror oberoende av varandra. Vad är sannolikheten att <b>minst ett frö</b> gror?', x: 'ett frö inte gror', y: 'inget frö gror' }; },
          function () { var p = r.pick([0.05, 0.1, 0.15, 0.2]), n = r.int(2, 4); return { p: p, n: n, f: 'En armatur i en verkstad har ' + n + ' lysrör. Varje lysrör går sönder under ett år med sannolikheten ' + pc(p) + ', oberoende av de andra. Vad är sannolikheten att <b>minst ett lysrör</b> går sönder under året?', x: 'ett lysrör håller', y: 'inget lysrör går sönder' }; }
        ])();
        var q = rd(1 - ctx.p), qn = upph(q, ctx.n), v = rd(1 - qn);
        var fel = [{ p: rd(qn), text: 'Det är sannolikheten att ' + ctx.y + '. Svaret är 1 minus det.' }, { p: rd(upph(ctx.p, ctx.n)), text: 'Det är sannolikheten att det händer för alla. "Minst en" betyder en eller flera.' }];
        if (ctx.n * ctx.p < 1) fel.push({ p: rd(ctx.n * ctx.p), text: 'Du har räknat ' + ctx.n + ' · ' + d(ctx.p) + '. Då räknas vissa fall flera gånger. Använd komplement: 1 − P(ingen).' });
        return H.sann({
          f: ctx.f, p: v, calc: true,
          l: ['"Minst en" = 1 − P(ingen). Räkna först sannolikheten att ' + ctx.y + '.', 'P(' + ctx.x + ') = 1 − ' + d(ctx.p) + ' = ' + d(q) + '. P(' + ctx.y + ') = ' + q2(q, ctx.n) + '.'],
          s: ['P(' + ctx.x + ') = 1 − ' + d(ctx.p) + ' = ' + d(q), 'P(' + ctx.y + ') = ' + q2(q, ctx.n) + ap(qn), 'P(minst en) = 1 − ' + d(qn) + ap(v), 'Svar: ' + treD(v)],
          fel: fel
        });
      } },
      // A2: hur många försök behövs?
      { niva: 3, gen: function (r) {
        var nm = r.namn();
        var dev = r.pick([
          { p: 1 / 6, pt: '1/6', q: '5/6', t: 'kastar en vanlig tärning', h: 'minst en sexa', u: 'kast' },
          { p: 1 / 4, pt: '1/4', q: '3/4', t: 'snurrar ett lyckohjul där 1 av 4 lika stora fält ger vinst', h: 'minst en vinst', u: 'snurr' },
          { p: 0.2, pt: '0,2', q: '0,8', t: 'köper skraplotter. Varje lott vinner med sannolikheten 20 %', h: 'minst en vinstlott', u: 'lotter' },
          { p: 0.3, pt: '0,3', q: '0,7', t: 'skjuter trepoängare i basket. Varje skott sitter med sannolikheten 30 %', h: 'minst en träff', u: 'skott' },
          { p: 0.1, pt: '0,1', q: '0,9', t: 'ringer kunder för att sälja en tidning. Varje kund köper med sannolikheten 10 %', h: 'minst en kund som köper', u: 'samtal' }
        ]);
        var T = r.pick([0.5, 0.75, 0.9]);
        var n = 1, P = dev.p;
        while (P < T - 1e-12) { n++; P = 1 - upph(1 - dev.p, n); }
        var Pm = 1 - upph(1 - dev.p, n - 1);
        var naiv = Math.ceil(T / dev.p - 1e-9);
        var fel = [{ varde: n - 1, text: 'Med ' + (n - 1) + ' ' + dev.u + ' blir P(' + dev.h + ') = 1 − (' + dev.q + ')' + upp(n - 1) + apc(Pm) + '. Det räcker inte.' }];
        if (naiv !== n) fel.push({ varde: naiv, text: 'Du har nog räknat ' + dev.pt + ' + ' + dev.pt + ' + … Man får inte addera. Använd P(minst en) = 1 − (' + dev.q + ')ⁿ.' });
        return H.tal({
          f: nm + ' ' + dev.t + '. Försöken är oberoende. Hur många ' + dev.u + ' behövs <b>som minst</b> för att sannolikheten att få ' + dev.h + ' ska bli minst ' + pc(T, 0) + '?',
          svar: n, tol: H.EXAKT, enhet: dev.u, calc: true,
          l: ['P(' + dev.h + ' på n ' + dev.u + ') = 1 − P(ingen) = 1 − (' + dev.q + ')ⁿ. Pröva olika n.', 'Räkna 1 − (' + dev.q + ')ⁿ för n = 1, 2, 3, … tills du når ' + pc(T, 0) + '.'],
          s: ['P(' + dev.h + ') = 1 − (' + dev.q + ')ⁿ', 'n = ' + (n - 1) + ': 1 − (' + dev.q + ')' + upp(n - 1) + apc(Pm) + ' – för lite.', 'n = ' + n + ': 1 − (' + dev.q + ')' + upp(n) + apc(P) + ' – räcker.', 'Svar: ' + n + ' ' + dev.u],
          fel: fel
        });
      } },
      // A3: jämför två spel
      { niva: 3, gen: function (r) {
        var G = [
          ['minst en sexa när du kastar en tärning två gånger', 11, 36, '1 − (5/6)² = 1 − 25/36 = 11/36'],
          ['minst en sexa när du kastar en tärning tre gånger', 91, 216, '1 − (5/6)³ = 1 − 125/216 = 91/216'],
          ['krona två gånger i rad när du singlar slant', 1, 4, '1/2 · 1/2 = 1/4'],
          ['summan 7 med två tärningar', 6, 36, '6 av 36 utfall = 1/6'],
          ['minst en krona när du singlar slant två gånger', 3, 4, '1 − 1/2 · 1/2 = 3/4'],
          ['två sexor när du kastar två tärningar', 1, 36, '1/6 · 1/6 = 1/36'],
          ['ett jämnt tal tre gånger i rad med en tärning', 1, 8, '1/2 · 1/2 · 1/2 = 1/8'],
          ['krona tre gånger i rad när du singlar slant', 1, 8, '1/2 · 1/2 · 1/2 = 1/8'],
          ['exakt en krona när du singlar slant två gånger', 1, 2, '1/2 · 1/2 + 1/2 · 1/2 = 1/2'],
          ['en sexa på ett enda tärningskast', 1, 6, '1/6'],
          ['minst en krona när du singlar slant tre gånger', 7, 8, '1 − (1/2)³ = 1 − 1/8 = 7/8'],
          ['samma tal på två tärningar', 6, 36, '6 av 36 utfall = 1/6']
        ];
        var i = r.int(0, G.length - 1), j = r.int(0, G.length - 1), g = 0;
        while (j === i && g < 20) { j = r.int(0, G.length - 1); g++; }
        if (j === i) j = (i + 1) % G.length;
        var s1 = G[i], s2 = G[j], v1 = s1[1] / s1[2], v2 = s2[1] / s2[2];
        var ratt = Math.abs(v1 - v2) < 1e-12 ? 'Lika stor chans' : v1 > v2 ? 'Spel 1' : 'Spel 2';
        return H.val(r, {
          f: 'Du får välja ett av två spel.<br>Spel 1: du vinner om du får ' + s1[0] + '.<br>Spel 2: du vinner om du får ' + s2[0] + '.<br>I vilket spel är chansen att vinna störst?',
          ratt: ratt,
          fel: ['Spel 1', 'Spel 2', 'Lika stor chans', 'Det går inte att avgöra'],
          ordning: function (x, y) { var o = ['Spel 1', 'Spel 2', 'Lika stor chans', 'Det går inte att avgöra']; return o.indexOf(x) - o.indexOf(y); },
          l: ['Räkna sannolikheten för varje spel för sig. Använd multiplikation för "i rad" och komplement för "minst en".', 'Gör om båda till decimaltal eller procent så att de blir lätta att jämföra.'],
          s: ['Spel 1: P = ' + s1[3] + apc(v1), 'Spel 2: P = ' + s2[3] + apc(v2), 'Svar: ' + ratt + '.']
        });
      } },
      // A4: granska ett påstående (fel att addera)
      { niva: 3, gen: function (r) {
        var nm = r.namn(), typ = r.int(0, 2), n, p, q, txt, naiv, ratt, alla, ingen, sak;
        if (typ === 0) { n = r.int(2, 6); p = 1 / 6; txt = 'kastar en vanlig tärning ' + n + ' gånger'; sak = 'minst en sexa'; naiv = n + ' · 1/6 = ' + br(n, 6); q = '5/6'; }
        else if (typ === 1) { n = r.int(2, 3); p = 1 / 2; txt = 'singlar slant ' + n + ' gånger'; sak = 'minst en krona'; naiv = n + ' · 1/2 = ' + br(n, 2); q = '1/2'; }
        else { p = r.pick([0.1, 0.2, 0.25, 0.3]); n = r.int(2, 4); txt = 'har ' + n + ' brandvarnare hemma. Varje brandvarnare har ett fel med sannolikheten ' + pc(p) + ', oberoende av de andra'; sak = 'minst en brandvarnare med fel'; naiv = n + ' · ' + d(p) + ' = ' + d(n * p) + ' = ' + pc(n * p); q = d(1 - p); }
        var v = 1 - upph(1 - p, n);
        ratt = 'Nej. Man får inte addera. Rätt är 1 − (' + q + ')' + upp(n) + apc(v);
        alla = typ === 1 ? 'Nej. Rätt är 1/2, eftersom varje kast har chansen 1/2' : 'Nej. Rätt är (' + (typ === 2 ? d(p) : br(1, 1 / p)) + ')' + upp(n) + apc(upph(p, n), 2);
        ingen = 'Nej. Rätt är (' + q + ')' + upp(n) + apc(upph(1 - p, n));
        return H.val(r, {
          f: nm + ' ' + txt + '. ' + nm + ' säger: "Sannolikheten att få ' + sak + ' är ' + naiv + '." Stämmer det?',
          ratt: ratt,
          fel: ['Ja, man adderar sannolikheten för varje försök', alla, ingen],
          l: ['Pröva tanken: om man adderar för många försök kan man få mer än 100 %. Det är orimligt.', '"Minst en" = 1 − P(ingen). P(ingen) = (' + q + ')' + upp(n) + '.'],
          s: ['Att addera räknar fall med flera ' + (typ === 1 ? 'kronor' : typ === 0 ? 'sexor' : 'fel') + ' mer än en gång.' + (n * p >= 1 ? ' Här blir summan till och med 100 % eller mer, vilket är orimligt.' : ''), 'P(ingen) = (' + q + ')' + upp(n) + apc(upph(1 - p, n)), 'P(' + sak + ') = 1 − ' + pc(upph(1 - p, n)) + apc(v), 'Svar: ' + ratt + '.'],
          calc: true
        });
      } },
      // A5: exakt k av tre (tre grenar)
      { niva: 3, gen: function (r) {
        var nm = r.namn(), p = r.pick([0.6, 0.7, 0.8, 0.9]), k = r.int(1, 2);
        var ctx = r.pick([
          ['En frisör har tre bokade kunder. Varje kund kommer med sannolikheten ' + pc(p) + ', oberoende av de andra.', 'kommer', 'kommer inte', 'kunderna', 'K', 'U', '', 'inte kommer'],
          [nm + ' skjuter tre straffar. Varje straff blir mål med sannolikheten ' + pc(p) + ', oberoende av de andra.', 'blir mål', 'missar', 'straffarna', 'M', 'X', '', 'missar'],
          ['En trädgårdsmästare sår tre frön. Varje frö gror med sannolikheten ' + pc(p) + ', oberoende av de andra.', 'gror', 'gror inte', 'fröna', 'G', 'I', 'ett', 'inte gror']
        ]);
        var q = rd(1 - p), g = k === 2 ? rd(p * p * q) : rd(p * q * q), v = rd(3 * g);
        var Y = ctx[4], N = ctx[5];
        var grenar = k === 2 ? [Y + Y + N, Y + N + Y, N + Y + Y] : [Y + N + N, N + Y + N, N + N + Y];
        var gtxt = k === 2 ? d(p) + ' · ' + d(p) + ' · ' + d(q) : d(p) + ' · ' + d(q) + ' · ' + d(q);
        return H.sann({
          f: ctx[0] + ' Vad är sannolikheten att <b>exakt ' + (k === 2 ? 'två' : (ctx[6] || 'en')) + '</b> av ' + ctx[3] + ' ' + ctx[1] + '?',
          p: v, calc: true,
          l: ['Rita ett träddiagram i tre steg. Hitta alla grenar med exakt ' + (k === 2 ? 'två' : (ctx[6] || 'en')) + ' som ' + ctx[1] + '. Hur många sådana grenar finns det?', 'Det finns 3 grenar: ' + grenar.join(', ') + ' (' + Y + ' = ' + ctx[1] + ', ' + N + ' = ' + ctx[2] + '). Varje gren: ' + gtxt + '.'],
          s: ['P(' + ctx[1] + ') = ' + d(p) + ', P(' + ctx[2] + ') = 1 − ' + d(p) + ' = ' + d(q) + '.', 'Grenar: ' + grenar.join(', ') + '. Varje gren: ' + gtxt + ' = ' + d(g, 4) + '.', 'Tre grenar: 3 · ' + d(g, 4) + ' = ' + d(v, 4), 'Svar: ' + treD(v)],
          fel: [{ p: g, text: 'Du har bara räknat en gren. Det finns tre ordningar – addera alla tre grenarna.' },
            { p: rd(k === 2 ? p * p : p), text: 'Du har glömt att ' + (k === 2 ? 'den tredje' : 'de andra två') + ' ' + ctx[7] + '. Multiplicera med ' + d(q) + (k === 2 ? '' : ' två gånger') + ' för det.' }]
        });
      } }
    ];

    /* ====================== 6. BEROENDE ====================== */
    function RB(r, lo, hi) { return [r.int(lo, hi), r.int(lo, hi)]; }

    M.beroende = [
      // E1: båda av samma sort
      { niva: 1, gen: function (r) {
        var U = urn(r), x = RB(r, 3, 8), R = x[0], B = x[1], N = R + B, n = r.namn();
        var forsta = r.chance(0.5), K = forsta ? R : B, s = forsta ? U.a : U.b;
        var a = K * (K - 1), b = N * (N - 1);
        var fel = [{ a: K * K, b: N * N, text: 'Du har räknat som om den första ' + U.def + ' lades tillbaka. Utan återläggning finns det ' + (N - 1) + ' ' + U.pl + ' kvar vid andra dragningen.' },
          { a: K * (K - 1), b: N * N, text: 'Du har glömt att nämnaren minskar. Efter första dragningen finns bara ' + (N - 1) + ' ' + U.pl + ' kvar.' }];
        if (K / N + (K - 1) / (N - 1) <= 1) fel.push({ a: K * (N - 1) + (K - 1) * N, b: N * (N - 1), text: 'Du har adderat. Båda dragningarna ska lyckas, så multiplicera.' });
        return H.sann({
          f: U.intro(R, B) + ' ' + U.tar(n, 2) + ' Vad är sannolikheten att <b>båda ' + U.defPl + ' är ' + s[1] + '</b>?',
          a: a, b: b,
          l: ['Utan återläggning ändras sannolikheten i andra steget. Både täljaren och nämnaren minskar med 1.', 'Första: ' + bro(K, N) + '. Andra: ' + bro(K - 1, N - 1) + '. Multiplicera.'],
          s: ['Första dragningen: ' + K + ' av ' + N + ' är ' + s[1] + ', P = ' + bro(K, N) + '.', 'Nu finns ' + (K - 1) + ' ' + s[1] + ' kvar av ' + (N - 1) + ', P = ' + bro(K - 1, N - 1) + '.', 'P(båda) = ' + bro(K, N) + ' · ' + bro(K - 1, N - 1) + ' = ' + brf(a, b), 'Svar: ' + tre(a, b)],
          fel: fel
        });
      } },
      // E2: andra dragningen när första är känd
      { niva: 1, gen: function (r) {
        var U = urn(r), x = RB(r, 3, 8), R = x[0], B = x[1], N = R + B, n = r.namn();
        var samma = r.chance(0.5);
        var a = samma ? R - 1 : B, b = N - 1;
        var txt2 = samma ? U.a[0] : U.b[0];
        return H.sann({
          f: U.intro(R, B) + ' ' + U.tar(n, 2) + ' Den första ' + U.def + ' blev ' + U.a[0] + '. Vad är sannolikheten att <b>den andra ' + U.def + ' är ' + txt2 + '</b>?',
          a: a, b: b,
          l: ['Den första ' + U.def + ' är borta. Hur många ' + U.pl + ' finns kvar, och hur många av dem är ' + (samma ? U.a[1] : U.b[1]) + '?', 'Det finns ' + (N - 1) + ' kvar. ' + (samma ? 'En av de ' + U.a[1] + ' är borttagen.' : 'Alla ' + B + ' ' + U.b[1] + ' finns kvar.')],
          s: ['Före: ' + N + ' ' + U.pl + '. Efter första dragningen: ' + (N - 1) + ' kvar.', cap(samma ? U.a[1] : U.b[1]) + ' kvar: ' + a + '.', 'P = ' + brf(a, b), 'Svar: ' + tre(a, b)],
          fel: [{ a: samma ? R : B, b: N, text: 'Det är sannolikheten vid första dragningen. Nu är en ' + U.sg + ' borta, så det finns ' + (N - 1) + ' kvar.' },
            { a: a, b: N, text: 'Du har glömt att nämnaren minskar. Det finns bara ' + (N - 1) + ' ' + U.pl + ' kvar.' }].concat(samma ? [{ a: R, b: N - 1, text: 'Du har glömt att en ' + U.sg + ' av den sorten redan är borta. Det finns bara ' + (R - 1) + ' kvar.' }] : [])
        });
      } },
      // E3: två kort
      { niva: 1, gen: function (r) {
        var n = r.namn();
        var K = r.pick([['hjärter', 13], ['spader', 13], ['ess', 4], ['kungar', 4], ['röda', 26], ['svarta', 26], ['klädda kort (knekt, dam eller kung)', 12]]);
        var k = K[1], a = k * (k - 1), b = 52 * 51;
        return H.sann({
          f: n + ' drar två kort ur en vanlig kortlek med 52 kort. Det första kortet läggs <b>inte</b> tillbaka. Vad är sannolikheten att båda korten är <b>' + K[0] + '</b>?',
          a: a, b: b, calc: true,
          l: ['Det finns ' + k + ' sådana kort av 52. Efter första dragningen finns ett kort mindre.', 'Räkna ' + bro(k, 52) + ' · ' + bro(k - 1, 51) + '.'],
          s: ['Första kortet: P = ' + bro(k, 52) + '.', 'Kvar: ' + (k - 1) + ' av 51 kort. P = ' + bro(k - 1, 51) + '.', 'P(båda) = ' + bro(k, 52) + ' · ' + bro(k - 1, 51) + ' = ' + brf(a, b), 'Svar: ' + tre(a, b)],
          fel: [{ a: k * k, b: 52 * 52, text: 'Du har räknat med återläggning. Kortet läggs inte tillbaka, så det andra steget blir ' + bro(k - 1, 51) + '.' },
            { a: k * (k - 1), b: 52 * 52, text: 'Du har glömt att nämnaren minskar: efter första kortet finns 51 kort kvar.' }]
        });
      } },
      // E4: vilket tal står på grenen?
      { niva: 1, gen: function (r) {
        var U = urn(r), x = RB(r, 3, 8), R = x[0], B = x[1], N = R + B, n = r.namn();
        var samma = r.chance(0.5);
        var ratt = samma ? bro(R - 1, N - 1) : bro(B, N - 1);
        var fel = samma ? [bro(R, N), bro(R - 1, N), bro(R, N - 1)] : [bro(B, N), bro(B - 1, N - 1), bro(B - 1, N)];
        return H.val(r, {
          f: U.intro(R, B) + ' ' + U.tar(n, 2) + ' ' + n + ' ritar ett träddiagram. Vilken sannolikhet ska stå på grenen "' + (samma ? U.a[0] : U.b[0]) + '" i andra steget, efter att den första ' + U.def + ' blev ' + U.a[0] + '?',
          ratt: ratt, fel: fel,
          l: ['Utan återläggning: hur många ' + U.pl + ' finns kvar efter första dragningen?', 'Efter första dragningen finns ' + (N - 1) + ' kvar. Hur många av dem är ' + (samma ? U.a[1] : U.b[1]) + '?'],
          s: [(U.etikett ? 'En ' + U.a[0] : U.a[0].indexOf('en ') === 0 ? cap(U.a[0]) : 'En ' + U.a[0] + ' ' + U.sg) + ' är borta. Kvar: ' + (N - 1) + ' ' + U.pl + '.', (samma ? 'Det finns ' + (R - 1) + ' ' + U.a[1] + ' kvar.' : 'Alla ' + B + ' ' + U.b[1] + ' finns kvar.'), 'Svar: ' + ratt]
        });
      } },
      // E5: först A sedan B (en bestämd ordning)
      { niva: 1, gen: function (r) {
        var U = urn(r), x = RB(r, 2, 8), R = x[0], B = x[1], N = R + B, n = r.namn();
        var a = R * B, b = N * (N - 1);
        return H.sann({
          f: U.intro(R, B) + ' ' + U.tar(n, 2) + ' Vad är sannolikheten att <b>den första ' + U.def + ' är ' + U.a[0] + ' och den andra är ' + U.b[0] + '</b>?',
          a: a, b: b,
          l: ['Multiplicera sannolikheten i första steget med sannolikheten i andra steget. Tänk på att det finns en ' + U.sg + ' mindre i andra steget.', 'Första: ' + bro(R, N) + '. Andra: ' + bro(B, N - 1) + ' (alla ' + U.b[1] + ' finns kvar, men totalt bara ' + (N - 1) + ').'],
          s: ['P(första ' + U.a[0] + ') = ' + bro(R, N), 'Kvar: ' + (N - 1) + ' ' + U.pl + ', varav ' + B + ' ' + U.b[1] + '. P = ' + bro(B, N - 1), 'P = ' + bro(R, N) + ' · ' + bro(B, N - 1) + ' = ' + brf(a, b), 'Svar: ' + tre(a, b)],
          fel: [{ a: R * B, b: N * N, text: 'Du har räknat som om den första ' + U.def + ' lades tillbaka. Nämnaren ska bli ' + (N - 1) + ' i andra steget.' },
            { a: 2 * R * B, b: N * (N - 1), text: 'Du har räknat båda ordningarna. Frågan gäller en bestämd ordning: först ' + U.a[0] + ', sedan ' + U.b[0] + '.' }]
        });
      } },
      // E6: välj rätt uträkning
      { niva: 1, gen: function (r) {
        var U = urn(r), x = RB(r, 3, 8), R = x[0], B = x[1], N = R + B, n = r.namn();
        return H.val(r, {
          f: U.intro(R, B) + ' ' + U.tar(n, 2) + ' Vilken uträkning ger sannolikheten att <b>båda ' + U.defPl + ' är ' + U.a[1] + '</b>?',
          ratt: bro(R, N) + ' · ' + bro(R - 1, N - 1),
          fel: [bro(R, N) + ' · ' + bro(R, N), bro(R, N) + ' · ' + bro(R - 1, N), bro(R, N) + ' + ' + bro(R - 1, N - 1)],
          l: ['Båda ska hända: multiplicera. Utan återläggning: något ändras i andra steget.', 'I andra steget finns ' + (R - 1) + ' ' + U.a[1] + ' kvar av ' + (N - 1) + '.'],
          s: ['Första: ' + bro(R, N) + '.', 'Andra: ' + bro(R - 1, N - 1) + ', eftersom både antalet ' + U.a[1] + ' och totalen har minskat med 1.', 'Svar: ' + bro(R, N) + ' · ' + bro(R - 1, N - 1)]
        });
      } },

      // C1: en av varje (två grenar)
      { niva: 2, gen: function (r) {
        var U = urn(r), x = RB(r, 2, 8), R = x[0], B = x[1], N = R + B, n = r.namn();
        var g = R * B, a = 2 * g, b = N * (N - 1);
        return H.sann({
          f: U.intro(R, B) + ' ' + U.tar(n, 2) + ' Vad är sannolikheten att det blir <b>' + U.bland + '</b> (i vilken ordning som helst)?',
          a: a, b: b, calc: true,
          l: ['Rita ett träddiagram. "En av varje" kan komma i två ordningar. Addera grenarna.', 'Gren 1: ' + bro(R, N) + ' · ' + bro(B, N - 1) + '. Gren 2: ' + bro(B, N) + ' · ' + bro(R, N - 1) + '.'],
          s: ['Först ' + U.a[0] + ', sedan ' + U.b[0] + ': ' + bro(R, N) + ' · ' + bro(B, N - 1) + ' = ' + bro(g, b), 'Först ' + U.b[0] + ', sedan ' + U.a[0] + ': ' + bro(B, N) + ' · ' + bro(R, N - 1) + ' = ' + bro(g, b), 'Summa: ' + brf(a, b), 'Svar: ' + tre(a, b)],
          fel: [{ a: g, b: b, text: 'Du har bara räknat en gren. Det kan också bli i omvänd ordning – addera båda grenarna.' },
            { a: a, b: N * N, text: 'Du har glömt att nämnaren minskar. I andra steget finns bara ' + (N - 1) + ' ' + U.pl + ' kvar.' }]
        });
      } },
      // C2: samma sort (två grenar)
      { niva: 2, gen: function (r) {
        var U = urn(r), x = RB(r, 2, 8), R = x[0], B = x[1], N = R + B, n = r.namn();
        var gA = R * (R - 1), gB = B * (B - 1), a = gA + gB, b = N * (N - 1);
        return H.sann({
          f: U.intro(R, B) + ' ' + U.tar(n, 2) + ' Vad är sannolikheten att <b>' + U.lika + '</b>?',
          a: a, b: b, calc: true,
          l: ['Det finns två gynnsamma grenar: två ' + U.a[1] + ' eller två ' + U.b[1] + '. Räkna varje gren och addera.', 'Två ' + U.a[1] + ': ' + bro(R, N) + ' · ' + bro(R - 1, N - 1) + '. Två ' + U.b[1] + ': ' + bro(B, N) + ' · ' + bro(B - 1, N - 1) + '.'],
          s: ['Två ' + U.a[1] + ': ' + bro(R, N) + ' · ' + bro(R - 1, N - 1) + ' = ' + bro(gA, b), 'Två ' + U.b[1] + ': ' + bro(B, N) + ' · ' + bro(B - 1, N - 1) + ' = ' + bro(gB, b), 'Summa: ' + brf(a, b), 'Svar: ' + tre(a, b)],
          fel: [{ a: gA, b: b, text: 'Du har bara räknat grenen med två ' + U.a[1] + '. Två ' + U.b[1] + ' räknas också – addera.' },
            { a: R * R + B * B, b: N * N, text: 'Du har räknat med återläggning. Utan återläggning blir andra steget ' + bro(R - 1, N - 1) + ' respektive ' + bro(B - 1, N - 1) + '.' }]
        });
      } },
      // C3: tre dragningar, alla av samma sort
      { niva: 2, gen: function (r) {
        var U = urn(r), R = r.int(3, 8), B = r.int(2, 8), N = R + B, n = r.namn();
        var a = R * (R - 1) * (R - 2), b = N * (N - 1) * (N - 2);
        return H.sann({
          f: U.intro(R, B) + ' ' + U.tar(n, 3) + ' Vad är sannolikheten att <b>alla tre ' + U.defPl + ' är ' + U.a[1] + '</b>?',
          a: a, b: b, calc: true,
          l: ['Tre steg utan återläggning. Både täljaren och nämnaren minskar med 1 för varje steg.', 'Räkna ' + bro(R, N) + ' · ' + bro(R - 1, N - 1) + ' · ' + bro(R - 2, N - 2) + '.'],
          s: ['Steg 1: ' + bro(R, N) + ', steg 2: ' + bro(R - 1, N - 1) + ', steg 3: ' + bro(R - 2, N - 2) + '.', 'P = ' + bro(R, N) + ' · ' + bro(R - 1, N - 1) + ' · ' + bro(R - 2, N - 2) + ' = ' + brf(a, b), 'Svar: ' + tre(a, b)],
          fel: [{ a: R * R * R, b: N * N * N, text: 'Du har räknat med återläggning. Här läggs inget tillbaka, så talen minskar i varje steg.' },
            { a: a, b: N * N * N, text: 'Du har glömt att nämnaren minskar. Totalen blir ' + N + ', ' + (N - 1) + ' och ' + (N - 2) + '.' },
            { a: R * (R - 1), b: N * (N - 1), text: 'Du har bara räknat två steg. Det är tre ' + U.pl + '.' }]
        });
      } },
      // C4: med eller utan återläggning – vad blir störst?
      { niva: 2, gen: function (r) {
        var c = r.shuffle(H.FARGER).slice(0, 2), x = RB(r, 2, 7), R = x[0], B = x[1], N = R + B;
        var bada = r.chance(0.5);
        var med = bada ? R * R / (N * N) : 2 * R * B / (N * N), utan = bada ? R * (R - 1) / (N * (N - 1)) : 2 * R * B / (N * (N - 1));
        var MED = bada ? 'Med återläggning – då finns lika många ' + c[0][1] + ' kvar till andra dragningen' : 'Med återläggning – då är det lika stor chans båda gångerna';
        var UTAN = bada ? 'Utan återläggning – det blir färre kulor att välja bland' : 'Utan återläggning – efter en ' + c[0][0] + ' finns det relativt fler ' + c[1][1] + ' kvar';
        var ratt = bada ? MED : UTAN;
        var txt = bada ? 'båda kulorna är ' + c[0][1] : 'det blir en ' + c[0][0] + ' och en ' + c[1][0] + ' kula';
        return H.val(r, {
          f: 'I en påse finns ' + R + ' ' + c[0][1] + ' och ' + B + ' ' + c[1][1] + ' kulor. Man drar två kulor. Är sannolikheten att <b>' + txt + '</b> störst med eller utan återläggning?',
          ratt: ratt,
          fel: [bada ? UTAN : MED, 'Lika stor – det spelar ingen roll om man lägger tillbaka', 'Det går inte att avgöra utan att veta vem som drar'],
          l: ['Räkna sannolikheten på båda sätten och jämför.', bada ? 'Med: ' + bro(R, N) + ' · ' + bro(R, N) + '. Utan: ' + bro(R, N) + ' · ' + bro(R - 1, N - 1) + '.' : 'Med: 2 · ' + bro(R, N) + ' · ' + bro(B, N) + '. Utan: 2 · ' + bro(R, N) + ' · ' + bro(B, N - 1) + '.'],
          s: ['Med återläggning: P' + apc(med), 'Utan återläggning: P' + apc(utan), bada ? 'Utan återläggning finns en ' + c[0][0] + ' mindre, så chansen att få en till minskar.' : 'Utan återläggning är en ' + c[0][0] + ' borta, så andelen ' + c[1][1] + ' bland de kvarvarande ökar.', 'Svar: ' + ratt + '.'],
          calc: true
        });
      } },
      // C5: två kort – olika frågor
      { niva: 2, gen: function (r) {
        var n = r.namn(), b = 52 * 51;
        var K = r.pick([
          { t: 'båda korten har samma färg (båda röda eller båda svarta)', a: 2 * 26 * 25, s: ['Två röda: 26/52 · 25/51 = 650/2652.', 'Två svarta: 26/52 · 25/51 = 650/2652.', 'Addera: 1300/2652.'], fel: [{ a: 1, b: 2, text: 'Efter första kortet finns bara 25 kort av samma färg kvar bland 51. Det blir lite mindre än 1/2.' }, { a: 650, b: 2652, text: 'Du har bara räknat två röda (eller två svarta). Addera båda grenarna.' }] },
          { t: 'det blir ett ess och en kung (i vilken ordning som helst)', a: 2 * 4 * 4, s: ['Ess först, sedan kung: 4/52 · 4/51 = 16/2652.', 'Kung först, sedan ess: 4/52 · 4/51 = 16/2652.', 'Addera: 32/2652.'], fel: [{ a: 16, b: 2652, text: 'Du har bara räknat en ordning. Kungen kan också komma först – addera.' }, { a: 32, b: 2704, text: 'Du har räknat med återläggning. I andra steget finns 51 kort.' }] },
          { t: 'det blir ett hjärter och ett spader (i vilken ordning som helst)', a: 2 * 13 * 13, s: ['Hjärter först, sedan spader: 13/52 · 13/51 = 169/2652.', 'Spader först, sedan hjärter: 13/52 · 13/51 = 169/2652.', 'Addera: 338/2652.'], fel: [{ a: 169, b: 2652, text: 'Du har bara räknat en ordning. Addera båda grenarna.' }, { a: 338, b: 2704, text: 'Du har räknat med återläggning. I andra steget finns 51 kort.' }] },
          { t: 'inget av korten är hjärter', a: 39 * 38, s: ['Det finns 52 − 13 = 39 kort som inte är hjärter.', 'Första: 39/52. Andra: 38/51.', '39/52 · 38/51 = 1482/2652.'], fel: [{ a: 39 * 39, b: 2704, text: 'Du har räknat med återläggning. Andra steget ska vara 38/51.' }, { a: 13 * 12, b: 2652, text: 'Det är sannolikheten att båda är hjärter. Frågan gäller att inget kort är hjärter.' }] },
          { t: 'minst ett av korten är ett ess', a: 2652 - 48 * 47, s: ['Använd komplement: P(minst ett ess) = 1 − P(inget ess).', 'P(inget ess) = 48/52 · 47/51 = 2256/2652.', '1 − 2256/2652 = 396/2652.'], fel: [{ a: 8, b: 52, text: 'Du har adderat 4/52 + 4/52. Använd komplement: 1 − P(inget ess).' }, { a: 12, b: 2652, text: 'Det är sannolikheten att båda är ess. "Minst ett" betyder ett eller två.' }] }
        ]);
        return H.sann({
          f: n + ' drar två kort ur en vanlig kortlek med 52 kort, utan att lägga tillbaka det första. Vad är sannolikheten att <b>' + K.t + '</b>?',
          a: K.a, b: b, calc: true,
          l: ['Rita ett träddiagram. Kortet läggs inte tillbaka, så i andra steget finns 51 kort. Fundera på om det finns flera gynnsamma grenar.', 'En kortlek har 4 färger med 13 kort var, 4 ess, 4 kungar och 26 röda och 26 svarta kort.'],
          s: K.s.concat(['P = ' + brf(K.a, b), 'Svar: ' + tre(K.a, b)]),
          fel: K.fel
        });
      } },
      // C6: hitta felet
      { niva: 2, gen: function (r) {
        var U = urn(r), x = RB(r, 3, 8), R = x[0], B = x[1], N = R + B, n = r.namn(), k = r.namn();
        var typ = r.int(0, 2), uttr, ratt;
        var R1 = 'Nämnaren ska också minska. Andra steget ska vara ' + bro(R - 1, N - 1) + '.';
        var R2 = 'Det läggs inget tillbaka. Andra steget ska vara ' + bro(R - 1, N - 1) + '.';
        var R3 = 'Båda ska hända, så man ska multiplicera i stället för att addera.';
        if (typ === 0) { uttr = bro(R, N) + ' · ' + bro(R - 1, N); ratt = R1; }
        else if (typ === 1) { uttr = bro(R, N) + ' · ' + bro(R, N); ratt = R2; }
        else { uttr = bro(R, N) + ' + ' + bro(R - 1, N - 1); ratt = R3; }
        var alla = [R1, R2, R3, 'Täljaren ska inte minska. Andra steget ska vara ' + bro(R, N - 1) + '.', 'Uträkningen är rätt.'];
        if (typ !== 1) alla.splice(1, 1); else alla.splice(0, 1);
        return H.val(r, {
          f: U.intro(R, B) + ' ' + U.tar(k, 2) + ' ' + (k === n ? 'Klasskompisen' : n) + ' räknar ut sannolikheten att båda ' + U.defPl + ' är ' + U.a[1] + ' så här: <b>' + uttr + '</b>. Vad är fel?',
          ratt: ratt,
          fel: alla.filter(function (t) { return t !== ratt; }),
          l: ['Rätt metod: multiplicera sannolikheten i steg 1 med sannolikheten i steg 2. Utan återläggning ändras steg 2.', 'Rätt uträkning är ' + bro(R, N) + ' · ' + bro(R - 1, N - 1) + '. Jämför.'],
          s: ['Rätt: ' + bro(R, N) + ' · ' + bro(R - 1, N - 1) + ' = ' + brf(R * (R - 1), N * (N - 1)) + '.', 'Felet: ' + ratt, 'Svar: ' + ratt]
        });
      } },

      // A1: kvalitetskontroll – minst en trasig
      { niva: 3, gen: function (r) {
        var nm = r.namn(), N = r.int(8, 20), f = r.int(1, 4), k = r.int(2, 3), h = N - f;
        var ctx = r.pick([
          ['En låda med ' + N + ' laddare har kommit till en elbutik. ' + (f === 1 ? 'En av laddarna är trasig.' : f + ' av laddarna är trasiga.'), 'laddare', 'trasig', 'en', 'ingen'],
          ['En kartong med ' + N + ' brandvarnare har levererats till ett bygge. ' + (f === 1 ? 'En av dem är defekt.' : f + ' av dem är defekta.'), 'brandvarnare', 'defekt', 'en', 'ingen'],
          ['En kartong med ' + N + ' blodtrycksmanschetter har kommit till en vårdcentral. ' + (f === 1 ? 'En av dem läcker och är alltså trasig.' : f + ' av dem läcker och är alltså trasiga.'), 'manschetter', 'trasig', 'en', 'ingen'],
          ['En back med ' + N + ' ägg har kommit till en restaurang. ' + (f === 1 ? 'Ett av äggen är sprucket.' : f + ' av äggen är spruckna.'), 'ägg', 'sprucket', 'ett', 'inget']
        ]);
        var b = 1, hp = 1, i;
        for (i = 0; i < k; i++) { b *= (N - i); hp *= (h - i); }
        var a = b - hp;
        var hel = [], tot = [];
        for (i = 0; i < k; i++) { hel.push(h - i); tot.push(N - i); }
        var ingStr = hel.map(function (x, j) { return bro(x, tot[j]); }).join(' · ');
        var fel = [{ p: rd(1 - upph(h / N, k)), text: 'Du har räknat med återläggning. ' + nm + ' kontrollerar olika ' + ctx[1] + ', så det blir färre kvar för varje steg.' },
          { a: hp, b: b, text: 'Det är sannolikheten att ' + ctx[4] + ' är ' + ctx[2] + '. Svaret är 1 minus det.' }];
        if (k * f <= N) fel.push({ a: k * f, b: N, text: 'Du har adderat ' + k + ' · ' + bro(f, N) + '. Använd komplement: 1 − P(' + ctx[4] + ' ' + ctx[2] + ').' });
        return H.sann({
          f: ctx[0] + ' ' + nm + ' kontrollerar ' + ord(k) + ' slumpvis valda ' + ctx[1] + ' (olika, utan återläggning). Vad är sannolikheten att <b>minst ' + ctx[3] + '</b> av dem är ' + ctx[2] + '?',
          a: a, b: b, calc: true,
          l: ['"Minst en" = 1 − P(ingen). Räkna först sannolikheten att ' + (k === 2 ? 'båda' : 'alla ' + ord(k)) + ' är hela/felfria. Nämnaren minskar i varje steg.', 'Det finns ' + h + ' felfria av ' + N + '. P(' + ctx[4] + ' ' + ctx[2] + ') = ' + ingStr + '.'],
          s: ['Felfria: ' + N + ' − ' + f + ' = ' + h + '.', 'P(' + ctx[4] + ' ' + ctx[2] + ') = ' + ingStr + ' = ' + brf(hp, b), 'P(minst ' + ctx[3] + ' ' + ctx[2] + ') = 1 − ' + bro(hp, b) + ' = ' + brf(a, b), 'Svar: ' + tre(a, b)],
          fel: fel
        });
      } },
      // A2: okänt antal
      { niva: 3, gen: function (r) {
        var U = urn(r), R = r.int(3, 6), N = r.int(R + 2, Math.min(R + 10, 16)), n = r.namn();
        var a = R * (R - 1), b = N * (N - 1), Bn = N - R;
        var forsok = [];
        for (var t = Math.max(R + 1, N - 2); t <= N; t++) forsok.push('Totalt ' + t + ': ' + bro(R, t) + ' · ' + bro(R - 1, t - 1) + ' = ' + brf(R * (R - 1), t * (t - 1)));
        return H.tal({
          f: U.okand(R) + ' ' + U.tar(n, 2) + ' Sannolikheten att båda ' + U.defPl + ' är ' + U.a[1] + ' är <b>' + br(a, b) + '</b>. ' + U.fragaB,
          svar: Bn, tol: H.EXAKT, calc: true,
          l: ['Kalla det totala antalet för x. Då är P(båda ' + U.a[1] + ') = ' + R + '/x · ' + (R - 1) + '/(x − 1). Pröva olika x.', 'Pröva x = ' + (R + 2) + ', ' + (R + 3) + ', … och förkorta bråket tills du får ' + br(a, b) + '. Antalet ' + U.b[1] + ' = x − ' + R + '.'],
          s: ['P(båda ' + U.a[1] + ') = ' + R + '/x · ' + (R - 1) + '/(x − 1), där x = antal totalt.'].concat(forsok).concat(['Totalt ' + N + ' ' + U.pl + '. Då är ' + N + ' − ' + R + ' = ' + Bn + ' ' + U.b[1] + '.', 'Svar: ' + Bn]),
          fel: [{ varde: N, text: 'Det är det totala antalet. Frågan gäller bara de andra – dra bort ' + R + '.' }]
        });
      } },
      // A3: exakt en av tre dragningar
      { niva: 3, gen: function (r) {
        var U = urn(r), R = r.int(2, 7), B = r.int(3, 8), N = R + B, n = r.namn();
        var g = R * B * (B - 1), b = N * (N - 1) * (N - 2), a = 3 * g;
        var A0 = U.a[0], B0 = U.b[0];
        return H.sann({
          f: U.intro(R, B) + ' ' + U.tar(n, 3) + ' Vad är sannolikheten att <b>exakt en</b> av de tre ' + U.defPl + ' är ' + A0 + '?',
          a: a, b: b, calc: true,
          l: ['Rita ett träddiagram i tre steg. Exakt en kan vara den första, den andra eller den tredje – tre grenar.', 'Grenen "' + A0 + ', ' + B0 + ', ' + B0 + '": ' + bro(R, N) + ' · ' + bro(B, N - 1) + ' · ' + bro(B - 1, N - 2) + '. De andra grenarna ger samma produkt.'],
          s: ['Gren 1 (först): ' + bro(R, N) + ' · ' + bro(B, N - 1) + ' · ' + bro(B - 1, N - 2) + ' = ' + bro(g, b), 'Gren 2 (i mitten): ' + bro(B, N) + ' · ' + bro(R, N - 1) + ' · ' + bro(B - 1, N - 2) + ' = ' + bro(g, b), 'Gren 3 (sist): ' + bro(B, N) + ' · ' + bro(B - 1, N - 1) + ' · ' + bro(R, N - 2) + ' = ' + bro(g, b), 'Summa: 3 · ' + bro(g, b) + ' = ' + brf(a, b), 'Svar: ' + tre(a, b)],
          fel: [{ a: g, b: b, text: 'Du har bara räknat en gren. Det kan ske i första, andra eller tredje dragningen – tre grenar.' },
            { p: 3 * R * B * B / (N * N * N), text: 'Du har räknat med återläggning. Här minskar antalet för varje dragning.' }]
        });
      } },
      // A4: rimlig förenkling – stort eller litet parti
      { niva: 3, gen: function (r) {
        var stort = r.chance(0.6), N, F, sak;
        if (stort) { N = r.pick([500, 1000, 2000]); F = N * r.pick([2, 4, 5, 10]) / 100; }
        else { N = r.int(8, 12); F = r.int(2, 4); }
        sak = r.pick([['skruvar', 'felaktiga', 'Hos en grossist'], ['glödlampor', 'trasiga', 'På ett lager'], ['ägg', 'spruckna', 'På ett hönseri']]);
        var nm = r.namn();
        var exakt = F * (F - 1) / (N * (N - 1)), forenk = (F / N) * (F / N);
        var JA = 'Ja, skillnaden blir mycket liten eftersom det finns så många ' + sak[0];
        var NEJ = 'Nej, med så få ' + sak[0] + ' blir skillnaden stor';
        var ratt = stort ? JA : NEJ;
        return H.val(r, {
          f: (stort ? sak[2] : 'I en låda') + ' finns ' + fmt(N) + ' ' + sak[0] + ', varav ' + F + ' är ' + sak[1] + '. Man tar två ' + sak[0] + ' utan återläggning. ' + nm + ' vill förenkla och räknar som om man lade tillbaka: P(båda ' + sak[1] + ') ≈ (' + F + '/' + fmt(N) + ')². Är det en rimlig förenkling?',
          ratt: ratt,
          fel: [stort ? NEJ : JA, 'Ja, det spelar aldrig någon roll om man lägger tillbaka eller inte', 'Nej, utan återläggning måste man alltid räkna exakt, annars blir svaret helt fel'],
          calc: true,
          l: ['Räkna både exakt (utan återläggning) och förenklat (med återläggning). Jämför.', 'Exakt: ' + F + '/' + fmt(N) + ' · ' + (F - 1) + '/' + fmt(N - 1) + '. Förenklat: ' + F + '/' + fmt(N) + ' · ' + F + '/' + fmt(N) + '.'],
          s: ['Exakt: ' + F + '/' + fmt(N) + ' · ' + (F - 1) + '/' + fmt(N - 1) + apc(exakt, 3), 'Förenklat: (' + F + '/' + fmt(N) + ')²' + apc(forenk, 3), stort ? 'När det finns många föremål ändras andelen nästan inte när ett tas bort. Förenklingen är rimlig.' : 'När det finns få föremål ändras andelen mycket när ett tas bort. Förenklingen ger ett för stort svar.', 'Svar: ' + ratt + '.']
        });
      } },
      // A5: två lotter – minst en vinst
      { niva: 3, gen: function (r) {
        var nm = r.namn(), N = r.pick([20, 25, 30, 40, 50, 100]), v = r.int(2, 8);
        var b = N * (N - 1), ing = (N - v) * (N - v - 1), a = b - ing;
        var ctx = r.pick(['Klassen på barn- och fritidsprogrammet säljer lotter till en resa.', 'En idrottsförening har ett lotteri på en match.', 'En frisörsalong har ett lotteri på sin jubileumsdag.', 'Elevrådet har ett lotteri på skolavslutningen.']);
        var fel = [{ a: 2 * v, b: N, text: 'Du har adderat ' + bro(v, N) + ' + ' + bro(v, N) + '. Använd komplement: 1 − P(två nitar).' },
          { p: 1 - ((N - v) / N) * ((N - v) / N), text: 'Du har räknat med återläggning. Du köper två olika lotter, så det finns ' + (N - 1) + ' kvar vid andra lotten.' },
          { a: v * (v - 1), b: b, text: 'Det är sannolikheten att båda lotterna vinner. "Minst en" betyder en eller två.' }];
        return H.sann({
          f: ctx + ' Det finns ' + N + ' lotter och ' + v + ' av dem ger vinst. ' + nm + ' köper två lotter. Vad är sannolikheten att ' + nm + ' får <b>minst en vinst</b>?',
          a: a, b: b, calc: true,
          l: ['"Minst en vinst" = 1 − P(två nitlotter). Lotterna dras utan återläggning.', 'Nitlotter: ' + N + ' − ' + v + ' = ' + (N - v) + '. P(två nitar) = ' + bro(N - v, N) + ' · ' + bro(N - v - 1, N - 1) + '.'],
          s: ['Nitlotter: ' + (N - v) + ' st.', 'P(två nitar) = ' + bro(N - v, N) + ' · ' + bro(N - v - 1, N - 1) + ' = ' + brf(ing, b), 'P(minst en vinst) = 1 − ' + bro(ing, b) + ' = ' + brf(a, b), 'Svar: ' + tre(a, b)],
          fel: fel
        });
      } }
    ];
  })();

  /* ---- frag-3.js ---- */
  /* ===================== 7–9. SPEL, RISK, STATISTIK (frag-3) ===================== */
  (function () {
    var fmt = H.fmt, br = H.br, brf = H.brf, tre = H.tre, treD = H.treD, kr = H.kr, pr = H.pr, rd = H.rd;
    var sann = H.sann, tal = H.tal, val = H.val, cap = H.cap;
    function d(x) { return fmt(x, 4); } // decimaltal i text
    function pct(x) { return pr(rd(x * 100, 4), 2); }

    // ===================== 7. SPEL =====================
    var LOTTERI = [
      ['Fotbollslaget säljer lotter för att få pengar till en cup.', 'laget'],
      ['Klassen säljer lotter för att få pengar till en klassresa.', 'klassen'],
      ['Ridklubben har ett lotteri på sin julmarknad.', 'ridklubben'],
      ['Elevkåren har ett lotteri på skolans vårfest.', 'elevkåren'],
      ['Byggprogrammet har ett lotteri på öppet hus.', 'programmet'],
      ['Restaurangskolan säljer lotter i skolans café.', 'skolan']
    ];

    M.spel = [
      // E1: lotteri, en lott
      { niva: 1, gen: function (r) {
        var L = r.pick(LOTTERI), N = r.pick([40, 50, 60, 80, 100, 120, 150, 200]);
        var V = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20].filter(function (v) { return v < N / 3; }));
        var n = r.namn();
        return sann({
          f: L[0] + ' Det finns <b>' + N + '</b> lotter. <b>' + V + '</b> av dem är vinstlotter. Resten är nitlotter (lotter utan vinst).<br>' +
            n + ' köper en lott. Hur stor är sannolikheten att ' + n + ' vinner?',
          a: V, b: N,
          l: ['P(vinst) = antal vinstlotter / antal lotter totalt.', 'Det finns ' + V + ' vinstlotter av ' + N + ' lotter.'],
          s: ['Gynnsamma utfall: ' + V + ' vinstlotter.', 'Möjliga utfall: ' + N + ' lotter.', 'P(vinst) = ' + brf(V, N), 'Svar: ' + tre(V, N)],
          fel: [{ a: N - V, b: N, text: 'Det är sannolikheten att få en nitlott. Räkna med vinstlotterna.' },
            { a: V, b: N - V, text: 'Du har delat med antalet nitlotter. Dela med alla lotter, ' + N + ' st.' }]
        });
      } },
      // E2: lyckohjul
      { niva: 1, gen: function (r) {
        var n = r.pick([6, 8, 10, 12, 16, 20]), w = r.int(1, Math.floor(n / 2) - 1);
        var plats = r.pick(['På en marknad finns ett lyckohjul.', 'På ett tivoli finns ett lyckohjul.', 'På skolans höstmarknad har barn- och fritidsprogrammet ett lyckohjul.']);
        return sann({
          f: plats + ' Hjulet har <b>' + n + '</b> lika stora fält. <b>' + w + '</b> av fälten ger vinst.<br>Du snurrar en gång. Vad är P(vinst)?',
          a: w, b: n,
          l: ['Alla fält är lika stora, så alla fält är lika sannolika.', 'P(vinst) = vinstfält / alla fält = ' + w + '/' + n + '.'],
          s: ['Gynnsamma utfall: ' + w + ' vinstfält.', 'Möjliga utfall: ' + n + ' fält.', 'P(vinst) = ' + brf(w, n), 'Svar: ' + tre(w, n)],
          fel: [{ a: n - w, b: n, text: 'Det är sannolikheten att INTE vinna. Räkna med vinstfälten.' },
            { a: w, b: n - w, text: 'Du har delat med antalet fält utan vinst. Dela med alla ' + n + ' fält.' }]
        });
      } },
      // E3: spelarens misstag (flerval)
      { niva: 1, gen: function (r) {
        var n = r.namn(), k = r.int(4, 8), t = r.int(0, 2), f, ratt, fel, ex;
        if (t === 0) {
          f = n + ' singlar ett vanligt mynt. Det har blivit <b>krona ' + k + ' gånger i rad</b>. Hur stor är sannolikheten för klave nästa gång?';
          ratt = '1/2, precis som vid alla kast'; fel = ['Större än 1/2, för nu är det klaves tur', 'Mindre än 1/2, för myntet verkar gilla krona', '1/' + (k + 1) + ', för det har gått ' + k + ' kast'];
          ex = 'Myntet minns inte vad som hänt. Varje kast är oberoende, så P(klave) = 1/2.';
        } else if (t === 1) {
          f = n + ' kastar en vanlig sexsidig tärning. ' + n + ' har <b>inte fått någon sexa på ' + (k + 6) + ' kast</b>. Hur stor är sannolikheten för en sexa på nästa kast?';
          ratt = '1/6, precis som vid alla kast'; fel = ['Större än 1/6, för en sexa måste snart komma', 'Mindre än 1/6, för tärningen ger sällan sexor', '1/2, för antingen blir det sexa eller inte'];
          ex = 'Tärningen minns inte tidigare kast. Varje kast är oberoende, så P(sexa) = 1/6.';
        } else {
          var m = r.pick([8, 10]);
          f = 'Ett lyckohjul har ' + m + ' lika stora fält. Ett av fälten är guld. Hjulet har <b>inte stannat på guld de senaste ' + (k + 10) + ' gångerna</b>. Hur stor är sannolikheten för guld nästa gång?';
          ratt = '1/' + m + ', precis som varje gång'; fel = ['Större än 1/' + m + ', för guld är på tur', 'Mindre än 1/' + m + ', för hjulet stannar sällan på guld', '1/2, för antingen blir det guld eller inte'];
          ex = 'Hjulet minns inte tidigare snurr. Varje snurr är oberoende, så P(guld) = 1/' + m + '.';
        }
        return val(r, {
          f: f, ratt: ratt, fel: fel,
          l: ['Påverkas ett nytt kast av det som hände innan? Tänk på om föremålet har ett "minne".', 'Händelserna är oberoende. Sannolikheten är samma som vid första försöket.'],
          s: ['Att tro att ett utfall "är på tur" kallas spelarens misstag.', ex, 'Svar: ' + ratt]
        });
      } },
      // E4: förväntat antal vinster
      { niva: 1, gen: function (r) {
        var k = r.pick([4, 5, 8, 10]), m = r.int(2, 6), N = k * m * r.pick([1, 2]);
        var n = r.namn(), spel = r.pick(['I ett spel med skraplotter', 'I ett veckolotteri', 'I ett klubblotteri']);
        return tal({
          f: spel + ' är chansen att vinna <b>1 på ' + k + '</b>, alltså P(vinst) = 1/' + k + '.<br>' + n + ' köper <b>' + N + '</b> lotter. Hur många vinster kan ' + n + ' räkna med i genomsnitt?',
          svar: N / k, tol: H.EXAKT, enhet: 'vinster',
          l: ['Förväntat antal = sannolikheten · antalet försök.', 'Räkna 1/' + k + ' · ' + N + ', alltså ' + N + ' / ' + k + '.'],
          s: ['Förväntat antal = P(vinst) · antal lotter', '1/' + k + ' · ' + N + ' = ' + N + ' / ' + k + ' = ' + fmt(N / k), 'Det är ett genomsnitt. Ibland blir det fler, ibland färre.', 'Svar: ' + fmt(N / k) + ' vinster'],
          fel: [{ varde: N * k, text: 'Du har multiplicerat med ' + k + '. Du ska dela med ' + k + ', eftersom bara 1 av ' + k + ' lotter vinner.' },
            { varde: N - k, text: 'Du har subtraherat. Räkna P(vinst) · antal = ' + N + ' / ' + k + '.' }]
        });
      } },
      // E5: vilket spel ger bäst vinstchans
      { niva: 1, gen: function (r) {
        var POOL = [[1, 2], [1, 3], [1, 4], [1, 5], [2, 5], [3, 10], [1, 10], [3, 4], [2, 3], [3, 5], [1, 8], [3, 8], [5, 8], [1, 6]];
        var val3, ok = false;
        while (!ok) {
          val3 = r.shuffle(POOL).slice(0, 3);
          var v = val3.map(function (x) { return x[0] / x[1]; });
          ok = v[0] !== v[1] && v[0] !== v[2] && v[1] !== v[2];
        }
        var namn = ['A', 'B', 'C'];
        var txt = val3.map(function (x, i) {
          var tot = r.pick([40, 80, 120].filter(function (t) { return t % x[1] === 0; }));
          return { n: namn[i], v: x[0] / x[1], t: 'Spel ' + namn[i] + ': ' + (x[0] * tot / x[1]) + ' vinstlotter av ' + tot + ' lotter', tot: tot, w: x[0] * tot / x[1], bb: brf(x[0] * tot / x[1], tot) };
        });
        var best = txt.slice().sort(function (a, b) { return b.v - a.v; })[0];
        return val(r, {
          f: 'Du får köpa en lott i ett av tre spel.<br>' + txt.map(function (x) { return x.t; }).join('<br>') + '<br>I vilket spel är chansen att vinna störst?',
          ratt: 'Spel ' + best.n, fel: txt.filter(function (x) { return x !== best; }).map(function (x) { return 'Spel ' + x.n; }).concat(['Lika stor i alla tre']),
          ordning: function (a, b) { return a < b ? -1 : 1; },
          l: ['Räkna ut P(vinst) = vinstlotter / alla lotter för varje spel.', 'Gör om bråken till decimaltal eller procent, så blir de lätta att jämföra.'],
          s: txt.map(function (x) { return 'Spel ' + x.n + ': P(vinst) = ' + x.bb + ' ' + (Math.abs(rd(x.v, 3) - x.v) < 1e-12 ? '= ' : '≈ ') + fmt(x.v, 3); })
            .concat(['Störst sannolikhet: spel ' + best.n + '.', 'Svar: Spel ' + best.n])
        });
      } },
      // E6: föreningens förtjänst
      { niva: 1, gen: function (r) {
        var L = r.pick(LOTTERI), N = r.pick([100, 150, 200, 250, 300, 400, 500]), p = r.pick([10, 20, 25, 50]);
        var W = Math.round(N * p * r.pick([0.3, 0.4, 0.5, 0.6]) / 100) * 100;
        return tal({
          f: L[0] + ' De säljer alla <b>' + N + '</b> lotter för <b>' + kr(p) + '</b> styck. Vinsterna har köpts in för totalt <b>' + kr(W) + '</b>.<br>Hur mycket tjänar ' + L[1] + ' på lotteriet?',
          svar: N * p - W, tol: H.EXAKT, enhet: 'kr',
          l: ['Räkna först hur mycket lotterna ger. Dra sedan bort kostnaden för vinsterna.', 'Intäkt: ' + N + ' · ' + p + ' kr. Kostnad: ' + kr(W) + '.'],
          s: ['Intäkt: ' + N + ' · ' + kr(p) + ' = ' + kr(N * p), 'Kostnad för vinster: ' + kr(W), 'Förtjänst: ' + kr(N * p) + ' − ' + kr(W) + ' = ' + kr(N * p - W), 'Svar: ' + kr(N * p - W)],
          fel: [{ varde: N * p, text: 'Det är bara intäkten. Glöm inte att dra bort vad vinsterna kostade.' },
            { varde: N * p + W, text: 'Vinsterna är en kostnad. Du ska subtrahera, inte addera.' }]
        });
      } },
      // C1: förväntad förlust per spel
      { niva: 2, gen: function (r) {
        var t = r.int(0, 2), k, ev, m = r.int(2, 6), forl = r.int(1, 5);
        if (t === 0) { k = 6; ev = 'du får en sexa med en vanlig tärning'; }
        else if (t === 1) { k = r.pick([5, 8, 10]); ev = 'lyckohjulet stannar på vinstfältet (1 av ' + k + ' lika stora fält)'; }
        else { k = r.pick([4, 5]); ev = 'skraplotten har vinst (P(vinst) = 1/' + k + ')'; }
        var W = k * m, c = m + forl, N = k * 10;
        return tal({
          f: 'Ett spel kostar <b>' + kr(c) + '</b> per gång. Du vinner <b>' + kr(W) + '</b> om ' + ev + '. Annars får du ingenting.<br>Hur mycket förlorar du <b>i genomsnitt per spel</b> om du spelar många gånger?',
          svar: forl, tol: H.EXAKT, enhet: 'kr', calc: true,
          l: ['Förväntad utbetalning per spel = P(vinst) · vinstbeloppet. Förväntad vinst = förväntad utbetalning − insats. Är den negativ är det en förlust.', 'Förväntad utbetalning: 1/' + k + ' · ' + W + ' kr. Insats: ' + kr(c) + '. (Eller: tänk dig ' + N + ' spel, där du vinner ' + (N / k) + ' gånger.)'],
          s: ['Spela ' + N + ' gånger. Insats: ' + N + ' · ' + kr(c) + ' = ' + kr(N * c), 'Förväntat antal vinster: ' + N + ' · 1/' + k + ' = ' + (N / k) + '. Utbetalning: ' + (N / k) + ' · ' + kr(W) + ' = ' + kr(N / k * W),
            'Förlust: ' + kr(N * c) + ' − ' + kr(N / k * W) + ' = ' + kr(N * c - N / k * W) + ' på ' + N + ' spel', 'Per spel: ' + kr(N * c - N / k * W) + ' / ' + N + ' = ' + kr(forl) + '. (Kortare: förväntad utbetalning ' + W + '/' + k + ' = ' + kr(m) + '. Förväntad vinst: ' + kr(m) + ' − ' + kr(c) + ' = −' + kr(forl) + ')', 'Svar: ' + kr(forl)],
          fel: [{ varde: W - c, text: 'Du räknar som om du vinner varje gång. Du vinner bara 1 gång av ' + k + ' i genomsnitt.' },
            { varde: m, text: 'Det är den förväntade utbetalningen per spel (' + W + '/' + k + ' kr). Jämför den med insatsen.' },
            { varde: c, text: 'Det är insatsen. Du vinner ju ibland – dra bort den förväntade utbetalningen ' + W + '/' + k + ' kr.' }]
        });
      } },
      // C2: rättvist spel?
      { niva: 2, gen: function (r) {
        var k = r.pick([4, 5, 6, 8, 10]), m = r.int(2, 8), typ = r.int(0, 2), dd = r.int(1, 3);
        var W = k * m, c = typ === 0 ? m : typ === 1 ? m + dd : m - dd;
        if (c < 1) { c = m + dd; typ = 1; }
        var EV = rd(W / k - c);
        var A = 'Rättvist – i genomsnitt går spelaren jämnt ut',
          B = function (x) { return 'Spelaren förlorar i genomsnitt ' + kr(x) + ' per spel'; },
          C = function (x) { return 'Spelaren vinner i genomsnitt ' + kr(x) + ' per spel'; };
        var ratt = EV === 0 ? A : EV < 0 ? B(-EV) : C(EV);
        var x = Math.abs(EV) || dd;
        var fel = [A, B(x), C(x), B(c), C(W - c)].filter(function (s) { return s !== ratt; });
        return val(r, {
          f: 'I ett spel betalar du <b>' + kr(c) + '</b>. Du vinner <b>' + kr(W) + '</b> med sannolikheten <b>1/' + k + '</b>. Annars får du inget.<br>Ett spel är <i>rättvist</i> om den förväntade vinsten är 0 kr, alltså om man i genomsnitt varken vinner eller förlorar. Vad gäller för spelet?',
          ratt: ratt, fel: fel, calc: true,
          l: ['Räkna ut förväntad utbetalning per spel: P(vinst) · vinstbeloppet. Förväntad vinst = förväntad utbetalning − insats.', 'Förväntad utbetalning: ' + W + ' · 1/' + k + ' = ' + W + '/' + k + ' kr. Insats: ' + kr(c) + '.'],
          s: ['Förväntad utbetalning per spel: ' + kr(W) + ' · 1/' + k + ' = ' + kr(W / k), 'Insats per spel: ' + kr(c),
            EV === 0 ? 'Förväntad vinst: ' + kr(W / k) + ' − ' + kr(c) + ' = 0 kr. Spelet är rättvist.' : EV < 0 ? 'Förväntad vinst: ' + kr(W / k) + ' − ' + kr(c) + ' = −' + kr(-EV) + '. Spelaren förlorar i genomsnitt.' : 'Förväntad vinst: ' + kr(W / k) + ' − ' + kr(c) + ' = ' + kr(EV) + '. Spelaren vinner i genomsnitt.',
            'Svar: ' + ratt]
        });
      } },
      // C3: tärning och mynt
      { niva: 2, gen: function (r) {
        var T = r.pick([['en sexa', 1], ['minst 5', 2], ['ett jämnt tal', 3], ['högst 2', 2], ['en etta', 1], ['minst 3', 4]]);
        var mynt = r.pick(['krona', 'klave']), n = r.namn();
        var a = T[1], b = 12;
        return sann({
          f: 'I ett spel kastar ' + n + ' en vanlig sexsidig tärning och singlar ett mynt. ' + n + ' vinner om tärningen visar <b>' + T[0] + '</b> och myntet visar <b>' + mynt + '</b>.<br>Vad är P(vinst)?',
          a: a, b: b,
          l: ['Tärningen och myntet påverkar inte varandra. Båda måste lyckas: multiplicera.', 'P(' + T[0] + ') = ' + brf(T[1], 6) + ' och P(' + mynt + ') = 1/2.'],
          s: ['P(' + T[0] + ') = ' + brf(T[1], 6), 'P(' + mynt + ') = 1/2', 'Båda ska inträffa: ' + br(T[1], 6) + ' · 1/2 = ' + brf(a, b), 'Svar: ' + tre(a, b)],
          fel: [{ a: T[1] * 2 + 6, b: 12, text: 'Du har adderat. När båda händelserna ska inträffa multiplicerar du sannolikheterna.' },
            { a: T[1], b: 6, text: 'Det är bara sannolikheten för tärningen. Myntet måste också visa ' + mynt + '.' }]
        });
      } },
      // C4: två skraplotter, ingen vinst
      { niva: 2, gen: function (r) {
        var k = r.pick([3, 4, 5, 8, 10]), n = r.namn();
        var a = (k - 1) * (k - 1), b = k * k;
        return sann({
          f: 'På en skraplott är P(vinst) = <b>1/' + k + '</b>. ' + n + ' köper <b>två</b> skraplotter. Lotterna påverkar inte varandra.<br>Hur stor är sannolikheten att <b>ingen</b> av lotterna ger vinst?',
          a: a, b: b, calc: true,
          l: ['Räkna först P(ingen vinst) för en lott med komplementet. Båda lotterna ska sakna vinst: multiplicera.', 'P(ingen vinst på en lott) = 1 − 1/' + k + ' = ' + (k - 1) + '/' + k + '.'],
          s: ['P(ingen vinst på en lott) = 1 − 1/' + k + ' = ' + (k - 1) + '/' + k, 'Båda lotterna ska sakna vinst: ' + (k - 1) + '/' + k + ' · ' + (k - 1) + '/' + k + ' = ' + brf(a, b), 'Svar: ' + tre(a, b)],
          fel: [{ a: k - 2, b: k, text: 'Du har räknat 1 − 1/' + k + ' − 1/' + k + '. Multiplicera i stället P(ingen vinst) för de två lotterna.' },
            { a: 1, b: k * k, text: 'Det är sannolikheten att BÅDA lotterna vinner.' },
            { a: k - 1, b: k, text: 'Det gäller bara en lott. Båda lotterna ska sakna vinst.' }]
        });
      } },
      // C5: spelarens misstag, resonemang
      { niva: 2, gen: function (r) {
        var n = r.namn();
        var S = r.pick([
          { f: n + ' spelar Lotto. Förra veckan blev raden 3, 9, 14, 22, 27, 31, 35. ' + n + ' säger: "Den raden kan jag inte spela, den kommer ju aldrig igen."',
            ex: 'Lottomaskinen minns inte förra veckan. Alla rader har samma chans varje vecka.', ratt: 'Fel. Varje dragning är oberoende. Raden har samma chans som alla andra rader.', fel: ['Rätt. En rad som redan har dragits kan inte dras igen.', 'Rätt. Chansen för samma rad halveras varje gång den dras.', 'Fel. Raden har nu större chans än andra rader, eftersom den är "het".'] },
          { f: 'Vid roulette har kulan stannat på rött 7 gånger i rad. ' + n + ' säger: "Nu måste svart komma, jag satsar allt på svart."',
            ex: 'Hjulet minns inte tidigare snurr. P(svart) är densamma vid varje snurr.', ratt: 'Fel. Hjulet minns inte. Sannolikheten för svart är lika stor som förut.', fel: ['Rätt. Efter 7 röda är svart nästan säker.', 'Rätt. Rött och svart måste bli lika många efter några snurr.', 'Fel. Det är rött som är på tur, eftersom rött är "hett".'] },
          { f: n + ' har kastat en vanlig tärning 12 gånger och fått två sexor. ' + n + ' säger: "Jag borde ha fått exakt två sexor, eftersom 12 · 1/6 = 2. Det bevisar att tärningen är perfekt."',
            ex: 'Förväntat antal är ett genomsnitt. Med bara 12 kast kan en skev tärning också ge två sexor.', ratt: 'Fel. 2 är bara det förväntade antalet. 12 kast är för få för att bevisa något om tärningen.', fel: ['Rätt. Om man får exakt det förväntade antalet är tärningen perfekt.', 'Rätt. Förväntat antal är alltid exakt det man får.', 'Fel. Man borde ha fått 6 sexor.'] },
          { f: n + ' köper en trisslott varje dag. ' + n + ' har inte vunnit på 30 dagar och säger: "Snart måste jag vinna, det har gått så länge."',
            ex: 'Lotterna påverkar inte varandra. Varje ny lott har samma vinstchans som förut.', ratt: 'Fel. Varje lott har samma vinstchans. Tidigare förluster ökar inte chansen.', fel: ['Rätt. Efter många förluster ökar vinstchansen.', 'Rätt. Efter 30 förluster är nästa lott en säker vinst.', 'Fel. Vinstchansen minskar för varje förlust.'] }
        ]);
        return val(r, {
          f: S.f + '<br>Vilket svar stämmer bäst?', ratt: S.ratt, fel: S.fel,
          l: ['Har tärningen, hjulet eller lotten ett "minne"? Är försöken oberoende?', 'Att tro att tidigare utfall påverkar nästa kallas spelarens misstag. Förväntat antal är ett genomsnitt, inte ett löfte.'],
          s: ['Försöken är oberoende av varandra.', S.ex, 'Svar: ' + S.ratt]
        });
      } },
      // A1: vilken vinst gör spelet rättvist
      { niva: 3, gen: function (r) {
        var n = r.pick([6, 8, 10, 12, 20]), w, c, W;
        do { w = r.int(1, Math.floor(n / 3)); c = r.pick([5, 10, 15, 20, 25]); W = c * n / w; } while (W !== Math.round(W));
        var plats = r.pick(['Barn- och fritidsprogrammet ska ha ett lyckohjul på skolans marknad.', 'En idrottsförening planerar ett lyckohjul på sin sommarfest.', 'Handelsprogrammet gör ett lyckohjul till en kampanjdag.']);
        return tal({
          f: plats + ' Hjulet har ' + n + ' lika stora fält. ' + (w === 1 ? 'Ett' : cap(H.ord(w))) + ' av fälten ger vinst. Ett snurr kostar ' + kr(c) + '.<br>Hur stort ska vinstbeloppet vara för att spelet ska bli <b>rättvist</b> (förväntad vinst 0 kr, alltså i genomsnitt varken vinst eller förlust för spelaren)?',
          svar: W, tol: H.EXAKT, enhet: 'kr', calc: true,
          l: ['Rättvist betyder att förväntad utbetalning = insatsen, alltså P(vinst) · vinstbeloppet = insatsen.', 'P(vinst) = ' + brf(w, n) + '. Lös ekvationen ' + br(w, n) + ' · x = ' + c + '.'],
          s: ['P(vinst) = ' + brf(w, n), 'Rättvist: ' + br(w, n) + ' · x = ' + c, 'x = ' + c + ' · ' + (w === 1 ? n : n + '/' + w) + ' = ' + fmt(W), 'Kontroll: på ' + n + ' snurr betalar man ' + kr(n * c) + ' och får i genomsnitt tillbaka ' + w + ' · ' + kr(W) + ' = ' + kr(w * W) + '.', 'Svar: ' + kr(W)],
          fel: [{ varde: c * w / n, text: 'Vinstbeloppet måste vara större än insatsen eftersom man sällan vinner. Dela insatsen med P(vinst).' },
            { varde: c * n, text: 'Du har glömt att ' + w + ' av fälten ger vinst. Räkna ' + c + ' · ' + n + ' / ' + w + '.' }]
        });
      } },
      // A2: lotteri, förväntad förlust per lott
      { niva: 3, gen: function (r) {
        var N = r.pick([100, 200, 250, 500]), p = r.pick([20, 25, 50]), Lf;
        do { Lf = r.pick([5, 8, 10, 12, 15, 20]); } while (Lf >= p);
        var S = N * (p - Lf), k = r.pick([5, 10, 20]), W2, W1;
        var cand = [20, 25, 50, 100, 200].filter(function (x) { return S - k * x > 2 * x; });
        W2 = cand.length ? r.pick(cand) : 0; W1 = S - k * W2;
        var vtxt = W2 ? '1 vinst på ' + kr(W1) + ' och ' + k + ' vinster på ' + kr(W2) + ' vardera' : '1 vinst på ' + kr(W1);
        var L = r.pick(LOTTERI);
        return tal({
          f: L[0] + ' Det finns ' + N + ' lotter som kostar ' + kr(p) + ' styck. Vinsterna är ' + vtxt + '.<br>Alla lotter säljs. Hur mycket förlorar en köpare <b>i genomsnitt per lott</b>?',
          svar: Lf, tol: H.EXAKT, enhet: 'kr', calc: true,
          l: ['Räkna ut det totala värdet av vinsterna. Dela med antalet lotter – det är den förväntade utbetalningen per lott.', 'Totalt vinstvärde: ' + (W2 ? kr(W1) + ' + ' + k + ' · ' + kr(W2) : kr(W1)) + '. Jämför sedan med lottpriset ' + kr(p) + '.'],
          s: ['Totalt vinstvärde: ' + (W2 ? kr(W1) + ' + ' + k + ' · ' + kr(W2) + ' = ' : '') + kr(S), 'Förväntad utbetalning per lott: ' + kr(S) + ' / ' + N + ' = ' + kr(S / N), 'Förväntad vinst: ' + kr(S / N) + ' − ' + kr(p) + ' = −' + kr(Lf) + '. Det är en förlust på ' + kr(Lf) + ' per lott.', 'Svar: ' + kr(Lf)],
          fel: [{ varde: S / N, text: 'Det är den förväntade utbetalningen per lott. Jämför den med lottpriset.' },
            { varde: W2 ? p - (W1 + W2) / N : NaN, text: 'Du har bara räknat med en vinst av varje sort. Det finns ' + k + ' vinster på ' + kr(W2) + '.' }]
        });
      } },
      // A3: minst en vinst på flera lotter
      { niva: 3, gen: function (r) {
        var k = r.pick([3, 4, 5, 10]), n = r.pick([2, 3]), nm = r.namn();
        if (k === 10 && n === 3) n = 2;
        var b = Math.pow(k, n), ingen = Math.pow(k - 1, n), a = b - ingen;
        return sann({
          f: 'På en skraplott är P(vinst) = <b>1/' + k + '</b>. ' + nm + ' köper <b>' + H.ord(n) + '</b> lotter. Lotterna påverkar inte varandra.<br>Hur stor är sannolikheten att ' + nm + ' får <b>minst en</b> vinst?',
          a: a, b: b, calc: true,
          l: ['"Minst en vinst" är komplementet till "ingen vinst". Räkna P(ingen vinst) först.', 'P(ingen vinst) = (' + (k - 1) + '/' + k + ')' + (n === 2 ? '²' : '³') + '. Svaret är 1 − P(ingen vinst).'],
          s: ['P(nit på en lott) = 1 − 1/' + k + ' = ' + (k - 1) + '/' + k, 'P(ingen vinst) = (' + (k - 1) + '/' + k + ')' + (n === 2 ? '²' : '³') + ' = ' + ingen + '/' + b, 'P(minst en vinst) = 1 − ' + ingen + '/' + b + ' = ' + brf(a, b), 'Svar: ' + tre(a, b)],
          fel: [{ a: n, b: k, text: 'Du kan inte addera ' + n + ' · 1/' + k + '. Då räknas fall med flera vinster dubbelt. Använd komplementet.' },
            { a: ingen, b: b, text: 'Det är P(ingen vinst). Svaret är 1 minus detta.' },
            { a: 1, b: b, text: 'Det är sannolikheten att ALLA lotterna vinner.' }]
        });
      } },
      // A4: jämför två spel
      { niva: 3, gen: function (r) {
        var g = function () { var k = r.pick([4, 5, 6, 8, 10]), m = r.int(2, 10), f = r.int(1, 6); return { k: k, W: k * m, c: m + f, L: f }; };
        var A, B;
        do { A = g(); B = g(); } while (A.L === B.L || A.W === B.W || A.k === B.k);
        var best = A.L < B.L ? 'A' : 'B', bad = best === 'A' ? 'B' : 'A';
        var X = best === 'A' ? A : B, Y = best === 'A' ? B : A;
        var ratt = 'Spel ' + best + ' – där förlorar man i genomsnitt ' + kr(X.L) + ' per spel, mot ' + kr(Y.L) + ' i spel ' + bad;
        var fel = ['Spel ' + bad + ' – där förlorar man i genomsnitt ' + kr(X.L) + ' per spel, mot ' + kr(Y.L) + ' i spel ' + best];
        if (Y.W > X.W) fel.push('Spel ' + bad + ' – där är vinstbeloppet störst, och det väger tyngst');
        if (Y.k < X.k) fel.push('Spel ' + bad + ' – där är vinstchansen störst, och det väger tyngst');
        if (Y.c < X.c) fel.push('Spel ' + bad + ' – där är insatsen lägst, och det väger tyngst');
        fel.push('Spel ' + best + ' – där förlorar man i genomsnitt ' + kr(rd(X.L + 1)) + ' per spel, mot ' + kr(rd(Y.L + 1)) + ' i spel ' + bad);
        fel.push('Spel ' + bad + ' – där förlorar man i genomsnitt ' + kr(rd(Y.L - X.L)) + ' mindre per spel');
        var t = function (S, n) { return 'Spel ' + n + ': insats ' + kr(S.c) + ', vinstbelopp ' + kr(S.W) + ' med sannolikheten 1/' + S.k; };
        return val(r, {
          f: 'Du ska välja mellan två spel. Du spelar många gånger.<br>' + t(A, 'A') + '<br>' + t(B, 'B') + '<br>I vilket spel förlorar du minst pengar i genomsnitt?',
          ratt: ratt, fel: fel, calc: true,
          l: ['Förväntad utbetalning = P(vinst) · vinstbeloppet. Förväntad vinst = förväntad utbetalning − insats.', 'Spel A: ' + A.W + '/' + A.k + ' − ' + A.c + '. Spel B: ' + B.W + '/' + B.k + ' − ' + B.c + '.'],
          s: ['Spel A: förväntad utbetalning ' + kr(A.W) + ' / ' + A.k + ' = ' + kr(A.W / A.k) + '. Förväntad vinst: ' + kr(A.W / A.k) + ' − ' + kr(A.c) + ' = −' + kr(A.L),
            'Spel B: förväntad utbetalning ' + kr(B.W) + ' / ' + B.k + ' = ' + kr(B.W / B.k) + '. Förväntad vinst: ' + kr(B.W / B.k) + ' − ' + kr(B.c) + ' = −' + kr(B.L),
            'Minst förlust i spel ' + best + '. Det räcker inte att titta bara på vinstens storlek eller bara på vinstchansen.', 'Svar: ' + ratt]
        });
      } },
      // C6 (tidigare A5): förväntat antal framåt, "ta igen"-misstaget
      { niva: 2, gen: function (r) {
        var n = r.namn(), f1 = r.pick([30, 36, 42, 48]), s1 = r.int(1, f1 / 6 - 3), f2 = r.pick([60, 120, 180]);
        var E = f2 / 6, catchup = (f1 + f2) / 6 - s1;
        return tal({
          f: n + ' kastar en vanlig sexsidig tärning. På de första ' + f1 + ' kasten fick ' + n + ' bara ' + (s1 === 1 ? 'en sexa' : H.ord(s1) + ' sexor') + '. ' + n + ' ska nu kasta ' + f2 + ' gånger till.<br>Hur många sexor kan ' + n + ' räkna med <b>på de kommande ' + f2 + ' kasten</b>?',
          svar: E, tol: H.EXAKT, enhet: 'sexor',
          l: ['Påverkar de tidigare kasten tärningen? Räkna bara med de kommande kasten.', 'Förväntat antal = P(sexa) · antal kast = 1/6 · ' + f2 + '.'],
          s: ['Kasten är oberoende. Tärningen "tar inte igen" sexor som saknades.', 'Förväntat antal = 1/6 · ' + f2 + ' = ' + fmt(E), 'Det kan bli fler eller färre, men ' + fmt(E) + ' är det förväntade.', 'Svar: ' + fmt(E) + ' sexor'],
          fel: [{ varde: catchup, text: 'Du tror att tärningen ska "ta igen" de saknade sexorna. Det är spelarens misstag – kasten är oberoende.' },
            { varde: (f1 + f2) / 6, text: 'Det är det förväntade antalet för alla ' + (f1 + f2) + ' kast. Frågan gäller bara de kommande ' + f2 + '.' }]
        });
      } }
    ];

    // ===================== 8. RISK =====================
    var KOMP = [
      ['en brandvarnare', 'brandvarnaren', 'inte fungerar när det brinner', 'fungerar'],
      ['en nödbelysning', 'nödbelysningen', 'inte tänds vid strömavbrott', 'tänds'],
      ['ett personlarm i hemtjänsten', 'personlarmet', 'inte fungerar när det används', 'fungerar'],
      ['en säkerhetsbrytare på en såg', 'brytaren', 'inte stänger av sågen', 'stänger av sågen'],
      ['ett bromsljus på en bil', 'bromsljuset', 'inte lyser', 'lyser'],
      ['en gasvarnare i ett restaurangkök', 'gasvarnaren', 'inte larmar vid läcka', 'larmar']
    ];

    M.risk = [
      // E1: komplement, fungerar
      { niva: 1, gen: function (r) {
        var K = r.pick(KOMP), f = r.pick([0.01, 0.02, 0.03, 0.04, 0.05, 0.08, 0.1, 0.12, 0.15]);
        return sann({
          f: 'Sannolikheten att ' + K[0] + ' ' + K[2] + ' är <b>' + d(f) + '</b>. Hur stor är sannolikheten att ' + K[1] + ' ' + K[3] + '?',
          p: rd(1 - f),
          l: ['Det finns bara två möjligheter: ' + K[1] + ' ' + K[3] + ', eller inte. Sannolikheterna blir 1 tillsammans.', 'P(fungerar) = 1 − P(fungerar inte) = 1 − ' + d(f) + '.'],
          s: ['"Fungerar" är komplementet till "fungerar inte".', 'P(fungerar) = 1 − ' + d(f) + ' = ' + d(1 - f), 'Svar: ' + treD(rd(1 - f))],
          fel: [{ p: f, text: 'Det är sannolikheten att den INTE fungerar. Använd komplementet: 1 − ' + d(f) + '.' }]
        });
      } },
      // E2: kvalitetskontroll i procent
      { niva: 1, gen: function (r) {
        var V = r.pick([['skruvar', 'en leverans'], ['glödlampor', 'en sändning'], ['ägg', 'en pall'], ['mjölkpaket', 'en dags produktion'], ['bromsbelägg', 'en leverans'], ['elkontakter', 'en låda']]);
        var p = r.pick([1, 2, 4, 5, 10]), N = r.pick([200, 300, 500, 800, 1000, 2000]);
        return tal({
          f: 'I kvalitetskontrollen har man sett att <b>' + p + ' %</b> av alla ' + V[0] + ' är felaktiga. Hur många felaktiga ' + V[0] + ' kan man räkna med i ' + V[1] + ' med <b>' + fmt(N) + '</b> st?',
          svar: N * p / 100, tol: H.EXAKT, enhet: 'st',
          l: ['Förväntat antal = sannolikheten · antalet.', p + ' % = ' + d(p / 100) + '. Räkna ' + d(p / 100) + ' · ' + fmt(N) + '.'],
          s: ['P(felaktig) = ' + p + ' % = ' + d(p / 100), 'Förväntat antal = ' + d(p / 100) + ' · ' + fmt(N) + ' = ' + fmt(N * p / 100), 'Svar: ' + fmt(N * p / 100) + ' st'],
          fel: [{ varde: N * p, text: 'Du har glömt att ' + p + ' % betyder ' + p + '/100. Dela med 100.' },
            { varde: N - N * p / 100, text: 'Det är antalet felfria. Frågan gäller de felaktiga.' }]
        });
      } },
      // E3: skatta risk från data
      { niva: 1, gen: function (r) {
        var S = r.pick([
          ['På en vårdavdelning kontrollerades ', ' läkemedelsdoser. ', ' doser var felaktiga.', 'en slumpvis vald dos är felaktig'],
          ['Ett åkeri gick igenom ', ' leveranser. ', ' leveranser var försenade.', 'en leverans blir försenad'],
          ['En byggfirma kontrollerade ', ' fönster. ', ' fönster hade fel.', 'ett fönster har fel'],
          ['En verkstad kontrollerade ', ' däck. ', ' däck hade för lite mönster.', 'ett däck har för lite mönster']
        ]);
        var N = r.pick([200, 250, 400, 500, 800, 1000]), k = r.int(2, 20);
        return sann({
          f: S[0] + N + S[1] + k + S[2] + '<br>Använd resultatet för att skatta sannolikheten att ' + S[3] + '.',
          a: k, b: N,
          l: ['Relativ frekvens = antal gånger det hände / antal försök.', 'Räkna ' + k + '/' + N + '.'],
          s: ['Relativ frekvens = antal gånger det hände / antal kontrollerade', 'Relativ frekvens = ' + brf(k, N), 'Svar: ' + tre(k, N)],
          fel: [{ a: N - k, b: N, text: 'Det är andelen utan fel. Räkna med de ' + k + ' som hade fel.' },
            { a: k, b: N - k, text: 'Dela med alla ' + N + ', inte bara med dem utan fel.' }]
        });
      } },
      // E4: serie eller parallellt (flerval)
      { niva: 1, gen: function (r) {
        var S = r.pick([
          { sak: 'ett lager ska skyddas mot brand', del: 'brandvarnare', ratt: 'Två brandvarnare där det räcker att en larmar', fel: ['En brandvarnare', 'Två brandvarnare som båda måste fungera för att det ska bli larm', 'Två brandvarnare där den ena är avstängd'] },
          { sak: 'en båt ska kunna ta sig hem', del: 'motor', ratt: 'En huvudmotor och en reservmotor – det räcker att en fungerar', fel: ['En motor', 'Två motorer som båda måste fungera för att båten ska gå', 'En motor som servas mer sällan'] },
          { sak: 'ett sjukhus ska ha ström vid elavbrott', del: 'elverk', ratt: 'Elnätet plus ett reservelverk – det räcker att en fungerar', fel: ['Bara elnätet', 'Elnätet och ett elverk som båda måste fungera samtidigt', 'Ett elverk som bara startas för hand en gång i månaden'] },
          { sak: 'en pump i ett avlopp ska inte stanna', del: 'pump', ratt: 'Två pumpar där den ena tar över om den andra går sönder', fel: ['En pump', 'Två pumpar som båda måste fungera samtidigt', 'En pump med längre kabel'] },
          { sak: 'en server med en butiks kunddata ska inte tappa data', del: 'hårddisk', ratt: 'Två hårddiskar med samma data – det räcker att en fungerar', fel: ['En hårddisk', 'Två hårddiskar som båda måste fungera för att datan ska kunna läsas', 'En hårddisk som byts ut vart tionde år'] }
        ]);
        return val(r, {
          f: 'Delarna i alternativen nedan fungerar lika bra var för sig. ' + cap(S.sak) + '. Vilken lösning ger <b>minst risk</b> att det inte fungerar?',
          ratt: S.ratt, fel: S.fel,
          l: ['Med en reserv räcker det att en del fungerar. Då måste båda gå sönder för att det ska bli fel.', 'Om båda delarna måste fungera (i serie) blir risken större än med en del.'],
          s: ['Om båda delarna måste fungera ökar risken: två saker kan gå sönder.', 'Med en reserv blir det bara fel om båda går sönder. Det är mycket osannolikare.', 'Svar: ' + S.ratt]
        });
      } },
      // E5: risk "1 på N", förväntat antal
      { niva: 1, gen: function (r) {
        var S = r.pick([
          ['Risken att ett paket skadas under transporten är', 'Ett lager skickar', 'paket', 'skadade paket'],
          ['Risken att en patient får en lindrig biverkning av ett vaccin är', 'En vårdcentral vaccinerar', 'patienter', 'patienter med biverkning'],
          ['Risken att en ny cykel har fel på bromsarna är', 'En butik säljer', 'cyklar', 'cyklar med fel'],
          ['Risken att en svetsfog behöver göras om är', 'En verkstad gör', 'svetsfogar', 'fogar som måste göras om']
        ]);
        var k = r.pick([20, 25, 50, 100, 200, 250]), N = k * r.pick([4, 6, 8, 10, 12, 20]);
        return tal({
          f: S[0] + ' <b>1 på ' + k + '</b>. ' + S[1] + ' <b>' + fmt(N) + '</b> ' + S[2] + '. Hur många ' + S[3] + ' kan man räkna med?',
          svar: N / k, tol: H.EXAKT, enhet: 'st',
          l: ['"1 på ' + k + '" betyder P = 1/' + k + '. Förväntat antal = P · antal.', 'Räkna ' + fmt(N) + ' / ' + k + '.'],
          s: ['P = 1/' + k, 'Förväntat antal = 1/' + k + ' · ' + fmt(N) + ' = ' + fmt(N / k), 'Svar: ' + fmt(N / k) + ' st'],
          fel: [{ varde: N * k, text: 'Du har multiplicerat med ' + k + '. Bara 1 av ' + k + ' drabbas – dela med ' + k + '.' },
            { varde: N - N / k, text: 'Det är antalet som inte drabbas.' }]
        });
      } },
      // E6: tolka en risk
      { niva: 1, gen: function (r) {
        var K = r.pick(KOMP), x = r.pick([1, 2, 3, 5, 10]), p = x / 100;
        var ratt = 'Bland många sådana är det i genomsnitt ungefär ' + x + ' av 100 som ' + K[2];
        return val(r, {
          f: 'Sannolikheten att ' + K[0] + ' ' + K[2] + ' är ' + d(p) + '. Vad betyder det?',
          ratt: ratt,
          fel: ['I varje grupp om 100 är det alltid exakt ' + x + ' som ' + K[2], 'Bland många sådana är det ungefär ' + (100 - x) + ' av 100 som ' + K[2], 'Bland många sådana är det ungefär ' + x + ' av 1 000 som ' + K[2]],
          l: ['En sannolikhet säger vad som händer i genomsnitt när man har många.', d(p) + ' = ' + x + ' % = ' + x + ' av 100.'],
          s: [d(p) + ' = ' + x + '/100 = ' + x + ' %.', 'Det betyder ungefär ' + x + ' av 100 i genomsnitt. I en viss grupp om 100 kan det bli fler eller färre.', 'Svar: ' + ratt]
        });
      } },
      // C1: serie
      { niva: 2, gen: function (r) {
        var S = r.pick([
          ['En maskin i en fabrik behöver både en motor och en styrenhet för att gå.', 'motorn', 'styrenheten', 'maskinen går'],
          ['En lyftkran behöver både hydraulsystemet och elsystemet för att fungera.', 'hydraulsystemet', 'elsystemet', 'kranen fungerar'],
          ['En kyl i ett restaurangkök behöver både kompressorn och termostaten för att hålla rätt temperatur.', 'kompressorn', 'termostaten', 'kylen fungerar'],
          ['En traktor behöver både startmotorn och batteriet för att starta.', 'startmotorn', 'batteriet', 'traktorn startar']
        ]);
        var pa = r.pick([0.9, 0.95, 0.98, 0.8, 0.85]), pb = r.pick([0.9, 0.95, 0.99, 0.97, 0.92]);
        var P = rd(pa * pb);
        return sann({
          f: S[0] + ' P(' + S[1] + ' fungerar) = <b>' + d(pa) + '</b> och P(' + S[2] + ' fungerar) = <b>' + d(pb) + '</b>. Delarna går sönder oberoende av varandra.<br>Vad är P(' + S[3] + ')?',
          p: P, calc: true,
          l: ['Båda delarna måste fungera (seriekoppling). Då multiplicerar du.', 'Räkna ' + d(pa) + ' · ' + d(pb) + '.'],
          s: ['Båda måste fungera: P = P(' + S[1] + ') · P(' + S[2] + ')', d(pa) + ' · ' + d(pb) + ' = ' + d(P), 'Rimligt: svaret är mindre än båda sannolikheterna, eftersom två saker kan gå fel.', 'Svar: ' + treD(P)],
          fel: [{ p: rd(1 - (1 - pa) * (1 - pb)), text: 'Det är P(minst en fungerar). Här måste båda fungera – multiplicera.' },
            { p: Math.min(pa, pb), text: 'Båda delarna kan gå sönder. Multiplicera sannolikheterna.' }]
        });
      } },
      // C2: reserv (parallellt)
      { niva: 2, gen: function (r) {
        var S = r.pick([
          ['Ett sjukhus har ett huvudaggregat för ström och ett reservaggregat. Det räcker att ett av dem fungerar.', 'huvudaggregatet', 'reservaggregatet', 'sjukhuset har ström'],
          ['En gård har två mjölkkylar. Det räcker att en av dem fungerar.', 'den första kylen', 'den andra kylen', 'mjölken kan kylas'],
          ['Ett hus har två pumpar i källaren. Det räcker att en pump fungerar.', 'den första pumpen', 'den andra pumpen', 'källaren hålls torr'],
          ['En butik har två kassasystem. Det räcker att ett fungerar för att kunna ta betalt.', 'det första systemet', 'det andra systemet', 'butiken kan ta betalt']
        ]);
        var f1 = r.pick([0.05, 0.1, 0.02, 0.2]), f2 = r.pick([0.1, 0.2, 0.05, 0.15, 0.3]);
        var P = rd(1 - f1 * f2);
        return sann({
          f: S[0] + ' Sannolikheten att ' + S[1] + ' går sönder en viss dag är <b>' + d(f1) + '</b>. För ' + S[2] + ' är den <b>' + d(f2) + '</b>. De går sönder oberoende av varandra.<br>Vad är P(' + S[3] + ') den dagen?',
          p: P, calc: true,
          l: ['Det blir bara fel om BÅDA går sönder. Räkna P(båda går sönder) och använd komplementet.', 'P(båda sönder) = ' + d(f1) + ' · ' + d(f2) + '. Svaret är 1 − det.'],
          s: ['P(båda går sönder) = ' + d(f1) + ' · ' + d(f2) + ' = ' + d(f1 * f2), 'P(minst en fungerar) = 1 − ' + d(f1 * f2) + ' = ' + d(P), 'Svar: ' + treD(P)],
          fel: [{ p: rd(f1 * f2), text: 'Det är sannolikheten att båda går sönder. Använd komplementet.' },
            { p: rd((1 - f1) * (1 - f2)), text: 'Det är sannolikheten att BÅDA fungerar. Det räcker att en fungerar.' },
            { p: rd(1 - f1 - f2), text: 'Du har dragit bort båda felriskerna. Det blir bara fel om båda går sönder samtidigt: 1 − ' + d(f1) + ' · ' + d(f2) + '.' }]
        });
      } },
      // C3: två patienter / två arbetare, ingen drabbas
      { niva: 2, gen: function (r) {
        var S = r.pick([
          ['Risken att en patient får en biverkning av ett läkemedel är', 'Två patienter får läkemedlet.', 'ingen av dem får en biverkning'],
          ['Risken att en bil på en viss väg får punktering under en månad är', 'Ett företag har två bilar som kör där.', 'ingen av bilarna får punktering'],
          ['Risken att en lärling skär sig under en viss arbetsdag i köket är', 'Två lärlingar arbetar samma dag.', 'ingen av dem skär sig'],
          ['Risken att en tidning inte delas ut i tid en viss dag är', 'Två grannar prenumererar och får tidningen av olika bud.', 'båda får tidningen i tid']
        ]);
        var k = r.pick([5, 10, 20, 25]);
        var a = (k - 1) * (k - 1), b = k * k;
        return sann({
          f: S[0] + ' <b>1/' + k + '</b>. ' + S[1] + ' Vi antar att de drabbas oberoende av varandra.<br>Hur stor är sannolikheten att ' + S[2] + '?',
          a: a, b: b, calc: true,
          l: ['Räkna först sannolikheten att en person/sak klarar sig. Båda ska klara sig: multiplicera.', 'P(klarar sig) = 1 − 1/' + k + ' = ' + (k - 1) + '/' + k + '.'],
          s: ['P(klarar sig) = 1 − 1/' + k + ' = ' + (k - 1) + '/' + k, 'Båda ska klara sig: ' + (k - 1) + '/' + k + ' · ' + (k - 1) + '/' + k + ' = ' + brf(a, b), 'Svar: ' + tre(a, b)],
          fel: [{ a: k - 2, b: k, text: 'Du har räknat 1 − 2/' + k + '. Multiplicera i stället sannolikheterna att var och en klarar sig.' },
            { a: 1, b: b, text: 'Det är sannolikheten att BÅDA drabbas.' },
            { a: k - 1, b: k, text: 'Det gäller bara en av dem. Båda ska klara sig.' }]
        });
      } },
      // C4: vilket system klarar kravet
      { niva: 2, gen: function (r) {
        var p = r.pick([0.8, 0.9, 0.95]);
        var K = { 0.8: [[0.75, 0], [0.95, 2], [0.99, 3]], 0.9: [[0.85, 0], [0.98, 2], [0.995, 3]], 0.95: [[0.9, 0], [0.99, 2], [0.999, 3]] }[p];
        var kk = r.pick(K);
        var vals = [p, rd(p * p), rd(1 - (1 - p) * (1 - p)), rd(1 - Math.pow(1 - p, 3))];
        var alt = ['En sensor', 'Två sensorer i serie (båda måste fungera)', 'Två sensorer parallellt (det räcker att en fungerar)', 'Tre sensorer parallellt (det räcker att en fungerar)'];
        var idx = kk[1];
        var ctx = r.pick(['Ett larm i ett fryslager', 'Ett inbrottslarm i en butik', 'Ett gaslarm i en verkstad', 'Ett fallarm på ett äldreboende']);
        return val(r, {
          f: ctx + ' ska fungera med sannolikheten <b>minst ' + d(kk[0]) + '</b>. En sensor fungerar med sannolikheten ' + d(p) + '. Sensorerna fungerar oberoende av varandra.<br>Vilken är den enklaste lösningen (färst sensorer) som klarar kravet?',
          ratt: alt[idx], fel: alt.filter(function (_, i) { return i !== idx; }), calc: true,
          ordning: function (a, b) { return alt.indexOf(a) - alt.indexOf(b); },
          l: ['Serie: multiplicera P(fungerar). Parallellt: räkna 1 − P(alla går sönder).', 'P(en sensor går sönder) = ' + d(rd(1 - p)) + '.'],
          s: ['En sensor: ' + d(vals[0]), 'Två i serie: ' + d(p) + ' · ' + d(p) + ' = ' + d(vals[1]), 'Två parallellt: 1 − ' + d(rd(1 - p)) + '² = ' + d(vals[2]), 'Tre parallellt: 1 − ' + d(rd(1 - p)) + '³ = ' + d(vals[3]),
            'Kravet är minst ' + d(kk[0]) + '. Den första lösningen som klarar det är: ' + alt[idx].toLowerCase() + '.', 'Svar: ' + alt[idx]]
        });
      } },
      // C5: kontroll som missar fel
      { niva: 2, gen: function (r) {
        var V = r.pick(['förpackningar', 'kretskort', 'flaskor', 'bildäck', 'brödlimpor']);
        var p, h, N, fel, miss;
        do { p = r.pick([2, 4, 5, 10]); h = r.pick([80, 90, 95]); N = r.pick([1000, 2000, 4000, 5000]); fel = N * p / 100; miss = rd(fel * (100 - h) / 100); } while (miss !== Math.round(miss));
        return tal({
          f: 'I en fabrik har <b>' + p + ' %</b> av alla ' + V + ' ett fel. Kontrollen hittar <b>' + h + ' %</b> av de felaktiga. Resten slinker igenom.<br>Fabriken tillverkar ' + fmt(N) + ' ' + V + '. Ungefär hur många felaktiga ' + V + ' <b>slinker igenom</b> kontrollen?',
          svar: miss, tol: H.EXAKT, enhet: 'st', calc: true,
          l: ['Räkna först hur många som är felaktiga. Hur många procent av dem hittas INTE?', 'Felaktiga: ' + p + ' % av ' + fmt(N) + '. Av dem slinker ' + (100 - h) + ' % igenom.'],
          s: ['Felaktiga: ' + d(p / 100) + ' · ' + fmt(N) + ' = ' + fmt(fel), 'Hittas inte: 100 % − ' + h + ' % = ' + (100 - h) + ' %', 'Slinker igenom: ' + d((100 - h) / 100) + ' · ' + fmt(fel) + ' = ' + fmt(miss), 'Svar: ' + fmt(miss) + ' st'],
          fel: [{ varde: rd(fel * h / 100), text: 'Det är de felaktiga som hittas. Frågan gäller dem som INTE hittas.' },
            { varde: fel, text: 'Det är alla felaktiga. En del av dem hittas av kontrollen.' }]
        });
      } },
      // C6: förväntad kostnad
      { niva: 2, gen: function (r) {
        var S = r.pick([
          ['en grävmaskin går sönder under ett år', 'Reparationen kostar'],
          ['ett företags server kraschar under ett år', 'Det kostar'],
          ['en frisörsalong får vattenskada under ett år', 'Skadan kostar'],
          ['en lastbil krockar under ett år', 'Reparationen kostar']
        ]);
        var p = r.pick([0.02, 0.04, 0.05, 0.1, 0.2]), K = r.pick([20000, 30000, 50000, 80000, 100000]);
        var E = rd(p * K);
        return tal({
          f: 'Sannolikheten att ' + S[0] + ' är <b>' + d(p) + '</b>. ' + S[1] + ' då <b>' + kr(K) + '</b>.<br>Vad blir den förväntade kostnaden per år? (Det är vad det kostar i genomsnitt per år över många år.)',
          svar: E, tol: H.EXAKT, enhet: 'kr', calc: true,
          l: ['Förväntad kostnad = sannolikheten · kostnaden.', 'Räkna ' + d(p) + ' · ' + fmt(K) + '.'],
          s: ['Förväntad kostnad = P · kostnad', d(p) + ' · ' + kr(K) + ' = ' + kr(E), 'De flesta år kostar det 0 kr, men något år kostar det ' + kr(K) + '. I genomsnitt blir det ' + kr(E) + ' per år.', 'Svar: ' + kr(E)],
          fel: [{ varde: K, text: 'Det är kostnaden när det händer. Det händer bara med sannolikheten ' + d(p) + '.' },
            { varde: rd(K / p), text: 'Du har delat. Multiplicera sannolikheten med kostnaden.' }]
        });
      } },
      // A1: reserv i serie med annan del
      { niva: 3, gen: function (r) {
        var S = r.pick([
          ['En operationssal behöver ström och en fungerande styrdator. Strömmen kommer från elnätet, och om det slocknar tar ett reservaggregat över.', 'elnätet', 'reservaggregatet', 'styrdatorn', 'salen fungerar'],
          ['Ett kylrum behöver en kompressor och ett fungerande styrsystem. Det finns två kompressorer – det räcker att en fungerar.', 'kompressor 1', 'kompressor 2', 'styrsystemet', 'kylrummet fungerar'],
          ['En hiss behöver både motorn och ett säkerhetssystem. Säkerhetssystemet har två oberoende givare – det räcker att en fungerar.', 'givare 1', 'givare 2', 'motorn', 'hissen fungerar']
        ]);
        var f1 = r.pick([0.1, 0.05, 0.2]), f2 = r.pick([0.1, 0.2, 0.05]), ps = r.pick([0.99, 0.98, 0.95, 0.9]);
        var par = rd(1 - f1 * f2), P = rd(par * ps);
        return sann({
          f: S[0] + '<br>P(' + S[1] + ' går sönder) = ' + d(f1) + ', P(' + S[2] + ' går sönder) = ' + d(f2) + ' och P(' + S[3] + ' fungerar) = ' + d(ps) + '. Allt går sönder oberoende av varandra.<br>Vad är P(' + S[4] + ')?',
          p: P, calc: true,
          l: ['Dela upp: först delen med reserv (det räcker att en fungerar), sedan i serie med ' + S[3] + ' (båda måste fungera).', 'Reservdelen: 1 − ' + d(f1) + ' · ' + d(f2) + '. Multiplicera sedan med ' + d(ps) + '.'],
          s: ['P(båda går sönder) = ' + d(f1) + ' · ' + d(f2) + ' = ' + d(f1 * f2), 'P(minst en av dem fungerar) = 1 − ' + d(f1 * f2) + ' = ' + d(par), 'I serie med ' + S[3] + ': ' + d(par) + ' · ' + d(ps) + ' = ' + d(P), 'Svar: ' + treD(P)],
          fel: [{ p: par, text: 'Du har glömt att ' + S[3] + ' också måste fungera. Multiplicera med ' + d(ps) + '.' },
            { p: rd((1 - f1) * (1 - f2) * ps), text: 'Du har räknat som om båda delarna med reserv måste fungera. Det räcker att en fungerar.' },
            { p: rd(f1 * f2 * ps), text: 'Använd komplementet: P(minst en fungerar) = 1 − P(båda går sönder).' }]
        });
      } },
      // A2: hur många parallella behövs
      { niva: 3, gen: function (r) {
        var C = r.pick([[0.1, 0.995], [0.2, 0.99], [0.3, 0.99], [0.05, 0.999], [0.2, 0.95], [0.3, 0.95], [0.4, 0.95]]);
        var f = C[0], K = C[1], n = 1, rows = [];
        while (true) { var q = rd(1 - Math.pow(f, n)); rows.push(n + ' st: 1 − ' + d(f) + ['', '', '²', '³', '⁴'][n] + ' = ' + d(q)); if (q >= K) break; n++; }
        var ctx = r.pick([['brandvarnare', 'Ett lager', 'larmar vid brand'], ['nödlampor', 'En trappa i ett hotell', 'lyser vid strömavbrott'], ['pumpar', 'En grop på ett bygge', 'kan pumpa'], ['larmknappar', 'Ett gruppboende', 'fungerar']]);
        return tal({
          f: ctx[1] + ' ska ha flera ' + ctx[0] + '. Varje enhet går sönder med sannolikheten <b>' + d(f) + '</b>, oberoende av de andra. Det räcker att en fungerar.<br>Hur många behövs för att sannolikheten att minst en ' + ctx[2] + ' ska bli <b>minst ' + d(K) + '</b>?',
          svar: n, tol: H.EXAKT, enhet: 'st', calc: true,
          l: ['P(minst en fungerar) = 1 − P(alla går sönder) = 1 − ' + d(f) + '^n. Prova n = 1, 2, 3 ...', 'Leta efter det minsta n där 1 − ' + d(f) + '^n är minst ' + d(K) + '.'],
          s: ['P(minst en fungerar) = 1 − ' + d(f) + '^n'].concat(rows).concat(['Första gången kravet ' + d(K) + ' uppfylls är med ' + n + ' st.', 'Svar: ' + n + ' st']),
          fel: [{ varde: n - 1, text: 'Med ' + (n - 1) + ' st blir sannolikheten ' + d(rd(1 - Math.pow(f, n - 1))) + ', vilket är mindre än ' + d(K) + '.' },
            { varde: n + 1, text: 'Det räcker med färre. Prova med ' + n + ' st.' }]
        });
      } },
      // A3: stickprov utan återläggning, minst en trasig
      { niva: 3, gen: function (r) {
        var N = r.int(10, 25), dd = r.int(1, 4);
        var V = r.pick([['brandsläckare', 'ett förråd'], ['lyftselar', 'en byggarbetsplats'], ['blodtrycksmätare', 'en vårdcentral'], ['skyddshjälmar', 'ett lager'], ['domkrafter', 'en verkstad']]);
        var b = N * (N - 1), ingen = (N - dd) * (N - dd - 1), a = b - ingen;
        return sann({
          f: 'I ' + V[1] + ' finns ' + N + ' ' + V[0] + '. ' + (dd === 1 ? 'En av dem är trasig, men man vet inte vilken.' : cap(H.ord(dd)) + ' av dem är trasiga, men man vet inte vilka.') + ' En kontrollant väljer slumpvis ut <b>två</b> (utan återläggning).<br>Hur stor är sannolikheten att <b>minst en</b> av de två är trasig?',
          a: a, b: b, calc: true,
          l: ['Använd komplementet: minst en trasig = 1 − P(båda hela). Nämnaren minskar efter första valet.', 'P(båda hela) = ' + (N - dd) + '/' + N + ' · ' + (N - dd - 1) + '/' + (N - 1) + '.'],
          s: ['P(första hel) = ' + (N - dd) + '/' + N, 'P(andra hel om första var hel) = ' + (N - dd - 1) + '/' + (N - 1), 'P(båda hela) = ' + (N - dd) + '/' + N + ' · ' + (N - dd - 1) + '/' + (N - 1) + ' = ' + ingen + '/' + b, 'P(minst en trasig) = 1 − ' + ingen + '/' + b + ' = ' + brf(a, b), 'Svar: ' + tre(a, b)],
          fel: [{ a: N * N - (N - dd) * (N - dd), b: N * N, text: 'Du har räknat med återläggning. När en är vald finns bara ' + (N - 1) + ' kvar.' },
            { a: 2 * dd, b: N, text: 'Du kan inte bara addera ' + dd + '/' + N + ' två gånger. Använd komplementet.' },
            { a: ingen, b: b, text: 'Det är P(båda hela). Svaret är 1 minus detta.' }]
        });
      } },
      // A4: modellens begränsning – beroende fel
      { niva: 3, gen: function (r) {
        var S = r.pick([
          ['två pumpar i en källare', 'Båda pumparna drivs av samma elcentral.', 'Varje pump går sönder', 'båda går sönder'],
          ['två brandvarnare i ett hus', 'Båda brandvarnarna sattes in samma dag med batterier ur samma förpackning.', 'Varje brandvarnare slutar fungera', 'båda slutar fungera'],
          ['två datorer som sparar en butiks kassadata', 'Båda datorerna står i samma rum och kan drabbas av samma vattenläcka.', 'Varje dator går sönder', 'båda går sönder'],
          ['två sjuksköterskor som kontrollerar samma dos', 'Båda har arbetat ett långt nattpass och är trötta.', 'Varje sjuksköterska missar ett fel', 'båda missar felet']
        ]);
        var k = r.pick([10, 20, 50]);
        var ratt = 'Den verkliga risken är troligen större än 1/' + (k * k) + ', eftersom felen inte är oberoende';
        return val(r, {
          f: 'Ett företag har ' + S[0] + '. ' + S[2] + ' med sannolikheten 1/' + k + '. Företaget räknar: "Risken att ' + S[3] + ' är 1/' + k + ' · 1/' + k + ' = 1/' + (k * k) + '."<br>' + S[1] + ' Vad är rimligast att säga om beräkningen?',
          ratt: ratt,
          fel: ['Beräkningen stämmer, eftersom varje del för sig har risken 1/' + k + ' oavsett orsak', 'Den verkliga risken är troligen mindre än 1/' + (k * k) + ', eftersom en gemensam orsak gör felen mer förutsägbara', 'Risken att ' + S[3] + ' är 2/' + k + ', eftersom det finns två som kan göra fel'],
          l: ['Multiplikation gäller bara om händelserna är oberoende. Är de det här?', 'Om en gemensam orsak kan slå ut båda samtidigt, ökar risken att ' + S[3] + '.'],
          s: ['P(båda) = P(A) · P(B) gäller bara för oberoende händelser.', 'Här finns en gemensam orsak. Om det går fel för den ena är det troligare att det går fel för den andra också.', 'Modellen underskattar alltså risken.', 'Svar: ' + ratt]
        });
      } },
      // A5: 100-årsregn – minst en gång på n år (hållbarhet, modellens antaganden)
      { niva: 3, gen: function (r) {
        var T = r.pick([[50, '50-årsregn'], [100, '100-årsregn'], [200, '200-årsregn']]), n = r.pick([10, 20, 25, 30, 50, 80]);
        var S = r.pick([
          ['Ett nytt bostadsområde byggs nära en å.', 'under de första ' + n + ' åren'],
          ['En kommun planerar dagvattenledningar som ska hålla i ' + n + ' år.', 'under ledningarnas livslängd på ' + n + ' år'],
          ['En familj tar ett huslån som ska betalas av på ' + n + ' år.', 'under de ' + n + ' år som lånet löper'],
          ['En lantbrukare bygger en ny lada vid en bäck.', 'under de närmaste ' + n + ' åren']
        ]);
        var f = 1 / T[0], q = 1 - f, ingen = Math.pow(q, n), P = rd(1 - ingen, 6);
        return sann({
          f: S[0] + ' Ett <i>' + T[1] + '</i> är ett så kraftigt regn att det i genomsnitt kommer en gång på ' + T[0] + ' år. Sannolikheten för ett sådant regn är alltså <b>' + d(f) + '</b> varje år. Vi antar att åren är oberoende.<br>Hur stor är sannolikheten att det kommer <b>minst ett</b> ' + T[1] + ' ' + S[1] + '?',
          p: P, calc: true,
          l: ['"Minst ett" är komplementet till "inget alls". Räkna först P(inget ' + T[1] + ' på ' + n + ' år).', 'P(inget ett visst år) = 1 − ' + d(f) + ' = ' + d(q) + '. P(inget på ' + n + ' år) = ' + d(q) + '^' + n + '.'],
          s: ['P(inget ' + T[1] + ' ett visst år) = 1 − ' + d(f) + ' = ' + d(q),
            'P(inget på ' + n + ' år) = ' + d(q) + '^' + n + ' ≈ ' + fmt(ingen, 3),
            'P(minst ett) = 1 − ' + d(q) + '^' + n + ' ≈ ' + fmt(P, 3),
            'Rimlighet: ' + (P > 0.2 ? 'trots namnet är det alltså ganska troligt med minst ett ' + T[1] + ' under ' + n + ' år.' : 'på ' + n + ' år är det ganska ovanligt, men risken växer ju fler år det gäller.') + ' Att bara räkna ' + n + ' · ' + d(f) + ' = ' + d(rd(n * f)) + ' ger för mycket. Modellen antar att risken är lika stor varje år. Med ett varmare klimat blir kraftiga regn vanligare, så den verkliga risken är troligen större.',
            'Svar: ' + treD(P)],
          fel: [{ p: rd(n * f, 6), text: 'Du har adderat ' + d(f) + ' för varje år. Det blir för stort, eftersom år med flera regn räknas flera gånger. Använd komplementet.' },
            { p: rd(ingen, 6), text: 'Det är sannolikheten att det INTE kommer något ' + T[1] + '. Svaret är 1 minus detta.' }]
        });
      } }
    ];

    // ===================== 9. STATISTIK =====================
    M.statistik = [
      // E1: representativt urval
      { niva: 1, gen: function (r) {
        var S = r.pick([
          { f: 'En kommun vill veta vad <b>alla invånare</b> tycker om kollektivtrafiken.', ratt: 'Lotta fram 500 personer ur kommunens invånarregister och fråga dem', fel: ['Fråga 500 personer som väntar på bussen', 'Låta alla som vill svara på kommunens Facebooksida', 'Fråga 500 bilister på en parkering'] },
          { f: 'En skola vill veta vad <b>alla elever</b> tycker om skolmaten.', ratt: 'Lotta fram 100 elever från elevlistan och fråga dem', fel: ['Fråga de 100 första i matkön en dag', 'Fråga eleverna i en enda klass', 'Fråga de elever som äter på pizzerian i stället'] },
          { f: 'Ett gym vill veta hur ofta <b>vuxna i staden</b> tränar.', ratt: 'Ringa upp 400 slumpvis valda vuxna i staden', fel: ['Fråga 400 personer på gymmet', 'Fråga 400 personer på en löparträff', 'Lägga en enkät på gymmets webbplats'] },
          { f: 'Ett företag vill veta hur nöjda <b>alla anställda</b> är med arbetsmiljön.', ratt: 'Lotta fram 50 anställda från personallistan och fråga dem', fel: ['Fråga de 50 som var på personalfesten', 'Fråga cheferna', 'Fråga de anställda som har klagat'] },
          { f: 'En vårdcentral vill veta hur nöjda <b>alla patienter</b> är.', ratt: 'Lotta fram 200 av årets patienter och skicka en enkät till dem', fel: ['Fråga patienterna som väntar längst en dag', 'Låta patienterna själva välja om de vill fylla i en lapp vid utgången', 'Fråga personalen hur nöjda patienterna verkar'] }
        ]);
        return val(r, {
          f: S.f + ' Vilket urval ger den mest rättvisande bilden?', ratt: S.ratt, fel: S.fel,
          l: ['Ett bra urval ska likna hela gruppen. Alla ska ha samma chans att bli valda.', 'Lottning ger ett slumpmässigt urval. Leta efter alternativet där man lottar från hela gruppen.'],
          s: ['I ett slumpmässigt urval har alla i gruppen samma chans att bli valda.', 'De andra urvalen är snedvridna: de väljer personer som troligen tycker annorlunda än genomsnittet.', 'Svar: ' + S.ratt]
        });
      } },
      // E2: felkälla
      { niva: 1, gen: function (r) {
        var S = r.pick([
          { f: 'Ett gym frågade sina medlemmar hur många timmar i veckan de tränar. Svaret blev i genomsnitt 5 timmar. Gymmet skriver: "Svenskar tränar 5 timmar i veckan."', ratt: 'Urvalet är skevt – gymmedlemmar tränar troligen mer än andra', fel: ['Det är för många som svarade', 'Man borde ha frågat i minuter i stället för timmar', 'Inget fel – gymmet vet mest om träning'] },
          { f: 'En tidning frågade på sin webbplats: "Är du nöjd med skolan?" 80 % av dem som svarade var missnöjda.', ratt: 'De som själva väljer att svara är ofta de som är mest missnöjda', fel: ['80 % är för högt för att kunna stämma', 'Det är fel att fråga på internet eftersom datorer räknar fel', 'Inget fel – alla fick ju svara'] },
          { f: 'En chef frågade sina anställda öppet på ett möte: "Är ni nöjda med mig som chef?" Alla svarade ja.', ratt: 'Folk vågar kanske inte svara ärligt när chefen frågar öppet', fel: ['Mötet var för kort', 'Det är för få anställda för att räkna procent', 'Inget fel – alla svarade ja'] },
          { f: 'En enkät frågade: "Håller du med om att den nya, dyra och onödiga cykelbanan är ett slöseri?"', ratt: 'Frågan är ledande – den styr mot ett visst svar', fel: ['Frågan är för kort', 'Man kan inte fråga om cykelbanor i en enkät', 'Inget fel – frågan är tydlig'] },
          { f: 'En bilhandlare skickade en enkät till 1 000 kunder. Bara 90 svarade. Av dem var 85 nöjda. Handlaren skriver: "94 % av våra kunder är nöjda."', ratt: 'Stort bortfall – de som inte svarade kan tycka annorlunda', fel: ['85 av 90 är inte 94 %', 'Enkäter till kunder är förbjudna', 'Inget fel – siffrorna är korrekt uträknade'] }
        ]);
        return val(r, {
          f: S.f + '<br>Vilken är den största felkällan?', ratt: S.ratt, fel: S.fel,
          l: ['En felkälla är något som gör att resultatet inte stämmer med verkligheten.', 'Fundera på vem som svarade och hur frågan ställdes.'],
          s: ['Fråga dig: liknar de som svarade hela gruppen? Kunde de svara ärligt? Var frågan neutral?', 'Svar: ' + S.ratt]
        });
      } },
      // E3: tredje faktor
      { niva: 1, gen: function (r) {
        var S = r.pick([
          { f: 'När det säljs mycket glass sker det också fler drunkningsolyckor.', ratt: 'Båda ökar när det är varmt väder', fel: ['Glass gör att man drunknar', 'Drunkningar gör att folk köper glass', 'Det är bara en slump att det händer samtidigt'] },
          { f: 'I kommuner med många brandmän finns det många bränder.', ratt: 'Stora kommuner har både fler invånare, fler bränder och fler brandmän', fel: ['Brandmän startar bränder', 'Man borde ha färre brandmän för att minska bränderna', 'Det finns inget samband alls'] },
          { f: 'Barn med stora fötter är bättre på att läsa än barn med små fötter.', ratt: 'Äldre barn har både större fötter och läser bättre', fel: ['Stora fötter gör att man läser bättre', 'Att läsa mycket gör fötterna större', 'Det kan inte stämma eftersom fötter och läsning inte har med varandra att göra'] },
          { f: 'Hushåll som har många böcker hemma har oftare barn som klarar skolan bra.', ratt: 'Det kan finnas en tredje faktor, till exempel att föräldrarna hjälper till med läxor och läser mycket', fel: ['Böckerna i hyllan gör barnen smartare', 'Det bevisar att man ska köpa fler böcker', 'Det är omöjligt med ett sådant samband'] },
          { f: 'Under månader då det säljs många vinterjackor görs det också många halkolyckor.', ratt: 'Båda beror på att det är vinter med kyla och is', fel: ['Vinterjackor gör att man halkar', 'Halkolyckor gör att folk köper jackor', 'Det är en slump'] }
        ]);
        return val(r, {
          f: S.f + ' Vilken förklaring är rimligast?', ratt: S.ratt, fel: S.fel,
          l: ['Att två saker hänger ihop (korrelation) betyder inte att den ena orsakar den andra (kausalitet).', 'Finns det något tredje som påverkar båda?'],
          s: ['Det finns ett samband (korrelation).', 'Men en tredje faktor kan orsaka båda sakerna.', 'Svar: ' + S.ratt]
        });
      } },
      // E4: uppskatta antal från urval
      { niva: 1, gen: function (r) {
        var S = r.pick([
          ['elever', 'cyklar till skolan', 'skolan'],
          ['anställda', 'vill ha flextid', 'företaget'],
          ['kunder', 'vill kunna betala med mobilen', 'butiken'],
          ['boende', 'vill ha en ny lekplats', 'området']
        ]);
        var n = r.pick([20, 40, 50, 100]), N = n * r.pick([5, 10, 20, 25, 30]);
        var k = r.int(1, 9) * (n / 10);
        var est = N * k / n;
        return tal({
          f: 'I ' + S[2] + ' finns ' + fmt(N) + ' ' + S[0] + '. Man frågade ' + n + ' slumpvis valda ' + S[0] + '. ' + k + ' av dem svarade att de ' + S[1] + '.<br>Uppskatta hur många av alla ' + fmt(N) + ' som ' + S[1] + '.',
          svar: est, tol: H.EXAKT, enhet: S[0],
          l: ['Räkna ut andelen i urvalet. Använd samma andel för alla.', 'Andel = ' + k + '/' + n + ' = ' + pr(k * 100 / n, 1) + '. Ta ' + pr(k * 100 / n, 1) + ' av ' + fmt(N) + '.'],
          s: ['Andel i urvalet: ' + k + '/' + n + ' = ' + d(k / n) + ' = ' + pr(k * 100 / n, 1), 'Uppskattning: ' + d(k / n) + ' · ' + fmt(N) + ' = ' + fmt(est), 'Det är en uppskattning – det rätta antalet kan vara lite annorlunda.', 'Svar: ungefär ' + fmt(est) + ' ' + S[0]],
          fel: [{ varde: k, text: 'Det är antalet i urvalet. Räkna om till alla ' + fmt(N) + '.' },
            { varde: N - est, text: 'Det är de som INTE ' + S[1] + '.' }]
        });
      } },
      // E5: felmarginal, intervall
      { niva: 1, gen: function (r) {
        var x = rd(r.int(50, 350) / 10), m = rd(r.int(10, 30) / 10), parti = r.pick(['Parti A', 'Parti B', 'Parti C']), hog = r.chance(0.5);
        var svar = hog ? rd(x + m) : rd(x - m);
        return tal({
          f: 'I en opinionsmätning får ' + parti + ' <b>' + pr(x) + '</b>. Felmarginalen är <b>±' + fmt(m) + ' procentenheter</b>. Det betyder att det verkliga stödet troligen ligger inom ' + fmt(m) + ' procentenheter från ' + pr(x) + '.<br>Vilket är det <b>' + (hog ? 'högsta' : 'lägsta') + '</b> värdet i intervallet?',
          svar: svar, tol: H.EXAKT, enhet: '%',
          l: ['Felmarginal ±' + fmt(m) + ' betyder att man räknar ' + pr(x) + ' − ' + fmt(m) + ' och ' + pr(x) + ' + ' + fmt(m) + '.', 'Det ' + (hog ? 'högsta' : 'lägsta') + ' värdet får du med ' + (hog ? 'plus' : 'minus') + '.'],
          s: ['Lägsta: ' + fmt(x) + ' − ' + fmt(m) + ' = ' + pr(rd(x - m)), 'Högsta: ' + fmt(x) + ' + ' + fmt(m) + ' = ' + pr(rd(x + m)), 'Intervallet är ' + pr(rd(x - m)) + ' till ' + pr(rd(x + m)) + '.', 'Svar: ' + pr(svar)],
          fel: [{ varde: hog ? rd(x - m) : rd(x + m), text: 'Det är det ' + (hog ? 'lägsta' : 'högsta') + ' värdet. Frågan gäller det ' + (hog ? 'högsta' : 'lägsta') + '.' },
            { varde: x, text: 'Det är mätningens värde. Lägg till eller dra bort felmarginalen.' }]
        });
      } },
      // E6: urvalsstorlek
      { niva: 1, gen: function (r) {
        var t = r.pick(['hur många som röker', 'hur många som har körkort', 'vad folk tycker om ett nytt köpcentrum', 'hur många som använder cykelhjälm']);
        var a = r.pick([10, 15, 20, 25]), b = r.pick([800, 1000, 1500, 2000]);
        var AfB = r.chance(0.5), nA = AfB ? a : b, nB = AfB ? b : a, big = AfB ? 'B' : 'A';
        var ratt = 'Undersökning ' + big + ', eftersom ett större slumpmässigt urval ger mindre slumpfel';
        return val(r, {
          f: 'Två undersökningar ska ta reda på ' + t + ' i en stad. Båda väljer personer slumpmässigt.<br>Undersökning A frågar ' + fmt(nA) + ' personer. Undersökning B frågar ' + fmt(nB) + ' personer.<br>Vilken ger troligen det säkraste resultatet?',
          ratt: ratt,
          fel: ['Undersökning ' + (big === 'A' ? 'B' : 'A') + ', eftersom det är lättare att fråga få personer noga', 'De är lika säkra, eftersom båda är slumpmässiga', 'Ingen av dem, eftersom man måste fråga alla'],
          l: ['Ju fler man frågar slumpmässigt, desto mindre påverkar slumpen resultatet.', 'Jämför ' + fmt(a) + ' och ' + fmt(b) + ' personer.'],
          s: ['Med få personer kan slumpen göra att resultatet blir mycket fel.', 'Med många slumpvis valda personer jämnar slumpen ut sig.', 'Svar: ' + ratt]
        });
      } },
      // C1: signifikans
      { niva: 2, gen: function (r) {
        var S = r.pick([
          ['en ny träningsmetod för att minska ryggont hos undersköterskor', 'fick mindre ryggont'],
          ['ett nytt schema för att minska sjukfrånvaro på ett lager', 'hade ingen sjukdag under en månad'],
          ['en ny läxhjälp på ett yrkesprogram', 'klarade provet'],
          ['ett nytt gödselmedel på en gård', 'gav en extra stor skörd']
        ]);
        var liten = r.chance(0.5), nG, x, y;
        if (liten) { nG = r.pick([10, 12, 15, 20]); x = r.int(3, nG - 5); y = x + r.int(1, 2); }
        else { nG = r.pick([1000, 2000, 3000]); x = Math.round(nG * r.pick([0.2, 0.3, 0.4])); y = x + Math.round(nG * r.pick([0.15, 0.2])); }
        var R1 = 'Skillnaden kan mycket väl bero på slumpen – grupperna är små och skillnaden är liten',
          R2 = 'Skillnaden är stor och grupperna är stora, så den beror troligen inte bara på slumpen';
        var ratt = liten ? R1 : R2;
        var enh = /gödsel/.test(S[0]) ? 'odlingsrutor' : 'personer';
        return val(r, {
          f: 'Man testade ' + S[0] + '. Grupp A (' + fmt(nG) + ' ' + enh + ') fick det nya. Grupp B (' + fmt(nG) + ' ' + enh + ') fick det gamla. Det lottades vilka som hamnade i vilken grupp.<br>Grupp A: ' + fmt(y) + ' av ' + fmt(nG) + ' ' + enh + ' ' + S[1] + '.<br>Grupp B: ' + fmt(x) + ' av ' + fmt(nG) + ' ' + enh + ' ' + S[1] + '.<br>Vad är rimligast att säga?',
          ratt: ratt, fel: [liten ? R2 : R1, 'Resultatet bevisar att den nya metoden fungerar för alla', 'Man kan aldrig dra någon slutsats av en undersökning'],
          l: ['Signifikant betyder att skillnaden troligen inte beror på slumpen. Titta på hur stora grupperna är och hur stor skillnaden är.', 'Skillnaden är ' + fmt(y - x) + ' av ' + fmt(nG) + '.'],
          s: ['Skillnad: ' + fmt(y) + ' − ' + fmt(x) + ' = ' + fmt(y - x) + ' av ' + fmt(nG) + ' (' + pr(rd((y - x) * 100 / nG, 1)) + ').',
            liten ? 'Med så små grupper kan en skillnad på ' + fmt(y - x) + ' st lätt uppstå av en slump.' : 'Med så stora grupper är det mycket osannolikt att en så stor skillnad bara är slump.',
            'Svar: ' + ratt]
        });
      } },
      // C2: korrelation och kausalitet, rubrik
      { niva: 2, gen: function (r) {
        var S = r.pick([
          { f: 'En studie visar att personer som äter frukost varje dag är friskare. Rubrik: "Frukost gör dig frisk!"', ratt: 'Det kan finnas en tredje faktor: de som äter frukost kanske också sover, rör sig och äter bättre i övrigt', fel: ['Rubriken stämmer – ett samband visar alltid en orsak', 'Det är tvärtom: friska människor blir hungriga på morgonen, och det är bevisat av studien', 'Studien är fel eftersom frukost inte kan påverka hälsan'] },
          { f: 'En undersökning visar att elever som har mobilen i klassrummet har lägre betyg. Rubrik: "Mobilen sänker betygen!"', ratt: 'Undersökningen visar bara ett samband. Det kan bero på andra saker, och man vet inte vad som orsakar vad', fel: ['Rubriken är bevisad, eftersom det finns ett samband', 'Det bevisar att låga betyg gör att man köper mobil', 'Det kan inte finnas något samband mellan mobiler och betyg'] },
          { f: 'På sjukhus där många patienter dör finns det också många läkare. Någon säger: "Läkarna gör patienterna sjukare."', ratt: 'De svårast sjuka skickas till stora sjukhus som har många läkare – sambandet beror på det', fel: ['Påståendet stämmer, sambandet visar det', 'Fler läkare ger alltid fler dödsfall', 'Sambandet bevisar att små sjukhus är farligare'] },
          { f: 'Elever som tränar mycket har högre betyg i idrott. Någon säger: "Det är de höga betygen som gör att eleverna tränar mer."', ratt: 'Orsaken går troligen åt andra hållet: mycket träning gör att man blir bättre och får högre betyg', fel: ['Påståendet stämmer, eftersom sambandet är tydligt', 'Det finns inget samband mellan träning och idrottsbetyg', 'Det bevisar att betyg är viktigare än träning'] },
          { f: 'Bilar med vinterdäck är oftare med i halkolyckor än bilar med sommardäck. Någon säger: "Vinterdäck orsakar halkolyckor."', ratt: 'Vinterdäck används när det är halt – det är halkan som orsakar olyckorna', fel: ['Påståendet stämmer, eftersom sambandet är tydligt', 'Det bevisar att sommardäck är säkrare på is', 'Sambandet kan inte vara verkligt'] }
        ]);
        return val(r, {
          f: S.f + '<br>Vilken kommentar är bäst?', ratt: S.ratt, fel: S.fel,
          l: ['Korrelation = samband. Kausalitet = att det ena orsakar det andra.', 'Ett samband kan bero på en tredje faktor, eller på att orsaken går åt andra hållet.'],
          s: ['Ett samband (korrelation) bevisar inte en orsak (kausalitet).', 'Leta efter en annan förklaring till sambandet.', 'Svar: ' + S.ratt]
        });
      } },
      // C3: överlappande intervall
      { niva: 2, gen: function (r) {
        var m = rd(r.int(15, 30) / 10), y = rd(r.int(80, 250) / 10), overlap = r.chance(0.5), x;
        x = overlap ? rd(y + r.int(3, Math.floor(m * 10 * 2) - 3) / 10) : rd(y + 2 * m + r.int(5, 40) / 10);
        var ratt = overlap ? 'Nej, intervallen överlappar, så B kan i verkligheten vara lika stort eller större' : 'Ja, intervallen överlappar inte, så A är troligen större än B';
        return val(r, {
          f: 'I en opinionsmätning får parti A <b>' + pr(x) + '</b> och parti B <b>' + pr(y) + '</b>. Felmarginalen är <b>±' + fmt(m) + ' procentenheter</b> för båda.<br>Kan man säga att A troligen har större stöd än B?',
          ratt: ratt,
          fel: [overlap ? 'Ja, intervallen överlappar inte, så A är troligen större än B' : 'Nej, intervallen överlappar, så B kan i verkligheten vara lika stort eller större',
            'Ja, A har ju fler procent i mätningen, det räcker', 'Nej, man kan aldrig jämföra partier i en opinionsmätning'],
          l: ['Räkna ut intervallen: värde ± felmarginal. Överlappar de?', 'A: ' + fmt(x) + ' ± ' + fmt(m) + '. B: ' + fmt(y) + ' ± ' + fmt(m) + '.'],
          s: ['A: ' + pr(rd(x - m)) + ' till ' + pr(rd(x + m)), 'B: ' + pr(rd(y - m)) + ' till ' + pr(rd(y + m)),
            overlap ? 'A:s lägsta värde (' + pr(rd(x - m)) + ') är lägre än B:s högsta (' + pr(rd(y + m)) + '). Intervallen överlappar.' : 'A:s lägsta värde (' + pr(rd(x - m)) + ') är högre än B:s högsta (' + pr(rd(y + m)) + '). Intervallen överlappar inte.',
            'Svar: ' + ratt]
        });
      } },
      // C4: andel + felmarginal
      { niva: 2, gen: function (r) {
        var n = r.pick([1000, 2000, 2500]), xp = rd(r.int(80, 400) / 10), k = rd(n * xp / 100), m = rd(r.int(15, 30) / 10), hog = r.chance(0.5);
        while (k !== Math.round(k)) { xp = rd(r.int(80, 400) / 10); k = rd(n * xp / 100); }
        var svar = hog ? rd(xp + m) : rd(xp - m), parti = r.pick(['parti A', 'förslaget att sänka hastigheten i centrum', 'en ny simhall', 'längre öppettider på biblioteket']);
        return tal({
          f: 'I en undersökning svarade ' + fmt(k) + ' av ' + fmt(n) + ' slumpvis valda personer att de stöder ' + parti + '. Felmarginalen är ±' + fmt(m) + ' procentenheter.<br>Vilket är det <b>' + (hog ? 'högsta' : 'lägsta') + '</b> värdet i intervallet för det verkliga stödet (i procent)?',
          svar: svar, tol: H.EXAKT, enhet: '%', calc: true,
          l: ['Räkna först andelen i procent. ' + (hog ? 'Lägg sedan till' : 'Dra sedan bort') + ' felmarginalen.', 'Andel = ' + fmt(k) + '/' + fmt(n) + '. Gör om till procent.'],
          s: ['Andel: ' + fmt(k) + ' / ' + fmt(n) + ' = ' + d(xp / 100) + ' = ' + pr(xp), (hog ? 'Högsta: ' + fmt(xp) + ' + ' : 'Lägsta: ' + fmt(xp) + ' − ') + fmt(m) + ' = ' + pr(svar), 'Svar: ' + pr(svar)],
          fel: [{ varde: xp, text: 'Det är andelen i undersökningen. ' + (hog ? 'Lägg till' : 'Dra bort') + ' felmarginalen.' },
            { varde: hog ? rd(xp - m) : rd(xp + m), text: 'Det är det ' + (hog ? 'lägsta' : 'högsta') + ' värdet.' }]
        });
      } },
      // C5: urvalsmetod
      { niva: 2, gen: function (r) {
        var M5 = {
          obundet: 'Obundet slumpmässigt urval',
          strat: 'Stratifierat urval',
          syst: 'Systematiskt urval',
          sjalv: 'Självselektion (de som vill svarar)',
          bekv: 'Bekvämlighetsurval'
        };
        var S = r.pick([
          ['Alla 1 200 elever på skolan får ett nummer. En dator lottar fram 100 nummer.', 'obundet'],
          ['En fabrik kontrollerar var 50:e förpackning som kommer på bandet.', 'syst'],
          ['Eleverna delas upp efter program. Från varje program lottas lika stor andel elever.', 'strat'],
          ['En radiokanal ber lyssnarna att ringa in och säga vad de tycker.', 'sjalv'],
          ['En elev frågar de kompisar som sitter närmast i matsalen.', 'bekv'],
          ['En kommun tar personnummerlistan och väljer var 20:e person.', 'syst'],
          ['Ett företag delar upp de anställda i kontor, lager och butik och lottar 10 % från varje grupp.', 'strat'],
          ['En nyhetssajt har en omröstning där alla som vill kan klicka i ett svar.', 'sjalv']
        ]);
        var ratt = M5[S[1]];
        var fel = Object.keys(M5).filter(function (k) { return k !== S[1]; }).map(function (k) { return M5[k]; });
        return val(r, {
          f: S[0] + '<br>Vilken urvalsmetod är det?', ratt: ratt, fel: r.shuffle(fel),
          l: ['Obundet slumpmässigt: man lottar bland alla. Systematiskt: man tar var k:te. Stratifierat: man delar i grupper och lottar i varje grupp.', 'Självselektion: de som vill svarar själva. Bekvämlighetsurval: man frågar de som är lätta att nå.'],
          s: ['Titta på hur personerna eller sakerna väljs ut.', 'Svar: ' + ratt]
        });
      } },
      // C6: bortfall
      { niva: 2, gen: function (r) {
        var n = r.pick([200, 400, 500, 800, 1000]), q = r.pick([25, 30, 35, 40, 45, 55, 60, 65, 70]), k = n * q / 100;
        var vem = r.pick(['en hyresvärd skickade till sina hyresgäster', 'en kommun skickade till föräldrar', 'en vårdcentral skickade till patienter', 'ett företag skickade till kunder']);
        return tal({
          f: 'En enkät som ' + vem + ' gick ut till ' + fmt(n) + ' personer. ' + fmt(k) + ' svarade. De som inte svarade kallas <i>bortfall</i>.<br>Hur många procent är bortfallet?',
          svar: 100 - q, tol: H.EXAKT, enhet: '%',
          l: ['Bortfall = de som inte svarade. Räkna deras andel av alla.', 'Inte svarat: ' + fmt(n) + ' − ' + fmt(k) + ' = ' + fmt(n - k) + '. Dela med ' + fmt(n) + '.'],
          s: ['Inte svarat: ' + fmt(n) + ' − ' + fmt(k) + ' = ' + fmt(n - k), 'Andel: ' + fmt(n - k) + ' / ' + fmt(n) + ' = ' + d((100 - q) / 100) + ' = ' + pr(100 - q), 'Ett stort bortfall är en felkälla: de som inte svarar kan tycka annorlunda.', 'Svar: ' + pr(100 - q)],
          fel: [{ varde: q, text: 'Det är andelen som svarade (svarsfrekvensen). Bortfallet är de som inte svarade.' },
            { varde: n - k, text: 'Det är antalet som inte svarade. Gör om till procent.' }]
        });
      } },
      // C7 (tidigare A1): kan det vara slump? (given normal variation)
      { niva: 2, gen: function (r) {
        var S = r.pick([
          { f: 'Man singlar ett mynt 100 gånger. Med ett rättvist mynt blir antalet krona nästan alltid mellan 40 och 60.', lo: 40, hi: 60, inne: [44, 46, 54, 56, 58], ute: [68, 72, 75, 30, 27], enh: 'gånger krona', sak: 'myntet', vanlig: 'rättvist' },
          { f: 'Man kastar en tärning 600 gånger. Med en vanlig tärning blir antalet sexor nästan alltid mellan 80 och 120.', lo: 80, hi: 120, inne: [88, 93, 107, 112, 115], ute: [135, 142, 150, 65, 60], enh: 'sexor', sak: 'tärningen', vanlig: 'vanlig' },
          { f: 'En maskin gör normalt 2 % felaktiga skruvar. Av 1 000 skruvar blir det då nästan alltid mellan 10 och 30 felaktiga.', lo: 10, hi: 30, inne: [14, 18, 23, 26, 28], ute: [41, 45, 52, 60, 38], enh: 'felaktiga skruvar', sak: 'maskinen', vanlig: 'som vanligt' }
        ]);
        var inne = r.chance(0.5), x = r.pick(inne ? S.inne : S.ute);
        var R1 = 'Resultatet kan mycket väl bero på slumpen. Man kan inte säga att ' + S.sak + ' är fel',
          R2 = 'Resultatet är osannolikt om ' + S.sak + ' är ' + S.vanlig + '. Troligen är något fel med ' + S.sak;
        var ratt = inne ? R1 : R2;
        return val(r, {
          f: S.f + '<br>Ett försök gav <b>' + x + ' ' + S.enh + '</b>. Vad är rimligast att säga?',
          ratt: ratt,
          fel: [inne ? R2 : R1, inne ? 'Resultatet visar att ' + S.sak + ' säkert är ' + S.vanlig : 'Det är helt säkert att ' + S.sak + ' är fel – slumpen kan aldrig ge så', 'Man kan inte säga något alls, eftersom slumpen kan ge vad som helst'],
          l: ['Jämför resultatet med det vanliga intervallet ' + S.lo + '–' + S.hi + '.', 'Inom intervallet: kan vara slump. Långt utanför: troligen inte bara slump (signifikant). Men statistik ger aldrig total säkerhet.'],
          s: ['Vanligt intervall: ' + S.lo + '–' + S.hi + '. Resultatet: ' + x + '.',
            inne ? x + ' ligger inom intervallet. Det är ett vanligt slumpresultat.' : x + ' ligger långt utanför intervallet. Det händer nästan aldrig av slump.',
            inne ? 'Att något kan vara slump bevisar inte att allt är i ordning – men vi har inget skäl att tro att något är fel.' : 'Vi kan inte vara helt säkra, men skillnaden är signifikant.',
            'Svar: ' + ratt]
        });
      } },
      // A2: viktat resultat från grupper
      { niva: 3, gen: function (r) {
        var S = r.pick([
          ['En skola', 'elever på yrkesprogram', 'elever på högskoleförberedande program', 'vill ha längre lunch'],
          ['En kommun', 'boende i tätorten', 'boende på landsbygden', 'vill ha fler busslinjer'],
          ['Ett företag', 'anställda i produktionen', 'anställda på kontoret', 'vill ha fyradagarsvecka']
        ]);
        var T = r.pick([1000, 2000, 500]), f1 = r.pick([0.2, 0.3, 0.4, 0.6, 0.7]), n1 = T * f1, n2 = T - n1;
        var p1 = r.pick([20, 30, 40, 50, 60]), p2;
        do { p2 = r.pick([30, 50, 60, 70, 80]); } while (p2 === p1);
        var ja = n1 * p1 / 100 + n2 * p2 / 100, tot = rd(ja * 100 / T);
        return tal({
          f: S[0] + ' har ' + fmt(n1) + ' ' + S[1] + ' och ' + fmt(n2) + ' ' + S[2] + '. En undersökning visar att ' + p1 + ' % av ' + S[1] + ' och ' + p2 + ' % av ' + S[2] + ' ' + S[3] + '.<br>Hur många procent av <b>alla</b> ' + fmt(T) + ' ' + S[3] + '?',
          svar: tot, tol: H.AVR1, enhet: '%', calc: true,
          l: ['Grupperna är olika stora. Räkna antal i varje grupp, lägg ihop och dela med alla.', p1 + ' % av ' + fmt(n1) + ' och ' + p2 + ' % av ' + fmt(n2) + '.'],
          s: [d(p1 / 100) + ' · ' + fmt(n1) + ' = ' + fmt(n1 * p1 / 100), d(p2 / 100) + ' · ' + fmt(n2) + ' = ' + fmt(n2 * p2 / 100), 'Totalt: ' + fmt(ja) + ' av ' + fmt(T), fmt(ja) + ' / ' + fmt(T) + ' = ' + pr(tot), 'Svar: ' + pr(tot)],
          fel: [{ varde: (p1 + p2) / 2, text: 'Du har tagit medelvärdet av procenten. Grupperna är olika stora, så du måste räkna med antalen.' },
            { varde: ja, text: 'Det är antalet personer. Gör om till procent av ' + fmt(T) + '.' }]
        });
      } },
      // A3: förändring mellan mätningar
      { niva: 3, gen: function (r) {
        var m = rd(r.int(15, 30) / 10), a = rd(r.int(50, 250) / 10), liten = r.chance(0.5);
        var b = liten ? rd(a + r.int(2, Math.floor(m * 10) - 2) / 10) : rd(a + 2 * m + r.int(10, 40) / 10);
        var parti = r.pick(['Parti X', 'Parti Y', 'Parti Z']);
        var R1 = 'Rubriken är överdriven – ökningen är mindre än felmarginalen och kan bero på slumpen',
          R2 = 'Ökningen är mer än dubbla felmarginalen och beror troligen inte bara på slumpen';
        var ratt = liten ? R1 : R2;
        return val(r, {
          f: 'I mars fick ' + parti + ' <b>' + pr(a) + '</b> i en opinionsmätning. I april fick partiet <b>' + pr(b) + '</b>. Felmarginalen är <b>±' + fmt(m) + ' procentenheter</b> i båda mätningarna.<br>En tidning skriver: "' + parti + ' ökar!" Vad är rimligast att säga?',
          ratt: ratt,
          fel: [liten ? R2 : R1, 'Ökningen kan inte bero på slumpen, eftersom båda mätningarna gjordes på samma sätt', 'Varje ökning är verklig, eftersom felmarginalen tar ut sig när den är lika stor i båda mätningarna'],
          l: ['Räkna ut ökningen i procentenheter och jämför med felmarginalen. Titta också på intervallen.', 'Ökning: ' + fmt(b) + ' − ' + fmt(a) + ' procentenheter. Felmarginal: ±' + fmt(m) + '.'],
          s: ['Ökning: ' + fmt(b) + ' − ' + fmt(a) + ' = ' + fmt(rd(b - a)) + ' procentenheter.', 'Mars: ' + pr(rd(a - m)) + ' till ' + pr(rd(a + m)) + '. April: ' + pr(rd(b - m)) + ' till ' + pr(rd(b + m)) + '.',
            liten ? 'Intervallen överlappar mycket. Ökningen kan bero på slumpen i urvalet.' : 'Intervallen överlappar inte. Ökningen är troligen verklig.',
            'Svar: ' + ratt]
        });
      } },
      // A4: falskt positiva i vården
      { niva: 3, gen: function (r) {
        var N = 10000, prev = r.pick([1, 2, 5]), sens = r.pick([80, 90, 95]), fp = r.pick([2, 5, 10]);
        var sj = N * prev / 100, fr = N - sj, tp = sj * sens / 100, fpN = fr * fp / 100, pos = tp + fpN;
        var sjk = r.pick(['en viss sjukdom', 'en ovanlig infektion', 'en viss ämnesomsättningssjukdom']);
        return sann({
          f: 'Ett snabbtest används för ' + sjk + '. Av ' + fmt(N) + ' testade har <b>' + prev + ' %</b> sjukdomen. Testet visar positivt för <b>' + sens + ' %</b> av de sjuka. Det visar också (felaktigt) positivt för <b>' + fp + ' %</b> av de friska.<br>En person får ett positivt test. Hur stor är sannolikheten att personen verkligen är sjuk?',
          a: tp, b: pos, calc: true,
          l: ['Tänk dig ' + fmt(N) + ' personer och gör en tabell med raderna sjuk/frisk och kolumnerna positivt/negativt test. Räkna med antal, inte procent.', 'Sjuka: ' + prev + ' % av ' + fmt(N) + ' = ' + fmt(sj) + '. Friska: ' + fmt(fr) + '. Räkna ' + sens + ' % av de sjuka och ' + fp + ' % av de friska.'],
          s: ['Tabell för ' + fmt(N) + ' personer: sjuka ' + fmt(sj) + ' (positiva ' + fmt(tp) + ', negativa ' + fmt(sj - tp) + '), friska ' + fmt(fr) + ' (positiva ' + fmt(fpN) + ', negativa ' + fmt(fr - fpN) + ').', 'Sjuka: ' + fmt(sj) + '. Positiva bland sjuka: ' + d(sens / 100) + ' · ' + fmt(sj) + ' = ' + fmt(tp), 'Friska: ' + fmt(fr) + '. Positiva bland friska: ' + d(fp / 100) + ' · ' + fmt(fr) + ' = ' + fmt(fpN), 'Alla positiva: ' + fmt(tp) + ' + ' + fmt(fpN) + ' = ' + fmt(pos), 'P(sjuk om positiv) = sjuka positiva / alla positiva = ' + fmt(tp) + '/' + fmt(pos) + '. Många positiva är alltså friska!', 'Svar: ' + tre(tp, pos)],
          fel: [{ a: sens, b: 100, text: 'Det är andelen sjuka som testar positivt. Frågan gäller andelen sjuka bland ALLA positiva – räkna även med de friska som får positivt.' },
            { a: tp, b: N, text: 'Du har delat med alla testade. Dela med antalet positiva.' },
            { a: fpN, b: pos, text: 'Det är andelen positiva som är friska. Frågan gäller de sjuka.' }]
        });
      } },
      // A5: bortfall – hur mycket kan resultatet ändras?
      { niva: 3, gen: function (r) {
        var S = r.pick([
          ['En hyresvärd', 'hyresgäster', 'vill ha laddplatser för elbil', 'Hyresvärden'],
          ['En kommun', 'föräldrar', 'vill ha längre öppettider på fritids', 'Kommunen'],
          ['En frisörsalong', 'kunder', 'vill kunna boka tid i en app', 'Salongen'],
          ['Ett företag', 'anställda', 'vill ha flextid', 'Företaget']
        ]);
        var n = r.pick([200, 500, 1000]), q = r.pick([40, 50, 60, 70]), y = r.pick([60, 70, 80, 90]), hog = r.chance(0.5);
        var k = n * q / 100, j = k * y / 100, lo = rd(j * 100 / n), hi = rd((j + n - k) * 100 / n);
        var svar = hog ? hi : lo;
        return tal({
          f: S[0] + ' skickade en enkät till ' + fmt(n) + ' ' + S[1] + '. Bara ' + fmt(k) + ' svarade. Av dem svarade ' + fmt(j) + ' att de ' + S[2] + '. ' + S[3] + ' skriver: "' + y + ' % ' + S[2] + '."<br>Tänk dig att alla som inte svarade skulle ha svarat <b>' + (hog ? 'ja' : 'nej') + '</b>. Hur många procent av alla ' + fmt(n) + ' ' + S[2] + ' då?',
          svar: svar, tol: H.AVR1, enhet: '%', calc: true,
          l: ['Räkna med alla ' + fmt(n) + ' som fick enkäten, inte bara med dem som svarade. Bortfallet är ' + fmt(n) + ' − ' + fmt(k) + ' = ' + fmt(n - k) + ' personer.', hog ? 'Ja-svar: ' + fmt(j) + ' + ' + fmt(n - k) + '. Dela med ' + fmt(n) + '.' : 'Ja-svar: bara ' + fmt(j) + '. Dela med ' + fmt(n) + '.'],
          s: ['Bortfall: ' + fmt(n) + ' − ' + fmt(k) + ' = ' + fmt(n - k) + ' personer.',
            hog ? 'Om alla i bortfallet säger ja: ' + fmt(j) + ' + ' + fmt(n - k) + ' = ' + fmt(j + n - k) + ' ja av ' + fmt(n) + ' = ' + pr(hi) : 'Om alla i bortfallet säger nej: ' + fmt(j) + ' ja av ' + fmt(n) + ' = ' + pr(lo),
            'Det verkliga stödet kan alltså ligga någonstans mellan ' + pr(lo) + ' och ' + pr(hi) + '. Påståendet "' + y + ' %" bygger bara på dem som svarade.',
            'Med stort bortfall är resultatet osäkert. De som svarar har ofta starkare åsikter än de som inte svarar.',
            'Svar: ' + pr(svar)],
          fel: [{ varde: y, text: 'Det är andelen bland dem som svarade. Frågan gäller alla ' + fmt(n) + ', även bortfallet.' },
            { varde: hog ? j + n - k : j, text: 'Det är antalet personer. Gör om till procent av ' + fmt(n) + '.' },
            { varde: hog ? lo : hi, text: 'Kontrollera vad bortfallet antas svara. Här ska alla som inte svarade räknas som ' + (hog ? 'ja' : 'nej') + '.' }]
        });
      } }
    ];
  })();


  window.SANNOLIKHET_HJALP = H;
  window.SANNOLIKHET_UPPGIFTER = {
    moment: [
            { id: 'grund', namn: 'Vad är sannolikhet?', mallar: M.grund },
      { id: 'komplement', namn: 'Komplementhändelse', mallar: M.komplement },
      { id: 'frekvens', namn: 'Relativ frekvens och förväntat antal', mallar: M.frekvens },
      { id: 'utfallsrum', namn: 'Två steg: tabell och utfall', mallar: M.utfallsrum },
      { id: 'oberoende', namn: 'Oberoende händelser och träddiagram', mallar: M.oberoende },
      { id: 'beroende', namn: 'Beroende händelser', mallar: M.beroende },
      { id: 'spel', namn: 'Spel och lotterier', mallar: M.spel },
      { id: 'risk', namn: 'Risk och säkerhet', mallar: M.risk },
      { id: 'statistik', namn: 'Statistik i samhälle och arbetsliv', mallar: M.statistik }
    ].filter(function (m) { return m.mallar && m.mallar.length; })
  };
})();
