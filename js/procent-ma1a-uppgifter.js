/*
 * Procent – Matematik 1a. Uppgiftsbank för övningssidan.
 * Exponerar window.PROCENT_UPPGIFTER = { moment: [ { id, namn, mallar: [ { niva, gen(r) } ] } ] }
 * Slumpen kommer enbart från hjälpobjektet r (r.int, r.pick, r.chance, r.shuffle, r.namn).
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

  // Svensk formatering: 12 500 och 12,5 (avslutande nollor tas bort)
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

  // Fast antal decimaler, t.ex. 12,50
  function fmtFix(n, dec) {
    var v = rd(n, dec);
    var neg = v < 0;
    var parts = Math.abs(v).toFixed(dec).split('.');
    return (neg ? '−' : '') + gruppera(parts[0]) + (parts[1] ? ',' + parts[1] : '');
  }

  function kr(n) {
    var v = rd(n, 2);
    return (Math.abs(v - Math.round(v)) < 1e-9 ? fmt(v, 0) : fmtFix(v, 2)) + NBSP + 'kr';
  }

  function pr(p, dec) {
    return fmt(p, dec === undefined ? 2 : dec) + NBSP + '%';
  }

  function steg(r, a, b, s) {
    return rd(s * r.int(Math.ceil(a / s - 1e-9), Math.floor(b / s + 1e-9)));
  }

  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  function heltal(x) { return Math.abs(x - Math.round(x)) < 1e-9; }

  // Sant om x inte ligger nära ,5 (så att "avrunda till hela" blir entydigt)
  function inteHalv(x, steg10) {
    var f = Math.abs(x * (steg10 || 1)) % 1;
    return Math.abs(f - 0.5) > 0.03;
  }

  function sgd(a, b) { return b ? sgd(b, a % b) : a; }

  var AVR0 = 0.5, AVR1 = 0.05, AVR2 = 0.005, EXAKT = 0.001;

  // Språklig efterputs: "1 procentenheter" -> "1 procentenhet"
  function putsa(s) {
    if (typeof s !== 'string') return s;
    return s.replace(/(^|[^\d,\u00a0])1 procentenheter/g, '$11 procentenhet');
  }
  function putsaAlla(arr) { return Array.isArray(arr) ? arr.map(putsa) : arr; }

  function felLista(fel, svar, tol) {
    if (!fel) return undefined;
    var arr = Array.isArray(fel) ? fel : [fel];
    var ut = [];
    arr.forEach(function (f) {
      if (!f || typeof f.varde !== 'number' || !isFinite(f.varde)) return;
      var v = rd(f.varde);
      if (Math.abs(v - svar) <= 2 * tol + 1e-9) return;
      for (var i = 0; i < ut.length; i++) if (Math.abs(ut[i].varde - v) <= 2 * tol + 1e-9) return;
      ut.push({ varde: v, text: putsa(f.text) });
    });
    if (!ut.length) return undefined;
    return ut.length === 1 ? ut[0] : ut;
  }

  function tal(o) {
    var svar = rd(o.svar);
    var tol = o.tol || EXAKT;
    var q = {
      fraga: putsa(o.f),
      typ: 'tal',
      svar: svar,
      tolerans: tol,
      enhet: o.enhet === undefined ? '' : o.enhet,
      ledtradar: putsaAlla(o.l),
      losning: putsaAlla(o.s),
      raknare: !!o.calc
    };
    var vf = felLista(o.fel, svar, tol);
    if (vf) q.vanligtFel = vf;
    return q;
  }

  function val(r, o) {
    o.ratt = putsa(String(o.ratt));
    var opts = [o.ratt];
    (o.fel || []).concat(o.extra || []).forEach(function (t) {
      if (opts.length >= 4 || t === undefined || t === null) return;
      t = putsa(String(t));
      if (opts.indexOf(t) < 0) opts.push(t);
    });
    var bl = r.shuffle(opts);
    return {
      fraga: putsa(o.f),
      typ: 'val',
      alternativ: bl,
      ratt: bl.indexOf(o.ratt),
      ledtradar: putsaAlla(o.l),
      losning: putsaAlla(o.s),
      raknare: !!o.calc
    };
  }

  var VAROR = [
    ['en jacka', 'jackan', 500, 1500, 100],
    ['ett par skor', 'skorna', 400, 1600, 100],
    ['en mobil', 'mobilen', 3000, 12000, 500],
    ['en borrmaskin', 'borrmaskinen', 800, 2500, 100],
    ['ett par hörlurar', 'hörlurarna', 400, 1500, 100],
    ['en cykel', 'cykeln', 2000, 8000, 500],
    ['en surfplatta', 'surfplattan', 2000, 6000, 500],
    ['ett par arbetsskor', 'arbetsskorna', 600, 1800, 100],
    ['en vinterjacka', 'vinterjackan', 800, 2400, 100],
    ['en kaffebryggare', 'kaffebryggaren', 300, 1200, 100],
    ['en verktygslåda', 'verktygslådan', 400, 1400, 100],
    ['en spelkonsol', 'spelkonsolen', 3000, 6000, 500]
  ];

  function vara(r, minSteg) {
    var v = r.pick(VAROR);
    var s = Math.max(v[4], minSteg || 1);
    return { namn: v[0], best: v[1], pris: steg(r, v[2], v[3], s) };
  }

  var DEL_TIPS = {
    50: '50 % är hälften, så dela med 2.',
    25: '25 % är en fjärdedel, så dela med 4.',
    10: '10 % är en tiondel, så dela med 10.',
    20: '20 % är en femtedel, så dela med 5.',
    5: '5 % är en tjugondel, så dela med 20 (eller ta hälften av 10 %).',
    1: '1 % är en hundradel, så dela med 100.'
  };
  var DEL_MULT = { 50: 2, 25: 4, 10: 10, 20: 5, 5: 20, 1: 100 };

  // ===================== 1. BEGREPP =====================
  var begrepp = [
    { niva: 1, gen: function (r) {
      var p = r.pick([5, 8, 10, 12, 20, 25, 30, 35, 40, 45, 50, 60, 75, 90]);
      var d = rd(p / 100);
      return tal({
        f: 'Skriv <b>' + pr(p) + '</b> i decimalform.',
        svar: d, tol: 0.0001, enhet: '',
        l: ['Procent betyder hundradelar. 1 % = 0,01.', 'Dela ' + fmt(p) + ' med 100. Det är samma sak som att flytta decimalkommat två steg åt vänster.'],
        s: ['Procent betyder hundradelar.', pr(p) + ' = ' + fmt(p) + '/100', fmt(p) + ' / 100 = ' + fmt(d, 4), 'Svar: ' + fmt(d, 4)],
        fel: [{ varde: p / 10, text: 'Du har flyttat kommat bara ett steg. Procent är hundradelar, så du ska dela med 100.' },
          { varde: p, text: 'Du har skrivit procenttalet. I decimalform delar du procenttalet med 100.' }]
      });
    } },
    { niva: 1, gen: function (r) {
      var p = r.pick([4, 6, 15, 20, 25, 30, 45, 50, 65, 70, 80, 95]);
      var d = rd(p / 100);
      return tal({
        f: 'Skriv decimaltalet <b>' + fmt(d, 2) + '</b> i procentform.',
        svar: p, tol: EXAKT, enhet: '%',
        l: ['För att gå från decimalform till procent multiplicerar du med 100.', 'Räkna ' + fmt(d, 2) + ' · 100. Flytta kommat två steg åt höger.'],
        s: ['Från decimalform till procent: multiplicera med 100.', fmt(d, 2) + ' · 100 = ' + fmt(p), 'Svar: ' + pr(p)],
        fel: [{ varde: d, text: 'Du har skrivit decimaltalet igen. Multiplicera med 100 för att få procent.' },
          { varde: p / 10, text: 'Du har flyttat kommat bara ett steg. Multiplicera med 100, alltså två steg åt höger.' }]
      });
    } },
    { niva: 1, gen: function (r) {
      var b = r.pick([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [1, 20]]);
      var n = b[0], d = b[1], c = n * 100 / d;
      return val(r, {
        f: 'Vilket procenttal är lika med bråket <b>' + n + '/' + d + '</b>?',
        ratt: pr(c),
        fel: [pr(d), pr(Number('' + n + d)), pr(100 - c), pr(d * 10)],
        extra: [pr(c / 2), pr(c * 2)],
        l: ['Procent betyder hundradelar. Förläng bråket så att nämnaren blir 100.', 'Vad ska du multiplicera ' + d + ' med för att få 100? Multiplicera täljaren ' + n + ' med samma tal.'],
        s: ['Förläng så att nämnaren blir 100.', n + '/' + d + ' = ' + (n * 100 / d) + '/100', fmt(n * 100 / d) + '/100 = ' + pr(c), 'Svar: ' + pr(c)]
      });
    } },
    { niva: 1, gen: function (r) {
      var typ = r.int(0, 2), n, k, f;
      if (typ === 1) {
        n = r.pick([4, 5, 8, 10]); k = r.int(1, n - 1);
        f = 'En pizza är delad i ' + n + ' lika stora bitar. Du äter ' + k + ' ' + (k === 1 ? 'bit' : 'bitar') + '. Hur många procent av pizzan äter du?';
      } else if (typ === 0) {
        n = r.pick([4, 5, 10, 20, 25, 50]); k = r.int(1, n - 1);
        f = 'En figur består av ' + n + ' lika stora rutor. ' + k + ' av rutorna är färgade. Hur stor del av figuren är färgad? Svara i procent.';
      } else {
        n = r.pick([10, 20, 25, 50]); k = r.int(1, n - 1);
        f = 'En parkering har ' + n + ' platser. ' + k + ' av platserna är upptagna. Hur många procent av platserna är upptagna?';
      }
      var c = rd(k * 100 / n);
      return tal({
        f: f, svar: c, tol: 0.01, enhet: '%',
        l: ['Andelen = delen / det hela. Gör sedan om till procent.', 'Delen är ' + k + ' och det hela är ' + n + '. En enda del är 100/' + n + ' = ' + pr(100 / n) + '.'],
        s: ['Andelen = delen / det hela', k + '/' + n + ' = ' + fmt(k / n, 4), fmt(k / n, 4) + ' = ' + pr(c), 'Svar: ' + pr(c)],
        fel: { varde: k, text: 'Du har skrivit antalet. Räkna ut hur stor del ' + k + ' är av ' + n + ' och gör om till procent.' }
      });
    } },
    { niva: 1, gen: function (r) {
      if (r.chance(0.5)) {
        var x = r.int(1, 9);
        return tal({
          f: 'Skriv <b>' + x + ' ‰</b> (promille) i procent.',
          svar: rd(x / 10), tol: EXAKT, enhet: '%',
          l: ['Promille betyder tusendelar. 10 ‰ = 1 %.', 'Dela ' + x + ' med 10.'],
          s: ['1 ‰ = 1/1000 och 1 % = 10/1000. Alltså är 10 ‰ = 1 %.', x + ' / 10 = ' + fmt(x / 10), 'Svar: ' + pr(x / 10)],
          fel: { varde: x * 10, text: 'Du har multiplicerat med 10. En promille är mindre än en procent, så procenttalet blir mindre: dela med 10.' }
        });
      }
      var p = r.pick([0.5, 1, 2, 3, 4, 5, 8]);
      return tal({
        f: 'Hur många promille (‰) är <b>' + pr(p) + '</b>?',
        svar: rd(p * 10), tol: EXAKT, enhet: '‰',
        l: ['Promille betyder tusendelar. 1 % = 10 ‰.', 'Multiplicera ' + fmt(p) + ' med 10.'],
        s: ['1 % = 1/100 = 10/1000 = 10 ‰', fmt(p) + ' · 10 = ' + fmt(p * 10), 'Svar: ' + fmt(p * 10) + ' ‰'],
        fel: { varde: p / 10, text: 'Du har delat med 10. 1 % är 10 ‰, så du ska multiplicera med 10.' }
      });
    } },
    { niva: 1, gen: function (r) {
      var tab = [[50, '1/2'], [25, '1/4'], [75, '3/4'], [20, '1/5'], [10, '1/10'], [40, '2/5'], [5, '1/20']];
      var t = r.pick(tab);
      var andra = r.shuffle(tab.filter(function (x) { return x[0] !== t[0]; })).map(function (x) { return x[1]; });
      var g = sgd(t[0], 100);
      return val(r, {
        f: 'Vilket bråk är lika med <b>' + pr(t[0]) + '</b>?',
        ratt: t[1],
        fel: ['1/' + t[0], t[0] + '/10', andra[0]],
        extra: [andra[1], andra[2]],
        l: ['Skriv procenttalet som hundradelar: ' + pr(t[0]) + ' = ' + t[0] + '/100.', 'Förkorta ' + t[0] + '/100. Dela täljare och nämnare med samma tal.'],
        s: [pr(t[0]) + ' = ' + t[0] + '/100', 'Dela täljare och nämnare med ' + g + ': ' + t[0] + '/100 = ' + t[1], 'Svar: ' + t[1]]
      });
    } },
    // ---- nivå 2
    { niva: 2, gen: function (r) {
      if (r.chance(0.5)) {
        var d = r.pick([0.075, 0.125, 0.035, 0.005, 0.012, 1.2, 1.35, 2.5, 0.0625]);
        var p = rd(d * 100);
        return tal({
          f: 'Skriv <b>' + fmt(d, 4) + '</b> i procentform.',
          svar: p, tol: EXAKT, enhet: '%',
          l: ['Från decimalform till procent multiplicerar du med 100.', fmt(d, 4) + ' · 100 = ?' + (d > 1 ? ' Ett tal större än 1 blir mer än 100 %.' : '')],
          s: ['Multiplicera med 100 (flytta kommat två steg åt höger).', fmt(d, 4) + ' · 100 = ' + fmt(p, 2), 'Svar: ' + pr(p)],
          fel: [{ varde: d * 10, text: 'Du har flyttat kommat bara ett steg. Multiplicera med 100.' }, { varde: d, text: 'Du har skrivit decimaltalet. Multiplicera med 100 för att få procent.' }]
        });
      }
      var q = r.pick([2.5, 7.5, 0.8, 12.5, 150, 0.25, 105, 0.5]);
      var dd = rd(q / 100);
      return tal({
        f: 'Skriv <b>' + pr(q) + '</b> i decimalform.',
        svar: dd, tol: 0.00001, enhet: '',
        l: ['Dela procenttalet med 100.', fmt(q) + ' / 100 = ? Flytta kommat två steg åt vänster.'],
        s: [pr(q) + ' = ' + fmt(q) + '/100', fmt(q) + ' / 100 = ' + fmt(dd, 5), (q > 100 ? 'Mer än 100 % blir mer än 1 i decimalform.' : 'Mindre än 100 % blir mindre än 1 i decimalform.'), 'Svar: ' + fmt(dd, 5)],
        fel: [{ varde: q / 10, text: 'Du har delat med 10. Procent är hundradelar, dela med 100.' }, { varde: q / 1000, text: 'Du har flyttat kommat tre steg. Procent är hundradelar, så det ska vara två steg.' }]
      });
    } },
    { niva: 2, gen: function (r) {
      var b = r.pick([[1, 3], [2, 3], [1, 6], [5, 6], [3, 8], [5, 8], [7, 8], [1, 8], [2, 7], [4, 9], [5, 12], [7, 12], [3, 16]]);
      var n = b[0], d = b[1], c = rd(n / d * 100);
      return tal({
        f: 'Skriv bråket <b>' + n + '/' + d + '</b> i procent. Avrunda till en decimal.',
        svar: c, tol: AVR1, enhet: '%', calc: true,
        l: ['Gör först om bråket till decimalform genom att dela täljaren med nämnaren.', 'Räkna ' + n + ' / ' + d + ' på räknaren och multiplicera sedan med 100.'],
        s: [n + ' / ' + d + ' ≈ ' + fmt(n / d, 4), fmt(n / d, 4) + ' ≈ ' + pr(c, 2), 'Svar: ≈ ' + pr(c, 1)],
        fel: { varde: rd(d / n * 100), text: 'Du har delat åt fel håll. Det är täljaren (' + n + ') som ska delas med nämnaren (' + d + ').' }
      });
    } },
    { niva: 2, gen: function (r) {
      var hav = r.chance(0.6) ? ['världshaven', r.int(33, 37)] : ['Östersjön utanför Stockholm', r.int(5, 7)];
      var x = hav[1];
      var m = r.pick([2, 3, 4, 5, 10, 20]);
      var g = m * x;
      return tal({
        f: 'Vattnet i ' + hav[0] + ' innehåller ungefär ' + x + ' ‰ salt. Hur många gram salt finns det i ' + m + ' kg havsvatten?',
        svar: g, tol: EXAKT, enhet: 'g', calc: true,
        l: ['Promille betyder tusendelar: ' + x + ' ‰ = ' + x + '/1000 = ' + fmt(x / 1000, 3) + '.', 'Gör om ' + m + ' kg till gram. Multiplicera sedan med ' + fmt(x / 1000, 3) + '.'],
        s: ['Delen = andelen · det hela', x + ' ‰ = ' + fmt(x / 1000, 3), m + ' kg = ' + fmt(m * 1000) + ' g', fmt(x / 1000, 3) + ' · ' + fmt(m * 1000) + ' = ' + fmt(g), 'Svar: ' + fmt(g) + ' g'],
        fel: [{ varde: m * x * 10, text: 'Du har räknat som om det vore procent. Promille är tusendelar: dela med 1000, inte med 100.' },
          { varde: m * x / 1000, text: 'Det svaret är i kilogram. Frågan gäller gram: 1 kg = 1 000 g.' }]
      });
    } },
    { niva: 2, gen: function (r) {
      if (r.chance(0.5)) {
        var x = r.int(400, 430);
        return tal({
          f: 'Luften innehåller ungefär ' + x + ' ppm koldioxid. ppm betyder miljondelar. Hur många procent koldioxid innehåller luften?',
          svar: rd(x / 10000), tol: 0.000005, enhet: '%', calc: true,
          l: ['1 % = 1/100 = 10 000/1 000 000. Alltså är 1 % = 10 000 ppm.', 'Dela ' + x + ' med 10 000.'],
          s: ['1 % = 10 000 ppm', x + ' / 10 000 = ' + fmt(x / 10000, 5), 'Svar: ' + pr(x / 10000, 5)],
          fel: [{ varde: x / 100, text: 'Du har delat med 100. Men 1 % är 10 000 ppm, så du ska dela med 10 000.' },
            { varde: x / 1000, text: 'Du har delat med 1 000 (som för promille). 1 % är 10 000 ppm, så dela med 10 000.' }]
        });
      }
      var p = r.pick([0.01, 0.02, 0.05, 0.1, 0.25, 0.002]);
      return tal({
        f: 'Ett ämne finns i ett prov med halten ' + pr(p, 3) + '. Hur många ppm (miljondelar) är det?',
        svar: rd(p * 10000), tol: EXAKT, enhet: 'ppm', calc: true,
        l: ['1 % = 1/100 = 10 000/1 000 000 = 10 000 ppm.', 'Multiplicera ' + fmt(p, 3) + ' med 10 000.'],
        s: ['1 % = 10 000 ppm', fmt(p, 3) + ' · 10 000 = ' + fmt(p * 10000), 'Svar: ' + fmt(p * 10000) + ' ppm'],
        fel: { varde: p * 10, text: 'Du har räknat om till promille. ppm är miljondelar: 1 % = 10 000 ppm.' }
      });
    } },
    { niva: 2, gen: function (r) {
      var fr = [[20, '1/5'], [25, '1/4'], [40, '2/5'], [50, '1/2'], [60, '3/5'], [75, '3/4'], [80, '4/5']];
      var alla = [15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85];
      var F = r.pick(fr);
      var ovr = r.shuffle(alla.filter(function (v) { return v !== F[0]; })).slice(0, 3);
      var former = r.shuffle(['dec', 'proc', 'prom']);
      var items = [{ v: F[0], t: F[1] }];
      ovr.forEach(function (v, i) {
        var t = former[i] === 'dec' ? fmt(v / 100, 2) : former[i] === 'proc' ? pr(v) : fmt(v * 10) + ' ‰';
        items.push({ v: v, t: t });
      });
      var storst = r.chance(0.5);
      var sorted = items.slice().sort(function (a, b) { return a.v - b.v; });
      var ratt = storst ? sorted[3] : sorted[0];
      return val(r, {
        f: 'Vilket av talen är <b>' + (storst ? 'störst' : 'minst') + '</b>?',
        ratt: ratt.t,
        fel: items.filter(function (x) { return x !== ratt; }).map(function (x) { return x.t; }),
        l: ['Gör om alla tal till samma form, till exempel procent.', 'Kom ihåg: 0,35 = 35 %, 10 ‰ = 1 % och ett bråk gör du om genom att dela täljaren med nämnaren.'],
        s: ['Gör om alla till procent:'].concat(items.filter(function (x) { return x.t !== pr(x.v); }).map(function (x) { return x.t + ' = ' + pr(x.v); })).concat([(storst ? 'Störst' : 'Minst') + ' är ' + ratt.t + (ratt.t === pr(ratt.v) ? '' : ' = ' + pr(ratt.v)) + '.'])
      });
    } },
    // ---- nivå 3
    { niva: 3, gen: function (r) {
      var fr = [[1, 8, 12.5], [3, 8, 37.5], [5, 8, 62.5], [7, 8, 87.5], [1, 3, 100 / 3], [2, 3, 200 / 3], [1, 6, 100 / 6], [1, 40, 2.5], [3, 40, 7.5]];
      var F = r.pick(fr), v = F[2];
      var exakt = heltal(v * 10);
      var kand = [Math.floor(v), Math.ceil(v)];
      if (exakt) kand.push(v, v);
      var w = r.pick(kand);
      var form = r.pick(['prom', 'dec', 'proc']);
      var Bt = form === 'prom' ? fmt(w * 10, 1) + ' ‰' : form === 'dec' ? fmt(w / 100, 4) : pr(w);
      var At = F[0] + '/' + F[1];
      var namn = r.namn();
      var aForst = r.chance(0.5);
      var X = aForst ? At : Bt, Y = aForst ? Bt : At, xv = aForst ? v : w, yv = aForst ? w : v;
      var o1 = 'Ja, ' + X + ' är större än ' + Y + '.';
      var o2 = 'Nej, ' + Y + ' är större än ' + X + '.';
      var o3 = 'Nej, ' + X + ' och ' + Y + ' är lika stora.';
      var ratt = Math.abs(xv - yv) < 1e-9 ? o3 : (xv > yv ? o1 : o2);
      return val(r, {
        f: namn + ' säger att <b>' + X + '</b> är större än <b>' + Y + '</b>. Har ' + namn + ' rätt?',
        ratt: ratt, fel: [o1, o2, o3], calc: true,
        l: ['Gör om båda talen till procent innan du jämför.', 'Räkna ' + F[0] + ' / ' + F[1] + ' och gör om till procent. ' + (form === 'prom' ? 'Promille delar du med 10 för att få procent.' : form === 'dec' ? 'Decimaltal multiplicerar du med 100 för att få procent.' : 'Jämför sedan med ' + Bt + '.')],
        s: ['Gör om båda till procent.', At + ' = ' + F[0] + ' / ' + F[1] + (exakt ? ' = ' : ' ≈ ') + pr(v, 2), Bt + ' = ' + pr(w, 2),
          Math.abs(v - w) < 1e-9 ? 'Talen är lika stora.' : (v > w ? At + ' är störst.' : Bt + ' är störst.'), 'Rätt svar: ' + ratt]
      });
    } },
    { niva: 3, gen: function (r) {
      var m = r.pick([2, 4, 5]);
      var ppm = 10 * r.int(3, 90);
      var g = rd(ppm * m / 1000);
      var amne = r.pick(['bly', 'koppar', 'zink']);
      var andel = g / (m * 1000);
      return tal({
        f: 'Ett jordprov från en gammal verkstadstomt väger ' + m + ' kg. Provet innehåller ' + fmt(g, 3) + ' g ' + amne + '. Hur många ppm ' + amne + ' innehåller jorden? (ppm = miljondelar)',
        svar: ppm, tol: 0.01, enhet: 'ppm', calc: true,
        l: ['Andelen = delen / det hela. Delen och det hela måste ha samma enhet.', 'Gör om ' + m + ' kg till gram, räkna ut andelen och multiplicera med 1 000 000.'],
        s: ['Andelen = delen / det hela', m + ' kg = ' + fmt(m * 1000) + ' g', fmt(g, 3) + ' / ' + fmt(m * 1000) + ' = ' + fmt(andel, 7), 'ppm betyder miljondelar, så multiplicera med 1 000 000:', fmt(andel, 7) + ' · 1 000 000 = ' + fmt(ppm), 'Svar: ' + fmt(ppm) + ' ppm'],
        fel: [{ varde: ppm * 1000, text: 'Du har inte gjort om kilogram till gram. Delen och det hela måste ha samma enhet.' },
          { varde: rd(andel * 100), text: 'Det där är andelen i procent. Frågan gäller ppm, alltså miljondelar.' }]
      });
    } },
    { niva: 3, gen: function (r) {
      var fr = [[1, 12, 100 / 12], [1, 8, 12.5], [1, 6, 100 / 6], [1, 3, 100 / 3], [3, 8, 37.5], [1, 7, 100 / 7], [2, 9, 200 / 9]];
      var F = r.pick(fr), v = F[2];
      var base = Math.round(v);
      var cand = [-1.5, -1, -0.5, 0.5, 1, 1.5].map(function (o) { return base + o; }).filter(function (w) { return Math.abs(w - v) > 0.15 && w > 0; });
      var ws = r.shuffle(cand).slice(0, 3);
      var former = r.shuffle(['dec', 'proc', 'prom']);
      var items = [{ v: v, t: F[0] + '/' + F[1] }];
      ws.forEach(function (w, i) {
        var t = former[i] === 'dec' ? fmt(w / 100, 4) : former[i] === 'proc' ? pr(w, 1) : fmt(w * 10, 1) + ' ‰';
        items.push({ v: w, t: t });
      });
      var sorted = items.slice().sort(function (a, b) { return a.v - b.v; });
      function txt(arr) { return arr.map(function (x) { return x.t; }).join(';  '); }
      var ratt = txt(sorted);
      var fel = [txt(sorted.slice().reverse())];
      for (var i = 0; i < 30 && fel.length < 3; i++) {
        var t = txt(r.shuffle(items));
        if (t !== ratt && fel.indexOf(t) < 0) fel.push(t);
      }
      return val(r, {
        f: 'Vilket alternativ visar talen i ordning <b>från minst till störst</b>?',
        ratt: ratt, fel: fel, calc: true,
        l: ['Gör om alla tal till procent, gärna med en eller två decimaler.', 'Bråket: dela täljaren med nämnaren. Decimaltal: · 100. Promille: / 10.'],
        s: ['Gör om alla till procent:'].concat(items.filter(function (x) { return x.t !== pr(x.v, 1); }).map(function (x) { return x.t + (heltal(x.v * 10) ? ' = ' : ' ≈ ') + pr(x.v, 2); })).concat(['Från minst till störst: ' + ratt])
      });
    } },
    { niva: 3, gen: function (r) {
      var a = r.int(4, 8), b = r.int(5, 10), T = a * b, p = r.pick([25, 50]), k = 0, rest = 0;
      for (var i = 0; i < 200; i++) {
        k = r.int(Math.ceil(T * 0.2), Math.floor(T * 0.6));
        rest = T - k;
        if (rest % (p === 25 ? 4 : 2) === 0) break;
      }
      var roda = rest * p / 100, vita = rest - roda, svar = rd(vita / T * 100);
      return tal({
        f: 'Ett rutnät har ' + a + ' rader och ' + b + ' kolumner med lika stora rutor. ' + k + ' rutor är blå. Av de rutor som inte är blå är ' + p + ' % röda. Resten av rutorna är vita.<br>Hur många procent av rutnätet är vitt? Avrunda till en decimal.',
        svar: svar, tol: AVR1, enhet: '%', calc: true,
        l: ['Räkna först ut antalet rutor av varje färg. Andelen = delen / det hela.', 'Det finns ' + T + ' rutor. ' + p + ' % ska räknas på de ' + rest + ' rutor som inte är blå.'],
        s: ['Antal rutor: ' + a + ' · ' + b + ' = ' + T, 'Inte blå: ' + T + ' − ' + k + ' = ' + rest, 'Röda: ' + fmt(p / 100) + ' · ' + rest + ' = ' + fmt(roda), 'Vita: ' + rest + ' − ' + fmt(roda) + ' = ' + fmt(vita),
          'Andelen = delen / det hela = ' + fmt(vita) + ' / ' + T + ' ≈ ' + fmt(vita / T, 4), 'Svar: ≈ ' + pr(svar, 1)],
        fel: T - k - T * p / 100 <= 0 ? undefined : { varde: rd((T - k - T * p / 100) / T * 100), text: 'Du har räknat ' + p + ' % av hela rutnätet. Men ' + p + ' % gäller bara rutorna som inte är blå.' }
      });
    } },
    { niva: 3, gen: function (r) {
      var upp = r.chance(0.6);
      var q = upp ? r.pick([5, 8, 12, 24, 35, 40, 60, 150]) : r.pick([4, 15, 22, 30, 45]);
      var f = rd(upp ? 1 + q / 100 : 1 - q / 100);
      var ctx = r.pick([
        'Ett företag sålde ' + fmt(f, 2) + ' gånger så mycket i år som i fjol.',
        'En elfirma har ' + fmt(f, 2) + ' gånger så många uppdrag i år som förra året.',
        'Ett café hade ' + fmt(f, 2) + ' gånger så många kunder i december som i november.'
      ]);
      return tal({
        f: ctx + ' Hur många procent ' + (upp ? 'mer' : 'mindre') + ' är det?',
        svar: q, tol: EXAKT, enhet: '%',
        l: [fmt(f, 2) + ' gånger så mycket betyder ' + pr(f * 100) + ' av det gamla.', 'Jämför ' + pr(f * 100) + ' med 100 %. Hur stor är skillnaden?'],
        s: [fmt(f, 2) + ' = ' + pr(f * 100) + ' av det gamla värdet.', upp ? pr(f * 100) + ' − 100 % = ' + pr(q) : '100 % − ' + pr(f * 100) + ' = ' + pr(q), 'Svar: ' + pr(q) + (upp ? ' mer' : ' mindre')],
        fel: { varde: rd(f * 100), text: 'Du har skrivit hur många procent det är av det gamla (' + pr(f * 100) + '). Frågan gäller hur många procent ' + (upp ? 'mer' : 'mindre') + ' det är.' }
      });
    } }
  ];

  // ===================== 2. DELEN =====================
  var delen = [
    { niva: 1, gen: function (r) {
      var p = r.pick([10, 50, 25, 20, 5, 1]);
      var rng = { 10: [50, 900], 50: [20, 500], 25: [40, 800], 20: [50, 600], 5: [100, 1000], 1: [200, 5000] }[p];
      var B = steg(r, rng[0], rng[1], DEL_MULT[p]);
      var D = rd(B * p / 100);
      return tal({
        f: 'Beräkna <b>' + pr(p) + ' av ' + kr(B) + '</b>.',
        svar: D, tol: EXAKT, enhet: 'kr',
        l: ['Delen = andelen · det hela. ' + DEL_TIPS[p], 'Räkna ' + fmt(B) + ' / ' + DEL_MULT[p] + '.'],
        s: ['Delen = andelen · det hela', DEL_TIPS[p], fmt(B) + ' / ' + DEL_MULT[p] + ' = ' + fmt(D), 'Med decimalform: ' + fmt(p / 100) + ' · ' + fmt(B) + ' = ' + fmt(D), 'Svar: ' + kr(D)],
        fel: [{ varde: B - D, text: 'Du har dragit bort ' + pr(p) + ' från beloppet. Frågan gäller bara hur mycket ' + pr(p) + ' är.' },
          p === 1 ? { varde: B, text: 'Du har skrivit hela beloppet. 1 % är en hundradel, så dela med 100.' } : { varde: B / p, text: 'Du har delat med ' + p + '. Procent betyder hundradelar: ' + pr(p) + ' = ' + fmt(p / 100) + '.' }]
      });
    } },
    { niva: 1, gen: function (r) {
      var ctx = r.pick([
        { N: [20, 24, 25, 28, 30, 32], t: function (N, p) { return 'En klass har ' + N + ' elever. ' + p + ' % av eleverna cyklar till skolan. Hur många elever cyklar?'; }, e: 'elever' },
        { N: [40, 60, 80, 120, 200], t: function (N, p) { return 'En bilverkstad hade ' + N + ' kunder en vecka. ' + p + ' % av kunderna kom för att byta däck. Hur många kunder bytte däck?'; }, e: 'kunder' },
        { N: [20, 24, 30, 40], t: function (N, p) { return 'Ett fotbollslag spelade ' + N + ' matcher under säsongen och vann ' + p + ' % av dem. Hur många matcher vann laget?'; }, e: 'matcher' },
        { N: [80, 120, 160, 200, 240], t: function (N, p) { return 'En skolrestaurang serverade ' + N + ' luncher. ' + p + ' % av luncherna var vegetariska. Hur många vegetariska luncher serverades?'; }, e: 'luncher' },
        { N: [40, 50, 60, 80, 100], t: function (N, p) { return 'En vårdcentral tog emot ' + N + ' patienter en dag. ' + p + ' % av dem kom för att vaccinera sig. Hur många patienter vaccinerade sig?'; }, e: 'patienter' }
      ]);
      var N = 20, p = 10;
      for (var i = 0; i < 100; i++) { N = r.pick(ctx.N); p = r.pick([10, 20, 25, 50, 5, 75]); if (heltal(N * p / 100)) break; }
      if (!heltal(N * p / 100)) { N = ctx.N[0]; p = 50; }
      var D = N * p / 100;
      return tal({
        f: ctx.t(N, p), svar: D, tol: EXAKT, enhet: ctx.e,
        l: ['Delen = andelen · det hela.', p === 75 ? 'Räkna först 25 % (dela med 4) och ta det gånger 3.' : 'Börja med ' + N + '. ' + (DEL_TIPS[p] || '')],
        s: ['Delen = andelen · det hela', fmt(p / 100) + ' · ' + N + ' = ' + fmt(D), 'Svar: ' + fmt(D) + ' ' + ctx.e],
        fel: { varde: N - D, text: 'Du har räknat ut hur många som är kvar. Frågan gäller de ' + p + ' procenten.' }
      });
    } },
    { niva: 1, gen: function (r) {
      var p = r.pick([10, 50, 25, 20, 5]);
      var rng = { 10: [20, 300], 50: [20, 300], 25: [20, 400], 20: [20, 300], 5: [40, 400] }[p];
      var B = steg(r, rng[0], rng[1], DEL_MULT[p]);
      var D = B * p / 100;
      return val(r, {
        f: 'Vad är <b>' + pr(p) + ' av ' + fmt(B) + '</b>?',
        ratt: fmt(D), fel: [fmt(B / p), fmt(B - p), fmt(B - D), fmt(B * p / 10)], extra: [fmt(D * 2), fmt(D + 10)],
        l: ['Delen = andelen · det hela. ' + DEL_TIPS[p], 'Räkna ' + fmt(B) + ' / ' + DEL_MULT[p] + '.'],
        s: [DEL_TIPS[p], fmt(B) + ' / ' + DEL_MULT[p] + ' = ' + fmt(D), 'Svar: ' + fmt(D)]
      });
    } },
    { niva: 1, gen: function (r) {
      var T = r.pick([120, 140, 160, 180]);
      var p = r.pick([10, 20, 25, 50]);
      var D = T * p / 100;
      var namn = r.namn();
      var plats = r.pick(['på ett lager', 'på ett äldreboende', 'på en restaurang', 'på en bensinstation', 'på ett sjukhus']);
      return tal({
        f: namn + ' jobbar natt ' + plats + '. Timlönen är ' + kr(T) + '. På natten får ' + namn + ' ' + p + ' % i OB-tillägg. Hur mycket är OB-tillägget per timme?',
        svar: D, tol: EXAKT, enhet: 'kr',
        l: ['OB-tillägget är en del av timlönen. Delen = andelen · det hela.', DEL_TIPS[p] + ' Räkna ' + T + ' / ' + DEL_MULT[p] + '.'],
        s: ['Delen = andelen · det hela', fmt(p / 100) + ' · ' + T + ' = ' + fmt(D), 'Svar: ' + kr(D) + ' per timme'],
        fel: { varde: T + D, text: 'Det är hela timlönen med tillägget. Frågan gäller bara själva tillägget.' }
      });
    } },
    { niva: 1, gen: function (r) {
      var typ = r.int(0, 2), f, B, p, D, l2, enh = 'kr';
      var namn = r.namn();
      if (typ === 0) {
        B = steg(r, 80000, 300000, 1000); p = 1; D = B / 100;
        f = 'En begagnad bil kostar ' + kr(B) + '. Hur mycket är 1 % av priset?';
      } else if (typ === 1) {
        B = steg(r, 22000, 40000, 100); p = 10; D = B / 10;
        f = namn + ' tjänar ' + kr(B) + ' i månaden före skatt och vill spara 10 % av det. Hur mycket blir det per månad?';
      } else {
        B = steg(r, 100000, 900000, 10000); p = 1; D = B / 100;
        f = 'Ett lån på ' + kr(B) + ' har räntan 1 % per år. Hur mycket ränta blir det på ett år?';
      }
      l2 = p === 1 ? 'Dela ' + fmt(B) + ' med 100. Flytta kommat två steg åt vänster.' : 'Dela ' + fmt(B) + ' med 10. Flytta kommat ett steg åt vänster.';
      return tal({
        f: f, svar: D, tol: EXAKT, enhet: enh,
        l: ['Delen = andelen · det hela. ' + DEL_TIPS[p], l2],
        s: ['Delen = andelen · det hela', DEL_TIPS[p], fmt(B) + ' / ' + (p === 1 ? 100 : 10) + ' = ' + fmt(D), 'Svar: ' + kr(D)],
        fel: { varde: p === 1 ? B / 10 : B / 100, text: p === 1 ? 'Du har delat med 10. Det ger 10 %. För 1 % delar du med 100.' : 'Du har delat med 100. Det ger 1 %. För 10 % delar du med 10.' }
      });
    } },
    { niva: 1, gen: function (r) {
      var typ = r.int(0, 2), W, p, f, enh;
      if (typ === 0) {
        W = steg(r, 200, 1200, 100); p = r.pick([10, 20, 25, 50]); enh = 'kg';
        f = 'En betongblandning väger ' + fmt(W) + ' kg. ' + p + ' % av vikten är cement. Hur många kilogram cement innehåller blandningen?';
      } else if (typ === 1) {
        W = r.pick([10, 20, 40]); p = r.pick([10, 20, 25, 50]); enh = 'liter';
        f = 'En hink rymmer ' + W + ' liter färg. En målare har använt ' + p + ' % av färgen. Hur många liter har målaren använt?';
      } else {
        W = r.pick([400, 600, 800, 1000, 1200]); p = r.pick([10, 20, 25, 50]); enh = 'g';
        f = 'En bagare gör en deg som väger ' + fmt(W) + ' g. ' + p + ' % av degen är vatten. Hur många gram vatten innehåller degen?';
      }
      var D = rd(W * p / 100);
      return tal({
        f: f, svar: D, tol: EXAKT, enhet: enh,
        l: ['Delen = andelen · det hela. ' + DEL_TIPS[p], 'Räkna ' + fmt(W) + ' / ' + DEL_MULT[p] + '.'],
        s: ['Delen = andelen · det hela', fmt(p / 100) + ' · ' + fmt(W) + ' = ' + fmt(D), 'Svar: ' + fmt(D) + ' ' + enh],
        fel: { varde: W - D, text: 'Det där är resten. Frågan gäller de ' + p + ' procenten.' }
      });
    } },
    // ---- nivå 2
    { niva: 2, gen: function (r) {
      var namn = r.namn(), B, p, D, f;
      if (r.chance(0.5)) {
        for (var i = 0; i < 100; i++) {
          B = steg(r, 40000, 250000, 100); p = r.pick([3, 4, 5, 6, 7.5, 8, 12]); D = rd(B * p / 100);
          if (inteHalv(D)) break;
        }
        f = namn + ' är säljare och får ' + pr(p) + ' i provision på det som säljs. En månad säljer ' + namn + ' för ' + kr(B) + '. Hur stor blir provisionen? Avrunda till hela kronor.';
      } else {
        B = steg(r, 200000, 900000, 1000); p = r.pick([12, 15, 17, 23, 35]); D = rd(B * p / 100);
        f = 'En byggfirma delar ut ' + pr(p) + ' av årets vinst på ' + kr(B) + ' som bonus till personalen. Hur stor blir bonusen totalt? Avrunda till hela kronor.';
      }
      return tal({
        f: f, svar: D, tol: AVR0, enhet: 'kr', calc: true,
        l: ['Delen = andelen · det hela. Skriv procenten i decimalform.', pr(p) + ' = ' + fmt(p / 100, 3) + '. Multiplicera med ' + fmt(B) + '.'],
        s: ['Delen = andelen · det hela', pr(p) + ' = ' + fmt(p / 100, 3), fmt(p / 100, 3) + ' · ' + fmt(B) + ' = ' + fmt(D, 2), 'Svar: ≈ ' + kr(Math.round(D))],
        fel: [{ varde: B * p / 10, text: 'Du har skrivit procenten fel i decimalform. ' + pr(p) + ' = ' + fmt(p / 100, 3) + '.' }, { varde: B - D, text: 'Du har dragit bort procenten. Frågan gäller bara hur mycket ' + pr(p) + ' är.' }]
      });
    } },
    { niva: 2, gen: function (r) {
      var namn = r.namn(), P, p, f;
      if (r.chance(0.6)) {
        P = steg(r, 90000, 320000, 1000); p = r.pick([15, 20, 25, 30]);
        f = namn + ' ska köpa en begagnad bil för ' + kr(P) + '. Bilfirman kräver en kontantinsats på ' + p + ' %. Resten lånar ' + namn + '. Hur mycket måste ' + namn + ' låna?';
      } else {
        P = steg(r, 1200000, 3500000, 10000); p = 15;
        f = namn + ' ska köpa en bostadsrätt för ' + kr(P) + '. Kontantinsatsen måste vara minst 15 % av priset. Hur stort blir lånet om ' + namn + ' betalar exakt 15 % själv?';
      }
      var insats = P * p / 100, lan = P - insats;
      return tal({
        f: f, svar: lan, tol: AVR0, enhet: 'kr', calc: true,
        l: ['Räkna först ut kontantinsatsen (delen = andelen · det hela). Lånet är resten.', 'Kontantinsatsen är ' + fmt(p / 100) + ' · ' + fmt(P) + '. Du kan också räkna direkt med ' + (100 - p) + ' %.'],
        s: ['Kontantinsats: ' + fmt(p / 100) + ' · ' + fmt(P) + ' = ' + fmt(insats), 'Lån: ' + fmt(P) + ' − ' + fmt(insats) + ' = ' + fmt(lan), 'Eller direkt: ' + fmt((100 - p) / 100) + ' · ' + fmt(P) + ' = ' + fmt(lan), 'Svar: ' + kr(lan)],
        fel: { varde: insats, text: 'Det där är kontantinsatsen. Frågan gäller hur mycket som måste lånas, alltså resten.' }
      });
    } },
    { niva: 2, gen: function (r) {
      if (r.chance(0.5)) {
        var p = r.pick([1.5, 2, 2.5, 1.25]);
        var B = steg(r, 200, 6000, 20);
        var D = rd(B * p / 100);
        return tal({
          f: 'När du betalar med kort utomlands tar banken en avgift på ' + pr(p) + '. Du handlar för ' + kr(B) + '. Hur stor blir avgiften? Svara exakt, med decimaler om det behövs.',
          svar: D, tol: AVR2, enhet: 'kr', calc: true,
          l: ['Delen = andelen · det hela.', pr(p) + ' = ' + fmt(p / 100, 4) + '. Multiplicera med ' + fmt(B) + '.'],
          s: ['Delen = andelen · det hela', pr(p) + ' = ' + fmt(p / 100, 4), fmt(p / 100, 4) + ' · ' + fmt(B) + ' = ' + fmt(D, 2), 'Svar: ' + kr(D)],
          fel: { varde: B * p / 10, text: 'Du har gjort fel när du skrev procenten i decimalform: ' + pr(p) + ' = ' + fmt(p / 100, 4) + '.' }
        });
      }
      var H = steg(r, 1000000, 5000000, 10000);
      var st = H * 0.015, tot = st + 825;
      return tal({
        f: 'När man köper ett hus betalar man stämpelskatt för lagfarten. Den är 1,5 % av priset. Dessutom tillkommer en avgift på 825 kr. Ett hus kostar ' + kr(H) + '. Hur mycket kostar lagfarten totalt?',
        svar: tot, tol: AVR0, enhet: 'kr', calc: true,
        l: ['Räkna först ut 1,5 % av priset. Lägg sedan till avgiften.', '1,5 % = 0,015. Räkna 0,015 · ' + fmt(H) + '.'],
        s: ['Stämpelskatt: 0,015 · ' + fmt(H) + ' = ' + fmt(st), 'Totalt: ' + fmt(st) + ' + 825 = ' + fmt(tot), 'Svar: ' + kr(tot)],
        fel: { varde: st, text: 'Du har glömt avgiften på 825 kr.' }
      });
    } },
    { niva: 2, gen: function (r) {
      var V = r.pick([4.5, 5, 5.5, 6]);
      var grov = r.chance(0.4);
      var pm = grov ? 1 : 0.2;
      var ml = rd(V * 1000 * pm / 1000);
      return tal({
        f: 'Gränsen för ' + (grov ? 'grovt rattfylleri' : 'rattfylleri') + ' i Sverige är ' + fmt(pm, 1) + ' ‰ alkohol i blodet. En vuxen person har ungefär ' + fmt(V, 1) + ' liter blod. Hur många milliliter alkohol motsvarar ' + fmt(pm, 1) + ' ‰ av blodet?',
        svar: ml, tol: EXAKT, enhet: 'ml', calc: true,
        l: ['Promille betyder tusendelar. Delen = andelen · det hela.', fmt(pm, 1) + ' ‰ = ' + fmt(pm / 1000, 4) + '. Gör om ' + fmt(V, 1) + ' liter till milliliter.'],
        s: [fmt(V, 1) + ' liter = ' + fmt(V * 1000) + ' ml', fmt(pm, 1) + ' ‰ = ' + fmt(pm / 1000, 4), fmt(pm / 1000, 4) + ' · ' + fmt(V * 1000) + ' = ' + fmt(ml, 2), 'Svar: ' + fmt(ml, 2) + ' ml'],
        fel: [{ varde: ml * 10, text: 'Du har räknat som om det vore procent. Promille är tusendelar.' }, { varde: ml / 1000, text: 'Svaret är i liter. Frågan gäller milliliter.' }]
      });
    } },
    { niva: 2, gen: function (r) {
      var p = r.pick([8, 12, 35, 6, 15, 42, 3]);
      var B = steg(r, 120, 950, 10);
      var d = fmt(p / 100), dfel = fmt(p / 10);
      return val(r, {
        f: 'Vilken beräkning ger <b>' + pr(p) + ' av ' + fmt(B) + '</b>?',
        ratt: d + ' · ' + fmt(B), fel: [dfel + ' · ' + fmt(B), fmt(B) + ' / ' + p, p + ' · ' + fmt(B)],
        l: ['Delen = andelen · det hela. Andelen ska stå i decimalform.', pr(p) + ' = ' + p + '/100. Vilket decimaltal är det?'],
        s: ['Delen = andelen · det hela', pr(p) + ' = ' + p + '/100 = ' + d, 'Beräkningen blir ' + d + ' · ' + fmt(B) + ' = ' + fmt(p / 100 * B)]
      });
    } },
    { niva: 2, gen: function (r) {
      var A = r.int(12, 60), p = r.pick([8, 10, 12, 15]);
      var namn = r.namn();
      var tot = rd(A * (1 + p / 100));
      return tal({
        f: namn + ' ska lägga nytt golv i ett rum på ' + A + ' m². Man ska räkna med ' + p + ' % spill (bitar som sågas bort). Hur många m² golv ska ' + namn + ' köpa? Avrunda till en decimal.',
        svar: tot, tol: AVR1, enhet: 'm²', calc: true,
        l: ['Spillet läggs till golvytan. Räkna ut spillet eller använd ' + (100 + p) + ' %.', 'Spillet är ' + fmt(p / 100) + ' · ' + A + '. Lägg det till ' + A + ' m².'],
        s: ['Spill: ' + fmt(p / 100) + ' · ' + A + ' = ' + fmt(A * p / 100, 2) + ' m²', 'Totalt: ' + A + ' + ' + fmt(A * p / 100, 2) + ' = ' + fmt(tot, 2) + ' m²', 'Eller: ' + fmt(1 + p / 100) + ' · ' + A + ' = ' + fmt(tot, 2), 'Svar: ≈ ' + fmt(tot, 1) + ' m²'],
        fel: { varde: A * p / 100, text: 'Det där är bara spillet. ' + cap(namn) + ' ska köpa hela golvytan plus spillet.' }
      });
    } },
    { niva: 2, gen: function (r) {
      var nacl = r.chance(0.6);
      var p = nacl ? 0.9 : 5;
      var V = r.pick([250, 500, 1000, 1500]);
      var g = rd(V * p / 100);
      return tal({
        f: 'En sjuksköterska ska ge en patient ' + fmt(V) + ' ml ' + (nacl ? 'koksaltlösning med ' + pr(p) + ' salt' : 'glukoslösning med ' + pr(p) + ' glukos (socker)') + '. 1 ml lösning väger ungefär 1 g. Hur många gram ' + (nacl ? 'salt' : 'glukos') + ' innehåller lösningen?',
        svar: g, tol: EXAKT, enhet: 'g', calc: true,
        l: ['Delen = andelen · det hela. ' + fmt(V) + ' ml väger ungefär ' + fmt(V) + ' g.', pr(p) + ' = ' + fmt(p / 100, 3) + '. Multiplicera med ' + fmt(V) + '.'],
        s: [fmt(V) + ' ml ≈ ' + fmt(V) + ' g', 'Delen = andelen · det hela', fmt(p / 100, 3) + ' · ' + fmt(V) + ' = ' + fmt(g, 2), 'Svar: ' + fmt(g, 2) + ' g'],
        fel: { varde: V * p / 10, text: 'Kontrollera decimalformen: ' + pr(p) + ' = ' + fmt(p / 100, 3) + '.' }
      });
    } },
    // ---- nivå 3
    { niva: 3, gen: function (r) {
      var N, p1, p2;
      for (var i = 0; i < 300; i++) {
        N = steg(r, 120, 800, 10); p1 = r.pick([20, 25, 30, 35, 40, 45, 60, 75]); p2 = r.pick([10, 15, 20, 25, 40, 50]);
        if (heltal(N * p1 / 100) && heltal(N * p1 * p2 / 10000)) break;
      }
      if (!heltal(N * p1 * p2 / 10000)) { N = 400; p1 = 25; p2 = 20; }
      var g1 = N * p1 / 100, g2 = g1 * p2 / 100;
      var ctx = r.chance(0.5)
        ? { t: 'Ett företag har ' + N + ' anställda. ' + p1 + ' % av dem arbetar i produktionen. Av de anställda i produktionen arbetar ' + p2 + ' % nattskift. Hur många arbetar nattskift i produktionen?', e: 'personer' }
        : { t: 'En gymnasieskola har ' + N + ' elever. ' + p1 + ' % av eleverna går ett yrkesprogram. Av dem går ' + p2 + ' % el- och energiprogrammet. Hur många elever går el- och energiprogrammet?', e: 'elever' };
      return tal({
        f: ctx.t, svar: g2, tol: EXAKT, enhet: ctx.e, calc: true,
        l: ['Räkna i två steg. Det andra procenttalet gäller bara den första gruppen.', 'Räkna först ' + fmt(p1 / 100) + ' · ' + N + '. Ta sedan ' + p2 + ' % av det svaret.'],
        s: ['Steg 1: ' + fmt(p1 / 100) + ' · ' + N + ' = ' + fmt(g1), 'Steg 2: ' + fmt(p2 / 100) + ' · ' + fmt(g1) + ' = ' + fmt(g2), 'Svar: ' + fmt(g2) + ' ' + ctx.e],
        fel: [{ varde: N * p2 / 100, text: 'Du har räknat ' + p2 + ' % av alla. Men ' + p2 + ' % gäller bara gruppen från steg 1.' }, { varde: N * (p1 + p2) / 100, text: 'Du har lagt ihop procentsatserna. Räkna i två steg i stället.' }]
      });
    } },
    { niva: 3, gen: function (r) {
      var N = steg(r, 8000, 40000, 100), a = r.int(15, 22), b = r.int(18, 26);
      var mitt = N * (100 - a - b) / 100;
      return tal({
        f: 'En kommun har ' + fmt(N) + ' invånare. ' + a + ' % av invånarna är under 18 år och ' + b + ' % är över 65 år. Hur många invånare är mellan 18 och 65 år?',
        svar: mitt, tol: EXAKT, enhet: 'invånare', calc: true,
        l: ['Räkna först ut hur många procent som är mellan 18 och 65 år.', '100 % − ' + a + ' % − ' + b + ' % = ? Ta sedan den andelen av ' + fmt(N) + '.'],
        s: ['Andel mellan 18 och 65: 100 − ' + a + ' − ' + b + ' = ' + (100 - a - b) + ' %', 'Delen = andelen · det hela', fmt((100 - a - b) / 100) + ' · ' + fmt(N) + ' = ' + fmt(mitt), 'Svar: ' + fmt(mitt) + ' invånare'],
        fel: { varde: N * (a + b) / 100, text: 'Det där är antalet som är under 18 eller över 65. Frågan gäller de andra.' }
      });
    } },
    { niva: 3, gen: function (r) {
      var a = r.pick([12, 15, 24, 36, 48, 64, 80]), b = r.pick([25, 50, 20, 40, 75]);
      var v = rd(a * b / 100), namn = r.namn();
      var lika = r.chance(0.5);
      var X = a + ' % av ' + b, Y = b + ' % av ' + a;
      var f = lika ? namn + ' säger: "' + X + ' är lika mycket som ' + Y + '." Vilket påstående stämmer?'
        : namn + ' säger: "' + X + ' är mer än ' + Y + '." Vilket påstående stämmer?';
      var ratt = lika ? 'Båda blir ' + fmt(v) + ', så ' + namn + ' har rätt.' : 'Båda blir ' + fmt(v) + ', så ' + namn + ' har fel.';
      return val(r, {
        f: f, ratt: ratt,
        fel: [lika ? namn + ' har fel, ' + X + ' är mer.' : namn + ' har rätt, ' + X + ' är mer.', namn + ' har fel, ' + Y + ' är mer.', namn + ' har fel, det går inte att jämföra.'],
        l: ['Räkna ut båda. Delen = andelen · det hela.', 'Räkna ' + fmt(a / 100) + ' · ' + b + ' och ' + fmt(b / 100) + ' · ' + a + '.'],
        s: [X + ' = ' + fmt(a / 100) + ' · ' + b + ' = ' + fmt(v), Y + ' = ' + fmt(b / 100) + ' · ' + a + ' = ' + fmt(v), 'Båda är ' + a + ' · ' + b + ' / 100, så de blir alltid lika.', 'Rätt svar: ' + ratt]
      });
    } },
    { niva: 3, gen: function (r) {
      var tot = steg(r, 1200, 4800, 200), c = r.int(12, 18), w = r.int(6, 10);
      var ball = tot * (100 - c - w) / 100;
      return tal({
        f: 'Ett betongrecept består av ' + c + ' % cement, ' + w + ' % vatten och resten ballast (sten och grus). Hur många kilogram ballast går det åt till ' + fmt(tot / 1000, 1) + ' ton betong?',
        svar: ball, tol: EXAKT, enhet: 'kg', calc: true,
        l: ['Räkna ut hur många procent ballasten är. Gör om ton till kilogram.', 'Ballast: 100 − ' + c + ' − ' + w + ' procent. 1 ton = 1 000 kg.'],
        s: [fmt(tot / 1000, 1) + ' ton = ' + fmt(tot) + ' kg', 'Ballast: 100 − ' + c + ' − ' + w + ' = ' + (100 - c - w) + ' %', fmt((100 - c - w) / 100) + ' · ' + fmt(tot) + ' = ' + fmt(ball), 'Svar: ' + fmt(ball) + ' kg'],
        fel: [{ varde: ball / 1000, text: 'Svaret är i ton. Frågan gäller kilogram.' }, { varde: tot * (c + w) / 100, text: 'Det där är cement och vatten. Frågan gäller resten, ballasten.' }]
      });
    } },
    { niva: 3, gen: function (r) {
      var R = r.pick([100, 220, 330, 470, 680, 1000, 2200]), t = r.pick([2, 5, 10]);
      var lo = R * (1 - t / 100), hi = R * (1 + t / 100);
      var antal = r.int(4, 5), inne = 0, vals = [];
      for (var i = 0; i < antal; i++) {
        var innanfor = i === 0 || r.chance(0.5);
        var rel = innanfor ? r.int(-Math.round(t * 0.8 * 10), Math.round(t * 0.8 * 10)) / 10 : (r.chance(0.5) ? 1 : -1) * r.int(Math.round(t * 1.25 * 10), Math.round(t * 2 * 10)) / 10;
        var m = rd(R * (1 + rel / 100), R >= 1000 ? 0 : 1);
        if (m >= lo - 1e-9 && m <= hi + 1e-9) inne++;
        vals.push(m);
      }
      return tal({
        f: 'En elektriker har motstånd som ska vara ' + fmt(R) + ' Ω med toleransen ±' + t + ' %. Hon mäter ' + antal + ' motstånd och får:<br><b>' + vals.map(function (v) { return fmt(v, 1) + ' Ω'; }).join(';  ') + '</b><br>Hur många av motstånden ligger inom toleransen?',
        svar: inne, tol: EXAKT, enhet: 'st', calc: true,
        l: ['Räkna ut det minsta och det största tillåtna värdet.', t + ' % av ' + fmt(R) + ' är ' + fmt(R * t / 100, 1) + ' Ω. Dra bort och lägg till.'],
        s: [t + ' % av ' + fmt(R) + ' = ' + fmt(t / 100) + ' · ' + fmt(R) + ' = ' + fmt(R * t / 100, 1) + ' Ω', 'Minsta: ' + fmt(R) + ' − ' + fmt(R * t / 100, 1) + ' = ' + fmt(lo, 1) + ' Ω', 'Största: ' + fmt(R) + ' + ' + fmt(R * t / 100, 1) + ' = ' + fmt(hi, 1) + ' Ω',
          'Inom gränserna: ' + (vals.filter(function (v) { return v >= lo - 1e-9 && v <= hi + 1e-9; }).map(function (v) { return fmt(v, 1); }).join('; ') || 'inga'), 'Svar: ' + inne + ' st']
      });
    } },
    { niva: 3, gen: function (r) {
      var T, h1, h2, p1, p2;
      for (var i = 0; i < 100; i++) { T = steg(r, 140, 190, 2); h1 = r.int(3, 8); h2 = r.int(2, 6); p1 = r.pick([20, 25, 30]); p2 = r.pick([40, 45, 50]); if (inteHalv(T * (h1 * p1 + h2 * p2) / 100)) break; }
      var namn = r.namn();
      var ob1 = T * h1 * p1 / 100, ob2 = T * h2 * p2 / 100, ob = rd(ob1 + ob2);
      return tal({
        f: namn + ' jobbar på ett äldreboende och har timlönen ' + kr(T) + '. En vecka jobbar ' + namn + ' ' + h1 + ' timmar kväll med ' + p1 + ' % OB-tillägg och ' + h2 + ' timmar natt med ' + p2 + ' % OB-tillägg. Hur mycket OB-tillägg får ' + namn + ' totalt den veckan? Avrunda till hela kronor.',
        svar: ob, tol: AVR0, enhet: 'kr', calc: true,
        l: ['Räkna ut tillägget per timme för kväll och natt var för sig.', 'Kväll: ' + fmt(p1 / 100) + ' · ' + T + ' kr per timme. Natt: ' + fmt(p2 / 100) + ' · ' + T + ' kr per timme. Multiplicera med antalet timmar.'],
        s: ['Kväll: ' + fmt(p1 / 100) + ' · ' + T + ' = ' + fmt(T * p1 / 100, 2) + ' kr/h', fmt(T * p1 / 100, 2) + ' · ' + h1 + ' = ' + fmt(ob1, 2) + ' kr', 'Natt: ' + fmt(p2 / 100) + ' · ' + T + ' = ' + fmt(T * p2 / 100, 2) + ' kr/h', fmt(T * p2 / 100, 2) + ' · ' + h2 + ' = ' + fmt(ob2, 2) + ' kr', 'Totalt: ' + fmt(ob1, 2) + ' + ' + fmt(ob2, 2) + ' = ' + fmt(ob, 2), 'Svar: ≈ ' + kr(Math.round(ob))],
        fel: { varde: T * (h1 + h2) + ob, text: 'Du har räknat med hela lönen. Frågan gäller bara OB-tillägget.' }
      });
    } }
  ];

  // ===================== 3. ANDELEN =====================
  function andelLosning(P, B, svar, dec, enh) {
    var s = ['Andelen = delen / det hela', fmt(P, 2) + ' / ' + fmt(B, 2) + (heltal(P / B * 1e4) ? ' = ' : ' ≈ ') + fmt(P / B, 4)];
    s.push(fmt(P / B, 4) + ' = ' + pr(P / B * 100, 2));
    s.push('Svar: ' + (dec !== undefined && !heltal(svar * Math.pow(10, dec)) ? '≈ ' : '') + pr(svar, dec === undefined ? 2 : dec) + (enh || ''));
    return s;
  }

  var andel = [
    { niva: 1, gen: function (r) {
      var B = 20, pc = 10, P = 2;
      for (var i = 0; i < 100; i++) {
        B = r.pick([10, 20, 25, 40, 50, 80, 100, 200, 400, 500]); pc = r.pick([5, 10, 20, 25, 50, 75, 1, 2]);
        P = B * pc / 100; if (heltal(P) && P > 0 && P < B) break;
      }
      if (!(heltal(P) && P > 0)) { B = 80; pc = 25; P = 20; }
      return tal({
        f: 'Hur många procent är <b>' + fmt(P) + '</b> av <b>' + fmt(B) + '</b>?',
        svar: pc, tol: EXAKT, enhet: '%',
        l: ['Andelen = delen / det hela. Delen är ' + fmt(P) + ' och det hela är ' + fmt(B) + '.', 'Skriv ' + fmt(P) + '/' + fmt(B) + ' och förläng eller förkorta så att nämnaren blir 100.'],
        s: andelLosning(P, B, pc),
        fel: { varde: B / P * 100, text: 'Du har delat åt fel håll. Det är delen (' + fmt(P) + ') som ska delas med det hela (' + fmt(B) + ').' }
      });
    } },
    { niva: 1, gen: function (r) {
      var ctx = r.pick([
        { N: [20, 25, 40, 50], t: function (B, P) { return 'Av ' + B + ' elever i en klass har ' + P + ' körkort. Hur många procent av eleverna har körkort?'; } },
        { N: [20, 40, 50, 100], t: function (B, P) { return 'En dag lämnades ' + B + ' bilar in på en verkstad. ' + P + ' av dem var elbilar. Hur många procent var elbilar?'; } },
        { N: [50, 100, 200, 400], t: function (B, P) { return 'En butik hade ' + B + ' kunder på en förmiddag. ' + P + ' av dem betalade med kontanter. Hur många procent betalade med kontanter?'; } },
        { N: [20, 25, 40, 50], t: function (B, P) { return 'På en arbetsplats finns ' + B + ' anställda. ' + P + ' av dem jobbar deltid. Hur många procent jobbar deltid?'; } }
      ]);
      var B = 20, P = 5, pc = 25;
      for (var i = 0; i < 100; i++) {
        B = r.pick(ctx.N); pc = r.pick([5, 10, 20, 25, 30, 40, 50, 60, 75]); P = B * pc / 100;
        if (heltal(P) && P > 0) break;
      }
      if (!heltal(P)) { B = ctx.N[0]; pc = 50; P = B / 2; }
      return tal({
        f: ctx.t(B, P), svar: pc, tol: EXAKT, enhet: '%',
        l: ['Andelen = delen / det hela.', 'Skriv bråket ' + P + '/' + B + '. Förläng eller förkorta så att nämnaren blir 100.'],
        s: andelLosning(P, B, pc),
        fel: [{ varde: B / P * 100, text: 'Du har delat åt fel håll. Dela delen med det hela.' }, { varde: P, text: 'Du har skrivit antalet. Räkna ut hur stor andel ' + P + ' är av ' + B + '.' }]
      });
    } },
    { niva: 1, gen: function (r) {
      var B = 120, pc = 25, P = 30;
      for (var i = 0; i < 100; i++) {
        B = r.pick([40, 60, 80, 120, 160, 200, 300]); pc = r.pick([10, 20, 25, 50, 75]); P = B * pc / 100;
        if (heltal(P)) break;
      }
      return val(r, {
        f: 'Hur stor andel är <b>' + fmt(P) + '</b> av <b>' + fmt(B) + '</b>?',
        ratt: pr(pc), fel: [pr(B / P), pr(P), pr(100 - pc), pr(B - P)], extra: [pr(pc * 2), pr(pc / 2)],
        l: ['Andelen = delen / det hela.', 'Räkna ' + fmt(P) + ' / ' + fmt(B) + ' och gör om till procent.'],
        s: andelLosning(P, B, pc)
      });
    } },
    { niva: 1, gen: function (r) {
      var v = vara(r, 100), pris = v.pris, pc = 10, rab = 0;
      for (var i = 0; i < 100; i++) { pc = r.pick([10, 20, 25, 50]); rab = pris * pc / 100; if (heltal(rab)) break; }
      return tal({
        f: cap(v.namn) + ' kostar ' + kr(pris) + '. På rean får du ' + kr(rab) + ' i rabatt. Hur många procent rabatt får du?',
        svar: pc, tol: EXAKT, enhet: '%',
        l: ['Andelen = delen / det hela. Rabatten är delen och det ordinarie priset är det hela.', 'Räkna ' + fmt(rab) + ' / ' + fmt(pris) + '.'],
        s: andelLosning(rab, pris, pc),
        fel: { varde: rab / (pris - rab) * 100, text: 'Du har jämfört med det nya priset. Rabatten ska jämföras med det ordinarie priset ' + kr(pris) + '.' }
      });
    } },
    { niva: 1, gen: function (r) {
      var max = r.pick([20, 25, 40, 50]);
      var s = r.int(Math.ceil(max * 0.3), max - 1);
      if (max === 40 && s % 2 === 1) s += (s + 1 < max ? 1 : -1);
      var pc = rd(s / max * 100);
      return tal({
        f: 'Du fick ' + s + ' poäng av ' + max + ' möjliga på ett prov. Hur många procent av poängen fick du?',
        svar: pc, tol: EXAKT, enhet: '%',
        l: ['Andelen = delen / det hela. Dina poäng är delen.', 'En poäng är 100/' + max + ' = ' + pr(100 / max) + '. Hur mycket blir ' + s + ' poäng?'],
        s: ['Andelen = delen / det hela', s + ' / ' + max + ' = ' + fmt(s / max, 4), fmt(s / max, 4) + ' = ' + pr(pc), 'Svar: ' + pr(pc)],
        fel: { varde: max / s * 100, text: 'Du har delat åt fel håll. Dela dina poäng med maxpoängen.' }
      });
    } },
    // ---- nivå 2
    { niva: 2, gen: function (r) {
      var B = r.int(150, 900), P = r.int(Math.ceil(B * 0.08), Math.floor(B * 0.6));
      var namn = r.namn();
      var t = r.pick([
        'En butik hade ' + B + ' kunder en dag. ' + P + ' av dem handlade något på rea. Hur många procent av kunderna handlade på rea?',
        'I ett elevrådsval röstade ' + B + ' elever. ' + namn + ' fick ' + P + ' röster. Hur många procent av rösterna fick ' + namn + '?',
        'En målare ska måla ' + B + ' m² vägg. Hittills har ' + P + ' m² målats. Hur många procent av väggytan är målad?'
      ]);
      var pc = rd(P / B * 100);
      return tal({
        f: t + ' Avrunda till en decimal.', svar: pc, tol: AVR1, enhet: '%', calc: true,
        l: ['Andelen = delen / det hela.', 'Räkna ' + P + ' / ' + B + ' och multiplicera med 100.'],
        s: andelLosning(P, B, pc, 1),
        fel: { varde: B / P * 100, text: 'Du har delat åt fel håll. Dela delen (' + P + ') med det hela (' + B + ').' }
      });
    } },
    { niva: 2, gen: function (r) {
      var L = steg(r, 23000, 39000, 100), sats = r.int(290, 335) / 10;
      var S = Math.round(L * sats / 100);
      var namn = r.namn();
      var pc = rd(S / L * 100);
      return tal({
        f: namn + ' har en månadslön på ' + kr(L) + ' före skatt. Skatten är ' + kr(S) + '. Hur många procent skatt betalar ' + namn + '? Avrunda till en decimal.',
        svar: pc, tol: AVR1, enhet: '%', calc: true,
        l: ['Andelen = delen / det hela. Skatten är delen och lönen före skatt är det hela.', 'Räkna ' + fmt(S) + ' / ' + fmt(L) + '.'],
        s: andelLosning(S, L, pc, 1),
        fel: { varde: S / (L - S) * 100, text: 'Du har jämfört med lönen efter skatt. Skatten räknas på lönen före skatt.' }
      });
    } },
    { niva: 2, gen: function (r) {
      var S = r.int(30, 80), H = r.int(Math.ceil(S * 0.4), Math.floor(S * 0.88));
      var namn = r.namn();
      var bask = r.chance(0.5);
      var t = bask
        ? namn + ' spelar basket. Under säsongen tog ' + namn + ' ' + S + ' skott och satte ' + H + ' av dem. Hur många procent av skotten satte ' + namn + '?'
        : namn + ' är målvakt i handboll. Under en turnering fick ' + namn + ' ' + S + ' skott på sig och räddade ' + H + ' av dem. Hur många procent av skotten räddade ' + namn + '?';
      var pc = rd(H / S * 100);
      return tal({
        f: t + ' Avrunda till en decimal.', svar: pc, tol: AVR1, enhet: '%', calc: true,
        l: ['Andelen = delen / det hela.', 'Räkna ' + H + ' / ' + S + ' och gör om till procent.'],
        s: andelLosning(H, S, pc, 1),
        fel: [{ varde: S / H * 100, text: 'Du har delat åt fel håll.' }, { varde: (S - H) / S * 100, text: bask ? 'Det där är andelen skott som missade. Frågan gäller andelen skott som gick in.' : 'Det där är andelen skott som gick in i mål. Frågan gäller andelen räddningar.' }]
      });
    } },
    { niva: 2, gen: function (r) {
      var M = r.pick([30, 40, 45, 50, 60, 75]), h = r.pick([8, 7.5, 8.5]);
      var min = h * 60, pc = rd(M / min * 100);
      return tal({
        f: 'En arbetsdag på ett lager är ' + fmt(h, 1) + ' timmar. Rasterna är sammanlagt ' + M + ' minuter. Hur många procent av arbetsdagen är rast? Avrunda till en decimal.',
        svar: pc, tol: AVR1, enhet: '%', calc: true,
        l: ['Delen och det hela måste ha samma enhet. Gör om timmar till minuter.', fmt(h, 1) + ' timmar = ' + fmt(min) + ' minuter. Räkna ' + M + ' / ' + fmt(min) + '.'],
        s: [fmt(h, 1) + ' h = ' + fmt(h, 1) + ' · 60 = ' + fmt(min) + ' min'].concat(andelLosning(M, min, pc, 1)),
        fel: { varde: M / h, text: 'Du har delat minuter med timmar. Gör om till samma enhet: ' + fmt(h, 1) + ' h = ' + fmt(min) + ' min.' }
      });
    } },
    { niva: 2, gen: function (r) {
      var B = steg(r, 800, 2000, 10), a = r.int(Math.floor(B * 0.15), Math.floor(B * 0.35)), b = r.int(Math.floor(B * 0.1), Math.floor(B * 0.25));
      var rest = B - a - b, pc = rd(rest / B * 100);
      return tal({
        f: 'En bilhandlare sålde ' + fmt(B) + ' bilar under ett år. ' + a + ' var elbilar och ' + b + ' var laddhybrider. Hur många procent av bilarna var varken elbilar eller laddhybrider? Avrunda till en decimal.',
        svar: pc, tol: AVR1, enhet: '%', calc: true,
        l: ['Räkna först ut hur många bilar som var varken elbilar eller laddhybrider.', fmt(B) + ' − ' + a + ' − ' + b + ' = ? Räkna sedan andelen.'],
        s: ['Övriga: ' + fmt(B) + ' − ' + a + ' − ' + b + ' = ' + fmt(rest)].concat(andelLosning(rest, B, pc, 1)),
        fel: { varde: (a + b) / B * 100, text: 'Det där är andelen elbilar och laddhybrider. Frågan gäller de övriga bilarna.' }
      });
    } },
    { niva: 2, gen: function (r) {
      var ratt, mat, enh, t;
      if (r.chance(0.5)) {
        ratt = steg(r, 2, 5, 0.05); var e = r.int(2, 15) / 100; mat = rd(ratt + (r.chance(0.5) ? e : -e)); enh = 'kg';
        t = 'En våg visar ' + fmtFix(mat, 2) + ' kg när man väger en vikt som egentligen väger ' + fmtFix(ratt, 2) + ' kg.';
      } else {
        ratt = 230; mat = r.pick([222, 224, 226, 234, 236, 238, 241]); enh = 'V';
        t = 'En elektriker mäter spänningen i ett uttag till ' + mat + ' V. Den ska vara 230 V.';
      }
      var fel = Math.abs(mat - ratt), pc = rd(fel / ratt * 100);
      return tal({
        f: t + ' Hur stort är mätfelet i procent? Jämför med det rätta värdet. Avrunda till en decimal.',
        svar: pc, tol: AVR1, enhet: '%', calc: true,
        l: ['Felet är skillnaden mellan mätt och rätt värde. Andelen = felet / det rätta värdet.', 'Felet är ' + fmt(fel, 2) + ' ' + enh + '. Dela med ' + fmt(ratt, 2) + '.'],
        s: ['Fel: |' + fmt(mat, 2) + ' − ' + fmt(ratt, 2) + '| = ' + fmt(fel, 2) + ' ' + enh].concat(andelLosning(fel, ratt, pc, 1)),
        fel: { varde: fel / mat * 100, text: 'Du har delat med det mätta värdet. Felet ska jämföras med det rätta värdet.' }
      });
    } },
    // ---- nivå 3
    { niva: 3, gen: function (r) {
      var n1, k1, n2, k2, p1, p2;
      for (var i = 0; i < 200; i++) {
        n1 = r.int(20, 32); k1 = r.int(Math.ceil(n1 * 0.5), n1 - 1); n2 = r.int(20, 32); k2 = r.int(Math.ceil(n2 * 0.5), n2 - 1);
        p1 = k1 / n1 * 100; p2 = k2 / n2 * 100;
        if (Math.abs(p1 - p2) >= 1.5 && n1 !== n2 && (k1 - k2) * (p1 - p2) <= 0) break;
      }
      var diff = rd(Math.abs(p1 - p2));
      return tal({
        f: 'På ett prov klarade ' + k1 + ' av ' + n1 + ' elever i klass A godkänt. I klass B klarade ' + k2 + ' av ' + n2 + ' elever godkänt. Hur många procentenheter högre andel godkända hade den klass som lyckades bäst? Avrunda till en decimal.',
        svar: diff, tol: AVR1, enhet: 'procentenheter', calc: true,
        l: ['Räkna ut andelen godkända i procent i varje klass. Skillnaden mellan två procenttal anges i procentenheter.', 'Klass A: ' + k1 + ' / ' + n1 + '. Klass B: ' + k2 + ' / ' + n2 + '.'],
        s: ['Klass A: ' + k1 + ' / ' + n1 + (heltal(p1 * 100) ? ' = ' : ' ≈ ') + pr(p1, 2), 'Klass B: ' + k2 + ' / ' + n2 + (heltal(p2 * 100) ? ' = ' : ' ≈ ') + pr(p2, 2), 'Bäst: klass ' + (p1 > p2 ? 'A' : 'B'), 'Skillnad: ' + fmt(Math.max(p1, p2), 2) + ' − ' + fmt(Math.min(p1, p2), 2) + ' ≈ ' + fmt(diff, 2), 'Svar: ≈ ' + fmt(diff, 1) + ' procentenheter'],
        fel: k1 === k2 ? undefined : { varde: Math.abs(k1 - k2), text: 'Det där är skillnaden i antal elever. Klasserna är olika stora, så du måste jämföra andelar.' }
      });
    } },
    { niva: 3, gen: function (r) {
      var tot = r.pick([10, 15, 20, 25, 30]), a = r.int(2, Math.floor(tot * 0.7)) + r.int(1, 9) / 10, b = steg(r, 100, 900, 50);
      var anv = a + b / 1000, kvar = tot - anv, pc = rd(kvar / tot * 100);
      return tal({
        f: 'Ditt mobilabonnemang ger ' + tot + ' GB surf per månad. Du har använt ' + fmt(a, 1) + ' GB och ' + b + ' MB. Hur många procent av surfen har du kvar? (1 GB = 1 000 MB) Avrunda till en decimal.',
        svar: pc, tol: AVR1, enhet: '%', calc: true,
        l: ['Gör om allt till GB och räkna ut hur mycket som är kvar.', b + ' MB = ' + fmt(b / 1000, 3) + ' GB. Använt: ' + fmt(a, 1) + ' + ' + fmt(b / 1000, 3) + ' GB.'],
        s: [b + ' MB = ' + fmt(b / 1000, 3) + ' GB', 'Använt: ' + fmt(a, 1) + ' + ' + fmt(b / 1000, 3) + ' = ' + fmt(anv, 3) + ' GB', 'Kvar: ' + tot + ' − ' + fmt(anv, 3) + ' = ' + fmt(kvar, 3) + ' GB'].concat(andelLosning(kvar, tot, pc, 1)),
        fel: [{ varde: anv / tot * 100, text: 'Det där är andelen du har använt. Frågan gäller hur mycket som är kvar.' }]
      });
    } },
    { niva: 3, gen: function (r) {
      var n1, k1, n2, k2, p1, p2;
      for (var i = 0; i < 300; i++) {
        n1 = r.int(40, 60); n2 = r.int(20, 35); k1 = r.int(Math.ceil(n1 * 0.5), n1 - 2); k2 = r.int(Math.ceil(n2 * 0.5), n2 - 1);
        p1 = k1 / n1 * 100; p2 = k2 / n2 * 100;
        if (k1 > k2 && p2 > p1 + 2) break;
      }
      var namn = r.namn();
      return val(r, {
        f: namn + ' hade ' + k1 + ' rätt av ' + n1 + ' på prov 1 och ' + k2 + ' rätt av ' + n2 + ' på prov 2. ' + namn + ' säger: "Jag gick bättre på prov 1, eftersom jag fick fler rätt där." Har ' + namn + ' rätt?',
        ratt: 'Nej, andelen rätt var större på prov 2 (' + pr(p2, 1) + ' mot ' + pr(p1, 1) + ').',
        fel: ['Ja, ' + namn + ' fick fler rätt på prov 1.', 'Ja, andelen rätt var större på prov 1.', 'Nej, man kan inte jämföra prov med olika antal frågor.'],
        calc: true,
        l: ['Proven har olika många frågor. Jämför andelar i stället för antal.', 'Räkna ' + k1 + ' / ' + n1 + ' och ' + k2 + ' / ' + n2 + ' i procent.'],
        s: ['Prov 1: ' + k1 + ' / ' + n1 + ' ≈ ' + pr(p1, 1), 'Prov 2: ' + k2 + ' / ' + n2 + ' ≈ ' + pr(p2, 1), 'Andelen rätt är större på prov 2, även om antalet rätt är mindre.', 'Rätt svar: Nej, ' + namn + ' gick bättre på prov 2.']
      });
    } },
    { niva: 3, gen: function (r) {
      var kylare = r.chance(0.5), a, b, x, t, namnA, enh;
      if (kylare) {
        a = r.int(3, 5); b = r.int(4, 7); x = r.int(1, 3); enh = 'liter';
        t = 'Kylarvätskan i en lastbil består av ' + a + ' liter glykol och ' + b + ' liter vatten. En mekaniker fyller på ' + x + ' liter vatten.';
        namnA = 'glykol';
      } else {
        a = r.int(1, 3); b = r.int(6, 10); x = r.int(2, 4); enh = 'dl';
        t = 'En saftblandning består av ' + a + ' dl saft och ' + b + ' dl vatten. Du häller i ' + x + ' dl vatten till.';
        namnA = 'saft';
      }
      var ny = a + b + x, pc = rd(a / ny * 100);
      return tal({
        f: t + ' Hur många procent ' + namnA + ' innehåller blandningen nu? Avrunda till en decimal.',
        svar: pc, tol: AVR1, enhet: '%', calc: true,
        l: ['Andelen = delen / det hela. Det hela är hela blandningen, inte bara vattnet.', 'Ny total mängd: ' + a + ' + ' + b + ' + ' + x + ' ' + enh + '.'],
        s: ['Ny mängd: ' + a + ' + ' + b + ' + ' + x + ' = ' + ny + ' ' + enh].concat(andelLosning(a, ny, pc, 1)),
        fel: [{ varde: a / (b + x) * 100, text: 'Du har delat med bara vattnet. Det hela är hela blandningen.' }, { varde: a / (a + b) * 100, text: 'Det där är andelen innan vatten fylldes på.' }]
      });
    } },
    { niva: 3, gen: function (r) {
      var n = r.int(30, 60), k = r.int(Math.floor(n * 0.15), Math.floor(n * 0.4)), m = r.int(6, 14), j = r.int(2, m - 1);
      var pc = rd((k + j) / (n + m) * 100);
      return tal({
        f: 'En bilverkstad har ' + n + ' anställda. ' + k + ' av dem är kvinnor. Verkstaden anställer ' + m + ' nya personer, och ' + j + ' av dem är kvinnor. Hur många procent av de anställda är kvinnor nu? Avrunda till en decimal.',
        svar: pc, tol: AVR1, enhet: '%', calc: true,
        l: ['Räkna ut det nya antalet kvinnor och det nya antalet anställda.', 'Kvinnor: ' + k + ' + ' + j + '. Anställda: ' + n + ' + ' + m + '.'],
        s: ['Kvinnor nu: ' + k + ' + ' + j + ' = ' + (k + j), 'Anställda nu: ' + n + ' + ' + m + ' = ' + (n + m)].concat(andelLosning(k + j, n + m, pc, 1)),
        fel: [{ varde: (k + j) / n * 100, text: 'Du har glömt att de nya också ska räknas in i det totala antalet anställda.' }, { varde: k / n * 100, text: 'Det där är andelen innan de nya anställdes.' }]
      });
    } }
  ];

  // ===================== 4. DET HELA =====================
  function helaLosning(D, p, H, enh) {
    return ['Det hela = delen / andelen', pr(p) + ' = ' + fmt(p / 100, 4), fmt(D, 2) + ' / ' + fmt(p / 100, 4) + ' = ' + fmt(H, 2), 'Kontroll: ' + fmt(p / 100, 4) + ' · ' + fmt(H, 2) + ' = ' + fmt(D, 2), 'Svar: ' + fmt(H, 2) + (enh ? ' ' + enh : '')];
  }

  var helheten = [
    { niva: 1, gen: function (r) {
      var p = r.pick([10, 50, 25, 20, 1, 5]);
      var H = steg(r, { 10: 50, 50: 20, 25: 40, 20: 50, 1: 200, 5: 100 }[p], { 10: 900, 50: 600, 25: 800, 20: 600, 1: 5000, 5: 1000 }[p], DEL_MULT[p]);
      var D = H * p / 100;
      return tal({
        f: '<b>' + pr(p) + '</b> av ett tal är <b>' + fmt(D) + '</b>. Vilket är talet?',
        svar: H, tol: EXAKT, enhet: '',
        l: ['Det hela = delen / andelen. Hur många gånger ryms ' + pr(p) + ' i 100 %?', pr(p) + ' ryms ' + DEL_MULT[p] + ' gånger i 100 %. Räkna ' + fmt(D) + ' · ' + DEL_MULT[p] + '.'],
        s: [pr(p) + ' ryms ' + DEL_MULT[p] + ' gånger i 100 %.', fmt(D) + ' · ' + DEL_MULT[p] + ' = ' + fmt(H), 'Med formeln: ' + fmt(D) + ' / ' + fmt(p / 100) + ' = ' + fmt(H), 'Svar: ' + fmt(H)],
        fel: [{ varde: D * p / 100, text: 'Du har räknat ' + pr(p) + ' av ' + fmt(D) + '. Men ' + fmt(D) + ' är redan delen. Nu söker du det hela, som är större.' },
          { varde: D / DEL_MULT[p], text: 'Du har delat. Det hela ska vara större än delen, så du ska multiplicera med ' + DEL_MULT[p] + '.' }]
      });
    } },
    { niva: 1, gen: function (r) {
      var ctx = r.pick([
        { N: [20, 25, 30, 40], t: function (D, p) { return pr(p) + ' av eleverna i en klass, det vill säga ' + D + ' elever, har sommarjobb. Hur många elever går i klassen?'; }, e: 'elever' },
        { N: [40, 50, 80, 100, 200], t: function (D, p) { return 'I en bilhall är ' + D + ' av bilarna elbilar. Det är ' + pr(p) + ' av alla bilar. Hur många bilar finns i bilhallen?'; }, e: 'bilar' },
        { N: [40, 60, 80, 120, 200], t: function (D, p) { return 'I en idrottsförening är ' + D + ' av medlemmarna tränare. Det är ' + pr(p) + ' av alla medlemmar. Hur många medlemmar har föreningen?'; }, e: 'medlemmar' }
      ]);
      var N = 40, p = 10, D = 4;
      for (var i = 0; i < 100; i++) { N = r.pick(ctx.N); p = r.pick([10, 20, 25, 50, 5]); D = N * p / 100; if (heltal(D) && D > 0) break; }
      if (!heltal(D)) { N = ctx.N[0]; p = 50; D = N / 2; }
      return tal({
        f: ctx.t(D, p), svar: N, tol: EXAKT, enhet: ctx.e,
        l: ['Det hela = delen / andelen. Hur många gånger ryms ' + pr(p) + ' i 100 %?', pr(p) + ' ryms ' + (100 / p) + ' gånger i 100 %. Multiplicera ' + D + ' med det.'],
        s: [pr(p) + ' ryms ' + (100 / p) + ' gånger i 100 %.', D + ' · ' + (100 / p) + ' = ' + N, 'Svar: ' + N + ' ' + ctx.e],
        fel: { varde: D * p / 100, text: 'Du har räknat ' + pr(p) + ' av ' + D + '. Men ' + D + ' är delen. Det hela måste vara större.' }
      });
    } },
    { niva: 1, gen: function (r) {
      var p = r.pick([10, 20, 25, 50]);
      var H = steg(r, 80, 800, DEL_MULT[p] * 10);
      var D = H * p / 100;
      return val(r, {
        f: '<b>' + pr(p) + '</b> motsvarar <b>' + kr(D) + '</b>. Hur mycket är 100 %?',
        ratt: kr(H), fel: [kr(D * p / 100), kr(D + 100 - p), kr(H / 2), kr(D * 10)], extra: [kr(H * 2)],
        l: ['Det hela = delen / andelen. Hur många gånger ryms ' + pr(p) + ' i 100 %?', 'Multiplicera ' + fmt(D) + ' med ' + (100 / p) + '.'],
        s: [pr(p) + ' ryms ' + (100 / p) + ' gånger i 100 %.', fmt(D) + ' · ' + (100 / p) + ' = ' + fmt(H), 'Svar: ' + kr(H)]
      });
    } },
    { niva: 1, gen: function (r) {
      var p = r.pick([10, 20, 25, 50]);
      var v = vara(r, 100), H = v.pris, D = H * p / 100;
      return tal({
        f: 'Du köper ' + v.namn + ' på rea och får ' + kr(D) + ' i rabatt. Det är ' + pr(p) + ' av det ordinarie priset. Vad kostade ' + v.best + ' från början?',
        svar: H, tol: EXAKT, enhet: 'kr',
        l: ['Rabatten är delen. Det ordinarie priset är det hela. Det hela = delen / andelen.', pr(p) + ' ryms ' + (100 / p) + ' gånger i 100 %. Räkna ' + fmt(D) + ' · ' + (100 / p) + '.'],
        s: [pr(p) + ' motsvarar ' + kr(D) + '.', '100 % = ' + fmt(D) + ' · ' + (100 / p) + ' = ' + fmt(H), 'Svar: ' + kr(H)],
        fel: [{ varde: H - D, text: 'Det där är priset efter rabatten. Frågan gäller det ordinarie priset.' }, { varde: D * p / 100, text: 'Du har räknat ' + pr(p) + ' av rabatten. Rabatten är delen och priset är det hela.' }]
      });
    } },
    { niva: 1, gen: function (r) {
      var L = steg(r, 22000, 40000, 1000), p = r.pick([10, 5, 20]), D = L * p / 100;
      var namn = r.namn();
      return tal({
        f: namn + ' sparar ' + pr(p) + ' av sin månadslön. Det blir ' + kr(D) + ' i månaden. Hur stor är ' + namn + 's månadslön?',
        svar: L, tol: EXAKT, enhet: 'kr',
        l: ['Det hela = delen / andelen. Lönen är det hela.', pr(p) + ' ryms ' + (100 / p) + ' gånger i 100 %. Räkna ' + fmt(D) + ' · ' + (100 / p) + '.'],
        s: [pr(p) + ' = ' + kr(D), '100 % = ' + fmt(D) + ' · ' + (100 / p) + ' = ' + fmt(L), 'Svar: ' + kr(L)],
        fel: { varde: D * p / 100, text: 'Du har räknat ' + pr(p) + ' av sparbeloppet. Sparbeloppet är delen, lönen är det hela.' }
      });
    } },
    { niva: 1, gen: function (r) {
      var D = r.int(12, 950);
      var t = r.pick(['1 % av ett lån är ' + kr(D) + '. Hur stort är lånet?', '1 % av en bils pris är ' + kr(D * 1) + '. Vad kostar bilen?', '1 % av ett belopp är ' + kr(D) + '. Hur stort är hela beloppet?']);
      return tal({
        f: t, svar: D * 100, tol: EXAKT, enhet: 'kr',
        l: ['100 % är 100 gånger så mycket som 1 %.', 'Räkna ' + fmt(D) + ' · 100.'],
        s: ['1 % = ' + kr(D), '100 % = ' + fmt(D) + ' · 100 = ' + fmt(D * 100), 'Svar: ' + kr(D * 100)],
        fel: [{ varde: D * 10, text: 'Du har multiplicerat med 10. 100 % är 100 gånger så mycket som 1 %.' }, { varde: D / 100, text: 'Du har delat med 100. Det hela ska vara större: multiplicera med 100.' }]
      });
    } },
    // ---- nivå 2
    { niva: 2, gen: function (r) {
      var p = r.pick([12, 15, 8, 35, 18, 6, 45, 65, 22]);
      var H = steg(r, 100, 5000, 50), D = rd(H * p / 100);
      return tal({
        f: '<b>' + pr(p) + '</b> av ett belopp är <b>' + kr(D) + '</b>. Hur stort är hela beloppet?',
        svar: H, tol: AVR2, enhet: 'kr', calc: true,
        l: ['Det hela = delen / andelen.', 'Räkna ' + fmt(D, 2) + ' / ' + fmt(p / 100) + '.'],
        s: helaLosning(D, p, H, 'kr'),
        fel: [{ varde: D * p / 100, text: 'Du har multiplicerat med andelen. För att få det hela ska du dela med andelen.' }, { varde: D / p, text: 'Du har räknat ut 1 %. Multiplicera med 100 för att få 100 %.' }]
      });
    } },
    { niva: 2, gen: function (r) {
      var p = r.int(29, 34), L = steg(r, 22000, 40000, 100), S = L * p / 100;
      var namn = r.namn();
      return tal({
        f: namn + ' betalar ' + kr(S) + ' i skatt varje månad. Skattesatsen är ' + pr(p) + '. Hur stor är ' + namn + 's lön före skatt?',
        svar: L, tol: AVR0, enhet: 'kr', calc: true,
        l: ['Skatten är delen. Lönen före skatt är det hela. Det hela = delen / andelen.', 'Räkna ' + fmt(S) + ' / ' + fmt(p / 100) + '.'],
        s: helaLosning(S, p, L, 'kr'),
        fel: [{ varde: S * p / 100, text: 'Du har räknat ' + pr(p) + ' av skatten. Dela med andelen i stället.' }, { varde: S + S * p / 100, text: 'Du har lagt på ' + pr(p) + ' på skatten. Skatten är delen; dela den med ' + fmt(p / 100) + '.' }]
      });
    } },
    { niva: 2, gen: function (r) {
      var p = r.pick([1.5, 2, 2.5, 3, 3.5, 4]), K = steg(r, 10000, 200000, 1000), R = rd(K * p / 100);
      var namn = r.namn();
      return tal({
        f: namn + ' har pengar på ett sparkonto med ' + pr(p) + ' ränta per år. Efter ett år fick ' + namn + ' ' + kr(R) + ' i ränta. Hur mycket pengar fanns på kontot från början?',
        svar: K, tol: AVR0, enhet: 'kr', calc: true,
        l: ['Räntan är delen. Det som fanns på kontot är det hela.', 'Det hela = delen / andelen = ' + fmt(R, 2) + ' / ' + fmt(p / 100, 3) + '.'],
        s: helaLosning(R, p, K, 'kr'),
        fel: { varde: R * p / 100, text: 'Du har multiplicerat med räntesatsen. Dela med den i stället.' }
      });
    } },
    { niva: 2, gen: function (r) {
      var p = r.pick([10, 15, 20, 25]), P = steg(r, 80000, 300000, 1000), I = P * p / 100;
      var namn = r.namn();
      return tal({
        f: namn + ' köper en begagnad bil och betalar en kontantinsats på ' + kr(I) + '. Kontantinsatsen är ' + pr(p) + ' av bilens pris. Vad kostar bilen?',
        svar: P, tol: AVR0, enhet: 'kr', calc: true,
        l: ['Kontantinsatsen är delen. Bilens pris är det hela.', 'Det hela = delen / andelen = ' + fmt(I) + ' / ' + fmt(p / 100) + '.'],
        s: helaLosning(I, p, P, 'kr'),
        fel: { varde: I + I * p / 100, text: 'Du har lagt på ' + pr(p) + ' på insatsen. Insatsen är bara ' + pr(p) + ' av priset, så dela med ' + fmt(p / 100) + '.' }
      });
    } },
    { niva: 2, gen: function (r) {
      var p = r.int(18, 45), H = steg(r, 4000, 30000, 100), D = H * p / 100;
      var sport = r.pick(['hockeymatch', 'fotbollsmatch', 'konsert']);
      var t = sport === 'konsert'
        ? 'På en konsert kom ' + fmt(D) + ' av besökarna från en annan stad. Det var ' + pr(p) + ' av publiken. Hur stor var publiken?'
        : 'Under en ' + sport + ' var ' + fmt(D) + ' av åskådarna bortasupportrar. Det var ' + pr(p) + ' av publiken. Hur stor var publiken?';
      return tal({
        f: t, svar: H, tol: EXAKT, enhet: 'personer', calc: true,
        l: ['Det hela = delen / andelen.', 'Räkna ' + fmt(D) + ' / ' + fmt(p / 100) + '.'],
        s: helaLosning(D, p, H, 'personer'),
        fel: { varde: D * p / 100, text: 'Du har multiplicerat. För att få det hela ska du dela med andelen.' }
      });
    } },
    { niva: 2, gen: function (r) {
      var p = r.pick([18, 12, 35, 8, 64, 45]), D = r.int(20, 99);
      var d = fmt(p / 100);
      return val(r, {
        f: '<b>' + pr(p) + '</b> av ett tal är <b>' + D + '</b>. Vilken beräkning ger hela talet?',
        ratt: D + ' / ' + d, fel: [D + ' · ' + d, d + ' / ' + D, D + ' / ' + p],
        l: ['Det hela = delen / andelen.', 'Delen är ' + D + ' och andelen är ' + pr(p) + ' = ' + d + '.'],
        s: ['Det hela = delen / andelen', 'Delen = ' + D + ', andelen = ' + d, 'Beräkning: ' + D + ' / ' + d + ' ≈ ' + fmt(D / (p / 100), 2), D + ' · ' + d + ' ger ett mindre tal, och det hela måste vara större än delen.']
      });
    } },
    // ---- nivå 3
    { niva: 3, gen: function (r) {
      var p = r.int(28, 34), L = steg(r, 22000, 40000, 100), N = L * (100 - p) / 100;
      var namn = r.namn();
      return tal({
        f: 'Efter att ' + pr(p) + ' skatt har dragits av har ' + namn + ' ' + kr(N) + ' kvar av månadslönen. Hur stor är lönen före skatt?',
        svar: L, tol: AVR0, enhet: 'kr', calc: true,
        l: ['Det som är kvar är 100 % − ' + pr(p) + ' av lönen före skatt.', fmt(N) + ' är ' + (100 - p) + ' % av lönen. Det hela = delen / andelen = ' + fmt(N) + ' / ' + fmt((100 - p) / 100) + '.'],
        s: ['Kvar: 100 % − ' + pr(p) + ' = ' + (100 - p) + ' %', 'Det hela = delen / andelen', fmt(N) + ' / ' + fmt((100 - p) / 100) + ' = ' + fmt(L), 'Kontroll: ' + fmt((100 - p) / 100) + ' · ' + fmt(L) + ' = ' + fmt(N), 'Svar: ' + kr(L)],
        fel: { varde: N * (1 + p / 100), text: 'Du har lagt på ' + pr(p) + ' på nettolönen. Men skatten räknas på lönen före skatt. Dela med ' + fmt((100 - p) / 100) + ' i stället.' }
      });
    } },
    { niva: 3, gen: function (r) {
      var p1, p2, q, H, D;
      for (var i = 0; i < 300; i++) {
        p1 = r.pick([30, 35, 40, 45, 50]); p2 = r.pick([20, 25, 30, 35, 40]); q = 100 - p1 - p2;
        H = r.int(80, 400); D = H * q / 100;
        if (q >= 10 && heltal(D) && heltal(H * p1 / 100)) break;
      }
      if (!(q >= 10 && heltal(D))) { p1 = 45; p2 = 30; q = 25; H = 240; D = 60; }
      return tal({
        f: 'I en idrottsförening är ' + pr(p1) + ' juniorer och ' + pr(p2) + ' seniorer. Resten, ' + D + ' personer, är ledare. Hur många medlemmar har föreningen?',
        svar: H, tol: EXAKT, enhet: 'medlemmar', calc: true,
        l: ['Räkna först ut hur många procent ledarna är.', 'Ledarna är 100 − ' + p1 + ' − ' + p2 + ' = ' + q + ' %. Det hela = delen / andelen.'],
        s: ['Ledare: 100 − ' + p1 + ' − ' + p2 + ' = ' + q + ' %', 'Det hela = ' + D + ' / ' + fmt(q / 100) + ' = ' + H, 'Svar: ' + H + ' medlemmar'],
        fel: { varde: D * q / 100, text: 'Du har räknat ' + q + ' % av ' + D + '. Men ' + D + ' är delen; dela med ' + fmt(q / 100) + '.' }
      });
    } },
    { niva: 3, gen: function (r) {
      var p = r.pick([10, 20, 25, 50]), k = 100 / p, D = r.int(12, 95);
      var n1 = r.namn(), n2 = r.namn();
      for (var i = 0; i < 10 && n2 === n1; i++) n2 = r.namn();
      if (n2 === n1) n2 = n1 === 'Kim' ? 'Sam' : 'Kim';
      var lisaRatt = r.chance(0.5);
      var A = lisaRatt ? n1 : n2, B = lisaRatt ? n2 : n1;
      var tF = A + ' räknar ' + D + ' · ' + k + ' = ' + fmt(D * k) + ' kr. ' + B + ' räknar ' + D + ' · ' + fmt(1 + p / 100) + ' = ' + fmt(D * (1 + p / 100)) + ' kr.';
      return val(r, {
        f: pr(p) + ' av en summa är ' + kr(D) + '. ' + n1 + ' och ' + n2 + ' vill räkna ut hela summan.<br>' + tF + '<br>Vem har rätt?',
        ratt: A + ' har rätt, eftersom ' + pr(p) + ' ryms ' + k + ' gånger i 100 %.',
        fel: [B + ' har rätt, eftersom man ska lägga till ' + pr(p) + '.', 'Båda har rätt, de räknar på olika sätt.', 'Ingen har rätt, man ska räkna ' + D + ' · ' + fmt(p / 100) + '.'],
        l: ['Det hela = delen / andelen.', 'Räkna ' + D + ' / ' + fmt(p / 100) + '. Vilket svar får du?'],
        s: ['Det hela = delen / andelen', D + ' / ' + fmt(p / 100) + ' = ' + fmt(D * k), 'Att dela med ' + fmt(p / 100) + ' är samma sak som att multiplicera med ' + k + '.', B + ' har lagt på ' + pr(p) + ' på delen. Det blir fel, eftersom ' + kr(D) + ' är delen och inte det hela.', 'Rätt svar: ' + A + ' har rätt.']
      });
    } },
    { niva: 3, gen: function (r) {
      var V, a, b, L;
      for (var i = 0; i < 200; i++) {
        V = r.pick([200, 250, 300, 400, 500, 600, 800, 1000]); a = 5 * r.int(2, 9); b = 5 * r.int(a / 5 + 3, 19); L = V * (b - a) / 100;
        if (heltal(L)) break;
      }
      var tank = r.pick(['En oljetank', 'En vattentank på en gård', 'En dieseltank på ett åkeri']);
      return tal({
        f: tank + ' är fylld till ' + pr(a) + '. Efter att man har fyllt på ' + fmt(L) + ' liter är tanken fylld till ' + pr(b) + '. Hur många liter rymmer tanken?',
        svar: V, tol: EXAKT, enhet: 'liter', calc: true,
        l: ['Påfyllningen motsvarar ökningen från ' + pr(a) + ' till ' + pr(b) + '.', fmt(L) + ' liter motsvarar ' + (b - a) + ' %. Det hela = delen / andelen.'],
        s: ['Ökning: ' + b + ' % − ' + a + ' % = ' + (b - a) + ' %', fmt(L) + ' liter motsvarar ' + (b - a) + ' % av tanken.', 'Det hela = ' + fmt(L) + ' / ' + fmt((b - a) / 100) + ' = ' + fmt(V), 'Svar: ' + fmt(V) + ' liter'],
        fel: [{ varde: L / (b / 100), text: 'Du har låtit ' + fmt(L) + ' liter motsvara ' + pr(b) + '. Men påfyllningen motsvarar bara ökningen, ' + (b - a) + ' %.' }, { varde: L * (b - a) / 100, text: 'Du har multiplicerat med andelen. Dela med den i stället.' }]
      });
    } },
    { niva: 3, gen: function (r) {
      var q, n, Lan, R;
      for (var i = 0; i < 200; i++) {
        q = r.pick([8, 10, 12, 15]); n = r.int(2, 4); Lan = steg(r, 40000, 300000, 1000); R = Lan * (100 - n * q) / 100;
        if (heltal(R)) break;
      }
      var namn = r.namn();
      return tal({
        f: namn + ' har ett billån. ' + namn + ' har gjort ' + n + ' extra amorteringar som var och en var ' + pr(q) + ' av det ursprungliga lånet. Nu är ' + kr(R) + ' kvar att betala. Hur stort var lånet från början?',
        svar: Lan, tol: AVR0, enhet: 'kr', calc: true,
        l: ['Räkna ut hur många procent av lånet som är betalt och hur många procent som är kvar.', 'Betalt: ' + n + ' · ' + q + ' = ' + (n * q) + ' %. Kvar: ' + (100 - n * q) + ' %.'],
        s: ['Betalt: ' + n + ' · ' + pr(q) + ' = ' + pr(n * q), 'Kvar: 100 % − ' + pr(n * q) + ' = ' + pr(100 - n * q), 'Det hela = delen / andelen = ' + fmt(R) + ' / ' + fmt((100 - n * q) / 100) + ' = ' + fmt(Lan), 'Svar: ' + kr(Lan)],
        fel: { varde: R * (1 + n * q / 100), text: 'Du har lagt på ' + pr(n * q) + ' på det som är kvar. Procenten räknas på det ursprungliga lånet; dela med ' + fmt((100 - n * q) / 100) + '.' }
      });
    } },
    { niva: 3, gen: function (r) {
      var p = r.pick([104, 108, 112, 115, 120, 125]), F = steg(r, 500000, 3000000, 10000), N = F * p / 100;
      var firma = r.pick(['En bilverkstad', 'En restaurang', 'En byggfirma', 'En frisörsalong']);
      return tal({
        f: firma + ' omsatte ' + kr(N) + ' i år. Det motsvarar ' + pr(p) + ' av förra årets omsättning. Hur stor var omsättningen förra året?',
        svar: F, tol: AVR0, enhet: 'kr', calc: true,
        l: ['Förra året är det hela (100 %). I år är ' + pr(p) + ' av det.', 'Det hela = delen / andelen = ' + fmt(N) + ' / ' + fmt(p / 100) + '.'],
        s: helaLosning(N, p, F, 'kr'),
        fel: { varde: N * (1 - (p - 100) / 100), text: 'Du har dragit bort ' + (p - 100) + ' % från årets omsättning. Men procenten räknas på förra årets värde, så dela med ' + fmt(p / 100) + '.' }
      });
    } }
  ];

  // ===================== 5. PROCENTUELL FÖRÄNDRING =====================
  function forLosning(A, B, pc, dec, ord) {
    var diff = Math.abs(B - A);
    return ['Förändring i procent = förändringen / det gamla värdet', 'Förändring: ' + fmt(Math.max(A, B), 2) + ' − ' + fmt(Math.min(A, B), 2) + ' = ' + fmt(diff, 2),
      fmt(diff, 2) + ' / ' + fmt(A, 2) + (heltal(diff / A * 1e4) ? ' = ' : ' ≈ ') + fmt(diff / A, 4) + ' = ' + pr(diff / A * 100, 2),
      'Svar: ' + (dec !== undefined && !heltal(pc * Math.pow(10, dec)) ? '≈ ' : '') + pr(pc, dec === undefined ? 2 : dec) + ' ' + ord];
  }

  var forandring = [
    { niva: 1, gen: function (r) {
      var p = r.pick([10, 20, 25, 50]);
      var v = vara(r, 100), P = v.pris, R = P * p / 100, N = P - R;
      return tal({
        f: cap(v.namn) + ' kostar ' + kr(P) + '. På rean sänks priset med ' + pr(p) + '. Vad kostar ' + v.best + ' på rean?',
        svar: N, tol: EXAKT, enhet: 'kr',
        l: ['Räkna först ut rabatten i kronor och dra sedan bort den.', DEL_TIPS[p] + ' Rabatten är ' + fmt(P) + ' / ' + DEL_MULT[p] + '.'],
        s: ['Rabatt: ' + fmt(P) + ' / ' + DEL_MULT[p] + ' = ' + fmt(R), 'Nytt pris: ' + fmt(P) + ' − ' + fmt(R) + ' = ' + fmt(N), 'Svar: ' + kr(N)],
        fel: [{ varde: R, text: 'Det där är rabatten. Frågan gäller vad ' + v.best + ' kostar efter rabatten.' }, { varde: P + R, text: 'Du har lagt till rabatten. Vid rea blir priset lägre.' }]
      });
    } },
    { niva: 1, gen: function (r) {
      var ctx = r.pick([
        { P: [400, 500, 600, 800], t: 'Ett månadskort för bussen kostar ' },
        { P: [200, 300, 400, 500], t: 'Ett gymkort kostar ' },
        { P: [600, 800, 1000, 1200], t: 'Hyran för en förrådsplats är ' }
      ]);
      var p = r.pick([10, 20, 25, 50]), P = 0, H = 0;
      for (var i = 0; i < 50; i++) { P = r.pick(ctx.P); H = P * p / 100; if (heltal(H)) break; }
      var N = P + H;
      return tal({
        f: ctx.t + kr(P) + ' i månaden. Priset höjs med ' + pr(p) + '. Vad blir det nya priset?',
        svar: N, tol: EXAKT, enhet: 'kr',
        l: ['Räkna ut höjningen i kronor och lägg till den.', DEL_TIPS[p] + ' Höjningen är ' + P + ' / ' + DEL_MULT[p] + '.'],
        s: ['Höjning: ' + P + ' / ' + DEL_MULT[p] + ' = ' + fmt(H), 'Nytt pris: ' + P + ' + ' + fmt(H) + ' = ' + fmt(N), 'Svar: ' + kr(N)],
        fel: [{ varde: H, text: 'Det där är bara höjningen. Lägg till den på det gamla priset.' }, { varde: P - H, text: 'Du har dragit bort. Vid en höjning blir priset högre.' }]
      });
    } },
    { niva: 1, gen: function (r) {
      var A = 100, p = 10, B = 110;
      for (var i = 0; i < 100; i++) { A = r.pick([100, 200, 400, 50, 80, 500]); p = r.pick([10, 20, 25, 50, 100]); B = rd(A * (1 + p / 100)); if (heltal(B)) break; }
      var t = r.chance(0.5)
        ? 'Ett café hade ' + A + ' besökare per dag. Efter en ombyggnad har caféet ' + B + ' besökare per dag. Hur många procent ökade antalet besökare?'
        : 'Priset på en tjänst ökade från ' + kr(A) + ' till ' + kr(B) + '. Hur många procent ökade priset?';
      return tal({
        f: t, svar: p, tol: EXAKT, enhet: '%',
        l: ['Förändring i procent = förändringen / det gamla värdet.', 'Ökningen är ' + B + ' − ' + A + ' = ' + (B - A) + '. Hur stor del är det av ' + A + '?'],
        s: forLosning(A, B, p, undefined, 'ökning'),
        fel: [{ varde: (B - A) / B * 100, text: 'Du har jämfört med det nya värdet. Förändringen ska jämföras med det gamla värdet, ' + A + '.' }, { varde: B - A, text: 'Det där är ökningen i antal. Frågan gäller hur många procent det är.' }]
      });
    } },
    { niva: 1, gen: function (r) {
      var p = r.pick([10, 20, 25, 50]);
      var P = steg(r, 100, 800, DEL_MULT[p] * 10), R = P * p / 100;
      return val(r, {
        f: 'En vara kostar ' + kr(P) + '. Priset sänks med ' + pr(p) + '. Vad blir det nya priset?',
        ratt: kr(P - R), fel: [kr(P - p), kr(R), kr(P + R)], extra: [kr(P - 2 * R)],
        l: ['Räkna ut sänkningen i kronor först.', DEL_TIPS[p]],
        s: ['Sänkning: ' + pr(p) + ' av ' + fmt(P) + ' = ' + fmt(R), 'Nytt pris: ' + fmt(P) + ' − ' + fmt(R) + ' = ' + fmt(P - R), 'Svar: ' + kr(P - R)]
      });
    } },
    { niva: 1, gen: function (r) {
      var L = steg(r, 22000, 40000, 1000), p = r.pick([2, 3, 4, 5]), H = L * p / 100, N = L + H;
      var namn = r.namn();
      return tal({
        f: namn + ' har en månadslön på ' + kr(L) + '. Lönen höjs med ' + pr(p) + '. Hur stor blir den nya lönen?',
        svar: N, tol: EXAKT, enhet: 'kr',
        l: ['Räkna först ut 1 % av lönen (dela med 100).', '1 % är ' + kr(L / 100) + '. Höjningen är ' + p + ' gånger så mycket.'],
        s: ['1 % av ' + fmt(L) + ' = ' + fmt(L / 100), pr(p) + ' = ' + p + ' · ' + fmt(L / 100) + ' = ' + fmt(H), 'Ny lön: ' + fmt(L) + ' + ' + fmt(H) + ' = ' + fmt(N), 'Svar: ' + kr(N)],
        fel: [{ varde: L + p, text: 'Du har lagt till ' + p + ' kronor. Höjningen är ' + p + ' procent av lönen.' }, { varde: H, text: 'Det där är höjningen. Lägg till den på den gamla lönen.' }]
      });
    } },
    { niva: 1, gen: function (r) {
      var A = 40, p = 25, B = 30;
      for (var i = 0; i < 100; i++) { A = r.pick([20, 40, 50, 80, 200, 400]); p = r.pick([10, 20, 25, 50]); B = rd(A * (1 - p / 100)); if (heltal(B)) break; }
      var t = r.pick([
        'Antalet elever på en kurs minskade från ' + A + ' till ' + B + '. Hur många procent minskade antalet?',
        'En butik sålde ' + A + ' paraplyer i maj och ' + B + ' i juni. Hur många procent minskade försäljningen?'
      ]);
      return tal({
        f: t, svar: p, tol: EXAKT, enhet: '%',
        l: ['Förändring i procent = förändringen / det gamla värdet.', 'Minskningen är ' + A + ' − ' + B + ' = ' + (A - B) + '. Hur stor del är det av ' + A + '?'],
        s: forLosning(A, B, p, undefined, 'minskning'),
        fel: [{ varde: (A - B) / B * 100, text: 'Du har jämfört med det nya värdet. Jämför alltid med det gamla värdet, ' + A + '.' }, { varde: A - B, text: 'Det där är minskningen i antal. Frågan gäller procent.' }]
      });
    } },
    // ---- nivå 2
    { niva: 2, gen: function (r) {
      var v = vara(r, 100), P = v.pris - 1, p = 0, N = 0;
      for (var i = 0; i < 50; i++) { p = r.pick([15, 30, 35, 40, 22, 18]); N = P * (1 - p / 100); if (inteHalv(N)) break; }
      return tal({
        f: cap(v.namn) + ' kostar ' + kr(P) + '. På rean är priset sänkt med ' + pr(p) + '. Vad kostar ' + v.best + ' på rean? Avrunda till hela kronor.',
        svar: N, tol: AVR0, enhet: 'kr', calc: true,
        l: ['Efter en sänkning med ' + pr(p) + ' är ' + (100 - p) + ' % kvar av priset.', 'Förändringsfaktorn är ' + fmt(1 - p / 100) + '. Räkna ' + fmt(1 - p / 100) + ' · ' + fmt(P) + '.'],
        s: ['Kvar: 100 % − ' + pr(p) + ' = ' + (100 - p) + ' %', 'Nytt värde = förändringsfaktor · gammalt värde', fmt(1 - p / 100) + ' · ' + fmt(P) + ' = ' + fmt(N, 2), 'Svar: ≈ ' + kr(Math.round(N))],
        fel: [{ varde: P * p / 100, text: 'Det där är rabatten i kronor. Frågan gäller det nya priset.' }, { varde: P * (1 + p / 100), text: 'Du har räknat med en höjning. Vid rea minskar priset: använd ' + fmt(1 - p / 100) + '.' }]
      });
    } },
    { niva: 2, gen: function (r) {
      var A = steg(r, 4500, 9500, 10), q = r.int(20, 80) / 10, B = Math.round(A * (1 + q / 100));
      var pc = rd((B - A) / A * 100);
      return tal({
        f: 'Hyran för en lägenhet höjdes från ' + kr(A) + ' till ' + kr(B) + ' per månad. Hur många procent höjdes hyran? Avrunda till en decimal.',
        svar: pc, tol: AVR1, enhet: '%', calc: true,
        l: ['Förändring i procent = förändringen / det gamla värdet.', 'Höjningen är ' + fmt(B - A) + ' kr. Dela med ' + fmt(A) + '.'],
        s: forLosning(A, B, pc, 1, 'höjning'),
        fel: { varde: (B - A) / B * 100, text: 'Du har jämfört med den nya hyran. Jämför med den gamla hyran.' }
      });
    } },
    { niva: 2, gen: function (r) {
      var A = r.int(300, 2000), B = r.int(Math.floor(A * 0.6), Math.floor(A * 0.95));
      var vara2 = r.pick(['vinterdäck', 'glassar', 'paraplyer', 'mobilskal']);
      var pc = rd((A - B) / A * 100);
      return tal({
        f: 'En butik sålde ' + fmt(A) + ' ' + vara2 + ' förra året och ' + fmt(B) + ' i år. Hur många procent minskade försäljningen? Avrunda till en decimal.',
        svar: pc, tol: AVR1, enhet: '%', calc: true,
        l: ['Förändring i procent = förändringen / det gamla värdet.', 'Minskningen är ' + fmt(A - B) + '. Dela med ' + fmt(A) + '.'],
        s: forLosning(A, B, pc, 1, 'minskning'),
        fel: { varde: (A - B) / B * 100, text: 'Du har delat med det nya värdet. Jämför med förra årets försäljning.' }
      });
    } },
    { niva: 2, gen: function (r) {
      var P = steg(r, 800, 2400, 100), p = 5 * r.int(2, 6), k = r.pick([100, 150, 200]);
      var v = r.pick([['En jacka', 'jackan'], ['En borrmaskin', 'borrmaskinen'], ['Ett par skor', 'skorna']]);
      var N1 = P * (1 - p / 100), N2 = N1 - k, pc = rd((P - N2) / P * 100);
      return tal({
        f: v[0] + ' kostar ' + kr(P) + '. Först sänks priset med ' + pr(p) + '. Sedan sänks det med ytterligare ' + kr(k) + '. Hur många procent billigare är ' + v[1] + ' totalt jämfört med det första priset? Avrunda till en decimal.',
        svar: pc, tol: AVR1, enhet: '%', calc: true,
        l: ['Räkna ut slutpriset först. Jämför sedan med det första priset.', 'Efter första sänkningen: ' + fmt(1 - p / 100) + ' · ' + fmt(P) + '. Dra sedan bort ' + k + ' kr.'],
        s: ['Efter ' + pr(p) + ': ' + fmt(1 - p / 100) + ' · ' + fmt(P) + ' = ' + fmt(N1), 'Efter ' + k + ' kr till: ' + fmt(N1) + ' − ' + k + ' = ' + fmt(N2)].concat(forLosning(P, N2, pc, 1, 'billigare')),
        fel: { varde: (P - N2) / N2 * 100, text: 'Du har jämfört med slutpriset. Jämför med det första priset.' }
      });
    } },
    { niva: 2, gen: function (r) {
      var A = 100, B = 125, pc = 25;
      for (var i = 0; i < 200; i++) { A = steg(r, 80, 200, 5); pc = r.pick([10, 15, 20, 25, 30, 40, 50]); B = A * (1 + pc / 100); if (heltal(B) && heltal((B - A) / B * 1000)) break; }
      if (!heltal(B)) { A = 120; pc = 25; B = 150; }
      var o = function (x) { return fmt(x / 100, 2) + ' kr/kWh'; };
      return val(r, {
        f: 'Elpriset steg från ' + o(A) + ' till ' + o(B) + '. Hur många procent steg elpriset?',
        ratt: pr(pc, 1), fel: [pr((B - A) / B * 100, 1), pr(B - A, 1), pr((B - A) / 100, 2)], extra: [pr(B / A * 100, 1)],
        calc: true,
        l: ['Förändring i procent = förändringen / det gamla värdet.', 'Ökningen är ' + fmt((B - A) / 100, 2) + ' kr/kWh. Dela med det gamla priset ' + fmt(A / 100, 2) + '.'],
        s: forLosning(A / 100, B / 100, pc, 1, 'ökning')
      });
    } },
    { niva: 2, gen: function (r) {
      var A = r.pick([8, 8.5, 9]), B = r.int(40, 70) / 10;
      var pc = rd((A - B) / A * 100);
      return tal({
        f: 'Ett nytt däck har ' + fmt(A, 1) + ' mm mönsterdjup. Efter en säsong är mönsterdjupet ' + fmt(B, 1) + ' mm. Hur många procent har mönsterdjupet minskat? Avrunda till en decimal.',
        svar: pc, tol: AVR1, enhet: '%', calc: true,
        l: ['Förändring i procent = förändringen / det gamla värdet.', 'Minskningen är ' + fmt(A - B, 1) + ' mm. Dela med ' + fmt(A, 1) + '.'],
        s: forLosning(A, B, pc, 1, 'minskning'),
        fel: [{ varde: (A - B) / B * 100, text: 'Du har delat med det nya värdet. Jämför med det ursprungliga mönsterdjupet.' }, { varde: B / A * 100, text: 'Det där är hur mycket som är kvar. Frågan gäller hur mycket det har minskat.' }]
      });
    } },
    // ---- nivå 3
    { niva: 3, gen: function (r) {
      var n = r.pick([3, 4, 5]), P = r.pick([39, 45, 59, 65, 79]);
      var vara3 = r.pick(['paket kaffe', 'flaskor schampo', 'påsar hundmat', 'förpackningar skruv']);
      var pc = rd(100 / n);
      return tal({
        f: 'En butik har erbjudandet "Köp ' + n + ', betala för ' + (n - 1) + '" på ' + vara3 + '. Ett styck kostar ' + kr(P) + '. Hur många procent rabatt får du om du köper ' + n + ' st? Avrunda till en decimal.',
        svar: pc, tol: AVR1, enhet: '%', calc: true,
        l: ['Jämför vad ' + n + ' st borde kosta med vad du betalar. Rabatten ska jämföras med ordinarie pris.', 'Ordinarie: ' + n + ' · ' + P + ' kr. Du betalar ' + (n - 1) + ' · ' + P + ' kr.'],
        s: ['Ordinarie pris: ' + n + ' · ' + P + ' = ' + kr(n * P), 'Du betalar: ' + (n - 1) + ' · ' + P + ' = ' + kr((n - 1) * P), 'Rabatt: ' + kr(P), 'Andelen = ' + P + ' / ' + (n * P) + ' = 1/' + n + (heltal(100 / n) ? ' = ' : ' ≈ ') + pr(100 / n, 2), 'Svar: ' + (heltal(pc * 10) ? '' : '≈ ') + pr(pc, 1)],
        fel: { varde: 100 / (n - 1), text: 'Du har jämfört rabatten med det du betalar. Jämför med vad ' + n + ' st kostar ordinarie.' }
      });
    } },
    { niva: 3, gen: function (r) {
      var p = r.pick([10, 20, 25, 40, 50]), A = steg(r, 200, 1000, 100), B = A * (1 - p / 100);
      var pc = rd(p / (100 - p) * 100);
      var v = vara(r, 100);
      return tal({
        f: 'Priset på ' + v.namn + ' sänks från ' + kr(A) + ' till ' + kr(B) + ', alltså med ' + pr(p) + '. Efter rean höjs priset tillbaka till ' + kr(A) + '. Hur många procent höjs priset då? Avrunda till en decimal.',
        svar: pc, tol: AVR1, enhet: '%', calc: true,
        l: ['Vid höjningen är det gamla värdet ' + kr(B) + ', inte ' + kr(A) + '.', 'Höjningen är ' + fmt(A - B) + ' kr. Dela med ' + fmt(B) + '.'],
        s: forLosning(B, A, pc, 1, 'höjning').concat(['Höjningen blir större än ' + pr(p) + ' eftersom den räknas på ett mindre belopp.']),
        fel: { varde: p, text: 'Höjningen räknas på det lägre priset ' + kr(B) + '. Därför blir procenten större än ' + pr(p) + '.' }
      });
    } },
    { niva: 3, gen: function (r) {
      var P = steg(r, 1000, 6000, 100), p = r.pick([10, 15, 20, 25]), rabA = P * p / 100, k = 0;
      for (var i = 0; i < 50; i++) { k = Math.round(rabA / 50) * 50 + r.pick([-1, 1]) * 50 * r.int(1, 6); if (k > 0 && k !== rabA) break; }
      var v = vara(r, 100);
      var diff = Math.abs(rabA - k);
      return tal({
        f: 'Du ska köpa ' + v.namn + ' som kostar ' + kr(P) + '. Butik A ger ' + pr(p) + ' rabatt. Butik B ger ' + kr(k) + ' rabatt. Varan kostar lika mycket i båda butikerna från början. Hur många kronor billigare är det bästa erbjudandet?',
        svar: diff, tol: AVR0, enhet: 'kr', calc: true,
        l: ['Räkna ut rabatten i kronor i butik A och jämför med butik B.', 'Rabatt i A: ' + fmt(p / 100) + ' · ' + fmt(P) + '.'],
        s: ['Rabatt i A: ' + fmt(p / 100) + ' · ' + fmt(P) + ' = ' + kr(rabA), 'Rabatt i B: ' + kr(k), 'Bäst: butik ' + (rabA > k ? 'A' : 'B'), 'Skillnad: ' + fmt(Math.max(rabA, k)) + ' − ' + fmt(Math.min(rabA, k)) + ' = ' + fmt(diff), 'Svar: ' + kr(diff)],
        fel: { varde: Math.abs(p - k), text: 'Du har jämfört procent med kronor direkt. Räkna först om ' + pr(p) + ' till kronor.' }
      });
    } },
    { niva: 3, gen: function (r) {
      var p1 = r.pick([10, 15, 20]), p2 = r.pick([5, 10, 15]);
      var P = steg(r, 800, 3000, 100);
      var f = (1 - p1 / 100) * (1 - p2 / 100), tot = rd((1 - f) * 100);
      return tal({
        f: 'En sportbutik säljer en träningsjacka för ' + kr(P) + '. Medlemmar får ' + pr(p1) + ' rabatt. Studenter som är medlemmar får dessutom ' + pr(p2) + ' rabatt på medlemspriset. Hur många procent rabatt får en student som är medlem totalt? Svara exakt.',
        svar: tot, tol: 0.01, enhet: '%', calc: true,
        l: ['Den andra rabatten räknas på ett lägre pris. Använd förändringsfaktorer.', 'Förändringsfaktorer: ' + fmt(1 - p1 / 100) + ' och ' + fmt(1 - p2 / 100) + '. Multiplicera dem.'],
        s: ['Förändringsfaktorer: ' + fmt(1 - p1 / 100) + ' och ' + fmt(1 - p2 / 100), 'Total faktor: ' + fmt(1 - p1 / 100) + ' · ' + fmt(1 - p2 / 100) + ' = ' + fmt(f, 4), 'Kvar av priset: ' + pr(f * 100), 'Rabatt: 100 % − ' + pr(f * 100) + ' = ' + pr(tot), 'Kontroll: ' + fmt(f, 4) + ' · ' + fmt(P) + ' = ' + kr(f * P), 'Svar: ' + pr(tot)],
        fel: { varde: p1 + p2, text: 'Du har lagt ihop procentsatserna. Den andra rabatten räknas på det lägre medlemspriset, så den totala rabatten blir lite mindre.' }
      });
    } },
    { niva: 3, gen: function (r) {
      var A = 80, B = 100, pc = 25;
      for (var i = 0; i < 100; i++) { A = r.pick([40, 60, 80, 120, 160, 200]); pc = r.pick([25, 50, 20]); B = A * (1 + pc / 100); if (heltal(B)) break; }
      var bea = rd((B - A) / B * 100);
      var n1 = r.namn(), n2 = r.namn();
      for (var j = 0; j < 10 && n2 === n1; j++) n2 = r.namn();
      if (n2 === n1) n2 = n1 === 'Bea' ? 'Ali' : 'Bea';
      var forstRatt = r.chance(0.5);
      var R = forstRatt ? n1 : n2, W = forstRatt ? n2 : n1;
      return val(r, {
        f: 'Ett pris ökar från ' + kr(A) + ' till ' + kr(B) + '.<br>' + n1 + ' säger att ökningen är ' + pr(forstRatt ? pc : bea, 1) + '. ' + n2 + ' säger att den är ' + pr(forstRatt ? bea : pc, 1) + '.<br>Vem har rätt?',
        ratt: R + ' har rätt. Ökningen jämförs med det gamla priset: ' + fmt(B - A) + '/' + A + ' = ' + pr(pc, 1) + '.',
        fel: [W + ' har rätt. Ökningen jämförs med det nya priset: ' + fmt(B - A) + '/' + B + ' = ' + pr(bea, 1) + '.', 'Båda har rätt, det beror på hur man räknar.', 'Ingen har rätt. Ökningen är ' + fmt(B - A) + ' kr, alltså ' + pr(B - A) + '.'],
        l: ['Förändring i procent = förändringen / det gamla värdet.', 'Ökningen är ' + fmt(B - A) + ' kr. Vilket är det gamla priset?'],
        s: forLosning(A, B, pc, 1, 'ökning').concat([W + ' har delat med det nya priset, och det är fel.'])
      });
    } },
    { niva: 3, gen: function (r) {
      var A, p, mil, pris, sparL, kr0;
      for (var i = 0; i < 100; i++) { A = r.int(55, 95) / 100; p = r.int(5, 18); mil = steg(r, 800, 2500, 100); pris = r.int(170, 210) / 10; sparL = A * p / 100 * mil; kr0 = rd(sparL * pris); if (inteHalv(kr0)) break; }
      var namn = r.namn();
      return tal({
        f: namn + ' kör en servicebil som drar ' + fmt(A, 2) + ' liter diesel per mil. Efter en service minskar förbrukningen med ' + pr(p) + '. ' + namn + ' kör ' + fmt(mil) + ' mil per år och dieseln kostar ' + kr(pris) + ' per liter. Hur mycket sparar ' + namn + ' per år? Avrunda till hela kronor.',
        svar: kr0, tol: AVR0, enhet: 'kr', calc: true,
        l: ['Räkna ut hur många liter mindre bilen drar per mil. Räkna sedan för ett helt år och gör om till kronor.', 'Minskning per mil: ' + fmt(p / 100) + ' · ' + fmt(A, 2) + ' liter.'],
        s: ['Minskning per mil: ' + fmt(p / 100) + ' · ' + fmt(A, 2) + ' = ' + fmt(A * p / 100, 4) + ' liter', 'Per år: ' + fmt(A * p / 100, 4) + ' · ' + fmt(mil) + ' = ' + fmt(sparL, 2) + ' liter', 'I kronor: ' + fmt(sparL, 2) + ' · ' + fmt(pris, 2) + ' ≈ ' + fmt(kr0, 2), 'Svar: ≈ ' + kr(Math.round(kr0))],
        fel: { varde: A * (1 - p / 100) * mil * pris, text: 'Det där är vad dieseln kostar efter servicen. Frågan gäller hur mycket som sparas.' }
      });
    } }
  ];

  // ===================== 6. FÖRÄNDRINGSFAKTOR =====================
  var faktor = [
    { niva: 1, gen: function (r) {
      var p = r.pick([5, 10, 15, 20, 25, 30, 50, 3, 8]), f = rd(1 + p / 100);
      return tal({
        f: 'Ett pris ökar med <b>' + pr(p) + '</b>. Vilken är förändringsfaktorn? Svara med ett decimaltal.',
        svar: f, tol: 0.0001, enhet: '',
        l: ['Efter en ökning har du 100 % + ökningen av det gamla priset.', '100 % + ' + pr(p) + ' = ' + (100 + p) + ' %. Skriv det i decimalform.'],
        s: ['100 % + ' + pr(p) + ' = ' + (100 + p) + ' %', (100 + p) + ' % = ' + fmt(f, 2), 'Svar: ' + fmt(f, 2)],
        fel: [{ varde: p / 100, text: 'Det där är bara ökningen. Förändringsfaktorn är 1 + ' + fmt(p / 100) + '.' }, { varde: 1 + p / 10, text: 'Kontrollera decimalformen: ' + pr(p) + ' = ' + fmt(p / 100) + ', så faktorn blir ' + fmt(f) + '.' }, { varde: 1 - p / 100, text: 'Det där är faktorn för en minskning. Vid en ökning blir faktorn större än 1.' }]
      });
    } },
    { niva: 1, gen: function (r) {
      var p = r.pick([5, 10, 15, 20, 25, 30, 40, 50, 8]), f = rd(1 - p / 100);
      return tal({
        f: 'Ett pris minskar med <b>' + pr(p) + '</b>. Vilken är förändringsfaktorn? Svara med ett decimaltal.',
        svar: f, tol: 0.0001, enhet: '',
        l: ['Efter en minskning har du 100 % − minskningen kvar.', '100 % − ' + pr(p) + ' = ' + (100 - p) + ' %. Skriv det i decimalform.'],
        s: ['100 % − ' + pr(p) + ' = ' + (100 - p) + ' %', (100 - p) + ' % = ' + fmt(f, 2), 'Svar: ' + fmt(f, 2)],
        fel: [{ varde: p / 100, text: 'Det där är minskningen. Förändringsfaktorn visar hur mycket som är kvar: 1 − ' + fmt(p / 100) + '.' }, { varde: 1 + p / 100, text: 'Det där är faktorn för en ökning. Vid en minskning blir faktorn mindre än 1.' }]
      });
    } },
    { niva: 1, gen: function (r) {
      var upp = r.chance(0.5), p = r.pick([2, 4, 5, 8, 12, 15, 25, 30]);
      var f = rd(upp ? 1 + p / 100 : 1 - p / 100);
      var q = rd(Math.abs(f * 100));
      return val(r, {
        f: 'Förändringsfaktorn är <b>' + fmt(f, 2) + '</b>. Vad betyder det?',
        ratt: (upp ? 'En ökning med ' : 'En minskning med ') + pr(p),
        fel: [(upp ? 'En minskning med ' : 'En ökning med ') + pr(p), (upp ? 'En ökning med ' : 'En minskning med ') + pr(q), (upp ? 'En minskning med ' : 'En ökning med ') + pr(q)],
        l: ['Är faktorn större eller mindre än 1? Större än 1 betyder ökning, mindre än 1 betyder minskning.', fmt(f, 2) + ' = ' + pr(q) + '. Jämför med 100 %.'],
        s: [fmt(f, 2) + ' = ' + pr(q) + ' av det gamla värdet.', upp ? pr(q) + ' − 100 % = ' + pr(p) + ' → ökning' : '100 % − ' + pr(q) + ' = ' + pr(p) + ' → minskning', 'Svar: En ' + (upp ? 'ökning' : 'minskning') + ' med ' + pr(p)]
      });
    } },
    { niva: 1, gen: function (r) {
      var f = r.pick([1.1, 1.2, 1.5, 0.9, 0.8, 0.5, 1.25, 0.75]);
      var B = r.pick([200, 400, 800, 1000, 1200, 600]);
      var N = rd(B * f);
      return tal({
        f: 'Ett pris på ' + kr(B) + ' ska multipliceras med förändringsfaktorn <b>' + fmt(f, 2) + '</b>. Vad blir det nya priset?',
        svar: N, tol: EXAKT, enhet: 'kr',
        l: ['Nytt värde = förändringsfaktor · gammalt värde.', fmt(f, 2) + ' betyder ' + pr(f * 100) + ' av ' + kr(B) + '.'],
        s: ['Nytt värde = förändringsfaktor · gammalt värde', fmt(f, 2) + ' · ' + fmt(B) + ' = ' + fmt(N), 'Svar: ' + kr(N)],
        fel: { varde: B + f, text: 'Du har lagt till faktorn. Förändringsfaktorn ska multipliceras med priset.' }
      });
    } },
    { niva: 1, gen: function (r) {
      var p = r.pick([5, 3, 2, 6, 4]);
      var up = r.chance(0.5);
      var f = up ? 1 + p / 100 : 1 - p / 100;
      return val(r, {
        f: 'Vilken förändringsfaktor ger en ' + (up ? 'höjning' : 'sänkning') + ' med <b>' + pr(p) + '</b>?',
        ratt: fmt(f, 2), fel: [fmt(up ? 1 + p / 10 : 1 - p / 10, 2), fmt(p / 100, 2), fmt(up ? 1 - p / 100 : 1 + p / 100, 2)],
        l: ['Vid en höjning: 1 + andelen. Vid en sänkning: 1 − andelen.', pr(p) + ' = ' + fmt(p / 100, 2) + '.'],
        s: [pr(p) + ' = ' + fmt(p / 100, 2), (up ? '1 + ' : '1 − ') + fmt(p / 100, 2) + ' = ' + fmt(f, 2), 'Svar: ' + fmt(f, 2)]
      });
    } },
    // ---- nivå 2
    { niva: 2, gen: function (r) {
      var L = 0, p = 0, N = 0;
      for (var i = 0; i < 50; i++) { L = steg(r, 22000, 40000, 100); p = r.pick([1.8, 2.2, 2.5, 3.2, 3.5, 4.1]); N = L * (1 + p / 100); if (inteHalv(N)) break; }
      var namn = r.namn(), f = rd(1 + p / 100);
      return tal({
        f: namn + ' har en månadslön på ' + kr(L) + '. Lönen höjs med ' + pr(p) + '. Hur stor blir den nya lönen? Använd förändringsfaktor och avrunda till hela kronor.',
        svar: N, tol: AVR0, enhet: 'kr', calc: true,
        l: ['Nytt värde = förändringsfaktor · gammalt värde.', 'Förändringsfaktorn är 1 + ' + fmt(p / 100, 3) + ' = ' + fmt(f, 3) + '.'],
        s: ['Förändringsfaktor: 1 + ' + fmt(p / 100, 3) + ' = ' + fmt(f, 3), 'Nytt värde = ' + fmt(f, 3) + ' · ' + fmt(L) + ' = ' + fmt(N, 2), 'Svar: ≈ ' + kr(Math.round(N))],
        fel: [{ varde: L * p / 100, text: 'Det där är bara höjningen. Använd faktorn ' + fmt(f, 3) + ' för att få hela den nya lönen.' }, { varde: L * (1 + p / 10), text: 'Kontrollera faktorn: ' + pr(p) + ' = ' + fmt(p / 100, 3) + ', så faktorn är ' + fmt(f, 3) + '.' }]
      });
    } },
    { niva: 2, gen: function (r) {
      var V = steg(r, 90000, 350000, 1000), p = r.int(12, 22), f = rd(1 - p / 100), N = V * f;
      return tal({
        f: 'En bil är värd ' + kr(V) + '. Under ett år minskar värdet med ' + pr(p) + '. Vad är bilen värd efter ett år? Använd förändringsfaktor.',
        svar: N, tol: AVR0, enhet: 'kr', calc: true,
        l: ['Nytt värde = förändringsfaktor · gammalt värde. Vid en minskning är faktorn mindre än 1.', 'Förändringsfaktorn är 1 − ' + fmt(p / 100) + ' = ' + fmt(f) + '.'],
        s: ['Förändringsfaktor: 1 − ' + fmt(p / 100) + ' = ' + fmt(f), fmt(f) + ' · ' + fmt(V) + ' = ' + fmt(N), 'Svar: ' + kr(N)],
        fel: [{ varde: V * p / 100, text: 'Det där är värdeminskningen. Frågan gäller vad bilen är värd efter minskningen.' }, { varde: V * (1 + p / 100), text: 'Du har räknat med en ökning. Värdet minskar, så faktorn ska vara ' + fmt(f) + '.' }]
      });
    } },
    { niva: 2, gen: function (r) {
      var f = r.pick([1.05, 1.1, 1.15, 1.2, 1.25, 0.9, 0.85, 0.8, 0.75, 1.08, 0.96]);
      var A = steg(r, 200, 2000, 100), B = rd(A * f);
      return tal({
        f: 'Ett pris ändras från ' + kr(A) + ' till ' + kr(B) + '. Bestäm förändringsfaktorn. Svara med ett decimaltal.',
        svar: f, tol: 0.001, enhet: '', calc: true,
        l: ['Förändringsfaktor = nytt värde / gammalt värde.', 'Räkna ' + fmt(B) + ' / ' + fmt(A) + '.'],
        s: ['Förändringsfaktor = nytt värde / gammalt värde', fmt(B) + ' / ' + fmt(A) + ' = ' + fmt(f, 2), f > 1 ? 'Faktorn är större än 1, alltså en ökning med ' + pr((f - 1) * 100) + '.' : 'Faktorn är mindre än 1, alltså en minskning med ' + pr((1 - f) * 100) + '.', 'Svar: ' + fmt(f, 2)],
        fel: [{ varde: A / B, text: 'Du har delat åt fel håll. Dela det nya värdet med det gamla.' }, { varde: Math.abs(B - A) / A, text: 'Det där är förändringen i decimalform. Förändringsfaktorn är nytt värde / gammalt värde.' }]
      });
    } },
    { niva: 2, gen: function (r) {
      var p = r.pick([4, 5, 8, 10, 12, 15, 20, 25]), A = steg(r, 200, 2000, 50), f = rd(1 + p / 100), B = rd(A * f);
      var v = r.pick(['en vara', 'ett busskort', 'en servicetjänst', 'ett gymkort']);
      return tal({
        f: 'Efter en höjning med ' + pr(p) + ' kostar ' + v + ' ' + kr(B) + '. Vad kostade det före höjningen?',
        svar: A, tol: AVR2, enhet: 'kr', calc: true,
        l: ['Nytt värde = förändringsfaktor · gammalt värde. Nu söker du det gamla värdet.', 'Gammalt värde = nytt värde / förändringsfaktor = ' + fmt(B, 2) + ' / ' + fmt(f) + '.'],
        s: ['Förändringsfaktor: ' + fmt(f), fmt(f) + ' · x = ' + fmt(B, 2), 'x = ' + fmt(B, 2) + ' / ' + fmt(f) + ' = ' + fmt(A), 'Svar: ' + kr(A)],
        fel: { varde: B * (1 - p / 100), text: 'Du har dragit bort ' + pr(p) + ' från det nya priset. Men höjningen räknades på det gamla priset. Dela med ' + fmt(f) + ' i stället.' }
      });
    } },
    { niva: 2, gen: function (r) {
      var p = r.pick([15, 20, 25, 30, 40, 35]), v = vara(r, 100), A = v.pris, f = rd(1 - p / 100), B = rd(A * f);
      return tal({
        f: 'På rean är priset sänkt med ' + pr(p) + '. Nu kostar ' + v.best + ' ' + kr(B) + '. Vad var det ordinarie priset?',
        svar: A, tol: AVR2, enhet: 'kr', calc: true,
        l: ['Reapriset = förändringsfaktor · ordinarie pris. Du söker det ordinarie priset.', 'Förändringsfaktorn är ' + fmt(f) + '. Räkna ' + fmt(B, 2) + ' / ' + fmt(f) + '.'],
        s: ['Förändringsfaktor: 1 − ' + fmt(p / 100) + ' = ' + fmt(f), fmt(f) + ' · x = ' + fmt(B, 2), 'x = ' + fmt(B, 2) + ' / ' + fmt(f) + ' = ' + fmt(A), 'Svar: ' + kr(A)],
        fel: { varde: B * (1 + p / 100), text: 'Du har lagt på ' + pr(p) + ' på reapriset. Men rabatten räknades på det ordinarie priset. Dela med ' + fmt(f) + ' i stället.' }
      });
    } },
    { niva: 2, gen: function (r) {
      var f = r.pick([1.4, 2.4, 1.85, 3, 2, 1.06, 0.65, 0.3, 0.92]);
      var up = f > 1, q = rd(Math.abs(f - 1) * 100);
      return tal({
        f: 'Förändringsfaktorn är <b>' + fmt(f, 2) + '</b>. Hur många procent har värdet ' + (up ? 'ökat' : 'minskat') + '?',
        svar: q, tol: EXAKT, enhet: '%',
        l: ['Gör om faktorn till procent och jämför med 100 %.', fmt(f, 2) + ' = ' + pr(f * 100) + '.'],
        s: [fmt(f, 2) + ' = ' + pr(f * 100), up ? pr(f * 100) + ' − 100 % = ' + pr(q) : '100 % − ' + pr(f * 100) + ' = ' + pr(q), 'Svar: ' + pr(q)],
        fel: { varde: f * 100, text: 'Det där är det nya värdet i procent av det gamla. Jämför med 100 % för att få förändringen.' }
      });
    } },
    // ---- nivå 3
    { niva: 3, gen: function (r) {
      var A = steg(r, 4000, 12000, 100), p = r.pick([12, 15, 16, 18, 22, 24]), f = rd(1 - p / 100), B = rd(A * f);
      return tal({
        f: 'En mobil kostar ' + kr(B) + ' efter ' + pr(p) + ' rabatt. Hur många kronor sparade man jämfört med det ordinarie priset?',
        svar: A - B, tol: AVR0, enhet: 'kr', calc: true,
        l: ['Räkna först ut det ordinarie priset. Rabatten räknas på det.', 'Ordinarie pris = ' + fmt(B, 2) + ' / ' + fmt(f) + '.'],
        s: ['Förändringsfaktor: ' + fmt(f), 'Ordinarie pris: ' + fmt(B, 2) + ' / ' + fmt(f) + ' = ' + fmt(A), 'Besparing: ' + fmt(A) + ' − ' + fmt(B, 2) + ' = ' + fmt(A - B, 2), 'Svar: ' + kr(A - B)],
        fel: { varde: B * p / 100, text: 'Du har räknat ' + pr(p) + ' av reapriset. Rabatten räknas på det ordinarie priset, som du först måste räkna ut.' }
      });
    } },
    { niva: 3, gen: function (r) {
      var p = r.pick([10, 20, 25, 50]), f = rd(1 + p / 100), x = rd(p / (100 + p) * 100);
      var A = r.pick([400, 800, 1200, 2000]), B = rd(A * f), namn = r.namn();
      return val(r, {
        f: 'Ett pris höjdes med ' + pr(p) + ' och är nu ' + kr(B) + '. ' + namn + ' säger: "För att få fram priset före höjningen tar jag bort ' + pr(p) + ' av ' + kr(B) + '." Har ' + namn + ' rätt?',
        ratt: 'Nej. Man ska dela ' + kr(B) + ' med ' + fmt(f) + '. Det motsvarar att ta bort ' + (heltal(x * 10) ? '' : 'ungefär ') + pr(x, 1) + '.',
        fel: ['Ja. En höjning med ' + pr(p) + ' tas bort genom att ta bort ' + pr(p) + '.', 'Nej. Man ska multiplicera ' + kr(B) + ' med ' + fmt(f) + '.', 'Nej. Man ska ta bort ' + pr(2 * p) + '.'],
        calc: true,
        l: ['Höjningen räknades på det gamla priset, inte på det nya.', 'Testa: ta bort ' + pr(p) + ' av ' + kr(B) + '. Blir det ' + kr(A) + '?'],
        s: ['Gammalt pris = ' + fmt(B) + ' / ' + fmt(f) + ' = ' + kr(A), namn + 's metod: ' + fmt(1 - p / 100) + ' · ' + fmt(B) + ' = ' + kr(B * (1 - p / 100)) + ', vilket är fel.', 'Att dela med ' + fmt(f) + ' är samma som att ta bort ' + fmt(B - A) + '/' + fmt(B) + (heltal(x * 10) ? ' = ' : ' ≈ ') + pr(x, 1) + ' av det nya priset.', 'Rätt svar: Nej, ' + namn + ' har fel.']
      });
    } },
    { niva: 3, gen: function (r) {
      var A = r.int(8000, 40000), q = r.int(-40, 30) / 10;
      if (Math.abs(q) < 0.5) q = q < 0 ? -1.2 : 1.4;
      var B = Math.round(A * (1 + q / 100)), f = B / A, pc = rd((f - 1) * 100);
      return tal({
        f: 'Antalet invånare i en kommun ändrades på fem år från ' + fmt(A) + ' till ' + fmt(B) + '. Bestäm förändringsfaktorn och använd den för att räkna ut hur många procent antalet förändrades. Svara med minustecken om det är en minskning. Avrunda till en decimal.',
        svar: pc, tol: AVR1, enhet: '%', calc: true,
        l: ['Förändringsfaktor = nytt värde / gammalt värde.', 'Räkna ' + fmt(B) + ' / ' + fmt(A) + '. Jämför sedan med 1 (= 100 %).'],
        s: ['Förändringsfaktor: ' + fmt(B) + ' / ' + fmt(A) + ' ≈ ' + fmt(f, 4), fmt(f, 4) + ' ≈ ' + pr(f * 100, 2), pr(f * 100, 2) + ' − 100 % ≈ ' + pr(pc, 2), 'Svar: ≈ ' + pr(pc, 1) + (pc < 0 ? ' (en minskning)' : ' (en ökning)')],
        fel: [{ varde: -pc, text: 'Kontrollera tecknet: ' + (pc < 0 ? 'antalet minskade, så svaret ska ha minustecken.' : 'antalet ökade, så svaret ska vara positivt.') }, { varde: f * 100, text: 'Det där är det nya antalet i procent av det gamla. Dra bort 100 % för att få förändringen.' }]
      });
    } },
    { niva: 3, gen: function (r) {
      var p = r.pick([10, 20, 25]), A = steg(r, 400, 2400, 100), f = 1 + p / 100, N = rd(A * f), S = rd(N * (1 - p / 100)), diff = rd(A - S);
      return tal({
        f: 'Priset på en vara höjdes med ' + pr(p) + ' och blev då ' + kr(N) + '. Senare sänks det nya priset med ' + pr(p) + '. Hur många kronor skiljer det mellan det allra första priset och slutpriset?',
        svar: diff, tol: AVR2, enhet: 'kr', calc: true,
        l: ['Räkna ut det första priset (dela med förändringsfaktorn) och slutpriset (multiplicera med förändringsfaktorn).', 'Första priset = ' + fmt(N) + ' / ' + fmt(f) + '. Slutpriset = ' + fmt(1 - p / 100) + ' · ' + fmt(N) + '.'],
        s: ['Första priset: ' + fmt(N) + ' / ' + fmt(f) + ' = ' + fmt(A), 'Slutpriset: ' + fmt(1 - p / 100) + ' · ' + fmt(N) + ' = ' + fmt(S, 2), 'Skillnad: ' + fmt(A) + ' − ' + fmt(S, 2) + ' = ' + fmt(diff, 2), 'Svar: ' + kr(diff) + ' (slutpriset är lägre)'],
        fel: { varde: 0, text: 'En höjning och en sänkning med lika många procent tar inte ut varandra, eftersom sänkningen räknas på ett högre pris.' }
      });
    } },
    { niva: 3, gen: function (r) {
      var p = r.pick([12, 8, 15, 6, 20, 35]), x = steg(r, 300, 1500, 50), f = rd(1 - p / 100), B = rd(x * f);
      return val(r, {
        f: 'En vara kostar x kr före en sänkning med ' + pr(p) + '. Efter sänkningen kostar den ' + kr(B) + '. Vilken ekvation stämmer?',
        ratt: fmt(f) + 'x = ' + fmt(B, 2),
        fel: [fmt(1 + p / 100) + 'x = ' + fmt(B, 2), 'x − ' + fmt(p / 100) + ' = ' + fmt(B, 2), fmt(p / 100) + 'x = ' + fmt(B, 2)],
        calc: true,
        l: ['Nytt värde = förändringsfaktor · gammalt värde.', 'Det gamla värdet är x. Vilken förändringsfaktor ger en sänkning med ' + pr(p) + '?'],
        s: ['Förändringsfaktor: 1 − ' + fmt(p / 100) + ' = ' + fmt(f), 'Nytt värde = ' + fmt(f) + ' · x', 'Ekvation: ' + fmt(f) + 'x = ' + fmt(B, 2), 'Lösning: x = ' + fmt(B, 2) + ' / ' + fmt(f) + ' = ' + fmt(x) + ' kr']
      });
    } }
  ];

  // ===================== 7. UPPREPADE FÖRÄNDRINGAR =====================
  function pot(f, n) { return Math.pow(f, n); }

  var upprepad = [
    { niva: 1, gen: function (r) {
      var B = r.pick([100, 200, 500, 1000]), p = r.pick([10, 20, 50]);
      var f = 1 + p / 100, B1 = rd(B * f), B2 = rd(B1 * f);
      var t = r.pick(['En samlartavla är värd ' + kr(B) + '. Värdet ökar med ' + pr(p) + ' per år. Vad är tavlan värd efter 2 år?',
        'Du har ' + kr(B) + ' på ett konto. Pengarna ökar med ' + pr(p) + ' per år (ränta på ränta). Hur mycket finns på kontot efter 2 år?']);
      return tal({
        f: t, svar: B2, tol: EXAKT, enhet: 'kr',
        l: ['Den andra ökningen räknas på det nya värdet efter första året.', 'Efter år 1: ' + fmt(B) + ' + ' + pr(p) + ' = ' + fmt(B1) + '. Räkna ' + pr(p) + ' av ' + fmt(B1) + ' och lägg till.'],
        s: ['År 1: ' + fmt(B) + ' + ' + fmt(B * p / 100) + ' = ' + fmt(B1), 'År 2: ' + fmt(B1) + ' + ' + fmt(B1 * p / 100) + ' = ' + fmt(B2), 'Med förändringsfaktor: ' + fmt(B) + ' · ' + fmt(f) + '<sup>2</sup> = ' + fmt(B2), 'Svar: ' + kr(B2)],
        fel: { varde: B * (1 + 2 * p / 100), text: 'Du har räknat ' + pr(2 * p) + ' på det första värdet. Men andra året räknas ökningen på det nya, större värdet.' }
      });
    } },
    { niva: 1, gen: function (r) {
      var p = r.pick([10, 20, 50]), tot = rd((pot(1 + p / 100, 2) - 1) * 100);
      return val(r, {
        f: 'Ett pris höjs med ' + pr(p) + ' och sedan med ' + pr(p) + ' till. Hur många procent har priset höjts totalt?',
        ratt: pr(tot), fel: [pr(2 * p), pr(p), 'Det går inte att veta utan priset.'],
        l: ['Den andra höjningen räknas på det nya, högre priset. Testa med ett pris, till exempel 100 kr.', '100 kr höjs med ' + pr(p) + ' till ' + fmt(100 + p) + ' kr. Höj ' + fmt(100 + p) + ' kr med ' + pr(p) + '.'],
        s: ['Testa med 100 kr.', '100 · ' + fmt(1 + p / 100) + ' = ' + fmt(100 + p), fmt(100 + p) + ' · ' + fmt(1 + p / 100) + ' = ' + fmt(100 + tot), 'Från 100 till ' + fmt(100 + tot) + ' är en höjning med ' + pr(tot) + '.', 'Det blir samma procent oavsett startpris.']
      });
    } },
    { niva: 1, gen: function (r) {
      var p = r.pick([50, 20, 10, 25]), B = r.pick([200, 400, 800, 1000]);
      var B1 = rd(B * (1 + p / 100)), B2 = rd(B1 * (1 - p / 100));
      return tal({
        f: 'En vara kostar ' + kr(B) + '. Priset höjs först med ' + pr(p) + '. Sedan sänks det nya priset med ' + pr(p) + '. Vad kostar varan nu?',
        svar: B2, tol: EXAKT, enhet: 'kr',
        l: ['Sänkningen räknas på det nya, högre priset.', 'Efter höjningen kostar varan ' + kr(B1) + '. Räkna ' + pr(p) + ' av ' + fmt(B1) + '.'],
        s: ['Höjning: ' + fmt(B) + ' + ' + fmt(B * p / 100) + ' = ' + fmt(B1), 'Sänkning: ' + fmt(B1) + ' − ' + fmt(B1 * p / 100) + ' = ' + fmt(B2), 'Svar: ' + kr(B2) + '. Priset blev alltså lägre än från början.'],
        fel: { varde: B, text: 'Höjningen och sänkningen tar inte ut varandra. Sänkningen räknas på det högre priset ' + kr(B1) + '.' }
      });
    } },
    { niva: 1, gen: function (r) {
      if (r.chance(0.5)) {
        var B = r.pick([50, 100, 200, 300]), n = r.int(2, 4), N = B * pot(2, n);
        return tal({
          f: 'I ett experiment fördubblas antalet bakterier varje timme. Från början finns ' + B + ' bakterier. Hur många bakterier finns det efter ' + n + ' timmar?',
          svar: N, tol: EXAKT, enhet: 'st',
          l: ['Fördubbling betyder en ökning med 100 %, alltså förändringsfaktorn 2.', 'Multiplicera med 2 en gång för varje timme.'],
          s: ['Förändringsfaktor: 2 (ökning med 100 %)', B + ' · 2<sup>' + n + '</sup> = ' + B + ' · ' + pot(2, n) + ' = ' + fmt(N), 'Svar: ' + fmt(N) + ' bakterier'],
          fel: { varde: B * 2 * n, text: 'Du har multiplicerat med 2 · ' + n + '. Men antalet fördubblas varje timme, så du ska multiplicera med 2 hela ' + n + ' gånger.' }
        });
      }
      var D = r.pick([400, 800, 1000, 1600]), h = r.pick([4, 6]), n2 = r.int(2, 3), M = D / pot(2, n2);
      return tal({
        f: 'Mängden av ett läkemedel i kroppen halveras var ' + (h === 4 ? 'fjärde' : 'sjätte') + ' timme. En patient får ' + D + ' mg. Hur många mg finns kvar efter ' + (h * n2) + ' timmar?',
        svar: M, tol: EXAKT, enhet: 'mg',
        l: ['Halvering betyder en minskning med 50 %, alltså förändringsfaktorn 0,5.', 'Hur många gånger halveras mängden på ' + (h * n2) + ' timmar? ' + (h * n2) + ' / ' + h + ' = ' + n2 + '.'],
        s: ['Antal halveringar: ' + (h * n2) + ' / ' + h + ' = ' + n2, D + ' · 0,5<sup>' + n2 + '</sup> = ' + fmt(M), 'Svar: ' + fmt(M) + ' mg'],
        fel: { varde: D / (2 * n2), text: 'Du har delat med 2 · ' + n2 + '. Men mängden halveras ' + n2 + ' gånger: dela med 2, sedan med 2 igen och så vidare.' }
      });
    } },
    { niva: 1, gen: function (r) {
      var K = steg(r, 5000, 50000, 1000), p = r.pick([2, 3, 4, 5]), n = r.int(3, 8), up = r.chance(0.6);
      var f = fmt(up ? 1 + p / 100 : 1 - p / 100, 2), fw = fmt(up ? 1 + p / 10 : 1 - p / 10, 2);
      var t = up ? kr(K) + ' sätts in på ett konto med ' + pr(p) + ' ränta per år (ränta på ränta). Vilket uttryck ger beloppet efter ' + n + ' år?'
        : 'En maskin är värd ' + kr(K) + '. Värdet minskar med ' + pr(p) + ' per år. Vilket uttryck ger värdet efter ' + n + ' år?';
      return val(r, {
        f: t,
        ratt: fmt(K) + ' · ' + f + '<sup>' + n + '</sup>',
        fel: [fmt(K) + ' · ' + fmt(up ? 1 + p * n / 100 : 1 - p * n / 100, 2), fmt(K) + ' · ' + fw + '<sup>' + n + '</sup>', fmt(K) + ' · ' + fmt(p / 100, 2) + '<sup>' + n + '</sup>'],
        l: ['Varje år multipliceras värdet med samma förändringsfaktor.', 'Förändringsfaktorn är ' + f + '. Den ska användas ' + n + ' gånger.'],
        s: ['Förändringsfaktor: ' + f, 'Efter ' + n + ' år har man multiplicerat med ' + f + ' hela ' + n + ' gånger.', 'Uttryck: ' + fmt(K) + ' · ' + f + '<sup>' + n + '</sup>']
      });
    } },
    // ---- nivå 2
    { niva: 2, gen: function (r) {
      var K, p, n, N;
      for (var i = 0; i < 50; i++) { K = steg(r, 5000, 50000, 1000); p = r.pick([1.5, 2, 2.5, 3, 3.5, 4]); n = r.int(3, 10); N = K * pot(1 + p / 100, n); if (inteHalv(N)) break; }
      var namn = r.namn(), f = rd(1 + p / 100);
      return tal({
        f: namn + ' sätter in ' + kr(K) + ' på ett sparkonto med ' + pr(p) + ' ränta per år. Räntan läggs till varje år (ränta på ränta). Hur mycket finns på kontot efter ' + n + ' år? Avrunda till hela kronor.',
        svar: N, tol: AVR0, enhet: 'kr', calc: true,
        l: ['Nytt värde = startvärde · förändringsfaktor<sup>antal år</sup>.', 'Förändringsfaktorn är ' + fmt(f, 3) + '. Räkna ' + fmt(K) + ' · ' + fmt(f, 3) + '<sup>' + n + '</sup>.'],
        s: ['Förändringsfaktor: ' + fmt(f, 3), fmt(K) + ' · ' + fmt(f, 3) + '<sup>' + n + '</sup> ≈ ' + fmt(N, 2), 'Svar: ≈ ' + kr(Math.round(N))],
        fel: { varde: K * (1 + p * n / 100), text: 'Du har räknat samma ränta varje år på startbeloppet. Med ränta på ränta växer räntan varje år: använd ' + fmt(f, 3) + '<sup>' + n + '</sup>.' }
      });
    } },
    { niva: 2, gen: function (r) {
      var V, p, n, N;
      for (var i = 0; i < 50; i++) { V = steg(r, 150000, 350000, 5000); p = r.int(10, 20); n = r.int(3, 6); N = V * pot(1 - p / 100, n); if (inteHalv(N)) break; }
      var f = rd(1 - p / 100);
      return tal({
        f: 'En ny bil kostar ' + kr(V) + '. Värdet minskar med ' + pr(p) + ' per år. Vad är bilen värd efter ' + n + ' år? Avrunda till hela kronor.',
        svar: N, tol: AVR0, enhet: 'kr', calc: true,
        l: ['Varje år multipliceras värdet med samma förändringsfaktor.', 'Förändringsfaktorn är ' + fmt(f) + '. Räkna ' + fmt(V) + ' · ' + fmt(f) + '<sup>' + n + '</sup>.'],
        s: ['Förändringsfaktor: 1 − ' + fmt(p / 100) + ' = ' + fmt(f), fmt(V) + ' · ' + fmt(f) + '<sup>' + n + '</sup> ≈ ' + fmt(N, 2), 'Svar: ≈ ' + kr(Math.round(N))],
        fel: p * n >= 100 ? undefined : { varde: V * (1 - p * n / 100), text: 'Du har dragit bort ' + pr(p * n) + ' av nypriset. Men varje år räknas minskningen på det värde som är kvar.' }
      });
    } },
    { niva: 2, gen: function (r) {
      var N0, p, n, N, up = r.chance(0.7);
      for (var i = 0; i < 50; i++) { N0 = steg(r, 5000, 60000, 100); p = r.int(5, 25) / 10; n = r.int(3, 10); N = N0 * pot(up ? 1 + p / 100 : 1 - p / 100, n); if (inteHalv(N)) break; }
      var f = rd(up ? 1 + p / 100 : 1 - p / 100);
      return tal({
        f: 'En kommun har ' + fmt(N0) + ' invånare. Antalet ' + (up ? 'ökar' : 'minskar') + ' med ' + pr(p) + ' per år. Hur många invånare har kommunen om ' + n + ' år, om utvecklingen fortsätter? Avrunda till hela invånare.',
        svar: N, tol: AVR0, enhet: 'invånare', calc: true,
        l: ['Nytt värde = startvärde · förändringsfaktor<sup>antal år</sup>.', 'Förändringsfaktorn är ' + fmt(f, 3) + '.'],
        s: ['Förändringsfaktor: ' + fmt(f, 3), fmt(N0) + ' · ' + fmt(f, 3) + '<sup>' + n + '</sup> ≈ ' + fmt(N, 2), 'Svar: ≈ ' + fmt(Math.round(N)) + ' invånare'],
        fel: { varde: N0 * (1 + (up ? 1 : -1) * p * n / 100), text: 'Du har räknat förändringen på startvärdet varje år. Använd förändringsfaktorn upphöjd till ' + n + '.' }
      });
    } },
    { niva: 2, gen: function (r) {
      var p1 = 5 * r.int(2, 8), p2 = 5 * r.int(1, 6), typ = r.int(0, 2);
      var s1 = typ === 1 ? -1 : 1, s2 = typ === 0 ? -1 : (typ === 1 ? 1 : -1);
      if (typ === 2) { s1 = -1; s2 = -1; }
      var f1 = 1 + s1 * p1 / 100, f2 = 1 + s2 * p2 / 100, tot = rd((f1 * f2 - 1) * 100);
      var ord = function (s) { return s > 0 ? 'höjs' : 'sänks'; };
      return tal({
        f: 'Ett pris ' + ord(s1) + ' med ' + pr(p1) + '. Sedan ' + ord(s2) + ' det nya priset med ' + pr(p2) + '. Hur många procent har priset förändrats totalt? Svara med minustecken om priset har minskat.',
        svar: tot, tol: 0.01, enhet: '%', calc: true,
        l: ['Multiplicera förändringsfaktorerna. Lägg inte ihop procenten.', 'Förändringsfaktorer: ' + fmt(f1) + ' och ' + fmt(f2) + '.'],
        s: ['Förändringsfaktorer: ' + fmt(f1) + ' och ' + fmt(f2), 'Total faktor: ' + fmt(f1) + ' · ' + fmt(f2) + ' = ' + fmt(f1 * f2, 4), fmt(f1 * f2, 4) + ' = ' + pr(f1 * f2 * 100), 'Förändring: ' + pr(f1 * f2 * 100) + ' − 100 % = ' + pr(tot), 'Svar: ' + pr(tot)],
        fel: { varde: s1 * p1 + s2 * p2, text: 'Du har lagt ihop procenten. Den andra förändringen räknas på det nya priset, så du ska multiplicera förändringsfaktorerna.' }
      });
    } },
    { niva: 2, gen: function (r) {
      var K = steg(r, 4000, 12000, 1000), p = r.pick([10, 15, 20, 25]), n = r.int(2, 5), f = 1 - p / 100;
      var sak = r.pick(['En mobil', 'En dator', 'En surfplatta']);
      return val(r, {
        f: 'Värdet av en sak efter några år kan räknas med uttrycket <b>' + fmt(K) + ' · ' + fmt(f) + '<sup>' + n + '</sup></b>. Vad beskriver uttrycket?',
        ratt: sak + ' som kostar ' + kr(K) + ' och tappar ' + pr(p) + ' i värde per år, efter ' + n + ' år.',
        fel: [sak + ' som kostar ' + kr(K) + ' och tappar ' + pr(f * 100) + ' i värde per år, efter ' + n + ' år.', sak + ' som kostar ' + kr(K) + ' och ökar ' + pr(p) + ' i värde per år, efter ' + n + ' år.', sak + ' som kostar ' + kr(K) + ' och tappar ' + pr(p) + ' i värde totalt på ' + n + ' år.'],
        l: ['Förändringsfaktorn ' + fmt(f) + ' visar hur mycket som är kvar efter ett år.', 'Exponenten ' + n + ' visar hur många gånger förändringen sker.'],
        s: [fmt(f) + ' = ' + pr(f * 100) + ' kvar, alltså en minskning med ' + pr(p) + '.', 'Exponenten ' + n + ' betyder att minskningen sker ' + n + ' gånger, en gång per år.', 'Startvärdet är ' + kr(K) + '.']
      });
    } },
    { niva: 2, gen: function (r) {
      var K, p1, p2, n, N;
      for (var i = 0; i < 100; i++) { K = steg(r, 4000, 12000, 500); p1 = r.pick([25, 30, 35]); p2 = r.pick([15, 20]); n = r.int(2, 3); N = K * (1 - p1 / 100) * pot(1 - p2 / 100, n); if (inteHalv(N)) break; }
      var namn = r.namn();
      return tal({
        f: namn + ' köper en ny mobil för ' + kr(K) + '. Värdet minskar med ' + pr(p1) + ' det första året och sedan med ' + pr(p2) + ' per år. Vad är mobilen värd efter ' + (n + 1) + ' år? Avrunda till hela kronor.',
        svar: N, tol: AVR0, enhet: 'kr', calc: true,
        l: ['Använd en förändringsfaktor för första året och en annan för de följande åren.', 'Första året: · ' + fmt(1 - p1 / 100) + '. Sedan ' + n + ' år med · ' + fmt(1 - p2 / 100) + '.'],
        s: ['År 1: ' + fmt(K) + ' · ' + fmt(1 - p1 / 100) + ' = ' + fmt(K * (1 - p1 / 100), 2), 'Följande ' + n + ' år: ' + fmt(K * (1 - p1 / 100), 2) + ' · ' + fmt(1 - p2 / 100) + '<sup>' + n + '</sup> ≈ ' + fmt(N, 2), 'Svar: ≈ ' + kr(Math.round(N))],
        fel: { varde: K * pot(1 - p2 / 100, n + 1), text: 'Första året är minskningen ' + pr(p1) + ', inte ' + pr(p2) + '.' }
      });
    } },
    // ---- nivå 3
    { niva: 3, gen: function (r) {
      var K, p, T, n;
      for (var i = 0; i < 100; i++) {
        K = steg(r, 10000, 50000, 5000); p = r.pick([2, 2.5, 3, 3.5, 4, 5]); T = rd(K * r.pick([1.2, 1.25, 1.3, 1.4, 1.5]));
        n = 0; var v = K; while (v < T && n < 60) { v *= 1 + p / 100; n++; }
        var naraGrans = Math.abs(K * pot(1 + p / 100, n) - T) < 5 || Math.abs(K * pot(1 + p / 100, n - 1) - T) < 5;
        if (n >= 4 && n <= 20 && !naraGrans) break;
      }
      var f = 1 + p / 100, namn = r.namn();
      return tal({
        f: namn + ' sätter in ' + kr(K) + ' på ett konto med ' + pr(p) + ' ränta per år (ränta på ränta). Efter hur många hela år finns det för första gången minst ' + kr(T) + ' på kontot?',
        svar: n, tol: EXAKT, enhet: 'år', calc: true,
        l: ['Testa olika antal år med ' + fmt(K) + ' · ' + fmt(f, 3) + '<sup>år</sup>.', 'Börja till exempel med 5 år och gå uppåt eller nedåt tills du hittar det första året då beloppet är minst ' + kr(T) + '.'],
        s: ['Förändringsfaktor: ' + fmt(f, 3), 'Testa: ' + fmt(K) + ' · ' + fmt(f, 3) + '<sup>' + (n - 1) + '</sup> ≈ ' + kr(Math.round(K * pot(f, n - 1))) + ' (för lite)', fmt(K) + ' · ' + fmt(f, 3) + '<sup>' + n + '</sup> ≈ ' + kr(Math.round(K * pot(f, n))) + ' (räcker)', 'Svar: ' + n + ' år'],
        fel: { varde: Math.ceil((T - K) / (K * p / 100)), text: 'Du har räknat som om räntan var lika stor varje år. Med ränta på ränta växer beloppet snabbare. Testa med förändringsfaktorn.' }
      });
    } },
    { niva: 3, gen: function (r) {
      var V, p, n, grans, andel;
      for (var i = 0; i < 100; i++) {
        V = steg(r, 150000, 400000, 10000); p = r.int(10, 20); andel = r.pick([50, 40, 30]); grans = V * andel / 100;
        n = 0; var v = V; while (v >= grans && n < 60) { v *= 1 - p / 100; n++; }
        if (Math.abs(V * pot(1 - p / 100, n) - grans) > 500 && Math.abs(V * pot(1 - p / 100, n - 1) - grans) > 500) break;
      }
      var f = 1 - p / 100;
      return tal({
        f: 'En ny lastbil kostar ' + kr(V) + '. Värdet minskar med ' + pr(p) + ' per år. Efter hur många hela år är lastbilen för första gången värd mindre än ' + (andel === 50 ? 'hälften av nypriset' : pr(andel) + ' av nypriset') + '?',
        svar: n, tol: EXAKT, enhet: 'år', calc: true,
        l: ['Gränsen är ' + pr(andel) + ' av nypriset, alltså förändringsfaktorn ' + fmt(andel / 100) + ' totalt. Testa ' + fmt(f) + '<sup>år</sup>.', 'Testa olika år tills ' + fmt(f) + '<sup>år</sup> blir mindre än ' + fmt(andel / 100) + '.'],
        s: ['Gräns: ' + fmt(andel / 100) + ' · ' + fmt(V) + ' = ' + kr(grans), 'Förändringsfaktor: ' + fmt(f), fmt(f) + '<sup>' + (n - 1) + '</sup> ≈ ' + fmt(pot(f, n - 1), 3) + ' → ' + kr(Math.round(V * pot(f, n - 1))) + ' (inte under gränsen)', fmt(f) + '<sup>' + n + '</sup> ≈ ' + fmt(pot(f, n), 3) + ' → ' + kr(Math.round(V * pot(f, n))) + ' (under gränsen)', 'Svar: ' + n + ' år'],
        fel: { varde: Math.ceil((100 - andel) / p + 1e-9), text: 'Du har räknat som om lastbilen tappar ' + pr(p) + ' av nypriset varje år. Men minskningen räknas på det värde som är kvar, så det tar längre tid.' }
      });
    } },
    { niva: 3, gen: function (r) {
      var p = r.pick([10, 20, 25, 30, 50]), f = (1 + p / 100) * (1 - p / 100), minsk = rd((1 - f) * 100);
      var namn = r.namn();
      return val(r, {
        f: 'En aktie stiger med ' + pr(p) + ' och sjunker sedan med ' + pr(p) + '. ' + namn + ' säger: "Då är aktien värd lika mycket som från början." Har ' + namn + ' rätt?',
        ratt: 'Nej, den är värd ' + pr(minsk) + ' mindre, eftersom ' + fmt(1 + p / 100) + ' · ' + fmt(1 - p / 100) + ' = ' + fmt(f, 4) + '.',
        fel: ['Ja, ökningen och minskningen tar ut varandra.', 'Nej, den är värd ' + pr(minsk) + ' mer, eftersom den först steg.', 'Nej, den är värd ' + pr(p) + ' mindre.'],
        l: ['Använd förändringsfaktorer och multiplicera dem. Eller testa med ett värde, till exempel 100 kr.', '100 kr · ' + fmt(1 + p / 100) + ' = ' + fmt(100 + p) + ' kr. Sänk sedan ' + fmt(100 + p) + ' kr med ' + pr(p) + '.'],
        s: ['Förändringsfaktorer: ' + fmt(1 + p / 100) + ' och ' + fmt(1 - p / 100), 'Total faktor: ' + fmt(1 + p / 100) + ' · ' + fmt(1 - p / 100) + ' = ' + fmt(f, 4), fmt(f, 4) + ' = ' + pr(f * 100) + ', alltså ' + pr(minsk) + ' mindre än från början.', 'Sänkningen räknas på ett högre värde än ökningen, därför blir den större i kronor.', 'Rätt svar: Nej, ' + namn + ' har fel.']
      });
    } },
    { niva: 3, gen: function (r) {
      var K, pa, pb, n, A, B;
      for (var i = 0; i < 100; i++) {
        K = steg(r, 10000, 80000, 5000); pa = r.pick([3, 3.2, 3.5, 4]); pb = r.pick([1.5, 1.6, 1.75, 2]); n = r.int(3, 6);
        A = K * pot(1 + pa / 100, n); B = K * pot(1 + pb / 100, 2 * n);
        if (Math.abs(A - B) > 5 && inteHalv(Math.abs(A - B))) break;
      }
      var namn = r.namn(), diff = Math.abs(A - B);
      return tal({
        f: namn + ' har ' + kr(K) + ' att spara i ' + n + ' år. Konto A ger ' + pr(pa) + ' ränta per år. Konto B ger ' + pr(pb) + ' ränta per halvår. Båda kontona ger ränta på ränta. Hur många kronor mer ger det bästa kontot efter ' + n + ' år? Avrunda till hela kronor.',
        svar: diff, tol: AVR0, enhet: 'kr', calc: true,
        l: ['Konto A får ränta ' + n + ' gånger, konto B får ränta ' + (2 * n) + ' gånger (två gånger per år).', 'A: ' + fmt(K) + ' · ' + fmt(1 + pa / 100, 3) + '<sup>' + n + '</sup>. B: ' + fmt(K) + ' · ' + fmt(1 + pb / 100, 4) + '<sup>' + (2 * n) + '</sup>.'],
        s: ['Konto A: ' + fmt(K) + ' · ' + fmt(1 + pa / 100, 3) + '<sup>' + n + '</sup> ≈ ' + fmt(A, 2), 'Konto B: ' + fmt(K) + ' · ' + fmt(1 + pb / 100, 4) + '<sup>' + (2 * n) + '</sup> ≈ ' + fmt(B, 2), 'Bäst: konto ' + (A > B ? 'A' : 'B'), 'Skillnad: ≈ ' + fmt(diff, 2), 'Svar: ≈ ' + kr(Math.round(diff))],
        fel: { varde: Math.abs(A - K * pot(1 + pb / 100, n)), text: 'Konto B ger ränta två gånger per år, alltså ' + (2 * n) + ' gånger på ' + n + ' år.' }
      });
    } },
    { niva: 3, gen: function (r) {
      var V0 = steg(r, 150000, 400000, 10000), p = r.pick([10, 12, 15, 18]), n = r.int(2, 4), f = 1 - p / 100;
      var Nu = Math.round(V0 * pot(f, n)), svar = Nu / pot(f, n);
      var fordon = r.pick(['En bil', 'En traktor', 'En skåpbil']);
      return tal({
        f: fordon + ' har tappat ' + pr(p) + ' i värde varje år i ' + n + ' år. Nu är den värd ' + kr(Nu) + '. Vad kostade den som ny? Avrunda till hela hundratal kronor.',
        svar: svar, tol: 50, enhet: 'kr', calc: true,
        l: ['Nuvärde = nypris · ' + fmt(f) + '<sup>' + n + '</sup>. Lös ut nypriset.', 'Nypris = ' + fmt(Nu) + ' / ' + fmt(f) + '<sup>' + n + '</sup>.'],
        s: ['Förändringsfaktor per år: ' + fmt(f), 'x · ' + fmt(f) + '<sup>' + n + '</sup> = ' + fmt(Nu), fmt(f) + '<sup>' + n + '</sup> ≈ ' + fmt(pot(f, n), 5), 'x = ' + fmt(Nu) + ' / ' + fmt(pot(f, n), 5) + ' ≈ ' + fmt(svar, 2), 'Svar: ≈ ' + kr(Math.round(svar / 100) * 100)],
        fel: [{ varde: Nu * pot(1 + p / 100, n), text: 'Du har räknat upp med ' + pr(p) + ' per år. Men minskningen räknades på det högre värdet. Dela med ' + fmt(f) + '<sup>' + n + '</sup> i stället.' }, { varde: Nu / (1 - p * n / 100), text: 'Du har räknat med ' + pr(p * n) + ' minskning totalt. Använd ' + fmt(f) + '<sup>' + n + '</sup>.' }]
      });
    } },
    { niva: 3, gen: function (r) {
      var a = r.int(5, 25), b = r.int(3, 15), c = r.int(2, 12);
      var sa = 1, sb = -1, sc = r.chance(0.5) ? 1 : -1;
      var fs = [1 + sa * a / 100, 1 + sb * b / 100, 1 + sc * c / 100], F = fs[0] * fs[1] * fs[2], tot = rd((F - 1) * 100);
      var t = function (s, x) { return (s > 0 ? '+' : '−') + x + ' %'; };
      return tal({
        f: 'En fond förändrades så här tre år i rad: <b>' + t(sa, a) + '</b>, <b>' + t(sb, b) + '</b> och <b>' + t(sc, c) + '</b>. Hur många procent har fonden förändrats totalt under de tre åren? Svara med minustecken om den har minskat. Avrunda till en decimal.',
        svar: tot, tol: AVR1, enhet: '%', calc: true,
        l: ['Gör om varje förändring till en förändringsfaktor och multiplicera dem.', 'Förändringsfaktorer: ' + fs.map(function (x) { return fmt(x); }).join(', ') + '.'],
        s: ['Förändringsfaktorer: ' + fs.map(function (x) { return fmt(x); }).join(' · '), 'Total faktor: ≈ ' + fmt(F, 4), fmt(F, 4) + ' ≈ ' + pr(F * 100, 2), 'Förändring: ' + pr(F * 100, 2) + ' − 100 % ≈ ' + pr(tot, 2), 'Svar: ≈ ' + pr(tot, 1)],
        fel: { varde: sa * a + sb * b + sc * c, text: 'Du har lagt ihop procenten. Varje förändring räknas på det nya värdet, så du ska multiplicera förändringsfaktorerna.' }
      });
    } }
  ];

  // ===================== 8. PROCENTENHETER =====================
  var procentenheter = [
    { niva: 1, gen: function (r) {
      var a = r.int(1, 8), b = r.int(1, 8);
      if (a === b) b = a + 2;
      var d = Math.abs(b - a), upp = b > a;
      var ctx = r.pick(['Räntan på ett sparkonto', 'Räntan på ett billån', 'Bolåneräntan']);
      return tal({
        f: ctx + ' ' + (upp ? 'höjs' : 'sänks') + ' från ' + pr(a) + ' till ' + pr(b) + '. Hur många procentenheter ' + (upp ? 'höjs' : 'sänks') + ' räntan?',
        svar: d, tol: EXAKT, enhet: 'procentenheter',
        l: ['Skillnaden mellan två procenttal mäts i procentenheter.', 'Räkna ' + Math.max(a, b) + ' − ' + Math.min(a, b) + '.'],
        s: ['Skillnaden mellan två procentsatser anges i procentenheter.', Math.max(a, b) + ' − ' + Math.min(a, b) + ' = ' + d, 'Svar: ' + d + ' procentenheter'],
        fel: { varde: d / Math.min(a, b) * 100, text: 'Det där är förändringen i procent. Frågan gäller procentenheter, alltså bara skillnaden mellan procenttalen.' }
      });
    } },
    { niva: 1, gen: function (r) {
      var par = r.pick([[2, 3, 50], [4, 5, 25], [4, 6, 50], [5, 4, 20], [2, 4, 100], [10, 12, 20], [5, 6, 20], [4, 3, 25], [8, 6, 25], [10, 8, 20]]);
      var a = par[0], b = par[1], pc = par[2], upp = b > a;
      return tal({
        f: 'Räntan på ett lån ' + (upp ? 'höjs' : 'sänks') + ' från ' + pr(a) + ' till ' + pr(b) + '. Hur många <b>procent</b> ' + (upp ? 'höjs' : 'sänks') + ' räntan?',
        svar: pc, tol: EXAKT, enhet: '%',
        l: ['Förändring i procent = förändringen / det gamla värdet.', 'Förändringen är ' + Math.abs(b - a) + ' procentenheter. Hur stor del är det av ' + a + '?'],
        s: ['Förändring: ' + Math.abs(b - a) + ' procentenheter', Math.abs(b - a) + ' / ' + a + ' = ' + fmt(Math.abs(b - a) / a, 2) + ' = ' + pr(pc), 'Svar: ' + pr(pc)],
        fel: { varde: Math.abs(b - a), text: 'Det där är förändringen i procentenheter. Frågan gäller procent: jämför förändringen med den gamla räntan.' }
      });
    } },
    { niva: 1, gen: function (r) {
      var par = r.pick([[8, 10], [4, 6], [5, 6], [10, 12], [20, 24], [4, 5], [10, 15]]);
      var a = par[0], b = par[1], d = b - a, pc = d / a * 100;
      return val(r, {
        f: 'Ett partis väljarstöd ökar från ' + pr(a) + ' till ' + pr(b) + '. Vilket påstående stämmer?',
        ratt: 'Stödet ökar med ' + d + ' procentenheter.',
        fel: ['Stödet ökar med ' + d + ' %.', 'Stödet ökar med ' + pr(b) + '.', 'Stödet ökar med ' + (d * 10) + ' procentenheter.'],
        l: ['Skillnaden mellan två procenttal anges i procentenheter.', b + ' − ' + a + ' = ' + d + '. Är det procent eller procentenheter?'],
        s: ['Skillnaden: ' + b + ' − ' + a + ' = ' + d + ' procentenheter.', 'I procent är ökningen ' + d + '/' + a + ' = ' + pr(pc) + ', inte ' + d + ' %.', 'Rätt svar: Stödet ökar med ' + d + ' procentenheter.']
      });
    } },
    { niva: 1, gen: function (r) {
      var a = r.int(10, 18) / 2, d = r.int(1, 4) / 2;
      var b = a - d;
      return tal({
        f: 'Arbetslösheten i en kommun minskar från ' + pr(a) + ' till ' + pr(b) + '. Hur många procentenheter minskar arbetslösheten?',
        svar: d, tol: EXAKT, enhet: 'procentenheter',
        l: ['Skillnaden mellan två procenttal mäts i procentenheter.', 'Räkna ' + fmt(a) + ' − ' + fmt(b) + '.'],
        s: [fmt(a) + ' − ' + fmt(b) + ' = ' + fmt(d), 'Svar: ' + fmt(d) + ' procentenheter'],
        fel: { varde: d / a * 100, text: 'Det där är minskningen i procent. Frågan gäller procentenheter.' }
      });
    } },
    { niva: 1, gen: function (r) {
      var par = r.pick([[2, 3], [4, 5], [2, 4], [4, 6], [5, 6], [1, 2], [10, 12], [5, 7]]);
      var a = par[0], b = par[1], d = b - a, x = d / a * 100;
      return val(r, {
        f: 'Räntan på ett sparkonto går från ' + pr(a) + ' till ' + pr(b) + '. Vilket påstående stämmer?',
        ratt: 'Räntan har ökat med ' + d + ' procentenheter, vilket är ' + pr(x) + '.',
        fel: ['Räntan har ökat med ' + d + ' %, vilket är ' + fmt(x) + ' procentenheter.', 'Räntan har ökat med ' + d + ' procentenheter, vilket också är ' + d + ' %.', 'Räntan har ökat med ' + fmt(x) + ' procentenheter, vilket också är ' + pr(x) + '.'],
        l: ['Skillnaden mellan procenttalen anges i procentenheter. Förändringen jämfört med det gamla värdet anges i procent.', 'Skillnad: ' + b + ' − ' + a + '. I procent: skillnaden / ' + a + '.'],
        s: ['Skillnad: ' + b + ' − ' + a + ' = ' + d + ' procentenheter', 'I procent: ' + d + ' / ' + a + ' = ' + pr(x), 'Rätt svar: ' + d + ' procentenheter, vilket är ' + pr(x) + '.']
      });
    } },
    // ---- nivå 2
    { niva: 2, gen: function (r) {
      var a, b, pc;
      for (var i = 0; i < 50; i++) { a = r.pick([1.5, 1.8, 2, 2.5, 3, 3.5, 4]); b = rd(a + r.pick([-1, -0.5, -0.25, 0.25, 0.5, 0.75, 1, 1.25])); if (b > 0.5) break; }
      pc = rd((b - a) / a * 100);
      var upp = b > a;
      return tal({
        f: 'Bolåneräntan ' + (upp ? 'höjs' : 'sänks') + ' från ' + pr(a) + ' till ' + pr(b) + '. Hur många procent ' + (upp ? 'höjs' : 'sänks') + ' räntan? Avrunda till en decimal.',
        svar: Math.abs(pc), tol: AVR1, enhet: '%', calc: true,
        l: ['Förändring i procent = förändringen / det gamla värdet.', 'Förändringen är ' + fmt(Math.abs(b - a)) + ' procentenheter. Dela med ' + fmt(a) + '.'],
        s: ['Förändring: ' + fmt(Math.abs(b - a)) + ' procentenheter', fmt(Math.abs(b - a)) + ' / ' + fmt(a) + ' ≈ ' + fmt(Math.abs(b - a) / a, 4) + ' = ' + pr(Math.abs(pc), 2), 'Svar: ≈ ' + pr(Math.abs(pc), 1)],
        fel: { varde: Math.abs(b - a), text: 'Det där är förändringen i procentenheter. Frågan gäller procent.' }
      });
    } },
    { niva: 2, gen: function (r) {
      var a = r.int(40, 120) / 10, b = r.int(40, 120) / 10;
      if (Math.abs(a - b) < 0.5) b = rd(a + 1.3);
      var upp = b > a, pc = rd(Math.abs(b - a) / a * 100);
      return tal({
        f: 'Ett parti fick ' + pr(a, 1) + ' av rösterna i valet. I en ny opinionsmätning får partiet ' + pr(b, 1) + '. Hur många procent har partiets väljarstöd ' + (upp ? 'ökat' : 'minskat') + '? Avrunda till en decimal.',
        svar: pc, tol: AVR1, enhet: '%', calc: true,
        l: ['Förändring i procent = förändringen / det gamla värdet.', 'Förändringen är ' + fmt(Math.abs(b - a), 1) + ' procentenheter. Dela med ' + fmt(a, 1) + '.'],
        s: ['Förändring: ' + fmt(Math.max(a, b), 1) + ' − ' + fmt(Math.min(a, b), 1) + ' = ' + fmt(Math.abs(b - a), 1) + ' procentenheter', fmt(Math.abs(b - a), 1) + ' / ' + fmt(a, 1) + ' ≈ ' + fmt(Math.abs(b - a) / a, 4), 'Svar: ≈ ' + pr(pc, 1)],
        fel: [{ varde: Math.abs(b - a), text: 'Det där är förändringen i procentenheter. Frågan gäller procent.' }, { varde: Math.abs(b - a) / b * 100, text: 'Du har delat med det nya värdet. Jämför med valresultatet.' }]
      });
    } },
    { niva: 2, gen: function (r) {
      var L = steg(r, 1000000, 3500000, 50000), a = r.pick([2.5, 3, 3.5, 3.8, 4.2]), d = r.pick([0.25, 0.5, 0.75, 1]);
      var extra = L * d / 100, namn = r.namn();
      return tal({
        f: namn + ' har ett bolån på ' + kr(L) + '. Räntan höjs från ' + pr(a) + ' till ' + pr(a + d) + '. Hur mycket mer ränta får ' + namn + ' betala per år?',
        svar: extra, tol: AVR0, enhet: 'kr', calc: true,
        l: ['Räntan höjs med ' + fmt(d) + ' procentenheter. Räkna ut vad det är av lånet.', fmt(d) + ' % = ' + fmt(d / 100, 4) + '. Multiplicera med ' + fmt(L) + '.'],
        s: ['Höjning: ' + fmt(a + d) + ' − ' + fmt(a) + ' = ' + fmt(d) + ' procentenheter', fmt(d / 100, 4) + ' · ' + fmt(L) + ' = ' + fmt(extra), 'Svar: ' + kr(extra) + ' mer per år'],
        fel: { varde: L * (a + d) / 100, text: 'Det där är hela räntan per år med den nya räntan. Frågan gäller hur mycket mer det blir.' }
      });
    } },
    { niva: 2, gen: function (r) {
      var a = r.int(300, 340) / 10, d = r.int(2, 8) / 10, L = steg(r, 22000, 40000, 500);
      var mån = L * d / 100, år = mån * 12, namn = r.namn();
      return tal({
        f: 'Skatten i en kommun höjs från ' + pr(a, 1) + ' till ' + pr(a + d, 1) + '. ' + namn + ' tjänar ' + kr(L) + ' i månaden. Hur mycket mer skatt betalar ' + namn + ' per år?',
        svar: år, tol: AVR0, enhet: 'kr', calc: true,
        l: ['Skatten höjs med ' + fmt(d, 1) + ' procentenheter. Räkna ut vad det blir per månad och sedan per år.', fmt(d, 1) + ' % av ' + fmt(L) + ' per månad. Multiplicera sedan med 12.'],
        s: ['Höjning: ' + fmt(d, 1) + ' procentenheter', 'Per månad: ' + fmt(d / 100, 3) + ' · ' + fmt(L) + ' = ' + fmt(mån, 2), 'Per år: ' + fmt(mån, 2) + ' · 12 = ' + fmt(år, 2), 'Svar: ' + kr(år)],
        fel: { varde: mån, text: 'Det där är per månad. Frågan gäller per år.' }
      });
    } },
    { niva: 2, gen: function (r) {
      var q = r.pick([10, 20, 25, 50]), a = r.pick([2, 2.4, 3, 3.2, 4, 1.6, 2.8]), b = rd(a * (1 + q / 100)), d = rd(b - a);
      return tal({
        f: 'En bank höjer räntan på ett billån med ' + pr(q) + '. Nu är räntan ' + pr(b) + '. Hur många procentenheter har räntan höjts?',
        svar: d, tol: EXAKT, enhet: 'procentenheter', calc: true,
        l: ['Räkna först ut den gamla räntan. ' + pr(b) + ' är ' + (100 + q) + ' % av den gamla räntan.', 'Gamla räntan = ' + fmt(b) + ' / ' + fmt(1 + q / 100) + '.'],
        s: ['Förändringsfaktor: ' + fmt(1 + q / 100), 'Gammal ränta: ' + fmt(b) + ' / ' + fmt(1 + q / 100) + ' = ' + pr(a), 'Skillnad: ' + fmt(b) + ' − ' + fmt(a) + ' = ' + fmt(d), 'Svar: ' + fmt(d) + ' procentenheter'],
        fel: { varde: q, text: 'Räntan höjdes med ' + pr(q) + ', men frågan gäller procentenheter: skillnaden mellan den nya och den gamla räntan.' }
      });
    } },
    // ---- nivå 3
    { niva: 3, gen: function (r) {
      var a = r.int(4, 10) / 2, d = r.pick([0.5, 1, 1.5]), b = a + d, x = d / a * 100, namn = r.namn();
      var xt = (heltal(x * 10) ? '' : 'ungefär ') + pr(x, 1);
      return val(r, {
        f: 'Räntan på ett lån höjs från ' + pr(a) + ' till ' + pr(b) + '. ' + namn + ' säger: "Räntan har höjts med ' + fmt(d) + ' %." Har ' + namn + ' rätt?',
        ratt: 'Nej. Räntan har höjts med ' + fmt(d) + ' procentenheter. I procent är höjningen ' + xt + '.',
        fel: ['Ja. ' + fmt(b) + ' − ' + fmt(a) + ' = ' + fmt(d) + ', alltså ' + fmt(d) + ' %.', 'Nej. Höjningen är ' + (heltal(x * 10) ? '' : 'ungefär ') + fmt(x, 1) + ' procentenheter.', 'Ja. Procent och procentenheter betyder samma sak.'],
        calc: true,
        l: ['Skillnaden mellan två procenttal är procentenheter. Procent jämför förändringen med det gamla värdet.', 'Räkna ' + fmt(d) + ' / ' + fmt(a) + ' för att få höjningen i procent.'],
        s: ['Skillnad: ' + fmt(b) + ' − ' + fmt(a) + ' = ' + fmt(d) + ' procentenheter', 'I procent: ' + fmt(d) + ' / ' + fmt(a) + (heltal(x * 10) ? ' = ' : ' ≈ ') + pr(x, 1), namn + ' blandar ihop procent och procentenheter.', 'Rätt svar: Nej.']
      });
    } },
    { niva: 3, gen: function (r) {
      var N = steg(r, 8000, 60000, 1000), a = r.int(40, 90) / 10, d = r.int(3, 15) / 10, b = rd(a - d), farre = rd(N * d / 100);
      return tal({
        f: 'I en kommun finns ' + fmt(N) + ' personer i arbetskraften. Arbetslösheten minskar från ' + pr(a, 1) + ' till ' + pr(b, 1) + '. Hur många färre personer är arbetslösa? Anta att arbetskraften är lika stor hela tiden.',
        svar: farre, tol: EXAKT, enhet: 'personer', calc: true,
        l: ['Räkna ut antalet arbetslösa före och efter, eller använd skillnaden i procentenheter direkt.', 'Skillnaden är ' + fmt(d, 1) + ' procentenheter. Räkna ' + fmt(d, 1) + ' % av ' + fmt(N) + '.'],
        s: ['Före: ' + fmt(a / 100, 3) + ' · ' + fmt(N) + ' = ' + fmt(N * a / 100), 'Efter: ' + fmt(b / 100, 3) + ' · ' + fmt(N) + ' = ' + fmt(N * b / 100), 'Skillnad: ' + fmt(N * a / 100) + ' − ' + fmt(N * b / 100) + ' = ' + fmt(farre), 'Svar: ' + fmt(farre) + ' färre arbetslösa'],
        fel: { varde: N * (d / a), text: 'Du har räknat med minskningen i procent. Använd skillnaden i procentenheter av hela arbetskraften.' }
      });
    } },
    { niva: 3, gen: function (r) {
      var a, d1, b, d2;
      for (var i = 0; i < 100; i++) {
        a = r.int(2, 6); d1 = r.int(1, 2); b = r.int(18, 30); d2 = r.int(d1 + 1, d1 + 3);
        if (d1 / a > d2 / b + 0.05) break;
      }
      var p1 = d1 / a * 100, p2 = d2 / b * 100;
      return val(r, {
        f: 'Parti A ökade från ' + pr(a) + ' till ' + pr(a + d1) + '. Parti B ökade från ' + pr(b) + ' till ' + pr(b + d2) + '. Vilket påstående stämmer?',
        ratt: 'A ökade mest i procent, men B ökade mest i procentenheter.',
        fel: ['B ökade mest både i procent och i procentenheter.', 'A ökade mest både i procent och i procentenheter.', 'B ökade mest i procent, men A ökade mest i procentenheter.'],
        calc: true,
        l: ['Räkna ut ökningen i procentenheter (skillnaden) och i procent (skillnaden / gamla värdet) för båda partierna.', 'A: ' + d1 + ' / ' + a + '. B: ' + d2 + ' / ' + b + '.'],
        s: ['A: ' + d1 + ' procentenheter, ' + d1 + ' / ' + a + ' ≈ ' + pr(p1, 1), 'B: ' + d2 + ' procentenheter, ' + d2 + ' / ' + b + ' ≈ ' + pr(p2, 1), 'B ökade flest procentenheter, men A ökade mest i procent eftersom A startade från ett lägre värde.']
      });
    } },
    { niva: 3, gen: function (r) {
      var L, a, d, extra;
      for (var i = 0; i < 100; i++) {
        L = steg(r, 1200000, 4000000, 100000); a = r.pick([3.2, 3.5, 3.8, 4.1]); d = r.pick([0.25, 0.5, 0.75, 1]); extra = L * d / 100 / 12;
        if (inteHalv(extra)) break;
      }
      var namn = r.namn();
      return tal({
        f: namn + ' har ett bolån på ' + kr(L) + '. Räntan höjs från ' + pr(a) + ' till ' + pr(a + d) + '. Hur mycket ökar räntekostnaden per månad? Avrunda till hela kronor.',
        svar: extra, tol: AVR0, enhet: 'kr', calc: true,
        l: ['Räkna ut hur mycket mer ränta det blir per år och dela sedan med 12.', 'Höjningen är ' + fmt(d) + ' procentenheter. Per år: ' + fmt(d / 100, 4) + ' · ' + fmt(L) + '.'],
        s: ['Höjning: ' + fmt(d) + ' procentenheter', 'Per år: ' + fmt(d / 100, 4) + ' · ' + fmt(L) + ' = ' + fmt(L * d / 100), 'Per månad: ' + fmt(L * d / 100) + ' / 12 ≈ ' + fmt(extra, 2), 'Svar: ≈ ' + kr(Math.round(extra))],
        fel: [{ varde: L * d / 100, text: 'Det där är per år. Frågan gäller per månad.' }, { varde: L * (a + d) / 100 / 12, text: 'Det där är hela räntekostnaden per månad. Frågan gäller hur mycket den ökar.' }]
      });
    } },
    { niva: 3, gen: function (r) {
      var a = r.pick([4, 5, 6, 8, 10, 12, 15, 20]), q = r.pick([10, 15, 20, 25, 40]), b = rd(a * (1 - q / 100)), d = rd(a - b);
      return tal({
        f: 'Ett partis väljarstöd minskade med ' + pr(q) + ' och ligger nu på ' + pr(b) + '. Hur många procentenheter minskade väljarstödet?',
        svar: d, tol: EXAKT, enhet: 'procentenheter', calc: true,
        l: ['Räkna först ut det gamla väljarstödet. ' + pr(b) + ' är ' + (100 - q) + ' % av det gamla.', 'Gammalt stöd = ' + fmt(b) + ' / ' + fmt(1 - q / 100) + '.'],
        s: ['Förändringsfaktor: ' + fmt(1 - q / 100), 'Gammalt stöd: ' + fmt(b) + ' / ' + fmt(1 - q / 100) + ' = ' + pr(a), 'Skillnad: ' + fmt(a) + ' − ' + fmt(b) + ' = ' + fmt(d), 'Svar: ' + fmt(d) + ' procentenheter'],
        fel: [{ varde: q, text: 'Stödet minskade med ' + pr(q) + ', men frågan gäller procentenheter: skillnaden mellan det gamla och det nya stödet.' }, { varde: b * q / 100, text: 'Du har räknat ' + pr(q) + ' av det nya stödet. Minskningen räknas på det gamla stödet.' }]
      });
    } }
  ];

  // ===================== 9. VARDAGSEKONOMI =====================
  var vardag = [
    { niva: 1, gen: function (r) {
      var net = r.pick([80, 100, 200, 400, 600, 800, 1200, 2000]), moms = net / 4, br = net + moms;
      var sak = r.pick(['En hantverkare tar ', 'En verktygsbutik säljer en skruvdragare för ', 'En cykelverkstad tar ']);
      var t = sak + kr(net) + (sak.indexOf('hantverkare') >= 0 ? ' i timmen' : sak.indexOf('cykelverkstad') >= 0 ? ' för en service' : '') + ' utan moms. Momsen är 25 %. Vad blir priset med moms?';
      return tal({
        f: t, svar: br, tol: EXAKT, enhet: 'kr',
        l: ['Moms läggs på priset utan moms. 25 % är en fjärdedel.', 'Momsen är ' + fmt(net) + ' / 4. Lägg till den.'],
        s: ['Moms: 25 % av ' + fmt(net) + ' = ' + fmt(net) + ' / 4 = ' + fmt(moms), 'Pris med moms: ' + fmt(net) + ' + ' + fmt(moms) + ' = ' + fmt(br), 'Med förändringsfaktor: 1,25 · ' + fmt(net) + ' = ' + fmt(br), 'Svar: ' + kr(br)],
        fel: { varde: moms, text: 'Det där är bara momsen. Lägg till den på priset utan moms.' }
      });
    } },
    { niva: 1, gen: function (r) {
      var L = steg(r, 2000, 20000, 500), se = L * 12 / 100, namn = r.namn();
      return tal({
        f: namn + ' har sommarjobb och tjänar ' + kr(L) + '. ' + namn + ' har ingen betald semester och får därför 12 % semesterersättning på det. Hur mycket är semesterersättningen?',
        svar: se, tol: EXAKT, enhet: 'kr',
        l: ['Delen = andelen · det hela. 12 % = 10 % + 2 %.', '10 % av ' + fmt(L) + ' är ' + fmt(L / 10) + '. 1 % är ' + fmt(L / 100) + ', så 2 % är dubbelt så mycket.'],
        s: ['10 %: ' + fmt(L) + ' / 10 = ' + fmt(L / 10), '2 %: 2 · ' + fmt(L / 100) + ' = ' + fmt(L / 50), '12 %: ' + fmt(L / 10) + ' + ' + fmt(L / 50) + ' = ' + fmt(se), 'Svar: ' + kr(se)],
        fel: { varde: L + se, text: 'Det där är lönen plus ersättningen. Frågan gäller bara semesterersättningen.' }
      });
    } },
    { niva: 1, gen: function (r) {
      var K = r.pick([40, 60, 80, 100, 120, 140, 160, 200]);
      var w = r.pick([[0.5, '500 g'], [0.25, '250 g'], [2, '2 kg'], [0.2, '200 g']]);
      var P = rd(K * w[0]);
      var sak = r.pick(['En påse kaffe', 'En förpackning köttfärs', 'En ost', 'En påse nötter']);
      return tal({
        f: sak + ' väger ' + w[1] + ' och kostar ' + kr(P) + '. Vad är jämförpriset i kronor per kilo?',
        svar: K, tol: EXAKT, enhet: 'kr/kg',
        l: ['Jämförpris = priset / vikten i kg. Det visar vad 1 kg skulle kosta.', w[0] < 1 ? 'Hur många ' + w[1] + ' går det på 1 kg? Multiplicera priset med det.' : 'Dela priset med 2.'],
        s: ['Jämförpris = pris / vikt i kg', w[1] + ' = ' + fmt(w[0]) + ' kg', fmt(P) + ' / ' + fmt(w[0]) + ' = ' + fmt(K), 'Svar: ' + fmt(K) + ' kr/kg'],
        fel: { varde: P * w[0], text: 'Du har multiplicerat med vikten. Dela priset med vikten i kilo.' }
      });
    } },
    { niva: 1, gen: function (r) {
      var vikter = r.pick([[0.25, 0.5, 1], [0.2, 0.5, 2], [0.5, 1, 2]]);
      var namnV = function (w) { return w < 1 ? fmt(w * 1000) + ' g' : fmt(w) + ' kg'; };
      var Ks, cheapest;
      for (var i = 0; i < 100; i++) {
        Ks = r.shuffle([40, 60, 80, 100, 120]).slice(0, 3);
        var min = Math.min.apply(null, Ks); cheapest = Ks.indexOf(min);
        if (cheapest !== 0 && heltal(Ks[0] * vikter[0])) break;
      }
      var sak = r.pick(['kaffe', 'ost', 'nötter', 'godis']);
      var opts = vikter.map(function (w, j) { return 'Förpackning ' + 'ABC'.charAt(j) + ': ' + namnV(w) + ' för ' + kr(Ks[j] * w); });
      return val(r, {
        f: 'Du ska köpa ' + sak + '. Vilken förpackning är billigast per kilo?',
        ratt: opts[cheapest], fel: opts.filter(function (o, j) { return j !== cheapest; }),
        l: ['Räkna ut jämförpriset (kr/kg) för varje förpackning. Det billigaste totalpriset är inte alltid billigast per kilo.', 'Jämförpris = pris / vikt i kg.'],
        s: vikter.map(function (w, j) { return 'ABC'.charAt(j) + ': ' + fmt(Ks[j] * w) + ' / ' + fmt(w) + ' = ' + Ks[j] + ' kr/kg'; }).concat(['Billigast per kilo: förpackning ' + 'ABC'.charAt(cheapest) + '.'])
      });
    } },
    { niva: 1, gen: function (r) {
      var L = r.pick([5000, 10000, 15000, 20000, 25000, 30000]), p = r.int(2, 8), R = L * p / 100, namn = r.namn();
      return tal({
        f: namn + ' lånar ' + kr(L) + ' till ett körkort. Räntan är ' + pr(p) + ' per år. Hur mycket ränta blir det första året?',
        svar: R, tol: EXAKT, enhet: 'kr',
        l: ['Räntan är en del av lånet. Delen = andelen · det hela.', '1 % av ' + fmt(L) + ' är ' + fmt(L / 100) + '. Multiplicera med ' + p + '.'],
        s: ['1 % av ' + fmt(L) + ' = ' + fmt(L / 100), pr(p) + ' = ' + p + ' · ' + fmt(L / 100) + ' = ' + fmt(R), 'Svar: ' + kr(R)],
        fel: { varde: L + R, text: 'Det där är lånet plus räntan. Frågan gäller bara räntan.' }
      });
    } },
    { niva: 1, gen: function (r) {
      var L = steg(r, 22000, 40000, 1000), S = L * 0.3, namn = r.namn(), netto = r.chance(0.5);
      return tal({
        f: namn + ' tjänar ' + kr(L) + ' i månaden före skatt. Skatten är ungefär 30 %. ' + (netto ? 'Hur mycket får ' + namn + ' ut efter skatt?' : 'Hur mycket betalar ' + namn + ' i skatt?'),
        svar: netto ? L - S : S, tol: EXAKT, enhet: 'kr',
        l: [netto ? 'Räkna ut skatten och dra bort den, eller räkna 70 % av lönen.' : 'Delen = andelen · det hela.', '10 % av ' + fmt(L) + ' är ' + fmt(L / 10) + '. 30 % är tre gånger så mycket.'],
        s: ['10 %: ' + fmt(L / 10), '30 %: 3 · ' + fmt(L / 10) + ' = ' + fmt(S)].concat(netto ? ['Efter skatt: ' + fmt(L) + ' − ' + fmt(S) + ' = ' + fmt(L - S), 'Svar: ' + kr(L - S)] : ['Svar: ' + kr(S)]),
        fel: netto ? { varde: S, text: 'Det där är skatten. Frågan gäller hur mycket som blir kvar.' } : { varde: L - S, text: 'Det där är lönen efter skatt. Frågan gäller själva skatten.' }
      });
    } },
    // ---- nivå 2
    { niva: 2, gen: function (r) {
      var net = steg(r, 200, 8000, 10), br = rd(net * 1.25);
      var sak = r.pick(['En tvättmaskin', 'En el-installation', 'En vinterjacka', 'En reparation av en bil']);
      return tal({
        f: sak + ' kostar ' + kr(br) + ' med 25 % moms. Vad blir priset utan moms?',
        svar: net, tol: AVR2, enhet: 'kr', calc: true,
        l: ['Priset med moms är 125 % av priset utan moms. Förändringsfaktorn är 1,25.', 'Pris utan moms = ' + fmt(br, 2) + ' / 1,25.'],
        s: ['Pris med moms = 1,25 · pris utan moms', 'Pris utan moms = ' + fmt(br, 2) + ' / 1,25 = ' + fmt(net), 'Kontroll: 1,25 · ' + fmt(net) + ' = ' + fmt(br, 2), 'Svar: ' + kr(net)],
        fel: { varde: br * 0.75, text: 'Du har dragit bort 25 % av priset med moms. Men momsen räknas på priset utan moms. Dela med 1,25 i stället.' }
      });
    } },
    { niva: 2, gen: function (r) {
      var typ = r.pick([
        { m: 12, a: 300, b: 2000, t: function (b) { return 'En restaurangnota är ' + kr(b) + ' inklusive 12 % moms.'; } },
        { m: 12, a: 800, b: 2500, t: function (b) { return 'En hotellnatt kostar ' + kr(b) + ' inklusive 12 % moms.'; } },
        { m: 6, a: 100, b: 400, t: function (b) { return 'En bok kostar ' + kr(b) + ' inklusive 6 % moms.'; } },
        { m: 6, a: 150, b: 1500, t: function (b) { return 'En tågbiljett kostar ' + kr(b) + ' inklusive 6 % moms.'; } }
      ]);
      var net = steg(r, typ.a, typ.b, 5), br = rd(net * (1 + typ.m / 100)), moms = rd(br - net);
      var f = fmt(1 + typ.m / 100);
      return tal({
        f: typ.t(br) + ' Hur mycket av priset är moms?',
        svar: moms, tol: AVR2, enhet: 'kr', calc: true,
        l: ['Momsen räknas på priset utan moms. Räkna först ut priset utan moms.', 'Pris utan moms = ' + fmt(br, 2) + ' / ' + f + '.'],
        s: ['Pris utan moms: ' + fmt(br, 2) + ' / ' + f + ' = ' + fmt(net), 'Moms: ' + fmt(br, 2) + ' − ' + fmt(net) + ' = ' + fmt(moms, 2), 'Svar: ' + kr(moms)],
        fel: { varde: br * typ.m / 100, text: 'Du har räknat ' + typ.m + ' % av priset med moms. Momsen räknas på priset utan moms.' }
      });
    } },
    { niva: 2, gen: function (r) {
      var L = steg(r, 22000, 40000, 100), p = r.int(29, 34), N = L * (100 - p) / 100, namn = r.namn();
      return tal({
        f: namn + ' arbetar som undersköterska och tjänar ' + kr(L) + ' i månaden före skatt. Skatten är ' + pr(p) + '. Hur mycket får ' + namn + ' ut efter skatt?',
        svar: N, tol: AVR0, enhet: 'kr', calc: true,
        l: ['Efter skatt är ' + (100 - p) + ' % kvar.', 'Räkna ' + fmt((100 - p) / 100) + ' · ' + fmt(L) + '.'],
        s: ['Kvar: 100 − ' + p + ' = ' + (100 - p) + ' %', fmt((100 - p) / 100) + ' · ' + fmt(L) + ' = ' + fmt(N), 'Svar: ' + kr(N)],
        fel: { varde: L * p / 100, text: 'Det där är skatten. Frågan gäller lönen efter skatt.' }
      });
    } },
    { niva: 2, gen: function (r) {
      var L = steg(r, 20000, 300000, 1000), p = r.pick([3.5, 4.2, 4.8, 5.5, 6.9, 7.5]), mån = rd(L * p / 100 / 12), namn = r.namn();
      var sak = r.pick(['en bil', 'en båt', 'en motorcykel', 'ett kök']);
      return tal({
        f: namn + ' har lånat ' + kr(L) + ' till ' + sak + '. Räntan är ' + pr(p) + ' per år. Hur mycket kostar räntan den första månaden? Avrunda till två decimaler.',
        svar: mån, tol: AVR2, enhet: 'kr', calc: true,
        l: ['Räkna ut räntan för ett helt år och dela med 12.', 'Ränta per år: ' + fmt(p / 100, 3) + ' · ' + fmt(L) + '.'],
        s: ['Ränta per år: ' + fmt(p / 100, 3) + ' · ' + fmt(L) + ' = ' + fmt(L * p / 100, 2), 'Per månad: ' + fmt(L * p / 100, 2) + ' / 12 ≈ ' + fmt(mån, 2), 'Svar: ≈ ' + fmtFix(mån, 2) + ' kr'],
        fel: { varde: L * p / 100, text: 'Det där är räntan för ett helt år. Dela med 12 för att få en månad.' }
      });
    } },
    { niva: 2, gen: function (r) {
      var g, P, K;
      var vara = r.pick([['En förpackning kycklingfilé', 600, 1500, 69, 169], ['En påse kaffebönor', 400, 1000, 59, 149], ['En burk proteinpulver', 500, 1000, 149, 299], ['En ask choklad', 150, 400, 29, 79]]);
      for (var i = 0; i < 50; i++) { g = steg(r, vara[1], vara[2], 50); P = r.int(vara[3], vara[4]) + 0.9; K = P / (g / 1000); if (inteHalv(K)) break; }
      var sak = vara[0];
      return tal({
        f: sak + ' väger ' + fmt(g) + ' g och kostar ' + kr(P) + '. Vad är jämförpriset? Avrunda till hela kronor per kilo.',
        svar: K, tol: AVR0, enhet: 'kr/kg', calc: true,
        l: ['Jämförpris = pris / vikt i kg.', fmt(g) + ' g = ' + fmt(g / 1000, 3) + ' kg. Räkna ' + fmt(P, 2) + ' / ' + fmt(g / 1000, 3) + '.'],
        s: [fmt(g) + ' g = ' + fmt(g / 1000, 3) + ' kg', fmt(P, 2) + ' / ' + fmt(g / 1000, 3) + ' ≈ ' + fmt(K, 2), 'Svar: ≈ ' + fmt(Math.round(K)) + ' kr/kg'],
        fel: { varde: P / g, text: 'Du har delat med vikten i gram. Gör om till kilo först: ' + fmt(g) + ' g = ' + fmt(g / 1000, 3) + ' kg.' }
      });
    } },
    { niva: 2, gen: function (r) {
      var T, h, tot;
      for (var i = 0; i < 50; i++) { T = r.int(125, 175); h = r.int(60, 160); tot = T * h * 1.12; if (inteHalv(tot)) break; }
      var namn = r.namn();
      return tal({
        f: namn + ' sommarjobbar på en restaurang för ' + kr(T) + ' i timmen och jobbar ' + h + ' timmar. Ovanpå lönen får ' + namn + ' 12 % semesterersättning. Hur mycket tjänar ' + namn + ' totalt före skatt? Avrunda till hela kronor.',
        svar: tot, tol: AVR0, enhet: 'kr', calc: true,
        l: ['Räkna först ut lönen. Lägg sedan på 12 %, till exempel med förändringsfaktorn 1,12.', 'Lön: ' + T + ' · ' + h + '. Multiplicera sedan med 1,12.'],
        s: ['Lön: ' + T + ' · ' + h + ' = ' + fmt(T * h), 'Med semesterersättning: 1,12 · ' + fmt(T * h) + ' = ' + fmt(tot, 2), 'Svar: ≈ ' + kr(Math.round(tot))],
        fel: [{ varde: T * h * 0.12, text: 'Det där är bara semesterersättningen. Frågan gäller lönen plus ersättningen.' }, { varde: T * h, text: 'Du har glömt semesterersättningen på 12 %.' }]
      });
    } },
    { niva: 2, gen: function (r) {
      var A = r.int(300, 380), B = A + r.int(6, 40), pc = rd((B - A) / A * 100);
      return tal({
        f: 'Konsumentprisindex (KPI) visar hur priserna förändras. Anta att KPI var ' + A + ' ett visst år och ' + B + ' två år senare. Hur många procent steg priserna under de två åren? Avrunda till en decimal.',
        svar: pc, tol: AVR1, enhet: '%', calc: true,
        l: ['Förändring i procent = förändringen / det gamla värdet.', 'Ökningen är ' + (B - A) + ' enheter. Dela med ' + A + '.'],
        s: ['Ökning: ' + B + ' − ' + A + ' = ' + (B - A), (B - A) + ' / ' + A + ' ≈ ' + fmt((B - A) / A, 4), 'Svar: ≈ ' + pr(pc, 1)],
        fel: [{ varde: B - A, text: 'Det där är ökningen i indexenheter. Frågan gäller procent.' }, { varde: (B - A) / B * 100, text: 'Du har delat med det nya värdet. Jämför med det gamla indexet.' }]
      });
    } },
    // ---- nivå 3
    { niva: 3, gen: function (r) {
      var P = steg(r, 4000, 12000, 500) - 5, n = r.pick([24, 36]), m, tot, avg = r.pick([0, 195, 295]);
      for (var i = 0; i < 50; i++) { m = Math.round(P / n * (1 + r.int(4, 14) / 100)); tot = m * n + avg; if (tot > P) break; }
      var pc = rd((tot - P) / P * 100);
      return tal({
        f: 'En mobil kostar ' + kr(P) + ' om du betalar direkt. Du kan också betala ' + kr(m) + ' i månaden i ' + n + ' månader' + (avg ? ' plus en uppläggningsavgift på ' + kr(avg) : '') + '. Hur många procent dyrare blir mobilen med avbetalning? Avrunda till en decimal.',
        svar: pc, tol: AVR1, enhet: '%', calc: true,
        l: ['Räkna ut vad avbetalningen kostar totalt. Jämför med kontantpriset.', 'Totalt: ' + kr(m) + ' · ' + n + (avg ? ' + ' + kr(avg) : '') + '. Förändring i procent = skillnaden / kontantpriset.'],
        s: ['Totalt med avbetalning: ' + m + ' · ' + n + (avg ? ' + ' + avg : '') + ' = ' + kr(tot), 'Skillnad: ' + fmt(tot) + ' − ' + fmt(P) + ' = ' + kr(tot - P), fmt(tot - P) + ' / ' + fmt(P) + ' ≈ ' + fmt((tot - P) / P, 4), 'Svar: ≈ ' + pr(pc, 1)],
        fel: [{ varde: (tot - P) / tot * 100, text: 'Du har delat med avbetalningspriset. Jämför med kontantpriset.' }, { varde: (m * n - P) / P * 100, text: 'Du har glömt uppläggningsavgiften.' }]
      });
    } },
    { niva: 3, gen: function (r) {
      var rate = steg(r, 460, 660, 20), h = r.int(3, 10), mat = steg(r, 800, 5000, 100);
      var net = rate * h + mat, br = net * 1.25;
      var yrke = r.pick(['En elektriker', 'En rörmokare', 'En snickare', 'En målare']);
      return tal({
        f: yrke + ' tar ' + kr(rate) + ' i timmen exklusive moms. Ett jobb tar ' + h + ' timmar och materialet kostar ' + kr(mat) + ' exklusive moms. Hur mycket betalar kunden totalt inklusive 25 % moms?',
        svar: br, tol: AVR0, enhet: 'kr', calc: true,
        l: ['Räkna ut summan utan moms först (arbete + material). Lägg sedan på 25 % moms.', 'Arbete: ' + rate + ' · ' + h + '. Lägg till ' + fmt(mat) + ' och multiplicera med 1,25.'],
        s: ['Arbete: ' + rate + ' · ' + h + ' = ' + kr(rate * h), 'Utan moms: ' + fmt(rate * h) + ' + ' + fmt(mat) + ' = ' + kr(net), 'Med moms: 1,25 · ' + fmt(net) + ' = ' + kr(br), 'Svar: ' + kr(br)],
        fel: [{ varde: rate * h * 1.25 + mat, text: 'Momsen gäller både arbetet och materialet.' }, { varde: net, text: 'Du har glömt att lägga på momsen.' }]
      });
    } },
    { niva: 3, gen: function (r) {
      var K1, K2, v, nu;
      var typ = r.pick([
        { t: 'En hamburgare kostade ', ar: 1985, kmin: 120, kmax: 150, vmin: 15, vmax: 30, e: 'kr' },
        { t: 'En månadslön för en butiksanställd var ', ar: 1990, kmin: 200, kmax: 240, vmin: 9000, vmax: 12000, e: 'kr' },
        { t: 'Ett busskort kostade ', ar: 2000, kmin: 255, kmax: 270, vmin: 400, vmax: 550, e: 'kr' }
      ]);
      for (var i = 0; i < 50; i++) {
        K1 = r.int(typ.kmin, typ.kmax); K2 = r.int(400, 420); v = r.int(typ.vmin, typ.vmax); if (typ.vmax > 1000) v = Math.round(v / 100) * 100;
        nu = v * K2 / K1; if (inteHalv(nu)) break;
      }
      return tal({
        f: typ.t + kr(v) + ' år ' + typ.ar + '. Anta att KPI var ' + K1 + ' det året och att KPI är ' + K2 + ' i dag. Vad motsvarar ' + kr(v) + ' i dagens penningvärde? Avrunda till hela kronor.',
        svar: nu, tol: AVR0, enhet: 'kr', calc: true,
        l: ['Priserna har ändrats med förändringsfaktorn nytt KPI / gammalt KPI.', 'Förändringsfaktor: ' + K2 + ' / ' + K1 + '. Multiplicera med ' + fmt(v) + '.'],
        s: ['Förändringsfaktor: ' + K2 + ' / ' + K1 + ' ≈ ' + fmt(K2 / K1, 4), 'Dagens värde: ' + fmt(v) + ' · ' + K2 + ' / ' + K1 + ' ≈ ' + fmt(nu, 2), 'Svar: ≈ ' + kr(Math.round(nu))],
        fel: { varde: v * K1 / K2, text: 'Du har delat åt fel håll. Priserna har stigit, så dagens belopp ska vara större.' }
      });
    } },
    { niva: 3, gen: function (r) {
      var a, b;
      for (var i = 0; i < 50; i++) { a = r.int(15, 50) / 10; b = r.int(10, 80) / 10; if (Math.abs(a - b) >= 0.5) break; }
      var f = (1 + a / 100) / (1 + b / 100), pc = rd((f - 1) * 100), namn = r.namn();
      return tal({
        f: namn + ' får ' + pr(a, 1) + ' högre lön. Samtidigt stiger priserna med ' + pr(b, 1) + '. Hur många procent har ' + namn + 's köpkraft (vad lönen räcker till) förändrats? Svara med minustecken om köpkraften har minskat. Avrunda till en decimal.',
        svar: pc, tol: AVR1, enhet: '%', calc: true,
        l: ['Köpkraftens förändringsfaktor = lönens förändringsfaktor / prisernas förändringsfaktor.', 'Räkna ' + fmt(1 + a / 100, 3) + ' / ' + fmt(1 + b / 100, 3) + '.'],
        s: ['Lönens förändringsfaktor: ' + fmt(1 + a / 100, 3), 'Prisernas förändringsfaktor: ' + fmt(1 + b / 100, 3), 'Köpkraft: ' + fmt(1 + a / 100, 3) + ' / ' + fmt(1 + b / 100, 3) + ' ≈ ' + fmt(f, 4), fmt(f, 4) + ' − 1 ≈ ' + fmt(f - 1, 4) + ' ≈ ' + pr(pc, 2), 'Svar: ≈ ' + pr(pc, 1)],
        fel: { varde: a - b, text: 'Du har dragit procenten från varandra. Det ger ett ungefärligt svar, men exakt ska du dela förändringsfaktorerna.' }
      });
    } },
    { niva: 3, gen: function (r) {
      var L, ra, rb, upp, avi, A, B;
      for (var i = 0; i < 100; i++) {
        L = steg(r, 40000, 150000, 5000); ra = r.pick([5.2, 5.5, 5.9, 6.4]); rb = rd(ra - r.pick([0.4, 0.6, 0.8, 1])); upp = r.pick([500, 700, 900]); avi = r.pick([25, 29, 35]);
        A = L * ra / 100; B = L * rb / 100 + upp + 12 * avi;
        if (Math.abs(A - B) >= 20) break;
      }
      var diff = Math.abs(A - B);
      return tal({
        f: 'Du ska låna ' + kr(L) + ' i ett år.<br>Bank A: ' + pr(ra) + ' ränta, inga avgifter.<br>Bank B: ' + pr(rb) + ' ränta, ' + kr(upp) + ' i uppläggningsavgift och ' + kr(avi) + ' i aviavgift varje månad.<br>Räkna med ränta på hela beloppet hela året. Hur många kronor billigare är det billigaste lånet?',
        svar: diff, tol: AVR0, enhet: 'kr', calc: true,
        l: ['Räkna ut den totala kostnaden för ett år i varje bank. Glöm inte avgifterna.', 'A: ' + fmt(ra / 100, 3) + ' · ' + fmt(L) + '. B: ' + fmt(rb / 100, 3) + ' · ' + fmt(L) + ' + ' + upp + ' + 12 · ' + avi + '.'],
        s: ['Bank A: ' + fmt(ra / 100, 3) + ' · ' + fmt(L) + ' = ' + kr(A), 'Bank B: ' + fmt(rb / 100, 3) + ' · ' + fmt(L) + ' + ' + upp + ' + 12 · ' + avi + ' = ' + fmt(L * rb / 100) + ' + ' + upp + ' + ' + (12 * avi) + ' = ' + kr(B), 'Billigast: bank ' + (A < B ? 'A' : 'B'), 'Skillnad: ' + fmt(Math.max(A, B)) + ' − ' + fmt(Math.min(A, B)) + ' = ' + kr(diff), 'Svar: ' + kr(diff)],
        fel: [{ varde: L * (ra - rb) / 100, text: 'Du har bara jämfört räntorna. Bank B har också avgifter.' }, { varde: Math.abs(A - (L * rb / 100 + upp + avi)), text: 'Aviavgiften betalas varje månad, alltså 12 gånger på ett år.' }]
      });
    } },
    { niva: 3, gen: function (r) {
      var g = r.pick([400, 450, 500]), P = r.int(55, 79) + 0.9, n = r.pick([2, 3]), E = 0, K1, K2, s;
      for (var i = 0; i < 50; i++) { E = Math.round(P * n * (1 - r.int(12, 25) / 100)) - 1; K1 = P / (g / 1000); K2 = E / (n * g / 1000); s = K1 - K2; if (inteHalv(s) && s > 0) break; }
      var sak = r.pick(['kaffe', 'müsli', 'havregryn']);
      return tal({
        f: 'En förpackning ' + sak + ' på ' + g + ' g kostar ' + kr(P) + '. Butiken har erbjudandet "' + n + ' för ' + kr(E) + '". Hur många kronor billigare per kilo blir ' + sak + ' med erbjudandet? Avrunda till hela kronor.',
        svar: s, tol: AVR0, enhet: 'kr/kg', calc: true,
        l: ['Räkna ut jämförpriset (kr/kg) med och utan erbjudandet.', 'Utan: ' + fmt(P, 2) + ' / ' + fmt(g / 1000, 2) + '. Med: ' + fmt(E) + ' / ' + fmt(n * g / 1000, 2) + '.'],
        s: ['Utan erbjudande: ' + fmt(P, 2) + ' / ' + fmt(g / 1000, 2) + ' ≈ ' + fmt(K1, 2) + ' kr/kg', 'Med erbjudande: ' + n + ' · ' + g + ' g = ' + fmt(n * g / 1000, 2) + ' kg, ' + fmt(E) + ' / ' + fmt(n * g / 1000, 2) + ' ≈ ' + fmt(K2, 2) + ' kr/kg', 'Skillnad: ' + fmt(K1, 2) + ' − ' + fmt(K2, 2) + ' ≈ ' + fmt(s, 2), 'Svar: ≈ ' + fmt(Math.round(s)) + ' kr/kg'],
        fel: { varde: P * n - E, text: 'Det där är hur mycket du sparar i kronor på hela köpet. Frågan gäller skillnaden i jämförpris per kilo.' }
      });
    } }
  ];

  window.PROCENT_UPPGIFTER = {
    moment: [
      { id: 'begrepp', namn: 'Procent, bråk och decimalform', mallar: begrepp },
      { id: 'delen', namn: 'Beräkna delen', mallar: delen },
      { id: 'andel', namn: 'Beräkna andelen', mallar: andel },
      { id: 'helheten', namn: 'Beräkna det hela', mallar: helheten },
      { id: 'forandring', namn: 'Procentuell förändring', mallar: forandring },
      { id: 'faktor', namn: 'Förändringsfaktor', mallar: faktor },
      { id: 'upprepad', namn: 'Upprepade förändringar', mallar: upprepad },
      { id: 'procentenheter', namn: 'Procent och procentenheter', mallar: procentenheter },
      { id: 'vardag', namn: 'Vardagsekonomi', mallar: vardag }
    ]
  };
})();
