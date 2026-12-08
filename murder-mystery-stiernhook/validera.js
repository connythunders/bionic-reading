#!/usr/bin/env node
// Kontrollerar ett fall: node validera.js fall-aulan.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const PLACES = ['tunet','masen','kullan','internat','stiftsgarden','kyrkan','hokbacken','strand',
  'teknikhuset','maskinhallen','djurhuset','korhuset','stallet','farhuset','ladugarden','vaxthusen','hagen'];

const file = process.argv[2];
if (!file) { console.error('Ange fil: node validera.js fall-x.js'); process.exit(2); }
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.resolve(file), 'utf8'), sandbox, { filename: file });
const C = sandbox.window.MM_CASE;
const errors = [], warns = [];
const err = m => errors.push(m), warn = m => warns.push(m);
if (!C) { console.error('window.MM_CASE saknas'); process.exit(1); }

['id','title','tagline','difficulty','accent','icon','setting','briefing','victim','startLocation','locations','suspects','hints','solution']
  .forEach(k => { if (C[k] === undefined) err(`Fält saknas: ${k}`); });
const expectId = path.basename(file).replace(/^fall-/, '').replace(/\.js$/, '');
if (C.id !== expectId) err(`id "${C.id}" ska vara "${expectId}"`);

const clues = new Map(); // id -> source
const addClue = (c, src) => {
  if (!c) return;
  if (!c.id || !c.title || !c.text) err(`Ledtråd utan id/title/text i ${src}`);
  if (!['fysiskt','vittne','dokument','digitalt'].includes(c.type)) err(`Ledtråd ${c.id}: ogiltig type "${c.type}"`);
  if (c.time && !/^\d{2}:\d{2}$/.test(c.time)) err(`Ledtråd ${c.id}: time ska vara HH:MM`);
  if (clues.has(c.id)) err(`Dubblett av ledtråd ${c.id}`);
  clues.set(c.id, src);
};
const spotIds = new Set();
let puzzles = 0, lockedThings = 0;
const locs = C.locations || {};
Object.entries(locs).forEach(([lid, L]) => {
  if (!PLACES.includes(lid)) err(`Okänd plats: ${lid}`);
  if (!L.intro) err(`Plats ${lid}: intro saknas`);
  if (!Array.isArray(L.spots) || !L.spots.length) err(`Plats ${lid}: inga spots`);
  if (L.locked) lockedThings++;
  (L.spots || []).forEach(s => {
    if (spotIds.has(s.id)) err(`Dubblett av spot ${s.id}`); spotIds.add(s.id);
    if (!s.label || !s.text) err(`Spot ${s.id}: label/text saknas`);
    if (s.puzzle) { puzzles++; if (!Array.isArray(s.puzzle.answers) || !s.puzzle.answers.length || !s.puzzle.prompt) err(`Spot ${s.id}: pussel ofullständigt`); }
    if (s.requires) lockedThings++;
    addClue(s.clue, `${lid}/${s.id}`);
  });
});
const nLoc = Object.keys(locs).length;
if (nLoc < 7 || nLoc > 11) warn(`${nLoc} platser (rekommenderat 8–10)`);
if (!locs[C.startLocation]) err('startLocation finns inte bland platserna');
else if (locs[C.startLocation].locked) err('startLocation får inte vara låst');

const sus = C.suspects || [];
if (sus.length !== 5) err(`${sus.length} misstänkta (ska vara 5)`);
const susIds = new Set();
sus.forEach(p => {
  ['id','name','role','emoji','bio','alibi','questions'].forEach(k => { if (!p[k]) err(`Misstänkt ${p.id}: ${k} saknas`); });
  susIds.add(p.id);
  const qs = p.questions || [];
  if (qs.length < 3 || qs.length > 6) warn(`${p.id}: ${qs.length} frågor`);
  if (!qs.some(q => q.requires && q.requires.length)) err(`${p.id}: ingen fråga låses upp av ledtråd`);
  const qids = new Set();
  qs.forEach(q => { if (qids.has(q.id)) err(`${p.id}: dubblett fråga ${q.id}`); qids.add(q.id); if (!q.q || !q.a) err(`${p.id}/${q.id}: q/a saknas`); addClue(q.clue, `${p.id}/${q.id}`); });
});

// referenser
const checkReq = (req, src) => (req || []).forEach(r => { if (!clues.has(r)) err(`${src} kräver okänd ledtråd ${r}`); });
Object.entries(locs).forEach(([lid, L]) => { if (L.locked) checkReq(L.locked.requires, `plats ${lid}`); (L.spots||[]).forEach(s => checkReq(s.requires, `spot ${s.id}`)); });
sus.forEach(p => (p.questions||[]).forEach(q => checkReq(q.requires, `${p.id}/${q.id}`)));

// nåbarhet
const have = new Set(); let changed = true;
const ok = req => (req || []).every(r => have.has(r));
while (changed) {
  changed = false;
  Object.values(locs).forEach(L => {
    if (L.locked && !ok(L.locked.requires)) return;
    (L.spots||[]).forEach(s => { if (s.clue && ok(s.requires) && !have.has(s.clue.id)) { have.add(s.clue.id); changed = true; } });
  });
  sus.forEach(p => (p.questions||[]).forEach(q => { if (q.clue && ok(q.requires) && !have.has(q.clue.id)) { have.add(q.clue.id); changed = true; } }));
}
clues.forEach((src, id) => { if (!have.has(id)) err(`Ledtråd ${id} (${src}) går inte att nå`); });
Object.entries(locs).forEach(([lid, L]) => (L.spots||[]).forEach(s => { if (!ok(s.requires) || (L.locked && !ok(L.locked.requires))) err(`Spot ${s.id} går inte att nå`); }));

if (clues.size < 20 || clues.size > 32) warn(`${clues.size} ledtrådar (rekommenderat 22–30)`);
if (!puzzles) err('Inget pussel');
if (!lockedThings) err('Ingen låst plats/ruta');
if (!Array.isArray(C.hints) || C.hints.length !== 3) err('hints ska vara 3 st');
if (!Array.isArray(C.briefing) || C.briefing.length < 2) err('briefing för kort');

const S = C.solution || {};
if (!susIds.has(S.culprit)) err('solution.culprit är inte en misstänkt');
const nCorrect = (S.motives || []).filter(m => m.correct).length;
if ((S.motives || []).length !== 4 || nCorrect !== 1) err('motives: 4 st, exakt 1 rätt');
if (!Array.isArray(S.keyEvidence) || S.keyEvidence.length < 4 || S.keyEvidence.length > 6) err('keyEvidence: 4–6 st');
(S.keyEvidence || []).forEach(k => { if (!clues.has(k)) err(`keyEvidence ${k} finns inte`); });
sus.forEach(p => { if (p.id !== S.culprit && !(S.innocent || {})[p.id]) err(`innocent saknar ${p.id}`); });
if (!Array.isArray(S.reveal) || S.reveal.length < 3) err('reveal för kort');

const words = JSON.stringify(C).split(/\s+/).length;
console.log(`${C.title}: ${nLoc} platser, ${clues.size} ledtrådar, ${sus.length} misstänkta, ${puzzles} pussel, ~${words} ord`);
warns.forEach(w => console.log('VARNING: ' + w));
errors.forEach(e => console.log('FEL: ' + e));
console.log(errors.length ? `${errors.length} fel` : 'OK – 0 fel');
process.exit(errors.length ? 1 : 0);
