/* Teori och förklaringar för övningssidan Sannolikhet, Matematik 1a.
   Definierar window.SANNOLIKHET_TEORI, window.SANNOLIKHET_FORMELBLAD och window.SANNOLIKHET_PROVTIPS. */
(function () {
  'use strict';

  window.SANNOLIKHET_TEORI = {

    /* ---------------------------------------------------------------- */
    grund: {
      rubrik: 'Vad är sannolikhet?',
      kort: 'Hur stor är chansen att få en sexa när du kastar en tärning?',
      enkelt: '<b>Sannolikhet</b> är ett tal som visar hur troligt något är. Räkna gynnsamma utfall och dela med möjliga utfall. En tärning har 6 sidor och en av dem är en sexa. Alltså är P(sexa) = 1/6.',
      forklaring: '<p>När du gör ett slumpförsök, till exempel kastar en tärning, kallas varje möjligt resultat ett <b>utfall</b>. En <b>händelse</b> är det du är intresserad av, till exempel "få en sexa" eller "få ett jämnt tal".</p>' +
        '<p>Om alla utfall är lika troliga räknar du så här:</p>' +
        '<ol><li>Räkna alla <b>möjliga</b> utfall.</li>' +
        '<li>Räkna de <b>gynnsamma</b> utfallen, alltså de som hör till händelsen.</li>' +
        '<li>Dela: gynnsamma / möjliga.</li></ol>' +
        '<p>Sannolikheten skrivs P(händelse). P kommer från engelskans <i>probability</i>. Den är alltid ett tal mellan 0 och 1:</p>' +
        '<ul><li><b>P = 0</b>: händelsen kan inte hända (få en sjua på en vanlig tärning).</li>' +
        '<li><b>P = 1</b>: händelsen händer säkert (få ett tal mellan 1 och 6).</li>' +
        '<li>Du kan skriva svaret som bråk, decimaltal eller procent: 1/4 = 0,25 = 25 %.</li></ul>' +
        '<p>Bra att veta: en vanlig kortlek har 52 kort i fyra färger (hjärter, ruter, spader, klöver). Varje färg har 13 kort. Knekt, dam och kung kallas <b>klädda kort</b>.</p>',
      formel: 'P(A) = antal gynnsamma utfall / antal möjliga utfall<br>0 ≤ P(A) ≤ 1<br>bråk → procent: dela täljaren med nämnaren och gånga med 100',
      begrepp: [
        { term: 'Slumpförsök', forklaring: 'Något där resultatet styrs av slumpen, till exempel ett tärningskast eller en dragning ur en påse.' },
        { term: 'Utfall', forklaring: 'Ett möjligt resultat av försöket. En tärning har 6 utfall.' },
        { term: 'Händelse', forklaring: 'Ett eller flera utfall som du är intresserad av, till exempel "jämnt tal" = 2, 4 eller 6.' },
        { term: 'Gynnsamt utfall', forklaring: 'Ett utfall som hör till händelsen du söker.' },
        { term: 'Likformig sannolikhet', forklaring: 'Alla utfall är lika troliga, som på en vanlig tärning eller ett vanligt mynt.' }
      ],
      exempel: [
        {
          niva: 1,
          fraga: 'Du kastar en vanlig tärning. Hur stor är sannolikheten att få en femma eller en sexa?',
          steg: [
            'Möjliga utfall: 1, 2, 3, 4, 5, 6. Det är 6 st.',
            'Gynnsamma utfall: 5 och 6. Det är 2 st.',
            'P(femma eller sexa) = 2/6 = 1/3.',
            'Som decimaltal och procent: 1/3 ≈ 0,333 ≈ 33,3 %.'
          ],
          svar: '1/3 ≈ 33 %'
        },
        {
          niva: 2,
          fraga: 'Du drar ett kort ur en vanlig kortlek med 52 kort. Hur stor är sannolikheten att det är ett klätt kort (knekt, dam eller kung)?',
          steg: [
            'Möjliga utfall: 52 kort.',
            'Varje färg har 3 klädda kort. Det finns 4 färger: 3 · 4 = 12 klädda kort.',
            'P(klätt kort) = 12/52. Förkorta med 4: 3/13.',
            '3/13 ≈ 0,231 ≈ 23,1 %.'
          ],
          svar: '3/13 ≈ 23 %'
        },
        {
          niva: 3,
          fraga: 'En påse innehåller 4 röda och 6 blå kulor. Hur många röda kulor måste du lägga till för att P(röd) ska bli 3/4?',
          steg: [
            'P(röd) = 3/4 betyder att 3 av 4 kulor är röda. Då är 1 av 4 blå.',
            'De blå kulorna ändras inte. 6 blå ska alltså vara 1/4 av alla kulor.',
            'Alla kulor: 4 · 6 = 24. Röda kulor: 24 − 6 = 18.',
            'Du har 4 röda, så du måste lägga till 18 − 4 = 14.',
            'Kontroll: 18/24 = 3/4. Stämmer.'
          ],
          svar: '14 röda kulor'
        }
      ],
      huvudrakning: 'Lär dig några vanliga bråk: <span class="hl">1/2 = 50 %</span>, <span class="hl">1/4 = 25 %</span>, <span class="hl">1/5 = 20 %</span>, <span class="hl">1/6 ≈ 17 %</span>, <span class="hl">1/10 = 10 %</span>. Rimlighetskoll: en sannolikhet kan aldrig vara större än 1 eller mindre än 0.',
      vanligaFel: [
        'Att dela åt fel håll, till exempel 6/2 i stället för 2/6. Svaret blir då större än 1, och det är omöjligt.',
        'Att räkna fel antal möjliga utfall. Lista alla utfall om du är osäker.',
        'Att glömma att utfallen måste vara lika troliga. Ett lyckohjul med ett stort och ett litet fält har inte P = 1/2 för varje fält.'
      ],
      utmaning: 'Ett lyckohjul är delat i 8 lika stora fält. 3 fält är röda, 4 är gröna och 1 är guld. Hur stor är sannolikheten att hjulet stannar på rött eller guld? Är det större eller mindre än 50 %?' +
        '<details><summary>Visa svar</summary>Gynnsamma fält: 3 + 1 = 4. P(rött eller guld) = 4/8 = 1/2 = <b>50 %</b>. Det är alltså precis 50 %, varken mer eller mindre.</details>'
    },

    /* ---------------------------------------------------------------- */
    komplement: {
      rubrik: 'Komplementhändelse',
      kort: 'Om chansen för regn är 30 %, hur stor är chansen att det inte regnar?',
      enkelt: '<b>Komplementet</b> till en händelse är att händelsen <i>inte</i> händer. Händelsen och komplementet blir tillsammans 1 (100 %). Därför är P(inte A) = 1 − P(A). Är chansen för regn 30 %, så är chansen för uppehåll 70 %.',
      forklaring: '<p>Antingen händer något, eller så händer det inte. Det finns inget tredje alternativ. Därför blir sannolikheterna tillsammans 1.</p>' +
        '<p>Ibland är det lättare att räkna ut sannolikheten för det som <b>inte</b> ska hända. Sedan drar du det från 1.</p>' +
        '<ul><li>P(inte sexa) = 1 − 1/6 = 5/6.</li>' +
        '<li>P(maskinen fungerar) = 0,97 ger P(maskinen går sönder) = 1 − 0,97 = 0,03.</li></ul>' +
        '<p><b>"Minst en"</b> är ett viktigt knep. Komplementet till "minst en sexa" är "ingen sexa alls". Räkna ut P(ingen sexa) och dra från 1. Det är mycket enklare än att räkna alla fall med en, två eller tre sexor.</p>',
      formel: 'P(A) + P(inte A) = 1<br>P(inte A) = 1 − P(A)<br>P(minst en) = 1 − P(ingen)',
      begrepp: [
        { term: 'Komplementhändelse', forklaring: 'Att händelsen inte inträffar. Komplementet till "sexa" är "inte sexa", alltså 1–5.' },
        { term: 'Minst en', forklaring: 'En eller fler. Komplementet är "ingen".' },
        { term: 'Högst en', forklaring: 'Noll eller en. Komplementet är "två eller fler".' }
      ],
      exempel: [
        {
          niva: 1,
          fraga: 'Väderappen säger att sannolikheten för regn i morgon är 0,3. Hur stor är sannolikheten att det inte regnar?',
          steg: [
            'Regn och inte regn blir tillsammans 1.',
            'P(inte regn) = 1 − 0,3 = 0,7.',
            'Det är 70 %.'
          ],
          svar: '0,7 = 70 %'
        },
        {
          niva: 2,
          fraga: 'Du drar ett kort ur en vanlig kortlek med 52 kort. Hur stor är sannolikheten att kortet <b>inte</b> är ett klätt kort?',
          steg: [
            'Det finns 12 klädda kort, så P(klätt) = 12/52.',
            'P(inte klätt) = 1 − 12/52 = 40/52.',
            'Förkorta med 4: 40/52 = 10/13.',
            '10/13 ≈ 0,769 ≈ 76,9 %.'
          ],
          svar: '10/13 ≈ 77 %'
        },
        {
          niva: 3,
          fraga: 'Du kastar en vanlig tärning tre gånger. Hur stor är sannolikheten att få <b>minst en</b> sexa?',
          steg: [
            'Komplementet till "minst en sexa" är "ingen sexa alls".',
            'P(inte sexa) = 5/6 i varje kast. Kasten påverkar inte varandra.',
            'P(ingen sexa på tre kast) = 5/6 · 5/6 · 5/6 = 125/216.',
            'P(minst en sexa) = 1 − 125/216 = 91/216.',
            '91/216 ≈ 0,421 ≈ 42,1 %.'
          ],
          svar: '91/216 ≈ 42 %'
        }
      ],
      huvudrakning: 'Leta efter orden <span class="hl">"inte"</span>, <span class="hl">"minst en"</span> och <span class="hl">"någon"</span>. Då är komplementet ofta snabbast. Kontroll: P(A) och P(inte A) ska alltid bli 1 tillsammans. 0,35 + 0,65 = 1.',
      vanligaFel: [
        'Att räkna "minst en sexa på tre kast" som 1/6 + 1/6 + 1/6 = 1/2. Då räknas fall med flera sexor flera gånger. Använd 1 − P(ingen).',
        'Att svara med P(A) när frågan gäller P(inte A). Läs noga om det står "inte".',
        'Att skriva 1 − 30 = −29 när P(A) = 30 %. Räkna 100 % − 30 % = 70 %, eller 1 − 0,30 = 0,70.'
      ],
      utmaning: 'Hur många gånger måste du kasta en vanlig tärning för att sannolikheten för minst en sexa ska bli större än 50 %?' +
        '<details><summary>Visa svar</summary>Räkna P(ingen sexa) = (5/6)<sup>n</sup> och se när den blir mindre än 0,5. 3 kast: (5/6)<sup>3</sup> ≈ 0,579. 4 kast: (5/6)<sup>4</sup> ≈ 0,482. Då är P(minst en sexa) ≈ 1 − 0,482 = 0,518. Svar: <b>4 kast</b>.</details>'
    },

    /* ---------------------------------------------------------------- */
    frekvens: {
      rubrik: 'Relativ frekvens och förväntat antal',
      kort: 'Hur vet man sannolikheten att en skruv är trasig? Man räknar!',
      enkelt: 'Ibland kan man inte räkna ut sannolikheten med bråk. Då gör man försök eller samlar data. <b>Relativ frekvens</b> = antal gånger det hände / antal försök. Det använder man sedan som sannolikhet. <b>Förväntat antal</b> = sannolikheten · antal försök.',
      forklaring: '<p>För en tärning vet vi att P(sexa) = 1/6. Men vad är sannolikheten att en ny bil får ett fel det första året? Den kan man bara ta reda på genom att <b>räkna i verkligheten</b>.</p>' +
        '<p><b>Frekvens</b> är hur många gånger något hände. <b>Relativ frekvens</b> är andelen: frekvensen delat med antalet försök. Det kallas också <b>statistisk sannolikhet</b>.</p>' +
        '<p><b>Stora talens lag:</b> ju fler försök du gör, desto närmare kommer den relativa frekvensen den verkliga sannolikheten. Kastar du ett mynt 10 gånger kan du få 7 krona. Kastar du 10 000 gånger blir andelen krona mycket nära hälften.</p>' +
        '<p><b>Förväntat antal</b> är hur många gånger du kan räkna med att något händer i det långa loppet. Det är ett medelvärde, inte ett löfte. Ibland blir det fler, ibland färre.</p>',
      formel: 'relativ frekvens = antal gånger händelsen inträffade / antal försök<br>förväntat antal = P(A) · antal försök',
      begrepp: [
        { term: 'Frekvens', forklaring: 'Antal gånger något har hänt.' },
        { term: 'Relativ frekvens', forklaring: 'Andelen gånger något har hänt. Frekvensen delat med antal försök.' },
        { term: 'Statistisk sannolikhet', forklaring: 'En sannolikhet som bygger på försök eller insamlade data.' },
        { term: 'Stora talens lag', forklaring: 'Med många försök hamnar den relativa frekvensen nära den verkliga sannolikheten.' },
        { term: 'Förväntat antal', forklaring: 'Hur många gånger något händer i genomsnitt. P · antal försök.' }
      ],
      exempel: [
        {
          niva: 1,
          fraga: 'På en fabrik kontrolleras 200 skruvar. 6 av dem är felaktiga. Vad är den relativa frekvensen för en felaktig skruv?',
          steg: [
            'Relativ frekvens = antal felaktiga / antal kontrollerade.',
            '6/200 = 0,03.',
            '0,03 = 3 %.'
          ],
          svar: '0,03 = 3 %'
        },
        {
          niva: 2,
          fraga: 'Du kastar en vanlig tärning 120 gånger. Hur många sexor kan du förvänta dig? Är det säkert att du får exakt så många?',
          steg: [
            'P(sexa) = 1/6.',
            'Förväntat antal = 1/6 · 120 = 120/6 = 20.',
            'Det är ett genomsnitt. Du kan mycket väl få 17 eller 23 sexor.'
          ],
          svar: 'Ungefär 20 sexor, men inte säkert exakt 20'
        },
        {
          niva: 3,
          fraga: 'En frisörsalong hade 400 kunder förra månaden. 92 av dem färgade håret. Nästa månad räknar salongen med 550 kunder. Hur många färgningar kan de räkna med? Vad gör uppskattningen osäker?',
          steg: [
            'Relativ frekvens: 92/400 = 0,23.',
            'Använd den som sannolikhet: P(färgning) ≈ 0,23.',
            'Förväntat antal = 0,23 · 550 = 126,5 ≈ 127.',
            'Osäkert: det är bara en månads data. Det kan vara säsong (till exempel fler färgningar före jul). Siffran är ett ungefärligt värde.'
          ],
          svar: 'Ungefär 127 färgningar (ungefär 125–130)'
        }
      ],
      huvudrakning: 'Förväntat antal är ofta lätt i huvudet: <span class="hl">3 % av 400 = 12</span>, <span class="hl">1/6 av 60 = 10</span>, <span class="hl">0,25 · 80 = 20</span>. Kontroll: förväntat antal kan aldrig vara större än antal försök.',
      vanligaFel: [
        'Att tro att förväntat antal betyder att det blir exakt så. 20 sexor av 120 kast är ett genomsnitt, inte ett säkert resultat.',
        'Att lita på en relativ frekvens från få försök. 3 krona av 4 kast betyder inte att P(krona) = 0,75.',
        'Att dela åt fel håll: 200/6 i stället för 6/200.'
      ],
      utmaning: 'Elsa kastar ett häftstift 50 gånger. Det landar med spetsen upp 30 gånger. Elias kastar samma sorts häftstift 500 gånger. Det landar med spetsen upp 290 gånger. Vems resultat ger den bästa uppskattningen av sannolikheten? Vad är den?' +
        '<details><summary>Visa svar</summary>Elsa: 30/50 = 0,60. Elias: 290/500 = 0,58. <b>Elias</b> har gjort många fler försök, så enligt stora talens lag är hans värde säkrare. P(spetsen upp) ≈ <b>0,58</b>. Ännu bättre är att lägga ihop alla kast: 320/550 ≈ 0,58.</details>'
    },

    /* ---------------------------------------------------------------- */
    utfallsrum: {
      rubrik: 'Två steg: tabell och utfall',
      kort: 'Du kastar två tärningar. Hur stor är chansen att summan blir 8?',
      enkelt: 'När ett försök har två steg kan du göra en <b>tabell</b> med alla utfall. Två tärningar ger 6 · 6 = 36 utfall. Räkna sedan de gynnsamma rutorna i tabellen. Antalet utfall får du genom att gånga antalet val i varje steg.',
      forklaring: '<p>Alla möjliga utfall tillsammans kallas <b>utfallsrummet</b>. När försöket har två steg är det lätt att missa utfall. Därför är det bra att ställa upp dem i en tabell eller lista.</p>' +
        '<p><b>Två tärningar:</b> rita en tabell med 6 rader och 6 kolumner. Det blir 36 rutor. Skriv summan i varje ruta. Obs! (2, 6) och (6, 2) är två olika utfall.</p>' +
        '<p><b>Multiplikationsprincipen:</b> om steg 1 har a möjligheter och steg 2 har b möjligheter, så finns det a · b utfall totalt. Med ett tredje steg gångar du med det också.</p>' +
        '<ul><li>Mynt och tärning: 2 · 6 = 12 utfall.</li>' +
        '<li>Lunch med 3 förrätter, 4 varmrätter och 2 efterrätter: 3 · 4 · 2 = 24 olika menyer.</li>' +
        '<li>En kod med 3 siffror (0–9): 10 · 10 · 10 = 1 000 koder.</li></ul>',
      formel: 'antal utfall = a · b (· c …)<br>två tärningar: 6 · 6 = 36 utfall<br>P(A) = antal gynnsamma rutor / antal rutor',
      begrepp: [
        { term: 'Utfallsrum', forklaring: 'Alla möjliga utfall i ett försök.' },
        { term: 'Multiplikationsprincipen', forklaring: 'Antal utfall i flera steg = antal val i steg 1 · antal val i steg 2 · …' },
        { term: 'Tabell', forklaring: 'Ett rutnät där varje ruta är ett utfall. Bra för två tärningar.' },
        { term: 'Ordnat par', forklaring: 'Ett utfall skrivet som (första, andra). (2, 6) är inte samma som (6, 2).' }
      ],
      exempel: [
        {
          niva: 1,
          fraga: 'Du singlar ett mynt och kastar en tärning. Hur många utfall finns det? Hur stor är sannolikheten för krona och sexa?',
          steg: [
            'Myntet har 2 utfall och tärningen 6.',
            'Antal utfall: 2 · 6 = 12.',
            'Bara ett utfall är "krona och sexa".',
            'P(krona och sexa) = 1/12 ≈ 0,083 ≈ 8,3 %.'
          ],
          svar: '12 utfall, P = 1/12'
        },
        {
          niva: 2,
          fraga: 'Du kastar två vanliga tärningar. Hur stor är sannolikheten att summan blir 8?',
          steg: [
            'Antal utfall: 6 · 6 = 36.',
            'Lista utfallen med summan 8: (2, 6), (3, 5), (4, 4), (5, 3), (6, 2). Det är 5 st.',
            'P(summa 8) = 5/36.',
            '5/36 ≈ 0,139 ≈ 13,9 %.'
          ],
          svar: '5/36 ≈ 14 %'
        },
        {
          niva: 3,
          fraga: 'Ett cykellås har en kod med 3 siffror, 0–9. En tjuv vet att första siffran är udda. Han hinner testa 50 olika koder. Hur stor är sannolikheten att han hittar rätt kod?',
          steg: [
            'Udda siffror: 1, 3, 5, 7, 9. Det är 5 st.',
            'Antal möjliga koder: 5 · 10 · 10 = 500.',
            'Han testar 50 olika koder. P(rätt kod) = 50/500 = 1/10.',
            '1/10 = 10 %. Utan ledtråden hade det varit 50/1 000 = 5 %. Ledtråden fördubblar chansen.'
          ],
          svar: '1/10 = 10 %'
        }
      ],
      huvudrakning: 'Lär dig tabellen för två tärningar: summan <span class="hl">7</span> är vanligast (6 av 36 = 1/6). Summan <span class="hl">2</span> och <span class="hl">12</span> är ovanligast (1 av 36 vardera). Antalet sätt för summan 2, 3, 4, 5, 6, 7 är 1, 2, 3, 4, 5, 6 och sedan nedåt igen.',
      vanligaFel: [
        'Att tro att två tärningar har 12 utfall (6 + 6). Det är 6 · 6 = 36.',
        'Att räkna (2, 6) och (6, 2) som samma utfall. De är två olika rutor i tabellen.',
        'Att lägga ihop i stället för att gånga antalet val: 3 förrätter och 4 varmrätter ger 12 menyer, inte 7.'
      ],
      utmaning: 'Du kastar två vanliga tärningar. Ali säger: "Chansen för minst en sexa är 1/6 + 1/6 = 2/6." Har han rätt? Använd tabellen.' +
        '<details><summary>Visa svar</summary>Nej. I tabellen har rad 6 sex rutor och kolumn 6 sex rutor, men rutan (6, 6) finns i båda. Det blir 6 + 6 − 1 = 11 rutor. P(minst en sexa) = <b>11/36 ≈ 30,6 %</b>, inte 12/36. Kontroll med komplement: 1 − 5/6 · 5/6 = 1 − 25/36 = 11/36.</details>'
    },

    /* ---------------------------------------------------------------- */
    oberoende: {
      rubrik: 'Oberoende händelser och träddiagram',
      kort: 'Två trafikljus på vägen till jobbet. Hur stor är chansen att båda är gröna?',
      enkelt: 'Två händelser är <b>oberoende</b> om den ena inte påverkar den andra. Då gångar du sannolikheterna: P(A och B) = P(A) · P(B). Rita gärna ett <b>träddiagram</b>. Gånga längs en gren. Lägg ihop om flera grenar passar.',
      forklaring: '<p>Ett myntkast påverkar inte nästa myntkast. Myntet minns inget. Sådana händelser kallas <b>oberoende</b>. Dragningar <b>med återläggning</b> är också oberoende, eftersom kulan läggs tillbaka och påsen blir som förut.</p>' +
        '<p>Ett <b>träddiagram</b> visar försöket steg för steg. Varje gren får en sannolikhet. Grenarna från samma punkt blir tillsammans 1.</p>' +
        '<ul><li><b>"och"</b> (först det ena, sedan det andra): <b>gånga</b> längs grenen.</li>' +
        '<li><b>"eller"</b> (flera grenar passar): räkna ut varje gren och <b>addera</b>.</li></ul>' +
        '<p>Exempel: P(krona och krona) = 1/2 · 1/2 = 1/4. P(en krona och en klave, i valfri ordning) = 1/4 + 1/4 = 1/2.</p>',
      formel: 'oberoende: P(A och B) = P(A) · P(B)<br>längs en gren: gånga<br>flera grenar: addera<br>alla grenar från en punkt: summa = 1',
      begrepp: [
        { term: 'Oberoende händelser', forklaring: 'Den ena händelsen påverkar inte sannolikheten för den andra.' },
        { term: 'Träddiagram', forklaring: 'En bild med grenar som visar alla utfall i ett försök med flera steg.' },
        { term: 'Gren', forklaring: 'En väg i träddiagrammet. Sannolikheten för en gren = produkten av talen längs den.' },
        { term: 'Med återläggning', forklaring: 'Det du drar läggs tillbaka innan nästa dragning. Sannolikheterna ändras inte.' }
      ],
      exempel: [
        {
          niva: 1,
          fraga: 'Du singlar ett mynt två gånger. Hur stor är sannolikheten att få krona båda gångerna?',
          steg: [
            'Kasten är oberoende. P(krona) = 1/2 varje gång.',
            'P(krona och krona) = 1/2 · 1/2 = 1/4.',
            '1/4 = 0,25 = 25 %.'
          ],
          svar: '1/4 = 25 %'
        },
        {
          niva: 2,
          fraga: 'Samir kör till jobbet och passerar två trafikljus. P(grönt vid första) = 0,6 och P(grönt vid andra) = 0,5. Ljusen är oberoende. Hur stor är sannolikheten att han får grönt vid exakt ett av ljusen?',
          steg: [
            'Två grenar passar: grönt–rött och rött–grönt.',
            'Grönt–rött: 0,6 · (1 − 0,5) = 0,6 · 0,5 = 0,30.',
            'Rött–grönt: (1 − 0,6) · 0,5 = 0,4 · 0,5 = 0,20.',
            'Addera grenarna: 0,30 + 0,20 = 0,50.'
          ],
          svar: '0,5 = 50 %'
        },
        {
          niva: 3,
          fraga: 'En basketspelare sätter ett straffkast med sannolikheten 0,8. Hon skjuter tre straffkast. Kasten är oberoende. Hur stor är sannolikheten att hon sätter exakt två?',
          steg: [
            'Exakt två träffar betyder en miss. Missen kan komma i kast 1, 2 eller 3. Det är tre grenar.',
            'P(miss) = 1 − 0,8 = 0,2.',
            'Varje gren: 0,8 · 0,8 · 0,2 = 0,128. (Ordningen spelar ingen roll för produkten.)',
            'Tre grenar: 3 · 0,128 = 0,384.',
            'Rimligt? P(tre träffar) = 0,8<sup>3</sup> = 0,512. Tillsammans 0,896, och resten är fall med två eller tre missar.'
          ],
          svar: '0,384 ≈ 38 %'
        }
      ],
      huvudrakning: 'Kontroll: att gånga två sannolikheter ger alltid ett <b>mindre</b> tal. <span class="hl">0,6 · 0,5 = 0,3</span>. Det är logiskt: att två saker händer är mindre troligt än att en av dem händer. Summan av alla slutgrenar i trädet ska bli 1.',
      vanligaFel: [
        'Att addera när du ska gånga: P(krona och krona) är inte 1/2 + 1/2 = 1.',
        'Att bara räkna en gren när flera passar. "Exakt ett grönt" kan hända på två sätt.',
        'Att tro att händelser är oberoende när de inte är det. Utan återläggning påverkar första dragningen den andra.'
      ],
      utmaning: 'Du kastar en vanlig tärning och singlar ett mynt. Hur stor är sannolikheten att få en sexa <b>eller</b> krona (eller båda)?' +
        '<details><summary>Visa svar</summary>Enklast med komplement: P(varken sexa eller krona) = 5/6 · 1/2 = 5/12. P(sexa eller krona) = 1 − 5/12 = <b>7/12 ≈ 58 %</b>. Obs: 1/6 + 1/2 = 8/12 är fel, eftersom "sexa och krona" då räknas två gånger.</details>'
    },

    /* ---------------------------------------------------------------- */
    beroende: {
      rubrik: 'Beroende händelser',
      kort: 'Du tar två säkringar ur en låda utan att lägga tillbaka. Varför ändras chansen?',
      enkelt: 'Om du inte lägger tillbaka det du drar, ändras innehållet. Då är händelserna <b>beroende</b>. Både täljaren och nämnaren kan ändras. Nämnaren blir alltid ett mindre, eftersom det finns en sak mindre kvar.',
      forklaring: '<p>Två händelser är <b>beroende</b> om den första påverkar sannolikheten för den andra. Det händer ofta när du drar <b>utan återläggning</b>.</p>' +
        '<p>Exempel: en påse har 3 röda och 2 gula kulor. Du drar en röd och behåller den. Nu finns 2 röda och 2 gula kvar. Sannolikheten för röd har ändrats från 3/5 till 2/4.</p>' +
        '<p>Gör så här:</p>' +
        '<ol><li>Rita ett träddiagram.</li>' +
        '<li>Skriv sannolikheten för första dragningen.</li>' +
        '<li>Tänk: vad finns kvar nu? Skriv nya sannolikheter på andra steget. Nämnaren minskar med 1.</li>' +
        '<li>Gånga längs grenen. Addera om flera grenar passar.</li></ol>' +
        '<p>Samma regel gäller i tre steg. Vid "minst en" i flera steg är komplementet ofta enklast.</p>',
      formel: 'P(A och B) = P(A) · P(B om A redan har hänt)<br>utan återläggning: nämnaren minskar med 1 för varje dragning<br>P(minst en) = 1 − P(ingen)',
      begrepp: [
        { term: 'Beroende händelser', forklaring: 'Den första händelsen påverkar sannolikheten för den andra.' },
        { term: 'Utan återläggning', forklaring: 'Det du drar läggs inte tillbaka. Det blir färre saker kvar.' },
        { term: 'Stickprov', forklaring: 'Några enheter som tas ut för kontroll, till exempel 3 lampor ur en låda.' }
      ],
      exempel: [
        {
          niva: 1,
          fraga: 'En påse har 3 röda och 2 gula kulor. Du drar två kulor utan återläggning. Hur stor är sannolikheten att båda är röda?',
          steg: [
            'Första dragningen: P(röd) = 3/5.',
            'Nu finns 2 röda av 4 kulor kvar. Andra dragningen: P(röd) = 2/4.',
            'P(röd och röd) = 3/5 · 2/4 = 6/20 = 3/10.',
            '3/10 = 0,3 = 30 %.'
          ],
          svar: '3/10 = 30 %'
        },
        {
          niva: 2,
          fraga: 'En elektriker har en låda med 12 säkringar. 3 av dem är trasiga. Hon tar två säkringar utan att titta. Hur stor är sannolikheten att exakt en av dem är trasig?',
          steg: [
            'Det finns 9 hela och 3 trasiga. Två grenar passar: hel–trasig och trasig–hel.',
            'Hel–trasig: 9/12 · 3/11 = 27/132.',
            'Trasig–hel: 3/12 · 9/11 = 27/132.',
            'Addera: 27/132 + 27/132 = 54/132 = 9/22.',
            '9/22 ≈ 0,409 ≈ 40,9 %.'
          ],
          svar: '9/22 ≈ 41 %'
        },
        {
          niva: 3,
          fraga: 'En låda innehåller 20 lampor. 2 av dem är defekta. En kontrollant tar ut 3 lampor slumpvis och testar dem. Hur stor är sannolikheten att hon hittar minst en defekt lampa? Är det en bra kontroll?',
          steg: [
            'Komplement: "minst en defekt" är motsatsen till "alla tre hela".',
            'Det finns 18 hela lampor. P(alla tre hela) = 18/20 · 17/19 · 16/18.',
            'Förkorta 18 mot 18: 17 · 16 / (20 · 19) = 272/380 = 68/95 ≈ 0,716.',
            'P(minst en defekt) = 1 − 68/95 = 27/95 ≈ 0,284 ≈ 28 %.',
            'Slutsats: i ungefär 7 fall av 10 missar kontrollen felet. Hon borde testa fler lampor.'
          ],
          svar: '27/95 ≈ 28 %. Ingen särskilt bra kontroll.'
        }
      ],
      huvudrakning: 'Kontrollfråga i varje steg: <span class="hl">Hur många finns kvar totalt?</span> och <span class="hl">Hur många av rätt sort finns kvar?</span> Vid utan återläggning blir nämnarna till exempel 12, 11, 10. Förkorta gärna innan du gångar.',
      vanligaFel: [
        'Att glömma att nämnaren minskar: 3/5 · 3/5 är fel när kulan inte läggs tillbaka. Rätt är 3/5 · 2/4.',
        'Att ändra nämnaren men glömma täljaren. Om du redan har dragit en röd finns det en röd mindre kvar.',
        'Att bara räkna en gren vid "exakt en". Den trasiga kan komma först eller sist.',
        'Att räkna alla fall för "minst en" en och en. Använd 1 − P(ingen) i stället.'
      ],
      utmaning: 'I en arbetsgrupp på en förskola finns 4 kvinnor och 2 män. Tre personer lottas ut att åka på kurs. Hur stor är sannolikheten att båda männen kommer med?' +
        '<details><summary>Visa svar</summary>Båda männen och en kvinna. Kvinnan kan lottas först, i mitten eller sist, så tre grenar. Till exempel M–M–K: 2/6 · 1/5 · 4/4 = 8/120. De andra grenarna (M–K–M och K–M–M) ger också 8/120. Totalt 3 · 8/120 = 24/120 = <b>1/5 = 20 %</b>.</details>'
    },

    /* ---------------------------------------------------------------- */
    spel: {
      rubrik: 'Spel och lotterier',
      kort: 'Fem kast utan sexa. Är det nu dags för en sexa?',
      enkelt: 'I spel och lotterier vinner arrangören nästan alltid i längden. Du kan räkna ut chansen att vinna och hur mycket du vinner eller förlorar i genomsnitt per spel. Kom ihåg: en tärning har inget minne. Tidigare kast påverkar inte nästa kast.',
      forklaring: '<p><b>Chansen att vinna</b> i ett lotteri: antal vinstlotter / antal lotter. Köper du fler lotter ökar chansen, men du betalar också mer.</p>' +
        '<p><b>Förväntad vinst per spel:</b> tänk dig att du spelar väldigt många gånger. Räkna först hur mycket du får tillbaka i genomsnitt per spel. Det kallas <b>förväntad utbetalning</b>. Dra sedan bort insatsen. Svaret är din förväntade vinst. Är den negativ förlorar du i genomsnitt.</p>' +
        '<ul><li>För ett lotteri: förväntad utbetalning = alla vinster i kronor / antalet lotter.</li>' +
        '<li>Ett spel är <b>rättvist</b> om du i genomsnitt varken vinner eller förlorar. Då är förväntad utbetalning lika stor som insatsen.</li>' +
        '<li>Nästan alla spel är orättvisa till din nackdel. Det är så arrangören tjänar pengar.</li></ul>' +
        '<p><b>Spelarens misstag:</b> många tror att "nu måste sexan snart komma" efter många kast utan sexa. Det är fel. Kasten är oberoende. P(sexa) är 1/6 i varje kast, oavsett vad som hände innan.</p>',
      formel: 'P(vinst) = antal vinstlotter / antal lotter<br>förväntad utbetalning per lott = summa av alla vinster / antal lotter<br>förväntad vinst per spel = förväntad utbetalning − insats<br>rättvist spel: förväntad vinst = 0 (förväntad utbetalning = insats)',
      begrepp: [
        { term: 'Insats', forklaring: 'Det du betalar för att spela, till exempel priset för en lott.' },
        { term: 'Förväntad utbetalning', forklaring: 'Hur mycket du i genomsnitt får tillbaka per spel om du spelar många gånger.' },
        { term: 'Förväntad vinst', forklaring: 'Förväntad utbetalning minus insatsen. Ett minustal betyder förlust i genomsnitt.' },
        { term: 'Rättvist spel', forklaring: 'Du vinner eller förlorar ingenting i genomsnitt. Förväntad utbetalning är lika stor som insatsen.' },
        { term: 'Spelarens misstag', forklaring: 'Tron att tidigare utfall påverkar nästa oberoende försök. Tärningen har inget minne.' }
      ],
      exempel: [
        {
          niva: 1,
          fraga: 'Ett idrottslag säljer 500 lotter. 20 av lotterna ger vinst. Du köper en lott. Hur stor är sannolikheten att du vinner?',
          steg: [
            'P(vinst) = antal vinstlotter / antal lotter.',
            '20/500 = 2/50 = 1/25.',
            '1/25 = 0,04 = 4 %.'
          ],
          svar: '1/25 = 4 %'
        },
        {
          niva: 2,
          fraga: 'Ett lotteri har 1 000 lotter som kostar 20 kr styck. Vinsterna är: 1 vinst på 5 000 kr, 10 vinster på 500 kr och 50 vinster på 50 kr. Hur mycket vinner eller förlorar du i genomsnitt per lott?',
          steg: [
            'Alla vinster: 5 000 + 10 · 500 + 50 · 50 = 5 000 + 5 000 + 2 500 = 12 500 kr.',
            'Förväntad utbetalning per lott: 12 500 / 1 000 = 12,50 kr.',
            'Förväntad vinst: 12,50 − 20 = −7,50 kr. Minustecknet betyder förlust.',
            'Kontroll: lotteriet får in 20 000 kr och betalar ut 12 500 kr. Det tjänar 7 500 kr, alltså 7,50 kr per lott.'
          ],
          svar: 'En förlust på 7,50 kr per lott i genomsnitt'
        },
        {
          niva: 3,
          fraga: 'På en marknad kostar det 10 kr att kasta en vanlig tärning. Får du en sexa får du 50 kr. (a) Hur mycket vinner eller förlorar du per spel i genomsnitt? (b) Vad borde vinsten vara för att spelet ska vara rättvist? (c) Lisa har kastat fem gånger utan sexa. Hon säger: "Nu är det min tur." Har hon rätt?',
          steg: [
            '(a) P(sexa) = 1/6. Förväntad utbetalning: 1/6 · 50 ≈ 8,33 kr. Förväntad vinst: 8,33 − 10 ≈ −1,67 kr per spel.',
            '(b) Rättvist: förväntad utbetalning = insats. 1/6 · vinst = 10 kr. Vinst = 6 · 10 = 60 kr.',
            '(c) Nej. Kasten är oberoende. P(sexa) är fortfarande 1/6 i nästa kast.',
            'Att hon har förlorat fem gånger gör inte tärningen "skyldig" henne en sexa. Det är spelarens misstag.'
          ],
          svar: '(a) ≈ −1,67 kr per spel (b) 60 kr (c) Nej, P(sexa) = 1/6 ändå'
        }
      ],
      huvudrakning: 'Snabbkoll av ett spel: <span class="hl">P(vinst) · vinst</span> jämfört med <span class="hl">insatsen</span>. P = 1/6 och vinst 50 kr ger ungefär 8 kr tillbaka. Insatsen är 10 kr, alltså förlorar du i längden. Om förväntad utbetalning är mindre än insatsen tjänar arrangören.',
      vanligaFel: [
        'Att tro att tidigare förluster ökar chansen att vinna nästa gång. Oberoende försök har inget minne.',
        'Att glömma att dra av insatsen. En förväntad utbetalning på 8,33 kr betyder en förlust på 1,67 kr om spelet kostar 10 kr.',
        'Att räkna med bara den största vinsten. Alla vinster ska med när du räknar förväntad utbetalning.',
        'Att tro att fler lotter gör spelet lönsamt. Chansen ökar, men den genomsnittliga förlusten per lott är densamma.'
      ],
      utmaning: 'I roulette finns 37 fält: 18 röda, 18 svarta och 1 grönt (nollan). Du satsar 100 kr på rött. Blir det rött får du tillbaka 200 kr. Annars förlorar du insatsen. Hur mycket förlorar du i genomsnitt per spel? Varför finns den gröna nollan?' +
        '<details><summary>Visa svar</summary>P(rött) = 18/37. Förväntad utbetalning: 18/37 · 200 ≈ 97,30 kr. Förväntad vinst: 97,30 − 100 ≈ −2,70 kr. Du förlorar alltså i genomsnitt <b>≈ 2,70 kr</b> per spel (2,7 % av insatsen). Utan den gröna nollan hade P(rött) varit 1/2 och spelet rättvist. Nollan gör att kasinot tjänar pengar i längden.</details>'
    },

    /* ---------------------------------------------------------------- */
    risk: {
      rubrik: 'Risk och säkerhet',
      kort: 'Är två brandvarnare mycket säkrare än en?',
      enkelt: 'Risk är sannolikheten att något går fel. Om allt måste fungera samtidigt (<b>serie</b>) gångar du sannolikheterna att de fungerar. Om det räcker att en fungerar (<b>parallellt</b>, reserv) räknar du 1 − P(alla går fel).',
      forklaring: '<p>Inom bygg, el, fordon och vård räknar man med risker. Man vill veta hur troligt det är att något fungerar, eller går sönder.</p>' +
        '<p><b>Serie: alla delar måste fungera.</b> En maskin med en motor och en styrenhet stannar om någon av dem går sönder. P(maskinen fungerar) = P(motor fungerar) · P(styrenhet fungerar). Ju fler delar i serie, desto större risk.</p>' +
        '<p><b>Parallellt: det räcker att en fungerar.</b> Två brandvarnare i samma rum, eller ett reservaggregat på ett sjukhus. Systemet går bara fel om <i>alla</i> går fel. P(minst en fungerar) = 1 − P(alla går fel). Reservsystem minskar risken mycket.</p>' +
        '<p><b>Modellens begränsningar:</b> vi räknar oftast som om delarna är oberoende. I verkligheten kan samma orsak slå ut allt, till exempel ett strömavbrott, en brand eller att ingen byter batterier. Då är risken större än beräkningen visar.</p>',
      formel: 'risk = P(fel) = 1 − P(fungerar)<br>serie (alla måste fungera): P = P<sub>1</sub> · P<sub>2</sub> · …<br>parallellt (minst en fungerar): P = 1 − P(fel<sub>1</sub>) · P(fel<sub>2</sub>) · …',
      begrepp: [
        { term: 'Risk', forklaring: 'Sannolikheten att något oönskat händer, till exempel ett fel eller en olycka.' },
        { term: 'Seriekoppling', forklaring: 'Alla delar måste fungera för att systemet ska fungera.' },
        { term: 'Parallellkoppling / reservsystem', forklaring: 'Det räcker att en del fungerar. De andra är reserv.' },
        { term: 'Felfrekvens', forklaring: 'Hur ofta något går fel, till exempel 2 fel per 1 000 enheter.' },
        { term: 'Kvalitetskontroll', forklaring: 'Att testa produkter för att hitta fel innan de används eller säljs.' }
      ],
      exempel: [
        {
          niva: 1,
          fraga: 'En brandvarnare fungerar när det brinner med sannolikheten 0,9. Hur stor är risken att den inte fungerar?',
          steg: [
            'Risken är komplementet till att den fungerar.',
            'P(fungerar inte) = 1 − 0,9 = 0,1.',
            '0,1 = 10 %.'
          ],
          svar: '0,1 = 10 %'
        },
        {
          niva: 2,
          fraga: 'En pump på en gård har en motor och en tryckvakt. Båda måste fungera. P(motor fungerar en säsong) = 0,95 och P(tryckvakt fungerar) = 0,98. Delarna är oberoende. Hur stor är sannolikheten att pumpen fungerar hela säsongen?',
          steg: [
            'Båda måste fungera, alltså serie. Gånga.',
            'P(pumpen fungerar) = 0,95 · 0,98 = 0,931.',
            '0,931 = 93,1 %. Risken för stopp är 1 − 0,931 = 0,069 ≈ 7 %.',
            'Rimligt: systemet är mindre säkert än varje del för sig.'
          ],
          svar: '0,931 ≈ 93 %'
        },
        {
          niva: 3,
          fraga: 'Varje brandvarnare fungerar med sannolikheten 0,9, oberoende av de andra. Hur många brandvarnare behövs i ett rum för att sannolikheten att minst en fungerar ska vara minst 0,999? Varför stämmer modellen kanske inte helt?',
          steg: [
            'P(en varnare fungerar inte) = 0,1. Minst en fungerar = 1 − P(alla fungerar inte).',
            '1 varnare: 1 − 0,1 = 0,9. För lite.',
            '2 varnare: 1 − 0,1 · 0,1 = 1 − 0,01 = 0,99. För lite.',
            '3 varnare: 1 − 0,1 · 0,1 · 0,1 = 1 − 0,001 = 0,999. Nu räcker det.',
            'Begränsning: varnarna är kanske inte oberoende. Om alla batterier är gamla eller om alla sitter fel kan alla svika samtidigt.'
          ],
          svar: '3 brandvarnare'
        }
      ],
      huvudrakning: '<span class="hl">Serie → gånga P(fungerar)</span>. <span class="hl">Reserv → 1 − gånga P(fel)</span>. Rimlighetskoll: med delar i serie blir systemet <b>sämre</b> än den sämsta delen. Med reserv blir systemet <b>bättre</b> än den bästa delen.',
      vanligaFel: [
        'Att gånga P(fungerar) för ett reservsystem. Då räknar du att båda fungerar, inte att minst en gör det.',
        'Att addera sannolikheter: 0,9 + 0,9 = 1,8. En sannolikhet kan aldrig vara större än 1.',
        'Att blanda ihop risk (P(fel)) och säkerhet (P(fungerar)). Läs noga vad frågan gäller.',
        'Att glömma att modellen bygger på oberoende. En gemensam orsak kan slå ut alla delar på en gång.'
      ],
      utmaning: 'En sjuksköterska dubbelkontrollerar alla läkemedelsdoser. Hon upptäcker ett fel med sannolikheten 0,95. Sedan kontrollerar en kollega också, och upptäcker ett fel med sannolikheten 0,90. Hur stor är sannolikheten att ett fel slinker igenom båda kontrollerna?' +
        '<details><summary>Visa svar</summary>Felet slinker igenom om båda missar. P(första missar) = 0,05 och P(andra missar) = 0,10. P(båda missar) = 0,05 · 0,10 = <b>0,005 = 0,5 %</b>. Med bara en kontroll hade risken varit 5 %. Dubbelkontrollen gör det tio gånger säkrare, om kontrollerna är oberoende. Om kollegan litar på den första och inte tittar noga stämmer inte det.</details>'
    },

    /* ---------------------------------------------------------------- */
    statistik: {
      rubrik: 'Statistik i samhälle och arbetsliv',
      kort: 'Glassförsäljning och drunkningsolyckor ökar samtidigt. Gör glass att man drunknar?',
      enkelt: 'Statistik bygger ofta på ett <b>urval</b>: man frågar några och drar slutsatser om alla. Då kan det bli fel. Granska alltid: Vem har man frågat? Hur många? Kan resultatet bero på slumpen? Och kom ihåg: att två saker hänger ihop betyder inte att den ena orsakar den andra.',
      forklaring: '<p><b>Urval:</b> man kan sällan fråga alla. Därför frågar man en del, ett <b>urval</b>. Ett bra urval är <b>slumpmässigt</b> och tillräckligt stort. Ett <b>snedvridet</b> urval ger fel bild, till exempel om ett gym frågar sina medlemmar hur mycket svenskar tränar.</p>' +
        '<p><b>Urvalsmetoder</b> är sätt att välja ut vilka som ska vara med:</p>' +
        '<ul><li><b>Obundet slumpmässigt urval:</b> man lottar bland alla. Alla har samma chans att komma med.</li>' +
        '<li><b>Systematiskt urval:</b> man tar till exempel var tionde person på en lista.</li>' +
        '<li><b>Stratifierat urval:</b> man delar in alla i grupper, till exempel åldersgrupper, och lottar i varje grupp.</li>' +
        '<li><b>Självselektion:</b> de som vill svarar själva, till exempel i en omröstning på nätet. Ger ofta ett snedvridet urval.</li>' +
        '<li><b>Bekvämlighetsurval:</b> man frågar de som är lätta att nå, till exempel kompisar. Ger ofta ett snedvridet urval.</li></ul>' +
        '<p><b>Felkällor</b> är saker som gör resultatet osäkert:</p>' +
        '<ul><li>För litet eller snedvridet urval.</li>' +
        '<li>Ledande frågor, till exempel "Håller du med om att priserna är för höga?"</li>' +
        '<li>Bortfall: många svarar inte, och de som svarar tycker kanske annorlunda.</li>' +
        '<li>Mätfel och felskrivningar.</li></ul>' +
        '<p><b>Korrelation och kausalitet:</b> <b>korrelation</b> betyder att två saker samvarierar, alltså ökar eller minskar samtidigt. <b>Kausalitet</b> betyder att den ena orsakar den andra. Glass och drunkning korrelerar, men det beror på en tredje sak: varmt väder. Korrelation är inte bevis för kausalitet.</p>' +
        '<p><b>Signifikans:</b> en skillnad är <b>signifikant</b> om den troligen inte beror på slumpen. Med små grupper kan stora skillnader uppstå av en slump. <b>Felmarginal:</b> i en opinionsmätning kan resultatet skilja sig från verkligheten med några procentenheter. 22 % ± 2 betyder att det verkliga värdet troligen ligger mellan 20 % och 24 %.</p>',
      formel: 'andel i urvalet = antal med egenskapen / antal i urvalet<br>felmarginal: värde ± felmarginal ger ett intervall<br>skillnad inom felmarginalen → kan bero på slumpen<br>korrelation ≠ kausalitet',
      begrepp: [
        { term: 'Population', forklaring: 'Hela gruppen man vill veta något om, till exempel alla elever i Sverige.' },
        { term: 'Urval', forklaring: 'Den del av populationen som man faktiskt frågar eller mäter.' },
        { term: 'Obundet slumpmässigt urval', forklaring: 'Man lottar bland alla i populationen. Alla har samma chans att komma med.' },
        { term: 'Systematiskt urval', forklaring: 'Man väljer med jämna mellanrum från en lista, till exempel var tionde person.' },
        { term: 'Stratifierat urval', forklaring: 'Man delar populationen i grupper (till exempel ålder eller ort) och lottar i varje grupp.' },
        { term: 'Självselektion', forklaring: 'De som själva vill svara är med. De tycker ofta annorlunda än andra.' },
        { term: 'Bekvämlighetsurval', forklaring: 'Man frågar de som är lättast att nå, till exempel vänner eller kunder i en butik.' },
        { term: 'Bortfall', forklaring: 'De i urvalet som inte svarar eller inte kan mätas.' },
        { term: 'Felmarginal', forklaring: 'Hur mycket resultatet troligen kan skilja sig från det verkliga värdet, till exempel ± 2 procentenheter.' },
        { term: 'Felkälla', forklaring: 'Något som kan göra resultatet fel, till exempel ett snedvridet urval eller ledande frågor.' },
        { term: 'Korrelation', forklaring: 'Två saker samvarierar. De ökar eller minskar samtidigt.' },
        { term: 'Kausalitet', forklaring: 'Orsakssamband. Den ena saken orsakar den andra.' },
        { term: 'Signifikant', forklaring: 'En skillnad som troligen inte beror på slumpen.' }
      ],
      exempel: [
        {
          niva: 1,
          fraga: 'Ett gym vill veta hur mycket svenskar tränar. De frågar 300 av sina egna medlemmar. 80 % svarar att de tränar minst tre gånger i veckan. Kan man dra slutsatsen att 80 % av alla svenskar tränar så mycket?',
          steg: [
            'Populationen är alla svenskar. Urvalet är gymmets medlemmar.',
            'Gymmedlemmar tränar troligen mer än andra. Urvalet är snedvridet.',
            'Slutsatsen gäller bara gymmets medlemmar, inte alla svenskar.'
          ],
          svar: 'Nej, urvalet är snedvridet.'
        },
        {
          niva: 2,
          fraga: 'I en opinionsmätning får ett parti 22 %. Felmarginalen är ± 2 procentenheter. I förra mätningen fick partiet 21 %. En tidning skriver: "Partiet ökar!" Är det en rimlig slutsats?',
          steg: [
            'Med felmarginalen ligger det verkliga värdet troligen mellan 22 − 2 = 20 % och 22 + 2 = 24 %.',
            'Förra mätningen, 21 %, ligger inom det intervallet.',
            'Ökningen på 1 procentenhet är mindre än felmarginalen. Den kan bero på slumpen.',
            'Rubriken är inte säker. Skillnaden är inte signifikant.'
          ],
          svar: 'Nej, skillnaden ryms inom felmarginalen.'
        },
        {
          niva: 3,
          fraga: 'En vårdavdelning testar en ny rutin för handtvätt. Under en månad får 2 av 50 patienter en infektion. Månaden innan, med gamla rutinen, fick 5 av 50 patienter en infektion. Chefen säger: "Den nya rutinen minskar infektioner med mer än hälften." Granska påståendet.',
          steg: [
            'Andelar: gammal rutin 5/50 = 0,10 = 10 %. Ny rutin 2/50 = 0,04 = 4 %.',
            'Minskning: (10 − 4) / 10 = 0,6 = 60 %. Räkningen stämmer.',
            'Men grupperna är små. Skillnaden är bara 3 patienter. Den kan mycket väl bero på slumpen. Den är troligen inte signifikant.',
            'Andra felkällor: olika månader kan ha olika patienter, säsong (till exempel influensa) eller personal. Det kan vara något annat än handtvätten som orsakar skillnaden.',
            'Bättre: testa under längre tid, med fler patienter, och jämför grupper samtidigt.'
          ],
          svar: 'Räkningen stämmer (10 % → 4 %), men underlaget är för litet för en säker slutsats.'
        }
      ],
      huvudrakning: 'Granska med tre frågor: <span class="hl">Vem har man frågat?</span> (urval) <span class="hl">Hur många?</span> (slump och felmarginal) <span class="hl">Finns det en annan förklaring?</span> (korrelation eller kausalitet). Om skillnaden är mindre än felmarginalen kan den bero på slumpen.',
      vanligaFel: [
        'Att tro att korrelation betyder orsak. Två saker kan öka samtidigt av en helt annan anledning.',
        'Att lita på ett stort urval som är snedvridet. 10 000 svar från fel grupp är sämre än 1 000 slumpmässigt valda.',
        'Att dra stora slutsatser av små skillnader. En ändring på 1 procentenhet med felmarginal ± 2 säger nästan ingenting.',
        'Att glömma bortfall. Om bara de mest nöjda kunderna svarar på en enkät blir resultatet för bra.'
      ],
      utmaning: 'En undersökning visar att elever som äter frukost har högre betyg. En skola bestämmer att alla elever måste äta frukost för att höja betygen. Är det säkert att det fungerar? Föreslå en annan förklaring.' +
        '<details><summary>Visa svar</summary><b>Nej, inte säkert.</b> Undersökningen visar en korrelation, inte kausalitet. En annan förklaring kan vara en tredje faktor: elever som äter frukost kanske sover mer, har lugnare morgnar eller får mer stöd hemma. Det kan vara det som ger högre betyg. För att visa kausalitet behöver man ett försök där elever slumpmässigt delas in i grupper.</details>'
    }
  };

  window.SANNOLIKHET_FORMELBLAD = [
    {
      rubrik: 'Grunden',
      rader: [
        'P(A) = antal gynnsamma utfall / antal möjliga utfall',
        '0 ≤ P(A) ≤ 1 &nbsp; (0 = omöjligt, 1 = säkert)',
        'bråk, decimal och procent: 1/4 = 0,25 = 25 %'
      ]
    },
    {
      rubrik: 'Komplement',
      rader: [
        'P(inte A) = 1 − P(A)',
        'P(minst en) = 1 − P(ingen)'
      ]
    },
    {
      rubrik: 'Relativ frekvens och förväntat antal',
      rader: [
        'relativ frekvens = antal gånger / antal försök',
        'förväntat antal = P(A) · antal försök',
        'fler försök → säkrare värde (stora talens lag)'
      ]
    },
    {
      rubrik: 'Flera steg',
      rader: [
        'antal utfall = a · b (· c …)',
        'två tärningar: 6 · 6 = 36 utfall',
        'träddiagram: <b>gånga</b> längs en gren, <b>addera</b> grenar som passar'
      ]
    },
    {
      rubrik: 'Oberoende och beroende',
      rader: [
        'oberoende (med återläggning): P(A och B) = P(A) · P(B)',
        'beroende (utan återläggning): nämnaren minskar med 1 för varje dragning',
        'exempel: 3 röda av 5, dra två: 3/5 · 2/4 = 3/10'
      ]
    },
    {
      rubrik: 'Spel',
      rader: [
        'P(vinst) = antal vinstlotter / antal lotter',
        'förväntad utbetalning = summa av alla vinster / antal lotter',
        'rättvist spel: förväntad utbetalning = insats',
        'tidigare utfall påverkar inte nästa oberoende försök'
      ]
    },
    {
      rubrik: 'Risk och säkerhet',
      rader: [
        'serie (alla måste fungera): P<sub>1</sub> · P<sub>2</sub> · …',
        'reserv (minst en fungerar): 1 − P(fel<sub>1</sub>) · P(fel<sub>2</sub>) · …'
      ]
    },
    {
      rubrik: 'Statistik',
      rader: [
        'urval: slumpmässigt och tillräckligt stort',
        'urvalsmetoder: obundet slumpmässigt, systematiskt, stratifierat – självselektion och bekvämlighetsurval ger ofta snedvridet urval',
        'felmarginal: 22 % ± 2 → mellan 20 % och 24 %',
        'korrelation ≠ kausalitet',
        'signifikant = troligen inte slumpen'
      ]
    }
  ];

  window.SANNOLIKHET_PROVTIPS = [
    '<b>Läs frågan två gånger.</b> Stryk under viktiga ord: "och", "eller", "inte", "minst", "högst", "exakt", "med" eller "utan återläggning".',
    '<b>Räkna möjliga utfall noga.</b> Lista dem eller rita en tabell om du är osäker. Två tärningar ger 36 utfall, inte 12.',
    '<b>Rita ett träddiagram.</b> Vid två eller tre steg ger trädet en tydlig bild. Skriv sannolikheten på varje gren.',
    '<b>Gånga eller addera?</b> "Och" längs en gren: gånga. Flera grenar som passar: addera.',
    '<b>Tänk på komplementet.</b> Vid "minst en" eller "inte" är 1 − P(motsatsen) ofta snabbast.',
    '<b>Med eller utan återläggning?</b> Utan återläggning minskar nämnaren med 1 för varje dragning, och ofta också täljaren.',
    '<b>Gör en rimlighetskontroll.</b> En sannolikhet ligger alltid mellan 0 och 1. "Båda händer" ska vara mindre troligt än att en av dem händer.',
    '<b>Visa din uträkning.</b> Skriv till exempel "P(röd och röd) = 3/5 · 2/4 = 3/10". Då kan du få poäng även om slutsvaret blir fel.',
    '<b>Svara i rätt form.</b> Bråk, decimaltal eller procent går bra om inget annat sägs. Avrunda först i slutet.',
    '<b>Granska statistik kritiskt.</b> Vem har man frågat? Hur många? Kan skillnaden bero på slumpen? Är det korrelation eller kausalitet?'
  ];
})();
