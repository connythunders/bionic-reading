/* Miniräknare – en vetenskaplig räknare som liknar elevernas fysiska räknare.
   Används så här:  <script src="js/miniraknare.js"></script>
   API: Miniraknare.open(), .close(), .toggle(), .allow(true|false)
   - Knapplayout som en vanlig skolräknare (SHIFT, ALPHA, REPLAY-pil, MODE, ON …)
   - % fungerar som på räknaren: 200 × 15 % = 30, 200 + 15 % = 230, 200 − 15 % = 170
   - a b/c växlar svaret mellan decimaltal och bråk, ↑ ↓ bläddrar bland tidigare uträkningar */
(function(){
'use strict';
if(window.Miniraknare) return;

/* ---------- styles ---------- */
const css = `
.mr-fab{position:fixed;right:max(16px,env(safe-area-inset-right,0px));bottom:max(16px,env(safe-area-inset-bottom,0px));z-index:900;display:inline-flex;align-items:center;gap:8px;min-height:52px;padding:10px 18px;border-radius:999px;border:2px solid #1b2433;background:#c9ccd1;color:#1b2433;font:700 16px/1.2 system-ui,-apple-system,'Segoe UI',sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.25)}
.mr-fab:hover{background:#dfe1e5}
.mr-fab:focus-visible,.mr-panel button:focus-visible{outline:3px solid #d1281b;outline-offset:2px}
.mr-fab svg{width:22px;height:22px}
.mr-fab[hidden],.mr-panel[hidden]{display:none!important}
.mr-panel{position:fixed;right:max(16px,env(safe-area-inset-right,0px));bottom:max(16px,env(safe-area-inset-bottom,0px));z-index:901;width:340px;max-width:calc(100vw - 16px);max-height:calc(100dvh - 16px);overflow:auto;border-radius:22px 22px 30px 30px;background:#1d2a4a;padding:0 7px 9px;box-shadow:0 12px 40px rgba(0,0,0,.45);font-family:system-ui,-apple-system,'Segoe UI',sans-serif;touch-action:manipulation;-webkit-user-select:none;user-select:none}
.mr-bar{display:flex;align-items:center;gap:6px;padding:6px 4px 4px 10px;color:#fff;cursor:grab;font-size:13px;font-weight:700}
.mr-bar.drag{cursor:grabbing}
.mr-bar .mr-t{flex:1;opacity:.85}
.mr-bar button{border:1px solid rgba(255,255,255,.5);background:transparent;color:#fff;border-radius:999px;min-height:32px;padding:2px 12px;font:700 13px/1 inherit;cursor:pointer}
.mr-bar button:hover{background:rgba(255,255,255,.15)}
.mr-bar .mr-x{width:32px;padding:0;font-size:18px}
.mr-body{background:linear-gradient(180deg,#d9dbde 0%,#c3c6cb 40%,#b9bcc1 100%);border-radius:16px 16px 26px 26px;padding:12px 14px 16px;box-shadow:inset 0 1px 0 #fff,inset 0 -2px 0 rgba(0,0,0,.15)}
.mr-head{display:flex;justify-content:space-between;align-items:center;margin:0 4px 8px}
.mr-brand{font:italic 800 19px/1 system-ui,sans-serif;color:#1b1b1b;letter-spacing:.01em}
.mr-solar{width:96px;height:22px;border-radius:3px;background:repeating-linear-gradient(90deg,#3b2d2a 0 23px,#2a201e 23px 24px);border:2px solid #9a9da3}
.mr-lcdwrap{background:#a6a9ae;border-radius:8px;padding:9px 12px;margin-bottom:12px;box-shadow:inset 0 1px 3px rgba(0,0,0,.35)}
.mr-lcd{background:#b9c7a4;border-radius:3px;padding:3px 7px 5px;color:#1d2216;font-family:'Courier New',ui-monospace,monospace;box-shadow:inset 0 2px 4px rgba(0,0,0,.25);min-height:84px;display:flex;flex-direction:column;justify-content:space-between}
.mr-ind{display:flex;gap:9px;font:700 10px/1.2 system-ui,sans-serif;min-height:12px;letter-spacing:.04em}
.mr-ind span{opacity:0}.mr-ind span.on{opacity:1}
.mr-expr{font-size:17px;line-height:1.35;white-space:nowrap;overflow:hidden;min-height:23px}
.mr-expr .cur{display:inline-block;width:2px;height:1.05em;background:#1d2216;vertical-align:-2px;margin:0 -1px;animation:mrblink 1s steps(1) infinite}
.mr-expr .cur.end{width:.6em;height:2px;vertical-align:-1px;margin:0}
@keyframes mrblink{50%{opacity:0}}
.mr-res{font-size:27px;line-height:1.2;text-align:right;white-space:nowrap;overflow:hidden;font-weight:700;min-height:33px}
.mr-res sup{font-size:.55em}
.mr-res .msg{font-size:15px;font-weight:700}
.mr-res .fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;font-size:.62em;line-height:1.05;margin-left:3px}
.mr-res .fr span:first-child{border-bottom:2px solid currentColor;padding:0 2px}
.mr-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));column-gap:6px;row-gap:3px;margin-bottom:10px}
.mr-k{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;min-width:0}
.mr-lab{display:flex;justify-content:center;gap:5px;width:100%;font:700 8.5px/1 system-ui,sans-serif;min-height:11px;margin-bottom:2px;white-space:nowrap;letter-spacing:-.01em}
.mr-lab .s{color:#b3561b}.mr-lab .a{color:#c4232b}.mr-lab .w{color:#2f2f2f}
.mr-key{width:100%;height:30px;border:none;border-radius:9px;background:linear-gradient(#3b4250,#232832);color:#fff;font:700 14px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 2px 0 #12151b,0 3px 4px rgba(0,0,0,.3);padding:0}
.mr-key:active,.mr-key.press{transform:translateY(2px);box-shadow:0 0 0 #12151b,0 1px 2px rgba(0,0,0,.3)}
.mr-key sup{font-size:.7em}
.mr-oval{height:22px;border-radius:50%;background:linear-gradient(#9fa3a9,#7d8187);box-shadow:0 2px 0 #55585d}
.mr-oval.on{background:linear-gradient(#e2a64c,#c07d22)}
.mr-pad{grid-column:3/5;grid-row:1/3;position:relative;align-self:center;justify-self:center;width:100%;max-width:112px;aspect-ratio:1.55;border-radius:50%;background:linear-gradient(#a7abb1,#8a8e94);box-shadow:inset 0 1px 0 #ddd,0 2px 0 #66696e}
.mr-pad .mr-replay{position:absolute;top:-12px;left:0;right:0;text-align:center;font:700 8.5px/1 system-ui,sans-serif;color:#2f2f2f}
.mr-pad button{position:absolute;border:none;background:transparent;color:#4b4e53;cursor:pointer;padding:0;display:grid;place-items:center}
.mr-pad button::before{content:'';width:0;height:0;border:7px solid transparent}
.mr-pad .u{top:2px;left:35%;width:30%;height:34%}.mr-pad .u::before{border-bottom:9px solid #3f4247;border-top:0}
.mr-pad .d{bottom:2px;left:35%;width:30%;height:34%}.mr-pad .d::before{border-top:9px solid #3f4247;border-bottom:0}
.mr-pad .l{left:4px;top:25%;width:30%;height:50%}.mr-pad .l::before{border-right:9px solid #3f4247;border-left:0}
.mr-pad .r{right:4px;top:25%;width:30%;height:50%}.mr-pad .r::before{border-left:9px solid #3f4247;border-right:0}
.mr-pad button:active::before{transform:scale(.85)}
.mr-num{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));column-gap:8px;row-gap:5px}
.mr-num .mr-key{height:36px;border-radius:9px;font-size:19px;font-weight:600;background:linear-gradient(#a2a5ab,#86898f);box-shadow:0 2px 0 #5d6065,0 3px 4px rgba(0,0,0,.25)}
.mr-num .mr-key.red{background:linear-gradient(#d4505b,#b0333e);box-shadow:0 2px 0 #7e1f28,0 3px 4px rgba(0,0,0,.25);font-size:16px}
.mr-num .mr-key.txt{font-size:15px}
.mr-num .mr-key:active,.mr-num .mr-key.press{box-shadow:0 0 0 #5d6065}
.mr-help{margin:10px 2px 0;font:400 12px/1.35 system-ui,sans-serif;color:#d6dbe6}
.mr-help b{color:#fff}
@media(max-width:600px){
 .mr-panel{left:8px!important;right:8px!important;top:auto!important;bottom:max(8px,env(safe-area-inset-bottom,0px))!important;width:auto;margin:0 auto;max-width:400px}
 .mr-bar{cursor:default}
 .mr-key{height:32px}.mr-num .mr-key{height:40px}
}
@media(prefers-reduced-motion:reduce){.mr-expr .cur{animation:none}}
`;

/* ---------- token codes ---------- */
// one character per token; display text for each code
const DISP = {'*':'×','/':'÷','-':'−','n':'−','E':'ᴇ','i':'⁻¹','²':'²','³':'³','!':'!','%':'%','^':'^','r':'ˣ√','C':'C','P':'P',
  'A':'Ans','M':'M','π':'π','s':'sin(','c':'cos(','t':'tan(','S':'sin⁻¹(','K':'cos⁻¹(','T':'tan⁻¹(','q':'√(','Q':'∛(','l':'log(','L':'ln(','x':'10^(','X':'e^('};
const FUNCS = 'sctSKTqQlLxX';
const disp = c => DISP[c] || c;

/* ---------- maths ---------- */
class CalcErr extends Error{}
const syntax = () => { throw new CalcErr('Syntax ERROR'); };
const matherr = () => { throw new CalcErr('Math ERROR'); };

function lex(codes){
  const s = codes.join(''), T = [];
  let i = 0;
  while(i < s.length){
    const c = s[i];
    if(/[0-9.E]/.test(c)){
      let m = '';
      while(i < s.length && /[0-9.]/.test(s[i])) m += s[i++];
      if((m.match(/\./g)||[]).length > 1 || m === '.') syntax();
      let v;
      if(s[i] === 'E'){
        i++; let sg = '';
        if(s[i] === '-' || s[i] === 'n'){ sg = '-'; i++; }
        let e = '';
        while(i < s.length && /[0-9]/.test(s[i])) e += s[i++];
        if(!e) syntax();
        v = parseFloat((m || '1') + 'e' + sg + e);
      } else v = parseFloat(m);
      T.push({t:'num', v});
    } else { T.push({t:c}); i++; }
  }
  return T;
}

function evaluate(codes, ctx){
  const T = lex(codes);
  let p = 0, lastPct = false;
  const peek = () => T[p] && T[p].t;
  const startsPrim = t => t === 'num' || t === '(' || t === 'A' || t === 'M' || t === 'π' || (t && FUNCS.includes(t));
  const toR = v => ctx.deg ? v * Math.PI / 180 : v;
  const fromR = v => ctx.deg ? v * 180 / Math.PI : v;
  const clean = v => Math.abs(v) < 1e-13 ? 0 : v;
  const fact = n => { if(n < 0 || n !== Math.floor(n) || n > 69) matherr(); let r = 1; for(let k = 2; k <= n; k++) r *= k; return r; };
  const isInt = n => Math.abs(n - Math.round(n)) < 1e-9;
  const comb = (n, k, perm) => {
    if(!isInt(n) || !isInt(k)) matherr(); n = Math.round(n); k = Math.round(k);
    if(n < 0 || k < 0 || k > n) matherr();
    let r = 1;
    if(perm){ for(let j = 0; j < k; j++) r *= (n - j); return r; }
    k = Math.min(k, n - k);
    for(let j = 1; j <= k; j++) r = r * (n - k + j) / j;
    return Math.round(r);
  };
  const fn = (f, v) => {
    switch(f){
      case 's': return clean(Math.sin(toR(v)));
      case 'c': return clean(Math.cos(toR(v)));
      case 't': { if(ctx.deg && isInt((v - 90) / 180)) matherr(); return clean(Math.tan(toR(v))); }
      case 'S': if(v < -1 || v > 1) matherr(); return fromR(Math.asin(v));
      case 'K': if(v < -1 || v > 1) matherr(); return fromR(Math.acos(v));
      case 'T': return fromR(Math.atan(v));
      case 'q': if(v < 0) matherr(); return Math.sqrt(v);
      case 'Q': return Math.cbrt(v);
      case 'l': if(v <= 0) matherr(); return Math.log10(v);
      case 'L': if(v <= 0) matherr(); return Math.log(v);
      case 'x': return Math.pow(10, v);
      case 'X': return Math.exp(v);
    }
  };
  const powf = (b, e) => {
    if(b < 0 && !isInt(e)){
      // odd root of a negative number, e.g. (−8)^(1/3)
      const inv = 1 / e;
      if(isInt(inv) && Math.round(inv) % 2) return -Math.pow(-b, e);
      matherr();
    }
    if(b === 0 && e < 0) matherr();
    return Math.pow(b, e);
  };

  function add(){
    let v = mul();
    while(peek() === '+' || peek() === '-'){
      const op = T[p++].t;
      let r = mul();
      if(lastPct) r = v * r;          // 200 + 15 % = 230
      v = op === '+' ? v + r : v - r;
    }
    return v;
  }
  function mul(){
    let v = combo(), n = 1, pct = lastPct;
    for(;;){
      const t = peek();
      if(t === '*' || t === '/'){
        p++; const r = combo(); n++;
        if(t === '/'){ if(r === 0) matherr(); v /= r; } else v *= r;
      } else if(startsPrim(t)){ v *= combo(); n++; }
      else break;
    }
    lastPct = n === 1 && pct;
    return v;
  }
  function combo(){
    let v = neg();
    while(peek() === 'C' || peek() === 'P'){ const perm = T[p++].t === 'P'; v = comb(v, neg(), perm); }
    return v;
  }
  function neg(){
    if(peek() === 'n' || peek() === '-'){ p++; const v = -neg(); lastPct = false; return v; }
    if(peek() === '+'){ p++; return neg(); }
    return pw();
  }
  function pw(){
    const b = post();
    if(peek() === '^'){ p++; const e = neg(); lastPct = false; return powf(b, e); }
    if(peek() === 'r'){ p++; const x = neg(); lastPct = false; if(b === 0) matherr(); return powf(x, 1 / b); }
    return b;
  }
  function post(){
    let v = prim(); lastPct = false;
    for(;;){
      const t = peek();
      if(t === '²') v = v * v;
      else if(t === '³') v = v * v * v;
      else if(t === 'i'){ if(v === 0) matherr(); v = 1 / v; }
      else if(t === '!') v = fact(v);
      else if(t === '%'){ v = v / 100; p++; lastPct = true; continue; }
      else break;
      p++; lastPct = false;
    }
    return v;
  }
  function group(){
    const v = add();
    if(peek() === ')') p++;
    else if(p < T.length) syntax();
    return v;
  }
  function prim(){
    const tok = T[p];
    if(!tok) syntax();
    const t = tok.t;
    if(t === 'num'){ p++; return tok.v; }
    if(t === '('){ p++; return group(); }
    if(t === 'A'){ p++; return ctx.ans; }
    if(t === 'M'){ p++; return ctx.mem; }
    if(t === 'π'){ p++; return Math.PI; }
    if(FUNCS.includes(t)){ p++; return fn(t, group()); }
    syntax();
  }

  if(!T.length) syntax();
  const v = add();
  if(p < T.length) syntax();
  if(!isFinite(v) || Math.abs(v) >= 1e100) matherr();
  return Number(v.toPrecision(12));
}

/* ---------- formatting ---------- */
function fmtNum(v){
  if(v === 0) return '0';
  const a = Math.abs(v);
  if(a >= 1e10 || a < 1e-6){
    let [m, e] = v.toExponential(9).split('e');
    m = m.replace(/\.?0+$/, '');
    e = +e;
    return `${m}<span style="font-size:.6em">×10</span><sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`.replace(/^-/, '−');
  }
  let s = String(Number(v.toPrecision(10)));
  if(s.includes('e')) s = v.toFixed(10).replace(/\.?0+$/, '');
  return s.replace(/^-/, '−');
}
function toFrac(v){
  if(!isFinite(v) || Number.isInteger(v)) return null;
  const sg = v < 0 ? -1 : 1, x = Math.abs(v);
  let h0 = 0, h1 = 1, k0 = 1, k1 = 0, b = x;
  for(let j = 0; j < 25; j++){
    const a = Math.floor(b), h2 = a * h1 + h0, k2 = a * k1 + k0;
    if(k2 > 9999) break;
    h0 = h1; h1 = h2; k0 = k1; k1 = k2;
    if(Math.abs(x - h1 / k1) < 1e-10 * Math.max(1, x)) return {n:sg * h1, d:k1};
    if(b - a < 1e-12) break;
    b = 1 / (b - a);
  }
  return null;
}
const frHtml = (n, d) => `<span class="fr"><span>${n}</span><span>${d}</span></span>`;

/* ---------- key layout ---------- */
// [id, key label, shift label, alpha label, extra class]
const FN_ROWS = [
  [['inv','x<sup>−1</sup>','x!'],['ncr','nCr','nPr'],null,['pol','Pol(','Rec(',':'],['cube','x<sup>3</sup>','∛']],
  [['frac','a<span style="font-size:.75em">b</span>/<span style="font-size:.75em">c</span>','d/c'],['sqrt','√'],['sq','x<sup>2</sup>'],['pow','^','ˣ√'],['log','log','10ˣ'],['ln','ln','eˣ','e']],
  [['neg','(−)','','A'],['dms','°′″','←','B'],['hyp','hyp','','C'],['sin','sin','sin⁻¹','D'],['cos','cos','cos⁻¹','E'],['tan','tan','tan⁻¹','F']],
  [['rcl','RCL','STO'],['eng','ENG','←'],['lp','('],['rp',')','','X'],['comma',',','','Y'],['mplus','M+','M−','M']]
];
const NUM_ROWS = [
  [['7','7'],['8','8'],['9','9'],['del','DEL','INS','','red'],['ac','AC','OFF','','red']],
  [['4','4'],['5','5'],['6','6'],['mul','×'],['div','÷']],
  [['1','1'],['2','2'],['3','3'],['add','+'],['sub','−']],
  [['0','0','Rnd'],['dot','•','Ran#'],['exp','EXP','π','','txt'],['ans','Ans','DRG▸','','txt'],['eq','=','%']]
];
const ARIA = {inv:'x upphöjt till minus ett',ncr:'n C r',pol:'Pol',cube:'x i kubik',frac:'a b genom c, växla bråk och decimaltal',sqrt:'roten ur',sq:'x i kvadrat',pow:'upphöjt till',log:'log',ln:'ln',neg:'negativt tal',dms:'grader minuter sekunder',hyp:'hyp',sin:'sin',cos:'cos',tan:'tan',rcl:'RCL, hämta minnet M',eng:'ENG',lp:'vänsterparentes',rp:'högerparentes',comma:'komma',mplus:'M plus',del:'DEL, radera',ac:'AC, nollställ',mul:'gånger',div:'delat med',add:'plus',sub:'minus',dot:'decimalpunkt',exp:'EXP, gånger tio upphöjt till',ans:'Ans, förra svaret',eq:'lika med',shift:'SHIFT',alpha:'ALPHA',mode:'MODE, växla grader och radianer',on:'ON, starta om'};
const keyHtml = k => {
  const [id, lab, sl = '', al = '', cls = ''] = k;
  return `<div class="mr-k"><div class="mr-lab">${sl ? `<span class="s">${sl}</span>` : ''}${al ? `<span class="a">${al}</span>` : ''}</div><button type="button" class="mr-key ${cls}" data-k="${id}" aria-label="${ARIA[id] || id}">${lab}</button></div>`;
};
const ovalHtml = (id, lab, color) => `<div class="mr-k"><div class="mr-lab"><span class="${color}">${lab}</span></div><button type="button" class="mr-key mr-oval" data-k="${id}" aria-label="${ARIA[id]}"></button></div>`;

/* ---------- build DOM ---------- */
const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

const fab = document.createElement('button');
fab.type = 'button'; fab.className = 'mr-fab'; fab.setAttribute('aria-expanded', 'false');
fab.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="2"/><rect x="7" y="5" width="10" height="4" rx="1"/><path d="M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01M16 17h.01" stroke-linecap="round" stroke-width="2.6"/></svg><span>Miniräknare</span>`;

const panel = document.createElement('div');
panel.className = 'mr-panel'; panel.hidden = true;
panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Miniräknare');
const fnRow1 = FN_ROWS[0];
panel.innerHTML = `
<div class="mr-bar"><span class="mr-t">⠿ Miniräknare</span><button type="button" class="mr-use" hidden>Skriv in svaret</button><button type="button" class="mr-x" aria-label="Stäng miniräknaren">×</button></div>
<div class="mr-body">
  <div class="mr-head"><span class="mr-brand">Miniräknare</span><span class="mr-solar" aria-hidden="true"></span></div>
  <div class="mr-lcdwrap"><div class="mr-lcd">
    <div class="mr-ind" aria-hidden="true"><span data-i="S">S</span><span data-i="D" class="on">D</span><span data-i="M">M</span></div>
    <div class="mr-expr" aria-label="Uträkning"></div>
    <div class="mr-res" aria-live="polite" aria-atomic="true"></div>
  </div></div>
  <div class="mr-grid">
    ${ovalHtml('shift','SHIFT','s')}${ovalHtml('alpha','ALPHA','a')}
    <div class="mr-pad"><span class="mr-replay">REPLAY</span>
      <button type="button" class="u" data-k="up" aria-label="Upp, tidigare uträkning"></button>
      <button type="button" class="d" data-k="down" aria-label="Ner, senare uträkning"></button>
      <button type="button" class="l" data-k="left" aria-label="Markören vänster"></button>
      <button type="button" class="r" data-k="right" aria-label="Markören höger"></button></div>
    ${ovalHtml('mode','MODE CLR','w')}${ovalHtml('on','ON','w')}
    ${keyHtml(fnRow1[0])}${keyHtml(fnRow1[1])}${keyHtml(fnRow1[3])}${keyHtml(fnRow1[4])}
    ${FN_ROWS.slice(1).map(r => r.map(keyHtml).join('')).join('')}
  </div>
  <div class="mr-num">${NUM_ROWS.map(r => r.map(keyHtml).join('')).join('')}</div>
</div>
<p class="mr-help"><b>%</b> = SHIFT och =. Exempel: 200 × 15 SHIFT = ger 30. <b>a b/c</b> visar svaret som bråk. Du kan också använda tangentbordet.</p>`;

const mount = () => { document.body.appendChild(fab); document.body.appendChild(panel); };
if(document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);

const $ = s => panel.querySelector(s);
const exprEl = $('.mr-expr'), resEl = $('.mr-res'), useBtn = $('.mr-use');

/* ---------- state ---------- */
const S = {tokens:[], cur:0, ans:0, mem:0, shift:false, deg:true, done:false, result:null, err:'', view:'dec', hist:[], hi:-1, msg:''};
let msgTimer = null;

const render = () => {
  // expression with cursor
  const parts = S.tokens.map(disp);
  const showCur = !S.done && !S.err;
  let html = '';
  for(let j = 0; j <= parts.length; j++){
    if(showCur && j === S.cur) html += `<span class="cur${j === parts.length ? ' end' : ''}"></span>`;
    if(j < parts.length) html += escapeHtml(parts[j]);
  }
  exprEl.innerHTML = html || (showCur ? '<span class="cur end"></span>' : '');
  const c = exprEl.querySelector('.cur');
  if(c){ const l = c.offsetLeft, w = exprEl.clientWidth; if(l - exprEl.scrollLeft > w - 14) exprEl.scrollLeft = l - w + 20; else if(l < exprEl.scrollLeft + 4) exprEl.scrollLeft = Math.max(0, l - 20); }
  else exprEl.scrollLeft = 0;
  // result line
  if(S.msg) resEl.innerHTML = `<span class="msg">${S.msg}</span>`;
  else if(S.err) resEl.innerHTML = `<span class="msg">${S.err}</span>`;
  else if(S.done && S.result != null) resEl.innerHTML = resultHtml();
  else resEl.innerHTML = S.tokens.length ? '' : '0';
  // indicators
  $('[data-i="S"]').classList.toggle('on', S.shift);
  $('[data-i="D"]').textContent = S.deg ? 'D' : 'R';
  $('[data-i="M"]').classList.toggle('on', S.mem !== 0);
  $('[data-k="shift"]').classList.toggle('on', S.shift);
  updateUse();
};
const escapeHtml = s => s.replace(/[&<>]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[ch]));
const resultHtml = () => {
  const v = S.result;
  if(S.view !== 'dec'){
    const f = toFrac(v);
    if(f){
      const neg = f.n < 0, n = Math.abs(f.n);
      if(S.view === 'mixed' && n > f.d) return `${neg ? '−' : ''}${Math.floor(n / f.d)}${n % f.d ? frHtml(n % f.d, f.d) : ''}`;
      return `${neg ? '−' : ''}${frHtml(n, f.d)}`;
    }
  }
  return fmtNum(v);
};
const flash = m => { S.msg = m; render(); clearTimeout(msgTimer); msgTimer = setTimeout(() => { S.msg = ''; render(); }, 1400); };

// tokens that begin a new calculation after "="
const STARTERS = /^[0-9.EnAMπ(]$|^[sctSKTqQlLxX]$/;
const insert = code => {
  if(S.err){ S.err = ''; S.cur = S.tokens.length; }
  if(S.done){
    S.done = false;
    if(STARTERS.test(code)){ S.tokens = []; S.cur = 0; }
    else { S.tokens = ['A']; S.cur = 1; }   // like a real calculator: "+ 5" continues from Ans
  } else if(!S.tokens.length && /^[+\-*/^²³i!%CPr]$/.test(code) && S.hist.length){
    S.tokens = ['A']; S.cur = 1;
  }
  S.tokens.splice(S.cur, 0, code); S.cur++;
  S.hi = -1;
};
const calc = () => {
  if(!S.tokens.length){ if(S.done) return; return; }
  try{
    const v = evaluate(S.tokens, S);
    S.ans = v; S.result = v; S.done = true; S.err = ''; S.view = 'dec';
    const last = S.hist[S.hist.length - 1];
    if(!last || last.tokens.join('') !== S.tokens.join('')) S.hist.push({tokens:S.tokens.slice(), result:v});
    if(S.hist.length > 30) S.hist.shift();
    S.hi = -1;
  }catch(e){
    if(!(e instanceof CalcErr)) throw e;
    S.err = e.message; S.done = false; S.cur = S.tokens.length;
  }
};
const clearAll = () => { S.tokens = []; S.cur = 0; S.done = false; S.err = ''; S.result = null; S.view = 'dec'; S.hi = -1; };

const MAIN = {inv:'i',ncr:'C',cube:'³',sqrt:'q',sq:'²',pow:'^',log:'l',ln:'L',neg:'n',sin:'s',cos:'c',tan:'t',lp:'(',rp:')',mul:'*',div:'/',add:'+',sub:'-',dot:'.',exp:'E',ans:'A',rcl:'M'};
const SHIFTED = {inv:'!',ncr:'P',cube:'Q',pow:'r',log:'x',ln:'X',sin:'S',cos:'K',tan:'T',exp:'π',eq:'%'};

const press = id => {
  const sh = S.shift;
  if(id !== 'shift' && id !== 'alpha') S.shift = false;
  if(S.msg){ S.msg = ''; clearTimeout(msgTimer); }
  if(/^[0-9]$/.test(id)){ if(sh && id === '0') return flash('Finns inte här'); insert(id); return render(); }
  switch(id){
    case 'shift': S.shift = !S.shift; break;
    case 'alpha': return flash('ALPHA används inte här');
    case 'on': clearAll(); S.shift = false; break;
    case 'ac': if(sh){ close(); return; } clearAll(); break;
    case 'del':
      if(sh) break;
      if(S.err){ S.err = ''; S.cur = S.tokens.length; break; }
      if(S.done){ S.done = false; S.cur = S.tokens.length; }
      if(S.cur > 0){ S.tokens.splice(S.cur - 1, 1); S.cur--; }
      break;
    case 'eq':
      if(sh){ insert('%'); calc(); break; }
      calc(); break;
    case 'left': case 'right':
      if(S.done || S.err){ S.done = false; S.err = ''; S.cur = id === 'left' ? S.tokens.length : 0; break; }
      S.cur = Math.max(0, Math.min(S.tokens.length, S.cur + (id === 'left' ? -1 : 1))); break;
    case 'up': case 'down': {
      if(!S.hist.length) break;
      let i = S.hi < 0 ? (id === 'up' ? S.hist.length - 1 : -1) : S.hi + (id === 'up' ? -1 : 1);
      if(i < 0) i = 0;
      if(i >= S.hist.length) i = S.hist.length - 1;
      if(i < 0) break;
      S.hi = i; const h = S.hist[i];
      S.tokens = h.tokens.slice(); S.cur = S.tokens.length; S.result = h.result; S.done = true; S.err = ''; S.view = 'dec';
      break;
    }
    case 'frac':
      if(!S.done || S.result == null) return flash('Räkna först, tryck sedan a b/c');
      if(!toFrac(S.result) && S.view === 'dec') return flash(Number.isInteger(S.result) ? 'Svaret är ett heltal' : 'Kan inte skrivas som bråk');
      if(sh) S.view = S.view === 'mixed' ? 'frac' : 'mixed';
      else S.view = S.view === 'dec' ? (Math.abs(S.result) > 1 ? 'mixed' : 'frac') : 'dec';
      break;
    case 'mode': S.deg = !S.deg; flash(S.deg ? 'Grader (D)' : 'Radianer (R)'); return;
    case 'ans': if(sh){ S.deg = !S.deg; flash(S.deg ? 'Grader (D)' : 'Radianer (R)'); return; } insert('A'); break;
    case 'mplus': {
      let v;
      if(S.done) v = S.result;
      else if(S.tokens.length){ calc(); if(!S.done) break; v = S.result; }
      else v = S.ans;
      S.mem = Number((S.mem + (sh ? -v : v)).toPrecision(12));
      break;
    }
    case 'rcl': if(sh) return flash('STO används inte här'); insert('M'); break;
    case 'pol': case 'hyp': case 'dms': case 'eng': case 'comma': return flash('Används inte här');
    case 'dot': if(sh) return flash('Finns inte här'); insert('.'); break;
    default: {
      const code = sh && SHIFTED[id] ? SHIFTED[id] : MAIN[id];
      if(code) insert(code);
    }
  }
  render();
};

/* ---------- events ---------- */
panel.addEventListener('click', e => {
  const b = e.target.closest('[data-k]');
  if(b){ press(b.dataset.k); return; }
  if(e.target.closest('.mr-x')) close();
  else if(e.target.closest('.mr-use')) useAnswer();
});
// keep focus off the keys so keyboard typing works and mobile doesn't zoom
panel.addEventListener('pointerdown', e => { if(e.target.closest('[data-k]')) e.preventDefault(); });

const KEYMAP = {'+':'add','-':'sub','*':'mul','x':'mul','/':'div',':':'div','(':'lp',')':'rp','^':'pow','.':'dot',',':'dot',
  'Enter':'eq','=':'eq','Backspace':'del','Delete':'ac','Escape':'ac','ArrowLeft':'left','ArrowRight':'right','ArrowUp':'up','ArrowDown':'down'};
document.addEventListener('keydown', e => {
  if(panel.hidden || e.ctrlKey || e.metaKey || e.altKey) return;
  const t = e.target;
  if(t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
  if(t && t.tagName === 'BUTTON' && !panel.contains(t) && (e.key === 'Enter' || e.key === ' ')) return;
  let id = /^[0-9]$/.test(e.key) ? e.key : KEYMAP[e.key];
  if(e.key === '%'){ e.preventDefault(); insert('%'); calc(); render(); return; }
  if(e.key === 'Escape' && !S.tokens.length && !S.done){ close(); return; }
  if(!id) return;
  if(['up','down','left','right'].includes(id)){ if(!panel.contains(document.activeElement) && document.activeElement !== document.body) return; }
  e.preventDefault();
  press(id);
  const b = panel.querySelector(`[data-k="${id}"]`);
  if(b){ b.classList.add('press'); setTimeout(() => b.classList.remove('press'), 110); }
});

/* answer box on the page */
const answerInput = () => document.getElementById('ansin') || document.getElementById('pin');
const updateUse = () => { const inp = answerInput(); useBtn.hidden = !(inp && !inp.disabled && S.done && S.result != null); };
const useAnswer = () => {
  const inp = answerInput(); if(!inp || S.result == null) return;
  let s = String(Number(S.result.toPrecision(10)));
  if(s.includes('e')) s = S.result.toFixed(10).replace(/\.?0+$/, '');
  inp.value = s.replace('.', ',').replace('-', '−');
  inp.dispatchEvent(new Event('input', {bubbles:true}));
  inp.focus();
};
new MutationObserver(() => { if(!panel.hidden) updateUse(); }).observe(document.documentElement, {childList:true, subtree:true});

/* dragging (desktop) */
const bar = $('.mr-bar');
let drag = null;
bar.addEventListener('pointerdown', e => {
  if(e.target.closest('button') || matchMedia('(max-width:600px)').matches) return;
  const r = panel.getBoundingClientRect();
  drag = {dx:e.clientX - r.left, dy:e.clientY - r.top};
  bar.setPointerCapture(e.pointerId); bar.classList.add('drag');
});
bar.addEventListener('pointermove', e => {
  if(!drag) return;
  const w = panel.offsetWidth, h = panel.offsetHeight;
  const x = Math.max(4, Math.min(innerWidth - w - 4, e.clientX - drag.dx));
  const y = Math.max(4, Math.min(innerHeight - Math.min(h, 60), e.clientY - drag.dy));
  Object.assign(panel.style, {left:x + 'px', top:y + 'px', right:'auto', bottom:'auto'});
});
const endDrag = () => { drag = null; bar.classList.remove('drag'); };
bar.addEventListener('pointerup', endDrag); bar.addEventListener('pointercancel', endDrag);

/* ---------- API ---------- */
let allowed = true;
function open(){ if(!allowed) return; panel.hidden = false; fab.hidden = true; fab.setAttribute('aria-expanded', 'true'); render(); }
function close(){ panel.hidden = true; fab.hidden = !allowed; fab.setAttribute('aria-expanded', 'false'); S.shift = false; }
fab.addEventListener('click', open);
window.Miniraknare = {
  open, close,
  toggle(){ panel.hidden ? open() : close(); },
  allow(on){ allowed = !!on; if(!allowed){ panel.hidden = true; fab.hidden = true; } else if(panel.hidden) fab.hidden = false; },
  _evaluate:(s, o) => evaluate(s.split(''), Object.assign({deg:true, ans:0, mem:0}, o))
};
render();
})();
