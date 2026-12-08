# Skapa ett fall – Mysteriet på Stiernhöök

Varje fall är en JS-fil i den här mappen (`fall-<namn>.js`) som sätter `window.MM_CASE`.
Motorn (`motor.js`) ritar campuskartan, tidslinjen, anteckningsblocket, förhören och anklagelsen.
Kontrollera fallet med `node validera.js fall-<namn>.js` (måste ge 0 fel).

## Platser (fasta id:n, kartan är gemensam)

Västra området / väster om riksväg 70:
`tunet` (huvudbyggnad: bibliotek/infotek, cafeteria, labbsalar), `masen` (skolrestaurang, aula från 1968, gym i källaren, tvättstuga, internatkorridor),
`kullan` (f.d. lanthushållsskola från 1950-talet, elevlägenheter, gamla korridorer, källare), `internat` (Logen, Plogen, Harven, Björnen/Vargen/Lodjuret/Järven, biljardrum, pingisrum),
`stiftsgarden` (vid Siljan, norr om kyrkan), `kyrkan` (Rättviks kyrka på udden, kyrkstallar), `hokbacken` (Stiernhööksstenen från 1896, mellan kyrkan och järnvägen),
`strand` (Siljans strand, brygga, gångväg, strandcampingen – stängd på vintern).

Östra området:
`teknikhuset` (café, gymnastikhall, bygg-/murarhallar, elsal), `maskinhallen` (traktorer, simulatorer, verkstad), `djurhuset` (150+ arter, terrarier, voljärer, foderdjur),
`korhuset` (manege 66×40 m, läktare 300 platser, domartorn, ryttargång, bevattnas nattetid), `stallet` (häststall, grisstall, skrittmaskin, travbana),
`farhuset` (gotlandsfår, djupströbädd), `ladugarden` (75 kor, mjölkningsrobot med logg, tandemstall, jour kl. 19–07), `vaxthusen` (tre växthus),
`hagen` (skogshagen mellan riksväg 70 och Dalhallavägen, hästhagar).

Använd 8–10 platser per fall.

## Format

```js
window.MM_CASE = {
  id: "aulan",                       // samma som filnamnet utan "fall-"
  title: "Sista ridån i aulan",
  tagline: "En mening som lockar.",
  difficulty: "Lätt" | "Medel" | "Svår",
  accent: "#e2b714",                 // temafärg (hex)
  icon: "🎭",
  setting: { date: "Torsdag 10 december 2026", time: "Kl. 22.15", weather: "Snöfall, −9 °C" },
  briefing: ["Stycke 1", "Stycke 2", "..."],     // 3–5 korta stycken, högläses vid start
  victim: { name, role, age, found: "Var/när/av vem", cause: "Icke-grafisk dödsorsak" },
  startLocation: "masen",
  locations: {
    masen: {
      intro: "2–4 meningar stämning: vad man ser, hör och luktar.",
      locked: { requires: ["c_nyckel"], text: "Varför platsen är låst och vad som behövs." },   // valfritt
      spots: [
        {
          id: "s_scen", label: "Scenen", icon: "🎭",
          text: "Vad detektiverna hittar (2–5 meningar). Visas när platsen undersöks.",
          clue: { id: "c_program", title: "Kort rubrik", text: "Kort sammanfattning för anteckningsblocket.",
                  type: "fysiskt" | "vittne" | "dokument" | "digitalt",
                  time: "21:47", timeText: "Vad som hände då (valfritt, visas i tidslinjen)" },
          requires: ["c_annan"],      // valfritt: ledtrådar som krävs för att få undersöka
          lockedText: "Ledtråd om vad som behövs",
          puzzle: { prompt: "Kodfråga", answers: ["1968", "nittonhundrasextioåtta"], hint: "Tips", solvedText: "Text efter rätt svar" }
        }
      ]
    }
  },
  suspects: [
    { id: "p_greta", name: "Greta Lind", role: "Kock i Masens restaurang", age: 52, emoji: "👩‍🍳",
      bio: "2 meningar.", alibi: "Vad personen påstår.",
      questions: [
        { id: "q1", q: "Fråga", a: "Svar i jag-form, med personlighet." },
        { id: "q3", q: "Konfrontera med X", a: "Svar", requires: ["c_x"], clue: { ...ny ledtråd } }
      ] }
  ],
  hints: ["Tips 1 (vagt)", "Tips 2", "Tips 3 (nästan avslöjande)"],
  solution: {
    culprit: "p_greta",
    motives: [ { id: "m1", text: "...", correct: true }, { id: "m2", text: "...", correct: false } ],  // 4 st, exakt 1 rätt
    keyEvidence: ["c_a", "c_b", "c_c", "c_d"],   // 4–6 ledtrådar som bevisar skulden. Spelarna väljer 3.
    innocent: { p_x: "Varför personen är oskyldig (1–2 meningar)", ... },   // en per oskyldig misstänkt
    reveal: ["Stycke", "..."],                  // 4–6 stycken: hur det gick till, ledtråd för ledtråd
    epilogue: "En mening om vad som händer sedan."
  }
};
```

## Krav

- Alla personer är **påhittade**. Inga riktiga anställda. Offer och gärningsperson är vuxna (inte elever).
- Gärningspersonen kan **inte** vara en elev. Elever kan vara vittnen.
- Inget grafiskt våld. Dödsorsak antyds sakligt (fall, gift, slag).
- Återge **inte** verkliga incidenter (brand 2019, explosion 2016, inbrott 2021).
- Riktiga platser och historia används gärna (1907 Zorn, 1955, 1968, 1995, namnbytet 2005–2009, ladugården 2009, Johan Stiernhöök 1596–1675).
- 22–30 ledtrådar totalt. 5 misstänkta, var och en med 3–5 frågor, varav minst 1 låses upp av en ledtråd.
- Minst ett pussel (`puzzle`) och minst en låst plats eller ruta.
- Lösningen ska gå att **härleda logiskt**: motiv + möjlighet + ett brustet alibi. Minst två villospår mot andra misstänkta.
- Allt ska gå att hitta. Inga cirkulära krav. Startplatsen är olåst.
- Svenska, gymnasienivå, korta stycken. Speltid 25–40 minuter.
