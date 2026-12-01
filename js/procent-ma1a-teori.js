/* Teori och förklaringar för övningssidan Procent, Matematik 1a.
   Definierar window.PROCENT_TEORI, window.PROCENT_FORMELBLAD och window.PROCENT_PROVTIPS. */
(function () {
  'use strict';

  window.PROCENT_TEORI = {

    /* ---------------------------------------------------------------- */
    begrepp: {
      rubrik: 'Procent, bråk och decimalform',
      kort: 'Vad betyder 35 %? Hur skriver man det som bråk och decimaltal?',
      enkelt: '<b>Procent</b> betyder <i>hundradel</i>. 1 % är en hundradel av något. Tänk dig 100 kr: 1 % är 1 kr och 35 % är 35 kr. Samma tal kan skrivas på tre sätt: 35 % = 35/100 = 0,35.',
      forklaring: '<p>Ordet procent kommer från latin och betyder <b>per hundra</b>. När du skriver 35 % menar du 35 av 100 delar. Det kan också skrivas som bråket 35/100 eller som decimaltalet 0,35.</p>' +
        '<p>Så här byter du form:</p>' +
        '<ul><li><b>Procent till decimalform:</b> dela med 100. Flytta kommat två steg åt vänster: 35 % = 0,35 och 4 % = 0,04.</li>' +
        '<li><b>Decimalform till procent:</b> gånga med 100. Flytta kommat två steg åt höger: 0,075 = 7,5 %.</li>' +
        '<li><b>Bråk till procent:</b> räkna ut bråket på räknaren och gånga med 100: 3/8 = 0,375 = 37,5 %.</li></ul>' +
        '<p>För mycket små andelar används <b>promille</b> (‰), som betyder tusendel, och <b>ppm</b>, som betyder miljondel. 1 % = 10 ‰ = 10 000 ppm.</p>',
      formel: '1 % = 1/100 = 0,01<br>1 ‰ = 1/1 000 = 0,001<br>1 ppm = 1/1 000 000 = 0,000 001<br>procent → decimalform: dela med 100<br>decimalform → procent: gånga med 100',
      begrepp: [
        { term: 'Procent (%)', forklaring: 'Hundradel. 1 % = 0,01.' },
        { term: 'Decimalform', forklaring: 'Talet skrivet med decimalkomma, till exempel 0,35. Det är den form du räknar med på räknaren.' },
        { term: 'Bråkform', forklaring: 'Talet skrivet som täljare delat med nämnare, till exempel 35/100 eller 7/20.' },
        { term: 'Promille (‰)', forklaring: 'Tusendel. 1 ‰ = 0,001. Används till exempel för alkohol i blodet.' },
        { term: 'ppm', forklaring: 'Miljondel (parts per million). 1 ppm = 0,000 001. Används för mycket små halter, till exempel gaser i luft.' }
      ],
      exempel: [
        {
          niva: 1,
          fraga: 'Skriv 35 % i decimalform och som bråk.',
          steg: [
            'Procent betyder hundradel: 35 % = 35/100.',
            'Dela med 100, flytta kommat två steg åt vänster: 35 % = 0,35.',
            'Förkorta bråket med 5: 35/100 = 7/20.'
          ],
          svar: '0,35 och 7/20'
        },
        {
          niva: 2,
          fraga: 'Skriv 3/8 i procent.',
          steg: [
            'Räkna ut bråket: 3 / 8 = 0,375.',
            'Gånga med 100 för att få procent: 0,375 · 100 = 37,5.',
            'Alltså är 3/8 = 37,5 %.'
          ],
          svar: '37,5 %'
        },
        {
          niva: 3,
          fraga: 'Halten koldioxid i luften är ungefär 420 ppm. Skriv halten i procent och i promille.',
          steg: [
            '1 ppm är en miljondel: 420 ppm = 420 / 1 000 000.',
            '420 / 1 000 000 = 0,000 42 i decimalform.',
            'Procent: 0,000 42 · 100 = 0,042 %.',
            'Promille: 0,000 42 · 1 000 = 0,42 ‰.'
          ],
          svar: '0,042 % = 0,42 ‰'
        }
      ],
      huvudrakning: 'Lär dig några vanliga par utantill: <span class="hl">50 % = 1/2</span>, <span class="hl">25 % = 1/4</span>, <span class="hl">75 % = 3/4</span>, <span class="hl">20 % = 1/5</span>, <span class="hl">10 % = 1/10</span> och 33 % ≈ 1/3. Då kan du ofta räkna i huvudet.',
      vanligaFel: [
        'Att skriva 4 % som 0,4. Rätt är <b>0,04</b>. Kontrollera: 0,4 är 40 %.',
        'Att glömma att flytta kommat <b>två</b> steg. 7,5 % blir 0,075, inte 0,75.',
        'Att blanda ihop promille och procent. 5 ‰ är bara 0,5 %.'
      ],
      utmaning: 'Vilket tal är störst: 0,4 &nbsp; 4 % &nbsp; 3/8 &nbsp; 45 ‰? Gör om alla till procent först.' +
        '<details><summary>Visa svar</summary>0,4 = 40 %, 4 % = 4 %, 3/8 = 37,5 % och 45 ‰ = 4,5 %. Störst är <b>0,4</b>.</details>'
    },

    /* ---------------------------------------------------------------- */
    delen: {
      rubrik: 'Beräkna delen',
      kort: 'Hur mycket är 15 % av 640 kr?',
      enkelt: 'Du vet hur mycket det är totalt och hur många procent du vill ha. Gör om procenten till decimalform. Gånga sedan med det hela. Exempel: 20 % av 350 kr är 0,20 · 350 = 70 kr.',
      forklaring: '<p>När du ska ta reda på hur mycket ett visst antal procent är, kallas svaret <b>delen</b>. Du vet <b>det hela</b> (allt, 100 %) och <b>andelen</b> (procentsatsen).</p>' +
        '<p>Gör så här:</p>' +
        '<ol><li>Skriv procentsatsen i decimalform. 15 % = 0,15.</li>' +
        '<li>Gånga med det hela. 0,15 · 640 = 96.</li>' +
        '<li>Skriv enheten. Svaret har samma enhet som det hela, här kronor.</li></ol>' +
        '<p>Ordet <b>av</b> betyder oftast <b>gånger</b>. "15 % av 640" betyder 0,15 · 640.</p>',
      formel: 'delen = andelen · det hela<br>(andelen i decimalform)',
      begrepp: [
        { term: 'Det hela', forklaring: 'Allt man utgår från. Det är alltid 100 %.' },
        { term: 'Delen', forklaring: 'En bit av det hela, till exempel antal kronor eller kilogram.' },
        { term: 'Andel', forklaring: 'Hur stor delen är jämfört med det hela, skrivet i procent, bråk eller decimalform.' },
        { term: 'Procentsats', forklaring: 'Andelen skriven i procent, till exempel 15 %.' }
      ],
      exempel: [
        {
          niva: 1,
          fraga: 'Hur mycket är 20 % av 350 kr?',
          steg: [
            'Skriv procenten i decimalform: 20 % = 0,20.',
            'Delen = andelen · det hela: 0,20 · 350 = 70.',
            'Svaret har samma enhet som det hela: 70 kr.'
          ],
          svar: '70 kr'
        },
        {
          niva: 2,
          fraga: 'Hur mycket är 15 % av 640 kr?',
          steg: [
            'Skriv procenten i decimalform: 15 % = 0,15.',
            'Gånga med det hela: 0,15 · 640 = 96.',
            'Kontroll i huvudet: 10 % = 64 och 5 % = 32. 64 + 32 = 96.'
          ],
          svar: '96 kr'
        },
        {
          niva: 3,
          fraga: 'En betongblandning väger 850 kg. Av den är 12,5 % cement. Hur många kg cement är det?',
          steg: [
            'Skriv procenten i decimalform: 12,5 % = 0,125.',
            'Gånga med det hela: 0,125 · 850 = 106,25.',
            'Överslag: 12,5 % = 1/8, och 850 / 8 ≈ 106. Rimligt.'
          ],
          svar: '106,25 kg (≈ 106 kg)'
        }
      ],
      huvudrakning: '<span class="hl">10 %</span>: flytta kommat ett steg åt vänster (10 % av 640 = 64). <span class="hl">5 %</span>: hälften av 10 % (32). <span class="hl">1 %</span>: flytta kommat två steg (6,4). <span class="hl">25 %</span>: dela med 4. <span class="hl">50 %</span>: dela med 2. Bygg ihop: 15 % = 10 % + 5 %.',
      vanligaFel: [
        'Att gånga med 15 i stället för 0,15. Då blir svaret 100 gånger för stort. Gör om till decimalform först.',
        'Att glömma enheten. Skriv alltid kr, kg, st eller vad det gäller.',
        'Att inte kontrollera rimligheten. Mindre än 100 % av något ska ge ett svar som är mindre än det hela.'
      ],
      utmaning: 'Är 30 % av 70 lika mycket som 70 % av 30? Förklara varför.' +
        '<details><summary>Visa svar</summary>Ja, båda blir 21. 0,30 · 70 = 21 och 0,70 · 30 = 21. Det beror på att ordningen inte spelar roll vid multiplikation: 30 · 70 / 100 = 70 · 30 / 100. Knep: 8 % av 50 är lätt om du tänker 50 % av 8 = 4.</details>'
    },

    /* ---------------------------------------------------------------- */
    andel: {
      rubrik: 'Beräkna andelen',
      kort: 'Hur många procent är 12 av 50?',
      enkelt: 'Du vet delen och det hela. Dela delen med det hela. Då får du ett decimaltal. Gånga med 100 så får du procent. Exempel: 12 av 50 är 12 / 50 = 0,24 = 24 %.',
      forklaring: '<p>Här vill du veta <b>hur stor del</b> något är av det hela. Svaret kallas <b>andelen</b> och skrivs ofta i procent.</p>' +
        '<p>Dela alltid <b>delen</b> med <b>det hela</b>. Fråga dig: "Hur många procent av <i>vad</i>?" Det som står efter "av" är det hela och ska stå under bråkstrecket.</p>' +
        '<p>Delen och det hela måste ha <b>samma enhet</b>. Om det ena är i minuter och det andra i timmar måste du först göra om.</p>',
      formel: 'andelen = delen / det hela<br>procent = andelen · 100',
      begrepp: [
        { term: 'Andel', forklaring: 'Delen jämförd med det hela. Ett tal utan enhet, till exempel 0,24 eller 24 %.' },
        { term: 'Täljare', forklaring: 'Talet ovanför bråkstrecket. Här är det delen.' },
        { term: 'Nämnare', forklaring: 'Talet under bråkstrecket. Här är det det hela.' }
      ],
      exempel: [
        {
          niva: 1,
          fraga: 'I en klass går 50 elever. 12 av dem cyklar till skolan. Hur många procent cyklar?',
          steg: [
            'Delen är 12 och det hela är 50.',
            'Andelen = delen / det hela: 12 / 50 = 0,24.',
            'Gör om till procent: 0,24 = 24 %.'
          ],
          svar: '24 %'
        },
        {
          niva: 2,
          fraga: 'Av 240 testade komponenter var 18 trasiga. Hur stor andel var trasiga?',
          steg: [
            'Delen är 18 och det hela är 240.',
            '18 / 240 = 0,075.',
            '0,075 = 7,5 %.',
            'Överslag: 10 % av 240 är 24, och 18 är lite mindre. Rimligt.'
          ],
          svar: '7,5 %'
        },
        {
          niva: 3,
          fraga: 'En arbetsdag är 8 timmar. Rasten är 45 minuter. Hur många procent av arbetsdagen är rast? Avrunda till en decimal.',
          steg: [
            'Samma enhet behövs. 8 timmar = 8 · 60 = 480 minuter.',
            'Andelen = 45 / 480 = 0,093 75.',
            '0,093 75 = 9,375 %.',
            'Avrunda till en decimal: 9,4 %.'
          ],
          svar: '≈ 9,4 %'
        }
      ],
      huvudrakning: 'Förläng bråket så att nämnaren blir 100: <span class="hl">12/50 = 24/100 = 24 %</span>. Det fungerar bra när det hela är 20, 25 eller 50. Med 200 eller 1 000: dela ner. 30/200 = 15/100 = 15 %.',
      vanligaFel: [
        'Att dela åt fel håll, till exempel 50 / 12. Andelen av något är nästan alltid mindre än 1 (100 %) om delen är mindre än det hela.',
        'Att blanda enheter, som minuter och timmar. Gör om till samma enhet först.',
        'Att glömma att gånga med 100. Svaret 0,24 är inte "0,24 %" utan 24 %.'
      ],
      utmaning: 'Lag A vann 18 av 24 matcher. Lag B vann 22 av 30 matcher. Lag B vann fler matcher. Vilket lag var bäst räknat i andel?' +
        '<details><summary>Visa svar</summary>Lag A: 18 / 24 = 0,75 = 75 %. Lag B: 22 / 30 ≈ 0,733 = 73,3 %. <b>Lag A</b> har högst andel vinster, fast laget vann färre matcher. Därför jämför man med procent.</details>'
    },

    /* ---------------------------------------------------------------- */
    helheten: {
      rubrik: 'Beräkna det hela',
      kort: '30 % av eleverna är 54 elever. Hur många elever finns det?',
      enkelt: 'Du vet hur mycket en del är, men inte hur mycket allt är. Börja med att ta reda på vad 1 % eller 10 % är. Sedan kan du räkna upp till 100 %. Om 10 % är 45 kr, så är 100 % tio gånger så mycket: 450 kr.',
      forklaring: '<p>Ibland vet du delen och procentsatsen, men inte <b>det hela</b>. Då räknar du baklänges.</p>' +
        '<p>Delen = andelen · det hela. Om du vill få fram det hela delar du i stället: <b>det hela = delen / andelen</b>.</p>' +
        '<p>Ett annat sätt är att gå via 1 %. Om 30 % är 54, så är 1 % = 54 / 30 = 1,8. Då är 100 % = 1,8 · 100 = 180. Båda sätten ger samma svar.</p>',
      formel: 'det hela = delen / andelen<br>(andelen i decimalform)',
      begrepp: [
        { term: 'Det hela', forklaring: 'Allt, 100 %. Här är det det okända talet.' },
        { term: 'Bruttolön', forklaring: 'Lönen före skatt.' },
        { term: 'Nettolön', forklaring: 'Lönen efter skatt, det du får ut på kontot.' }
      ],
      exempel: [
        {
          niva: 1,
          fraga: '10 % av ett belopp är 45 kr. Hur stort är hela beloppet?',
          steg: [
            '10 % = 45 kr.',
            '100 % är tio gånger så mycket: 10 · 45 = 450.',
            'Kontroll: 10 % av 450 kr är 45 kr.'
          ],
          svar: '450 kr'
        },
        {
          niva: 2,
          fraga: '30 % av eleverna på en skola åker buss. Det är 54 elever. Hur många elever går på skolan?',
          steg: [
            'Delen är 54 och andelen är 30 % = 0,30.',
            'Det hela = delen / andelen: 54 / 0,30 = 180.',
            'Kontroll: 0,30 · 180 = 54.'
          ],
          svar: '180 elever'
        },
        {
          niva: 3,
          fraga: 'Sara betalar 32 % i skatt. Efter skatt får hon 17 680 kr. Vad är hennes bruttolön?',
          steg: [
            'Hon betalar 32 %, så hon får behålla 100 % − 32 % = 68 %.',
            '17 680 kr är alltså 68 % av bruttolönen.',
            'Det hela = 17 680 / 0,68 = 26 000.',
            'Kontroll: 0,68 · 26 000 = 17 680.'
          ],
          svar: '26 000 kr'
        }
      ],
      huvudrakning: 'Gå via en enkel procentsats: om <span class="hl">25 % är 60</span>, så är 100 % = 4 · 60 = 240. Om <span class="hl">20 % är 35</span>, så är 100 % = 5 · 35 = 175. Kontrollera alltid: det hela ska vara <b>större</b> än delen när procenten är under 100.',
      vanligaFel: [
        'Att gånga i stället för att dela: 0,30 · 54 = 16,2. Det är orimligt, för det hela måste vara större än 54.',
        'Att dela med fel procent. Om 32 % dras bort är det som är kvar 68 %, inte 32 %.',
        'Att räkna "32 % av 17 680" och lägga till. Skatten räknas på bruttolönen, inte på nettolönen.'
      ],
      utmaning: '40 % av ett tal är 36. Vad är 25 % av samma tal?' +
        '<details><summary>Visa svar</summary>Det hela = 36 / 0,40 = 90. Sedan 25 % av 90 = 90 / 4 = <b>22,5</b>.</details>'
    },

    /* ---------------------------------------------------------------- */
    forandring: {
      rubrik: 'Procentuell förändring',
      kort: 'Priset steg från 64 kr till 72 kr. Hur många procent är det?',
      enkelt: 'Rabatt betyder att priset blir lägre. Prishöjning betyder att priset blir högre. För att veta hur många procent något ändrats: räkna ut hur mycket det ändrats och dela med det gamla värdet.',
      forklaring: '<p><b>Ökning eller minskning med en viss procent:</b> räkna först ut hur många kronor ändringen är. Lägg sedan till eller dra ifrån. En jacka för 800 kr med 25 % rabatt: rabatten är 0,25 · 800 = 200 kr, så nya priset blir 600 kr.</p>' +
        '<p><b>Hur många procent ändrades det?</b> Räkna ut förändringen i kronor (nytt − gammalt). Dela med det <b>gamla</b> värdet, alltså värdet innan förändringen. Det gamla värdet är det hela.</p>' +
        '<p>Viktigt: samma ändring i kronor kan bli olika många procent beroende på vad du jämför med.</p>',
      formel: 'förändring = nytt värde − gammalt värde<br>procentuell förändring = förändring / gammalt värde',
      begrepp: [
        { term: 'Rabatt', forklaring: 'Avdrag på priset. Priset blir lägre.' },
        { term: 'Ökning', forklaring: 'Värdet blir större. Förändringen är positiv.' },
        { term: 'Minskning', forklaring: 'Värdet blir mindre. Förändringen är negativ.' },
        { term: 'Ursprungligt värde', forklaring: 'Värdet före förändringen. Det är det hela, 100 %.' }
      ],
      exempel: [
        {
          niva: 1,
          fraga: 'En jacka kostar 800 kr. Den säljs med 25 % rabatt. Vad blir det nya priset?',
          steg: [
            'Rabatten: 0,25 · 800 = 200 kr.',
            'Nytt pris: 800 − 200 = 600.',
            'Kontroll: 25 % = en fjärdedel, och 800 / 4 = 200.'
          ],
          svar: '600 kr'
        },
        {
          niva: 2,
          fraga: 'Priset på en lunch höjs från 64 kr till 72 kr. Hur många procent höjs priset?',
          steg: [
            'Förändringen: 72 − 64 = 8 kr.',
            'Dela med det gamla priset: 8 / 64 = 0,125.',
            '0,125 = 12,5 %.'
          ],
          svar: '12,5 %'
        },
        {
          niva: 3,
          fraga: 'Priset sänks tillbaka från 72 kr till 64 kr. Hur många procent sänks priset? Varför blir det inte 12,5 %?',
          steg: [
            'Förändringen: 64 − 72 = −8 kr.',
            'Nu är det gamla priset 72 kr: 8 / 72 ≈ 0,111.',
            '0,111 ≈ 11,1 %.',
            'Samma 8 kr jämförs med ett större tal (72 i stället för 64). Därför blir procenten mindre.'
          ],
          svar: '≈ 11,1 % sänkning'
        }
      ],
      huvudrakning: 'Rimlighetskoll: Gör ett överslag med enkla bråk. Från 64 till 72 är en ökning med 8, och 8 / 64 = 1/8 = 12,5 %. Kom ihåg: <span class="hl">1/2 = 50 %, 1/4 = 25 %, 1/5 = 20 %, 1/8 = 12,5 %, 1/10 = 10 %</span>.',
      vanligaFel: [
        'Att dela med det nya värdet. Dela alltid med värdet <b>före</b> förändringen.',
        'Att svara med förändringen i kronor när frågan gäller procent, eller tvärtom.',
        'Att tro att +12,5 % och sedan −12,5 % tar dig tillbaka till start. Det gör det inte.'
      ],
      utmaning: 'Ett pris höjs med 25 %. Hur många procent måste det sänkas för att bli som innan?' +
        '<details><summary>Visa svar</summary>Tänk 100 kr → 125 kr. Sänkningen ska vara 25 kr, men nu räknat på 125 kr: 25 / 125 = 0,20 = <b>20 %</b>.</details>'
    },

    /* ---------------------------------------------------------------- */
    faktor: {
      rubrik: 'Förändringsfaktor',
      kort: 'Varför betyder "gånger 1,06" en ökning med 6 %?',
      enkelt: 'Förändringsfaktorn är ett tal du gångar med för att få det nya värdet direkt. Utgå från 100 % = 1. Ökar något med 6 % blir det 106 % = 1,06. Minskar något med 6 % blir det 94 % = 0,94.',
      forklaring: '<p>I stället för att räkna ut ändringen och sedan lägga till eller dra ifrån, kan du göra allt i ett steg. Du gångar med <b>förändringsfaktorn</b>.</p>' +
        '<ul><li><b>Ökning</b> med p %: faktorn är 1 + p/100. Ökning med 4 % → 1,04. Faktorn är större än 1.</li>' +
        '<li><b>Minskning</b> med p %: faktorn är 1 − p/100. Minskning med 15 % → 0,85. Faktorn är mindre än 1.</li></ul>' +
        '<p>Du kan också läsa av en faktor: 1,23 betyder +23 %, och 0,7 betyder −30 %. Om du vet det nya värdet och vill ha det gamla <b>delar</b> du med faktorn.</p>',
      formel: 'nytt värde = förändringsfaktor · gammalt värde<br>ökning p %: faktor = 1 + p/100<br>minskning p %: faktor = 1 − p/100<br>gammalt värde = nytt värde / förändringsfaktor',
      begrepp: [
        { term: 'Förändringsfaktor', forklaring: 'Talet du gångar med för att få det nya värdet. Nytt värde delat med gammalt värde.' },
        { term: 'Ordinarie pris', forklaring: 'Det vanliga priset, före rabatt.' },
        { term: 'Räkna baklänges', forklaring: 'Gå från det nya värdet tillbaka till det gamla genom att dela med faktorn.' }
      ],
      exempel: [
        {
          niva: 1,
          fraga: 'Amirs månadslön är 24 000 kr. Den höjs med 4 %. Vad blir hans nya lön?',
          steg: [
            'Ökning med 4 % ger faktorn 1 + 0,04 = 1,04.',
            'Nytt värde = 1,04 · 24 000 = 24 960.',
            'Kontroll: 1 % av 24 000 är 240, och 4 · 240 = 960.'
          ],
          svar: '24 960 kr'
        },
        {
          niva: 2,
          fraga: 'Priset på en vara multipliceras med 0,85. Vad har hänt med priset? Vad blir det nya priset om varan kostade 1 260 kr?',
          steg: [
            'Faktorn 0,85 är mindre än 1, alltså en minskning.',
            '1 − 0,85 = 0,15, alltså en minskning med 15 %.',
            'Nytt pris: 0,85 · 1 260 = 1 071.'
          ],
          svar: 'Priset sänks med 15 %, till 1 071 kr'
        },
        {
          niva: 3,
          fraga: 'Efter 20 % rabatt kostar en borrmaskin 1 196 kr. Vad var det ordinarie priset?',
          steg: [
            'Minskning med 20 % ger faktorn 0,80.',
            'Nytt pris = 0,80 · ordinarie pris, så ordinarie pris = 1 196 / 0,80.',
            '1 196 / 0,80 = 1 495.',
            'Kontroll: 0,80 · 1 495 = 1 196.'
          ],
          svar: '1 495 kr'
        }
      ],
      huvudrakning: 'Kolla faktorn innan du räknar: <span class="hl">ökning → större än 1</span>, <span class="hl">minskning → mindre än 1</span>. Om priset ska sänkas och ditt svar blir större än det gamla priset har du räknat fel. Räknar du baklänges efter rabatt ska svaret bli större än det du startade med.',
      vanligaFel: [
        'Att skriva faktorn 1,4 för en ökning med 4 %. Rätt är <b>1,04</b>. (1,4 betyder +40 %.)',
        'Att räkna baklänges genom att lägga på 20 % igen: 1,20 · 1 196 = 1 435,20. Det blir fel. Dela med 0,80 i stället.',
        'Att skriva faktorn 0,15 för en minskning med 15 %. Då räknar du ut rabatten, inte det nya priset. Rätt faktor är 0,85.'
      ],
      utmaning: 'Vilken förändringsfaktor har en ökning med 150 %? Vad händer med en minskning med 100 %?' +
        '<details><summary>Visa svar</summary>Ökning med 150 %: 1 + 1,50 = <b>2,5</b>. Värdet blir två och en halv gånger så stort. Minskning med 100 %: 1 − 1 = <b>0</b>. Då finns inget kvar, så en minskning kan aldrig vara mer än 100 %.</details>'
    },

    /* ---------------------------------------------------------------- */
    upprepad: {
      rubrik: 'Upprepade förändringar',
      kort: 'Ränta på ränta: vad blir 10 000 kr värt efter 5 år med 3 % ränta?',
      enkelt: 'När något ändras flera gånger i rad gångar du med förändringsfaktorn en gång för varje ändring. Samma ändring varje år? Använd en potens: 1,03<sup>5</sup> betyder 1,03 · 1,03 · 1,03 · 1,03 · 1,03.',
      forklaring: '<p>Vid upprepade förändringar räknas varje ny procent på det <b>nya</b> värdet, inte på startvärdet. Därför kan du inte bara lägga ihop procenten.</p>' +
        '<p>Gånga med en förändringsfaktor för varje förändring. Om faktorn är samma varje gång skriver du det som en potens: <b>nytt värde = a · x<sup>n</sup></b>. Här är a startvärdet, x förändringsfaktorn och n antalet gånger (till exempel år).</p>' +
        '<ul><li><b>Ränta på ränta:</b> räntan läggs till pengarna varje år, och nästa år får du ränta även på räntan.</li>' +
        '<li><b>Värdeminskning:</b> en bil eller maskin tappar en viss procent av sitt värde varje år.</li>' +
        '<li><b>+20 % och sedan −20 %</b> ger inte 0 %: 1,20 · 0,80 = 0,96. Det är en minskning med 4 %.</li></ul>',
      formel: 'flera förändringar: nytt värde = startvärde · x<sub>1</sub> · x<sub>2</sub> · x<sub>3</sub> …<br>samma förändring n gånger: y = a · x<sup>n</sup><br>a = startvärde, x = förändringsfaktor, n = antal gånger',
      begrepp: [
        { term: 'Ränta på ränta', forklaring: 'Räntan läggs till kapitalet, så nästa års ränta beräknas på ett större belopp.' },
        { term: 'Värdeminskning', forklaring: 'Något tappar i värde, ofta en viss procent per år.' },
        { term: 'Potens', forklaring: 'Upprepad multiplikation. x<sup>n</sup> betyder x gånger sig självt n gånger. n kallas exponent.' },
        { term: 'Kapital', forklaring: 'Pengar som finns på ett konto eller lånas ut.' }
      ],
      exempel: [
        {
          niva: 1,
          fraga: 'En vara kostar 100 kr. Priset höjs med 20 % och sänks sedan med 20 %. Vad kostar varan nu?',
          steg: [
            'Höjning: 1,20 · 100 = 120 kr.',
            'Sänkning räknas på 120 kr: 0,80 · 120 = 96.',
            'Total faktor: 1,20 · 0,80 = 0,96, alltså 4 % lägre än från början.'
          ],
          svar: '96 kr'
        },
        {
          niva: 2,
          fraga: 'Du sätter in 10 000 kr på ett konto med 3 % ränta per år. Hur mycket finns på kontot efter 5 år?',
          steg: [
            'Förändringsfaktor: 1,03. Antal år: n = 5.',
            'y = a · x<sup>n</sup> = 10 000 · 1,03<sup>5</sup>.',
            '1,03<sup>5</sup> ≈ 1,159 27.',
            '10 000 · 1,159 27 ≈ 11 592,74.'
          ],
          svar: '≈ 11 593 kr'
        },
        {
          niva: 3,
          fraga: 'En bil kostar 250 000 kr. Den minskar i värde med 15 % per år. Efter hur många hela år är bilen värd mindre än 100 000 kr?',
          steg: [
            'Förändringsfaktor: 1 − 0,15 = 0,85.',
            'Värdet efter n år: 250 000 · 0,85<sup>n</sup>.',
            'Prova n = 5: 250 000 · 0,85<sup>5</sup> ≈ 110 926 kr. Inte under än.',
            'Prova n = 6: 250 000 · 0,85<sup>6</sup> ≈ 94 287 kr. Nu är det under 100 000.'
          ],
          svar: 'Efter 6 år'
        }
      ],
      huvudrakning: 'Rimlighetskoll: Ränta på ränta ger alltid <b>lite mer</b> än enkel ränta. 3 % i 5 år är mer än 5 · 3 % = 15 %, men inte mycket mer (cirka 15,9 %). Vid värdeminskning minskar värdet <b>långsammare och långsammare</b> i kronor, men det blir aldrig 0.',
      vanligaFel: [
        'Att lägga ihop procenten: 5 år med 3 % blir inte bara 15 %. Använd 1,03<sup>5</sup>.',
        'Att skriva 10 000 · 1,03 · 5. Rätt är 10 000 · 1,03<sup>5</sup>. Exponenten ska bara gälla faktorn.',
        'Att tro att +20 % och sedan −20 % tar ut varandra. Totalt blir det −4 %.'
      ],
      utmaning: 'Hur många hela år tar det att fördubbla pengar på ett konto med 7 % ränta per år?' +
        '<details><summary>Visa svar</summary>Du söker n så att 1,07<sup>n</sup> ≥ 2. 1,07<sup>10</sup> ≈ 1,97 (inte riktigt) och 1,07<sup>11</sup> ≈ 2,10. Svar: <b>11 år</b>. Tumregel: 72 / räntan i procent ger ungefär antal år. 72 / 7 ≈ 10.</details>'
    },

    /* ---------------------------------------------------------------- */
    procentenheter: {
      rubrik: 'Procentenheter',
      kort: 'Räntan gick från 3 % till 5 %. Är det 2 % eller 67 %?',
      enkelt: 'När något som redan är i procent ändras, kan man säga det på två sätt. <b>Procentenheter</b> är skillnaden mellan talen: från 3 % till 5 % är 2 procentenheter. <b>Procent</b> jämför med det gamla talet: 2 av 3 är cirka 67 %.',
      forklaring: '<p>Räntor, arbetslöshet och stöd för politiska partier anges ofta i procent. När de ändras måste du skilja på två saker:</p>' +
        '<ul><li><b>Procentenheter:</b> du räknar bara skillnaden. 5 % − 3 % = 2 procentenheter.</li>' +
        '<li><b>Procent:</b> du jämför förändringen med det gamla värdet. 2 / 3 ≈ 0,67 = 67 %.</li></ul>' +
        '<p>Båda svaren är rätt, men de svarar på olika frågor. Läs noga om frågan säger procent eller procentenheter.</p>',
      formel: 'förändring i procentenheter = ny procentsats − gammal procentsats<br>förändring i procent = (förändring i procentenheter) / gammal procentsats',
      begrepp: [
        { term: 'Procentenhet', forklaring: 'Skillnaden mellan två procentsatser. Från 3 % till 5 % är 2 procentenheter.' },
        { term: 'Procentuell förändring', forklaring: 'Förändringen jämförd med det gamla värdet, i procent.' },
        { term: 'Räntesats', forklaring: 'Räntan angiven i procent per år.' }
      ],
      exempel: [
        {
          niva: 1,
          fraga: 'Räntan på ett lån höjs från 3 % till 5 %. Hur många procentenheter har räntan höjts?',
          steg: [
            'Procentenheter är skillnaden mellan talen.',
            '5 − 3 = 2.'
          ],
          svar: '2 procentenheter'
        },
        {
          niva: 2,
          fraga: 'Räntan höjs från 3 % till 5 %. Hur många procent har räntan höjts?',
          steg: [
            'Förändringen är 2 procentenheter.',
            'Jämför med den gamla räntan: 2 / 3 ≈ 0,667.',
            '0,667 ≈ 67 %.'
          ],
          svar: '≈ 67 %'
        },
        {
          niva: 3,
          fraga: 'Ett parti hade 8,0 % av rösterna. I nästa val fick det 6,5 %. Beskriv förändringen både i procentenheter och i procent.',
          steg: [
            'Procentenheter: 6,5 − 8,0 = −1,5.',
            'Procent: 1,5 / 8,0 = 0,187 5.',
            '0,187 5 = 18,75 % ≈ 19 %.',
            'Partiet har minskat med 1,5 procentenheter, vilket är cirka 19 % av sina väljare.'
          ],
          svar: '−1,5 procentenheter, en minskning med ≈ 19 %'
        }
      ],
      huvudrakning: 'Snabbkoll: Står frågan om <b>procentenheter</b>? Räkna bara minus. Står det <b>procent</b>? Dela skillnaden med det gamla talet. Ett litet tal som ändras lite kan ge en stor procentuell förändring.',
      vanligaFel: [
        'Att svara "räntan steg med 2 %" när den gick från 3 % till 5 %. Det rätta är 2 <b>procentenheter</b>, eller cirka 67 %.',
        'Att dela med det nya värdet i stället för det gamla.',
        'Att tro att procentenheter och procent alltid ger samma tal. Det gör de bara om det gamla värdet är 100 %.'
      ],
      utmaning: 'Arbetslösheten ökar från 4 % till 6 %. En tidning skriver "ökade med 2 procentenheter". En annan skriver "ökade med 50 %". Vem har rätt?' +
        '<details><summary>Visa svar</summary><b>Båda.</b> 6 − 4 = 2 procentenheter. 2 / 4 = 0,5 = 50 %. Den andra rubriken låter mer dramatisk, men är också sann.</details>'
    },

    /* ---------------------------------------------------------------- */
    vardag: {
      rubrik: 'Procent i vardagen',
      kort: 'Moms, lön, skatt, lån och jämförpris.',
      enkelt: 'Procent finns överallt: i priser, på lönebeskedet och på banken. <b>Moms</b> är en skatt som läggs på priset. Du gångar med 1,25 för att lägga på 25 % moms. Du delar med 1,25 för att ta bort den igen.',
      forklaring: '<p><b>Moms</b> (mervärdesskatt) är en skatt på det mesta vi köper. I Sverige finns tre nivåer: <b>25 %</b> på de flesta varor och tjänster, <b>12 %</b> till exempel på hotell och restaurang, och <b>6 %</b> till exempel på böcker, tidningar och resor med buss och tåg. Lägg på moms: gånga med 1,25 (eller 1,12 eller 1,06). Räkna bort moms: dela med samma faktor. Obs! Momsen är inte 25 % av priset med moms.</p>' +
        '<p><b>Lön och skatt:</b> Bruttolön är lönen före skatt. Skatten dras med en viss procent, ofta runt 30 %. Det som blir kvar är nettolönen. <b>Semesterersättning</b> är minst 12 % av det du tjänat, för den som inte har betald semester, till exempel vid timanställning.</p>' +
        '<p><b>Lån och ränta:</b> Ränta är det du betalar för att låna pengar, angiven i procent per år. <b>Jämförpris</b> är priset per kilo, liter eller styck, så att du kan jämföra olika förpackningar. <b>Index</b>, till exempel KPI (konsumentprisindex), visar hur priser förändras jämfört med ett basår. Om KPI går från 320 till 336 har priserna i genomsnitt ökat med 16 / 320 = 5 %.</p>',
      formel: 'pris med moms = pris utan moms · 1,25 (1,12 eller 1,06)<br>pris utan moms = pris med moms / 1,25<br>nettolön = bruttolön · (1 − skattesats)<br>jämförpris = pris / mängd<br>förändringsfaktor för priserna = nytt index / gammalt index',
      begrepp: [
        { term: 'Moms', forklaring: 'Mervärdesskatt. En skatt som läggs på priset: 25 %, 12 % eller 6 %.' },
        { term: 'Bruttolön / nettolön', forklaring: 'Bruttolön är lön före skatt. Nettolön är lön efter skatt.' },
        { term: 'Semesterersättning', forklaring: 'Pengar i stället för betald semester. Minst 12 % av lönen.' },
        { term: 'Jämförpris', forklaring: 'Pris per kilo, liter eller styck. Gör det lätt att jämföra.' },
        { term: 'KPI', forklaring: 'Konsumentprisindex. Ett tal som visar hur priserna förändras över tid.' }
      ],
      exempel: [
        {
          niva: 1,
          fraga: 'En hörlur kostar 480 kr utan moms. Momsen är 25 %. Vad kostar den med moms?',
          steg: [
            'Lägg på 25 %: förändringsfaktorn är 1,25.',
            '1,25 · 480 = 600.',
            'Momsen är 600 − 480 = 120 kr.'
          ],
          svar: '600 kr'
        },
        {
          niva: 2,
          fraga: 'Elin har timlön 165 kr och jobbar 120 timmar en månad. Hon betalar 31 % i skatt. Vad får hon ut efter skatt?',
          steg: [
            'Bruttolön: 165 · 120 = 19 800 kr.',
            'Skatt: 0,31 · 19 800 = 6 138 kr.',
            'Nettolön: 19 800 − 6 138 = 13 662.',
            'Eller direkt: 0,69 · 19 800 = 13 662.'
          ],
          svar: '13 662 kr'
        },
        {
          niva: 3,
          fraga: 'En hotellnatt kostar 1 344 kr inklusive 12 % moms. Hur mycket är momsen? Hur många procent av priset är momsen?',
          steg: [
            'Räkna bort momsen: 1 344 / 1,12 = 1 200 kr utan moms.',
            'Momsen: 1 344 − 1 200 = 144 kr.',
            'Andel av priset med moms: 144 / 1 344 ≈ 0,107.',
            '0,107 ≈ 10,7 %. Alltså inte 12 % av slutpriset.'
          ],
          svar: 'Momsen är 144 kr, ≈ 10,7 % av priset'
        }
      ],
      huvudrakning: 'Bra att kunna: momsen på 25 % är <span class="hl">20 % (en femtedel) av priset med moms</span>. En vara för 500 kr med moms har 100 kr i moms. Överslag för jämförpris: 54,90 kr för 450 g är ungefär 55 kr för lite mindre än ett halvt kilo. Ett kilo kostar alltså lite mer än 2 · 55 = 110 kr (exakt: 54,90 / 0,45 = 122 kr/kg).',
      vanligaFel: [
        'Att räkna bort moms genom att ta 25 % av priset med moms. 25 % av 750 kr är 187,50 kr, men momsen är bara 150 kr. Dela med 1,25 i stället.',
        'Att blanda ihop brutto och netto. Skatten räknas på bruttolönen.',
        'Att jämföra paketpriser i stället för jämförpris. Ett större paket är inte alltid billigare per kilo.',
        'Att glömma att räntan anges per år. Med 6 % årsränta blir räntan för ett halvår bara ungefär 3 %.'
      ],
      utmaning: 'En tröja kostar 89 kr. Butik A har "köp 3, betala för 2". Butik B har 30 % rabatt. Du vill köpa 3 tröjor. Var är det billigast, och hur stor rabatt i procent är "3 för 2"?' +
        '<details><summary>Visa svar</summary>Butik A: 2 · 89 = 178 kr för 3 st, cirka 59,33 kr/st. Butik B: 0,70 · 89 = 62,30 kr/st, alltså 186,90 kr för 3 st. <b>Butik A</b> är billigast. "3 för 2" betyder att du får 1 av 3 gratis: 1/3 ≈ 33 % rabatt. Men bara om du verkligen vill ha 3 tröjor!</details>'
    }
  };

  window.PROCENT_FORMELBLAD = [
    {
      rubrik: 'Omvandla',
      rader: [
        '1 % = 1/100 = 0,01',
        '1 ‰ = 1/1 000 = 0,001 &nbsp; 1 ppm = 0,000 001',
        'procent → decimalform: dela med 100 (35 % = 0,35)',
        'decimalform → procent: gånga med 100 (0,075 = 7,5 %)'
      ]
    },
    {
      rubrik: 'Delen, andelen och det hela',
      rader: [
        '<b>delen</b> = andelen · det hela',
        '<b>andelen</b> = delen / det hela',
        '<b>det hela</b> = delen / andelen'
      ]
    },
    {
      rubrik: 'Förändring',
      rader: [
        'förändring = nytt värde − gammalt värde',
        'procentuell förändring = förändring / <b>gammalt</b> värde'
      ]
    },
    {
      rubrik: 'Förändringsfaktor',
      rader: [
        'nytt värde = förändringsfaktor · gammalt värde',
        'ökning p %: 1 + p/100 (+6 % → 1,06)',
        'minskning p %: 1 − p/100 (−15 % → 0,85)',
        'gammalt värde = nytt värde / förändringsfaktor'
      ]
    },
    {
      rubrik: 'Upprepad förändring',
      rader: [
        'y = a · x<sup>n</sup>',
        'a = startvärde, x = förändringsfaktor, n = antal gånger',
        'olika förändringar: gånga faktorerna, t.ex. 1,20 · 0,80 = 0,96'
      ]
    },
    {
      rubrik: 'Procentenheter',
      rader: [
        'procentenheter = ny procentsats − gammal procentsats',
        'procent = skillnaden / gammal procentsats',
        '3 % → 5 %: +2 procentenheter, vilket är ≈ +67 %'
      ]
    },
    {
      rubrik: 'Moms',
      rader: [
        '25 %, 12 % och 6 %',
        'lägga på: pris utan moms · 1,25',
        'räkna bort: pris med moms / 1,25',
        'momsen på 25 % = 20 % av priset med moms'
      ]
    }
  ];

  window.PROCENT_PROVTIPS = [
    '<b>Läs frågan två gånger.</b> Ska du räkna ut delen, andelen, det hela eller en förändring? Stryk under det som efterfrågas.',
    '<b>Hitta det hela.</b> Fråga dig: procent <i>av vad</i>? Det hela är värdet före en förändring och ska stå under bråkstrecket.',
    '<b>Gör ett överslag först.</b> Räkna ungefär i huvudet med jämna tal, till exempel 10 % eller 25 %. Då ser du direkt om räknarens svar är rimligt.',
    '<b>Gör en rimlighetskontroll.</b> En rabatt ska ge ett lägre pris. En förändringsfaktor för en ökning ska vara större än 1. Det hela ska vara större än delen.',
    '<b>Visa din uträkning.</b> Skriv vad du räknar ut, till exempel "Rabatt: 0,25 · 800 = 200 kr". Då kan du få poäng även om slutsvaret blir fel.',
    '<b>Skriv enhet i svaret.</b> kr, kg, st, % eller procentenheter. Ett svar utan enhet är inte färdigt.',
    '<b>Avrunda först i slutet.</b> Räkna med alla decimaler och avrunda sist. Avrunda rimligt, till exempel kronor till hela kronor eller procent till en decimal.',
    '<b>Se upp för vanliga fällor:</b> 4 % är 0,04 (inte 0,4). +20 % och sedan −20 % blir inte 0 %. Moms räknas bort genom att dela med 1,25.',
    '<b>Procent eller procentenheter?</b> Läs noga vilket frågan gäller när något som redan är i procent ändras.',
    '<b>Kontrollera ditt svar baklänges.</b> Har du fått ordinarie pris 1 495 kr? Testa: 0,80 · 1 495 = 1 196. Stämmer det med uppgiften?'
  ];
})();
