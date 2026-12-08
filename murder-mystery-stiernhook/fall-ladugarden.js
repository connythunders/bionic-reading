// Mysteriet på Stiernhöök – fall 3: Nattjouren (ladugården, östra området)
//
// TIDSLINJE (facit för författaren, natten 8–9 december 2026)
// 16:10  Jonas kastar ut Wallgren ur djurhuset efter incidenten med skäggagaman Bertil.
// 19:10  Riksväg 70 stängs av snöstormen. Wallgren och Tomas blir kvar i Rättvik.
// 19:30  Möte i Teknikhusets café om hagmarken: Wallgren, Tomas, Ingrid, Sanna.
// 21:20  Ingrid: ”Det här ska du få ångra, Wallgren!” Mötet slutar 21:30.
// 21:40  Ingrid gör en kvällsrunda i ladugården, tappar pannlampan vid galleritrappan. Hem 22:00.
// 21:55  Sanna rycker upp Wallgrens mätkäppar i skogshagen.
// 22:05  Sanna startar skrittmaskinen med kolikhästen Kaxe (stopp 23:20).
// 22:15  Wallgren går till gästrummet ovanför ladugårdens kontor.
// 22:30  Tomas sätter sig i domartornet i körhuset med laptop. Går in via huvudentrén.
// 23:00  Eleven Alva lägger sig i jourrummet.
// 23:21  Tomas sparar budgetfilen för sista gången före mordet.
// 23:22  Jonas loggar in på traktorsimulatorn i maskinhallen (i stället för att vara i djurhuset).
// 23:24  Wallgren sms:ar Tomas: ultimatum. Tomas går ut via huvudentrén (torr sand, ingen bevattning än).
// 23:30  Bevattningen i körhuset startar (4 varv × 6 min + 3 × 1 min paus = klar 23:57).
//        Terrarielarmet i djurhuset går – okvitterat till 00:25. Ingrid startar videosamtal med dottern.
// 23:35  Sixten börjar assisterad kalvning med kon Stjärna i kvigstallet.
// 23:38  Personaldörr norr i ladugården öppnas med bricka 07 (Tomas).
// 23:40  Sanna ringer veterinären från Kaxes box (till 23:52).
// 23:47  Tomas knuffar Wallgren på besöksgalleriet; han faller i trappan. Majros sparkar av kopparna. Alva vaknar av dunsen.
// 23:49  Personaldörr norr öppnas inifrån. Tomas tar Wallgrens mobil och mapp.
// 23:50  Elias i växthuset ser en figur i lång rock gå från ladugården mot fårhuset.
// 23:52  Kalven Snöstorm föds. Veterinärsamtalet slutar.
// 23:53  Sixten mms:ar Ingrid en bild på kalven. 23:54 svarar Ingrid.
// 23:52–23:56  Tomas gömmer mobil och mapp i fårhusets djupströbädd.
// 23:57  Bevattningen klar – sanden blank och blöt.
// 23:58  Jonas ser från maskinhallen en figur gå från fårhuset till ryttargången. Tomas korsar manegen: spår med stjärnklack.
// 00:00  Alvas väckarklocka. 00:04 hittar hon Wallgren. 00:05 jourlarm. 00:07 Sixten ringer 112 och Vera.
// 00:14  Tomas laptop aktiv igen. Kängorna står på elementet.
// 00:15  Sanna hämtar täcke via ryttargången, ser spåren och Tomas i strumplästen i domartornet.
// 00:21  Jonas loggar ut från simulatorn. 00:25 kvitterar han larmet.
// 00:35  Vera ringer spelarna.

window.MM_CASE = {
  id: "ladugarden",
  title: "Nattjouren",
  tagline: "Strax efter midnatt ligger en markexploatör död i ladugården – och mjölkningsroboten minns allt.",
  difficulty: "Medel",
  accent: "#4fc3a1",
  icon: "🐄",
  setting: { date: "Natten mot onsdag 9 december 2026", time: "Kl. 00.35", weather: "Snöstorm, −14 °C, riksväg 70 stängd" },

  briefing: [
    "Mobilen surrar på nattduksbordet i Plogen. ”Det här är kriminalinspektör Vera Siljegren, Falupolisen. Jag behöver er hjälp – nu.”",
    "Snöstormen har stängt riksväg 70 och Vera sitter fast i Falun. Strax efter midnatt hittades markexploatören Henrik Wallgren död vid galleritrappan i skolans ladugård på östra området. Ingen polisbil kommer fram före gryningen.",
    "”Ni är naturbrukselever, ni känner gården bättre än någon kollega jag har”, säger Vera. ”Jag leder härifrån. Ni är mina ögon och öron på plats. Rör inget i onödan, skriv upp allt och prata med alla som var vakna i natt.”",
    "Fem vuxna var på gården när det hände. Alla hade en anledning att ogilla Wallgren. Er uppgift: hitta vem som gjorde det, varför – och tre bevis som håller i rätten.",
    "Dra på pannlampan och overallen. Snön knarrar, korna råmar och mjölkningsroboten surrar som om ingenting hänt. Börja i ladugården."
  ],

  victim: {
    name: "Henrik Wallgren",
    role: "VD för Siljansporten Exploatering AB, ville köpa skolans skogshage",
    age: 56,
    found: "Vid foten av trappan från besöksgalleriet i ladugården, kl. 00.04, av eleven Alva Nordin som hade nattpraktik på jouren.",
    cause: "Fall i den branta galleritrappan, slag mot huvudet i betonggolvet. Vera misstänker en knuff."
  },

  startLocation: "ladugarden",

  locations: {
    ladugarden: {
      intro: "Värmen och lukten av ensilage slår emot er. 75 kor rör sig långsamt i lösdriften och mjölkningsroboten surrar och klickar i hörnet. Vid entrén sitter en mässingsskylt: ”Ladugården invigd 8 december 2009.” I personalrummet står en halväten jubileumstårta – i går var det precis 17 år sedan.",
      spots: [
        {
          id: "s_trappan", label: "Galleritrappan", icon: "🪜",
          text: "Trappan från besöksgalleriet är brant och har gallersteg. Wallgren ligger vid foten, täckt med en filt som Sixten lagt över honom. Hans rockficka är tom – ingen mobil, ingen plånbok med visitkort. En meter bort ligger en avslagen pannlampa med märkpennetext: ”INGRID”.",
          clue: { id: "c_offret", title: "Wallgren hittad vid trappan", text: "Död vid foten av galleritrappan. Mobilen saknas. Ingrids pannlampa ligger en meter bort.", type: "fysiskt", time: "00:04", timeText: "Alva hittar Wallgren vid galleritrappan." }
        },
        {
          id: "s_losdrift", label: "Lösdriften", icon: "🐄",
          text: "En stor, självsäker ko med ett krokigt horn stirrar på er. Halsbandet säger 112 och namnskylten MAJROS. När ni går mot roboten kliver hon före er och knuffar undan en yngre ko med huvudet. Ett laminerat papper på grinden: ”Majros = flockens drottning. Går ALLTID först till roboten. Ingen vågar tränga sig.”",
          clue: { id: "c_majros", title: "Majros, flockens drottning", text: "Kon Majros har nummer 112 och är flockens drottning – alltid först till roboten.", type: "fysiskt" }
        },
        {
          id: "s_robot", label: "Robotterminalen", icon: "🤖",
          text: "Robotens dator står i ett litet glasrum vid mjölkningsboxen. Skärmen ber om en personalkod. På skärmkanten sitter en gul lapp med Ingrids handstil: ”Koden = drottningens nummer + året vi flyttade in.”",
          requires: ["c_majros"],
          lockedText: "Lappen pratar om ”drottningen”. Vem är drottning i lösdriften? Titta närmare på korna först.",
          puzzle: {
            prompt: "Ange personalkoden till robotterminalen (bara siffror).",
            answers: ["1122009", "112 2009", "112-2009"],
            hint: "Drottningens nummer står på hennes halsband. Året står på skylten vid entrén.",
            solvedText: "Skärmen blinkar grönt. Nattens logg rullar fram: 23:31 Ko 087 Rosa – mjölkad OK. 23:38 Personaldörr norr – öppnad med bricka 07. 23:41 Ko 112 Majros – mjölkning påbörjad. 23:47 Ko 112 Majros – AVBRUTEN, kon sparkade av kopparna (stress). 23:49 Personaldörr norr – öppnad inifrån. 00:05 Jourlarm aktiverat."
          },
          clue: { id: "c_dorrlogg", title: "Robotens logg", text: "23:38 öppnas personaldörren med bricka 07. 23:47 blir Majros skrämd och sparkar av kopparna. 23:49 öppnas dörren inifrån.", type: "digitalt", time: "23:38", timeText: "Någon med bricka 07 går in genom personaldörr norr." }
        },
        {
          id: "s_galleri", label: "Besöksgalleriet", icon: "👞",
          text: "Uppe på galleriet har smältsnö bildat små pölar på golvet. I två av dem syns tydliga avtryck av släta kängor – inte gummistövlar. Mitt i hälen sitter en liten stjärna. Sixten och Alva har båda grova stallstövlar.",
          clue: { id: "c_stjarnspar", title: "Stjärnklack på galleriet", text: "Avtryck av släta kängor med en stjärna i hälen i smältvattnet på galleriet. Inte stallstövlar.", type: "fysiskt" }
        },
        {
          id: "s_gastrum", label: "Gästrummet ovanför kontoret", icon: "🛏️",
          text: "Wallgren fick låna övernattningsrummet när 70:an stängdes. Sängen är orörd. På skrivbordet ligger en dyr anteckningsbok. Sista sidan: ”T.B. – 400’ betalt i sept. Levererar inte. Ultimatum i kväll. Annars kvittona till styrelsen + kommunen 08.00.”",
          clue: { id: "c_anteckning", title: "Wallgrens anteckning", text: "”T.B. – 400’ betalt i sept. Levererar inte. Ultimatum i kväll. Annars kvittona till styrelsen + kommunen 08.00.”", type: "dokument" }
        },
        {
          id: "s_jourrum", label: "Jourrummet", icon: "😴",
          text: "Alva Nordin, åk 2, sitter insvept i en filt med en kopp O’boy. ”Jag la mig vid elva. Jag vaknade av en duns och robotens larmpip – mobilen visade 23:47. Jag trodde det var Majros som sparkade mot grinden, så jag somnade om. Klockan tolv ringde väckarklockan för kalvningskollen. Fyra minuter senare hittade jag honom.” Hon sväljer. ”Jag sprang direkt till Sixten i kvigstallet.”",
          clue: { id: "c_alva", title: "Alva hörde en duns", text: "Alva vaknade av en duns och robotens larmpip kl. 23:47. Hittade Wallgren 00:04 och sprang till Sixten i kvigstallet.", type: "vittne", time: "23:47", timeText: "En duns i ladugården. Majros blir skrämd vid roboten." }
        }
      ]
    },

    korhuset: {
      intro: "Körhuset är enormt och tyst: en manege på 66 × 40 meter under svaga nattlampor, läktare för 300 personer och högst upp domartornet med sina mörka fönster. Det luktar blöt sand och häst. Vid ryttargången hänger en skylt: ”Underlaget vattnas nattetid. Beträd ej manegen under bevattning.”",
      spots: [
        {
          id: "s_manege", label: "Manegen", icon: "👣",
          text: "Sanden är blank, blöt och helt slät – förutom en rad djupa fotspår rakt över manegen, från ryttargången till läktartrappan. Släta sulor, stjärna i hälen. Längs kanten går ett annat spår, ridstövlar, till förrådet under läktaren och tillbaka. Spåren är skarpa: de måste ha gjorts efter att sanden vattnats.",
          clue: { id: "c_fotspar", title: "Spår över blöt manege", text: "Kängspår med stjärnklack rakt över den nyvattnade manegen, från ryttargången till läktartrappan. Gjorda efter bevattningen.", type: "fysiskt" }
        },
        {
          id: "s_bevattning", label: "Bevattningsstyrningen", icon: "💦",
          text: "En grå låda vid ryttargången styr bevattningsrampen som kör fram och tillbaka över manegen med blinkande gula lampor och en tjutande varningssignal. Displayen visar nattens program: START 23:30 · 4 varv · 6 min per varv · 1 min paus mellan varven.",
          puzzle: {
            prompt: "Vilket klockslag var sanden färdigvattnad i natt? (HH:MM)",
            answers: ["23:57", "23.57", "2357", "kl 23:57", "kl. 23.57"],
            hint: "Fyra varv à sex minuter, men bara tre pauser – det kommer ingen paus efter sista varvet.",
            solvedText: "4 × 6 = 24 minuter körning plus 3 minuters paus = 27 minuter. Bevattningen var klar 23:57. Alla skarpa spår i sanden är gjorda efter det."
          },
          clue: { id: "c_vattning", title: "Bevattningen klar 23:57", text: "Rampen körde 23:30–23:57 med blinkande gula lampor och varningssignal. Ingen kan ha missat den från domartornet.", type: "digitalt", time: "23:57", timeText: "Bevattningen i körhuset är klar. Sanden blank och blöt." }
        },
        {
          id: "s_domartorn", label: "Domartornet – skrivbordet", icon: "💻",
          text: "Uppe i domartornet är det varmt. Tomas Branders laptop står öppen med kalkylarket ”Budget 2027 RSJAB”. Filhistoriken visar: senast sparad 23:21. Nästa ändring: 00:14. Däremellan – ingenting, inte ett enda knapptryck på 53 minuter. På en krok vid dörren hänger en tom nyckelring.",
          clue: { id: "c_laptop", title: "Laptopen stod still", text: "Tomas budgetfil sparades 23:21, nästa aktivitet 00:14. Inget hände på datorn under 53 minuter. Brickkroken är tom.", type: "digitalt", time: "23:21", timeText: "Tomas laptop i domartornet används för sista gången före mordet." }
        },
        {
          id: "s_element", label: "Domartornet – elementet", icon: "🥾",
          text: "På elementet under fönstret står ett par dyra, släta vinterkängor på tork. I sulorna sitter blöt, grå sand med fibrer – precis som manegens underlag. I sulmönstret sitter också några gula halmstrån. I hälen: en liten stjärna.",
          requires: ["c_fotspar"],
          lockedText: "Domartornet är stort. Vet ni vilka skor ni letar efter? Titta på manegen först.",
          clue: { id: "c_kangor", title: "Tomas kängor på elementet", text: "Tomas kängor har stjärna i hälen, blöt fibersand och halmstrån i sulan.", type: "fysiskt" }
        }
      ]
    },

    farhuset: {
      intro: "Fårhuset är varmt och fullt av ljudet av idisslande käkar. Gotlandsfåren står tätt på den djupa halmbädden, grå och lockiga som moln. En tacka med ovanligt nyfiken blick – skylten säger DORIS – följer varje steg ni tar.",
      spots: [
        {
          id: "s_djupstro", label: "Djupströbädden", icon: "🐑",
          text: "Doris står och krafsar ihärdigt med framklöven i ett hörn av djupströbädden och bräker irriterat. Ni gräver försiktigt där hon krafsat. En halv decimeter ner ligger en mobil i ett skinnfodral med initialerna H.W. Låsskärmen visar ett skickat sms, kl. 23:24, till ”Tomas B”: ”Kom till ladugården NU. Antingen fixar du styrelsen i morgon eller så mejlar jag kvittona kl. 08.”",
          requires: ["c_elias"],
          lockedText: "Det finns hundra ställen att gömma något i halmen. Vet någon vart nattens besökare gick?",
          clue: { id: "c_mobil", title: "Wallgrens mobil i halmen", text: "Wallgrens mobil gömd i djupströbädden. Sms 23:24 till Tomas B: ”Kom till ladugården NU … annars mejlar jag kvittona kl. 08.”", type: "digitalt", time: "23:24", timeText: "Wallgren sms:ar Tomas ett ultimatum." }
        },
        {
          id: "s_doris", label: "Hörnet vid lamningsboxarna", icon: "📄",
          text: "Doris har tröttnat på mobilen och tuggar nu på något annat: en blöt plastmapp. Ni lirkar loss den ur munnen på henne (hon bräker förolämpat). Inuti: en faktura från ”TB Agrokonsult” till Siljansporten Exploatering AB. ”Förstudie hagmark, 400 000 kr. Betald 14 september.”",
          clue: { id: "c_faktura", title: "Faktura från TB Agrokonsult", text: "Faktura: TB Agrokonsult → Siljansporten Exploatering AB, ”Förstudie hagmark”, 400 000 kr, betald 14 september. Gömd i fårhuset.", type: "dokument" }
        }
      ]
    },

    stallet: {
      intro: "I stallet frustar hästarna i sina boxar och i grisstallet bredvid hörs suggorna grymta i sömnen. Utanför står skrittmaskinen stilla, med snö på armarna. Längre bort skymtar travbanan, vit och orörd.",
      spots: [
        {
          id: "s_skritt", label: "Skrittmaskinen", icon: "🐎",
          text: "Skrittmaskinens display sparar körningar: ”Start 22:05 – manuellt stopp 23:20. Program: lugn skritt, 1 häst.” En grimma med namnbrickan KAXE hänger på armen.",
          clue: { id: "c_skrittlogg", title: "Skrittmaskinens logg", text: "Skrittmaskinen gick 22:05–23:20 med hästen Kaxe. Sedan stoppad manuellt.", type: "digitalt", time: "22:05", timeText: "Sanna startar skrittmaskinen med kolikhästen Kaxe." }
        },
        {
          id: "s_kaxe", label: "Kaxes box", icon: "📋",
          text: "Kaxe, en brun valack med vit bläs, står och dåsar. Han verkar må bättre. På whiteboarden utanför boxen har Sanna skrivit: ”Kolik? Vet. Lindqvist tel 23:40–23:52, lyssnade på tarmljud via mobilen. Ny koll 06.00.” Under står veterinärens nummer.",
          clue: { id: "c_vetsamtal", title: "Samtal med veterinären", text: "Sanna pratade med veterinären 23:40–23:52 från Kaxes box. Veterinären lyssnade på hästens tarmljud via mobilen.", type: "dokument", time: "23:40", timeText: "Sanna ringer veterinären från Kaxes box (till 23:52)." }
        }
      ]
    },

    hagen: {
      intro: "Skogshagen mellan riksväg 70 och Dalhallavägen ligger tyst under snön. Granarna böjer sig av tyngden och hästhagarnas staket sticker bara upp till hälften. Långt borta skymtar strålkastarna från en plogbil som gett upp.",
      spots: [
        {
          id: "s_kappar", label: "Högen vid grinden", icon: "📍",
          text: "Vid hagens grind ligger en hög orange mätkäppar, uppryckta och slängda i snön. Några har etiketten ”Siljansporten – tomt 3”. Bredvid ligger en ensam ridhandske i läder, storlek S, med initialerna S.E.",
          clue: { id: "c_kappar", title: "Uppryckta mätkäppar", text: "Wallgrens mätkäppar har ryckts upp och slängts vid hagens grind. En ridhandske märkt S.E. ligger bredvid.", type: "fysiskt" }
        },
        {
          id: "s_skylt", label: "Wallgrens skylt", icon: "🪧",
          text: "En nyuppsatt skylt, halvt igensnöad: ”Här planerar Siljansporten Exploatering AB hotell och servicestation – Glassen-porten.” Kommunen har gjort en detaljplan för området, men skolans hagmark var inte såld. Någon har ritat en arg ko med tusch på skylten.",
          clue: { id: "c_glassen", title: "Glassen-porten", text: "Wallgren ville bygga hotell och servicestation på skolans hagmark. Marken var inte såld – han behövde styrelsens ja.", type: "fysiskt" }
        }
      ]
    },

    djurhuset: {
      intro: "I djurhuset lyser terrarierna som små akvarier av värme mitt i natten. Syrsorna i foderdjursrummet spelar som en hel orkester, en papegoja i voljären säger ”hej hej” om och om igen, och skäggagaman Bertil glor på er med en uttråkad blick.",
      spots: [
        {
          id: "s_terrarier", label: "Värmepanelen", icon: "🌡️",
          text: "Värmesystemet för terrarierna har haft problem i kylan. Panelen har en larmlogg: ”23:30 LÅG TEMP rum 2 – larm skickat till jour (Jonas L). Kvitterat: 00:25.” Larmet stod och pep i nästan en timme utan att någon tryckte bort det.",
          clue: { id: "c_templarm", title: "Okvitterat larm", text: "Terrarielarmet gick 23:30 men kvitterades först 00:25. Jonas var inte i djurhuset.", type: "digitalt", time: "23:30", timeText: "Temperaturlarmet i djurhuset går – ingen kvitterar." }
        },
        {
          id: "s_bertil", label: "Bertils terrarium", icon: "🦎",
          text: "På terrariets glas sitter en lapp från eleverna i djurvård: ”Bertil mår bra efter dagens incident. Lock lagat.” I klassens loggbok står: ”16.10 – besökare (exploatören) lutade sig på locket, Bertil nästan ute. Jonas skrek: Ut härifrån innan jag gör foder av dig! Besökaren skrattade och sa att djurhuset ändå skulle bli parkering.”",
          clue: { id: "c_bertil", title: "Bråket om Bertil", text: "16.10 kastade Jonas ut Wallgren ur djurhuset: ”Ut härifrån innan jag gör foder av dig!”", type: "vittne", time: "16:10", timeText: "Jonas kastar ut Wallgren ur djurhuset." }
        }
      ]
    },

    maskinhallen: {
      intro: "Maskinhallen är kall och luktar diesel och gummi. Traktorerna står i rad som sovande jättar. I hörnet glöder skärmarna på skolans körsimulatorer, och någonstans bland verktygen spelar en ensam, förrymd syrsa.",
      spots: [
        {
          id: "s_simulator", label: "Traktorsimulatorn", icon: "🚜",
          text: "Simulatorns stol är fortfarande varm. Skärmen visar topplistan: ”Plöjning, nivå 7 – NYTT REKORD!” Inloggningsloggen: ”JONAS_L inloggad 23:22, utloggad 00:21.” På sätet ligger en djurhusjacka. Det är därifrån syrsan spelar – den sitter i bröstfickan.",
          clue: { id: "c_simlogg", title: "Simulatorns logg", text: "JONAS_L var inloggad på traktorsimulatorn 23:22–00:21. Hans jacka och en syrsa på sätet.", type: "digitalt", time: "23:22", timeText: "Jonas loggar in på traktorsimulatorn i maskinhallen." }
        }
      ]
    },

    teknikhuset: {
      intro: "Teknikhusets café är mörkt, men lysrören blinkar igång när ni kliver in. Stolarna står kvar i en ring efter kvällens möte. Det luktar kallt kaffe och på en tallrik ligger tre överblivna kanelbullar.",
      spots: [
        {
          id: "s_cafe", label: "Mötesbordet", icon: "☕",
          text: "På blädderblocket står ”Hagmarken – Glassen-porten. 14 milj.?” Någon har ringat in siffran och skrivit ”NEJ!!” bredvid. Caféets kvällspersonal har lämnat en lapp till Vera: ”Mötet höll på 19.30–21.30. Det blev hetsigt. Ingrid Malm slog i bordet 21.20 och sa: Det här ska du få ångra, Wallgren! Tomas försökte lugna alla.”",
          clue: { id: "c_motet", title: "Hetsigt möte i caféet", text: "Mötet om hagmarken 19.30–21.30. Ingrid sa 21.20: ”Det här ska du få ångra, Wallgren!” Tomas försökte lugna.", type: "vittne", time: "21:20", timeText: "Ingrid: ”Det här ska du få ångra, Wallgren!” Mötet slutar 21.30." }
        },
        {
          id: "s_kontor", label: "RSJAB:s kontor", icon: "🗂️",
          text: "I Rättviks skoljordbruks lilla kontor hittar ni styrelseprotokollet från 4 december: ”Styrelsen säger nej till försäljning av hagmarken. Ekonom T. Brander reserverade sig.” I en pärm med leverantörer finns ett utdrag: ”TB Agrokonsult – enskild firma. Innehavare: Tomas Brander.”",
          requires: ["c_anteckning"],
          lockedText: "Pärmarna är många. Ni behöver veta vad ni letar efter – vem är ”T.B.”?",
          clue: { id: "c_protokoll", title: "Styrelsen sa nej – Tomas äger TB Agrokonsult", text: "4 december sa styrelsen nej till försäljningen; Tomas reserverade sig. TB Agrokonsult är Tomas Branders egen firma.", type: "dokument" }
        }
      ]
    },

    vaxthusen: {
      intro: "I växthus 2 är det 22 grader varmt medan snön yr utanför glaset. Det luktar jord och tomatblad. Mellan raderna sitter Elias Wiklund, åk 3, med pannlampa och en planta full av knallröda chilifrukter.",
      spots: [
        {
          id: "s_elias", label: "Elias chiliplantor", icon: "🌶️",
          text: "”Det är mitt projektarbete, chilin heter Rättviks Rök”, säger Elias. ”Fläkten larmar ibland, så jag har lov att kolla.” Han pekar ut genom glaset. ”Typ tio i tolv kom någon ut genom ladugårdens norra dörr. Lång rock, ingen overall, ingen pannlampa – bara mobillampan. Gick snabbt mot fårhuset och halkade nästan. Ingen från gården går klädd så. Och lampan i domartornet har lyst hela kvällen.”",
          clue: { id: "c_elias", title: "Figur i lång rock", text: "Elias såg 23:50 någon i lång rock, utan overall och pannlampa, gå från ladugården mot fårhuset. Lampan i domartornet lyste hela kvällen.", type: "vittne", time: "23:50", timeText: "En figur i lång rock går från ladugården mot fårhuset." }
        }
      ]
    }
  },

  suspects: [
    {
      id: "p_tomas", name: "Tomas Brander", role: "Ekonom på RSJAB (Rättviks skoljordbruk)", age: 47, emoji: "🧮",
      bio: "Prydlig, snabbpratande och alltid med en laptop under armen. Ser gården som ett kalkylark och är stolt över det.",
      alibi: "Satt och jobbade med budgeten i domartornet i körhuset från 22.30 tills Sixten ringde strax efter midnatt.",
      questions: [
        { id: "q1", q: "Var var du i natt?", a: "I domartornet. Det är varmt, det finns wifi och 70:an var ju stängd, så jag kunde inte åka hem till Leksand. Jag satt med budget 2027 från halv elva. Fråga Sanna – hon såg mig där." },
        { id: "q2", q: "Vad tyckte du om Wallgrens affär?", a: "Ärligt? Fjorton miljoner för en granskog. Det hade räddat gårdens ekonomi i tio år. Men styrelsen är sentimental. Kor och känslor går före siffror här." },
        { id: "q3", q: "Märkte du något särskilt i körhuset – ljud eller ljus?", a: "Nej. Mörkt och tyst hela kvällen. Bara jag och kalkylarket. Ganska rogivande faktiskt." },
        { id: "q4", q: "Vem har bricka 07?", requires: ["c_bricka07"], a: "Min? Den … hänger på kroken i domartornet. Hängde, alltså. Vem som helst kan ha tagit den medan jag var på toaletten. Ni kan inte bevisa att det var jag som höll i den." },
        { id: "q5", q: "Wallgren sms:ade dig 23:24. Vad svarade du?", requires: ["c_mobil"], a: "Okej. Han sms:ade. Han var en sådan som hotade när han inte fick som han ville. Jag svarade inte. Jag satt kvar. Jag … satt kvar." },
        { id: "q6", q: "Hur kom stjärnspåren över den blöta manegen?", requires: ["c_fotspar", "c_vattning"], a: "Det där … det kan vara vems spår som helst. Jag har inte gått på manegen. Jag gick in genom huvudentrén. Kan vi ta det här i morgon när polisen kommer? Jag vill prata med en advokat." }
      ]
    },
    {
      id: "p_ingrid", name: "Ingrid Malm", role: "Arbetsledare i ladugården", age: 59, emoji: "👩‍🌾",
      bio: "Har jobbat i ladugården sedan den invigdes 2009 och kan varenda ko vid namn. Rak, högljudd och fullständigt orädd.",
      alibi: "Gick hem till sitt hus på Dalhallavägen vid tio och var hemma resten av natten.",
      questions: [
        { id: "q1", q: "Var var du i natt?", a: "Hemma, hörru. Fyrahundra meter härifrån. Efter mötet gick jag en runda i ladugården, sen gick jag hem vid tio och satte på kaffe." },
        { id: "q2", q: "Vad tyckte du om Wallgren?", a: "Han ville göra hotell av vår hage. Kvigorna och hästarna har betat där i trettio år. Han kallade det ”outnyttjad mark”. Jag kallar honom … ja, inget jag säger till elever." },
        { id: "q3", q: "Berätta om Majros.", a: "Drottningen! Nummer 112. Hon går först till roboten, varje gång. Försöker någon tränga sig får de ett horn i sidan. Hon är jobbig, men jag älskar henne." },
        { id: "q4", q: "Din pannlampa låg vid trappan där Wallgren dog.", requires: ["c_offret"], a: "Jaså, där var den! Batteriet dog på kvällsrundan, kvart i tio ungefär. Jag la den på trappan och glömde den. Jag har tre till hemma." },
        { id: "q5", q: "”Det här ska du få ångra” – vad menade du?", requires: ["c_motet"], a: "Att jag var arg! Man säger sånt när man är arg. Och förresten satt jag i videosamtal med min dotter i Australien från halv tolv till tio över tolv. Hon jobbar i Perth. Och Sixten mms:ade mig en kalvbild 23.53 – jag svarade direkt. Kolla min mobil.",
          clue: { id: "c_videosamtal", title: "Ingrids videosamtal", text: "Ingrid satt hemma i videosamtal med dottern i Perth 23.30–00.10 och svarade på Sixtens mms 23.54.", type: "vittne", time: "23:30", timeText: "Ingrid startar videosamtal med dottern i Australien." } },
        { id: "q6", q: "Vem har bricka 07 till personaldörren?", requires: ["c_dorrlogg"], a: "Sjuan? Det är ekonomens bricka. Tomas. Jag har 01, Sixten 02 och jouren 03. Tomas brukar aldrig gå in i ladugården – han tycker det luktar.",
          clue: { id: "c_bricka07", title: "Bricka 07 = Tomas", text: "Enligt Ingrid tillhör bricka 07 ekonomen Tomas Brander. Han går nästan aldrig in i ladugården.", type: "vittne" } }
      ]
    },
    {
      id: "p_lennart", name: "Sixten Sjögren", role: "Ladugårdsinstruktör, nattjour", age: 63, emoji: "🧔",
      bio: "Lugn och fåordig, med en termos som aldrig tar slut. Har haft nattjour i ladugården fler nätter än han kan räkna.",
      alibi: "Var i kvigstallet och hjälpte kon Stjärna att kalva från halv tolv tills Alva kom springande.",
      questions: [
        { id: "q1", q: "Var var du i natt?", a: "Kvigstallet. Stjärna skulle kalva. Benen syntes 23.35 och kalven låg fel, så jag fick dra. Man går inte från en ko i det läget. Inte en sekund." },
        { id: "q2", q: "Kände du Wallgren?", a: "Hans bolag köpte min brors skog i Boda för tio år sedan. Kalhögg allt. Så nej, jag gråter inte. Men jag knuffar inte folk i trappor. Jag är för gammal och för trött." },
        { id: "q3", q: "Vad hände när Alva kom?", a: "Hon var vit i ansiktet. Jag sprang dit, kände efter puls, inget. Ringde 112 klockan 00.07 och sen ringde de upp med den där inspektören i Falun. Siljegren. Skarp tjej." },
        { id: "q4", q: "Kan någon bekräfta att du var i kvigstallet kl. 23.47?", requires: ["c_alva"], a: "Kolla kalvningsjournalen på väggen. Och jag skickade en bild på kalven till Ingrid 23.53 – han föddes 23.52. Vi döpte honom till Snöstorm. Passande, va?",
          clue: { id: "c_kalvning", title: "Kalvningsjournalen", text: "Assisterad kalvning 23.35–23.58. Tjurkalven Snöstorm född 23.52. Sixten mms:ade Ingrid 23.53.", type: "dokument", time: "23:52", timeText: "Kalven Snöstorm föds i kvigstallet." } }
      ]
    },
    {
      id: "p_sanna", name: "Sanna Ek", role: "Ridlärare på NIU ridsport", age: 34, emoji: "🏇",
      bio: "Brinner för hästarna och för eleverna, i den ordningen ibland. Pratar fort och tänker ännu fortare.",
      alibi: "Var i stallet hela kvällen med hästen Kaxe som hade kolik.",
      questions: [
        { id: "q1", q: "Var var du i natt?", a: "I stallet! Kaxe hade ont i magen, jag skrittade honom i maskinen från fem över tio, sen stod jag i boxen och ringde veterinären. Kolik kan döda en häst på några timmar, jag går ingenstans då." },
        { id: "q2", q: "Vad tyckte du om Wallgren?", a: "Han skulle asfaltera våra hästhagar och bygga en macka! Han sa att hästar kan stå ”var som helst”. Var som helst! Jag hatade honom. Men jag mördade honom inte." },
        { id: "q3", q: "Var du i körhuset i natt?", a: "Kvart över tolv. Jag hämtade ett täcke i förrådet under läktaren, gick in via ryttargången. Då såg jag spåren rakt över den nyvattnade manegen – jag tänkte ”vilken idiot går på blöt sand”. Tomas stod i domartornet i strumplästen och vinkade. Lite stressad såg han ut.",
          clue: { id: "c_sanna_ser", title: "Sanna såg Tomas 00.15", text: "Kl. 00.15 såg Sanna färska spår över manegen och Tomas i strumplästen i domartornet – först då, inte tidigare.", type: "vittne", time: "00:15", timeText: "Sanna ser spåren över manegen och Tomas i strumplästen i domartornet." } },
        { id: "q4", q: "Din ridhandske låg vid de uppryckta mätkäpparna.", requires: ["c_kappar"], a: "… Ja. Okej. Efter mötet, typ fem i tio, gick jag upp till hagen och drog upp varenda käpp. Det kändes fantastiskt. Det är inte mord att rycka upp pinnar. Jag tappade handsken när jag kastade den sista." }
      ]
    },
    {
      id: "p_jonas", name: "Jonas Lööf", role: "Djurvårdare i djurhuset, nattjour för terrarierna", age: 29, emoji: "🦎",
      bio: "Kan latinska namnet på varenda ödla men glömmer ofta sina egna nycklar. Mjuk röst, kort stubin när någon är taskig mot djuren.",
      alibi: "Var i djurhuset hela natten och vaktade värmesystemet för terrarierna.",
      questions: [
        { id: "q1", q: "Var var du i natt?", a: "I djurhuset. Hela tiden. Värmen strular i kylan och reptilerna klarar inte kallt. Jag satt där och … vakade." },
        { id: "q2", q: "Vad hände med Wallgren och Bertil?", a: "Han lutade sig på locket till Bertils terrarium! Bertil var nästan ute på golvet. Och sen sa han att djurhuset skulle bli parkering. Jag sa något dumt om foder. Det var ett skämt. Typ." },
        { id: "q3", q: "Terrarielarmet gick 23.30 och kvitterades 00.25. Hur förklarar du det?", requires: ["c_templarm"], a: "Öh. Larmet … kanske ljöd medan jag … tog en liten promenad. För att hålla mig vaken. I snöstormen. Okej, det låter dåligt." },
        { id: "q4", q: "Simulatorn säger att du plöjde på nivå 7 i en timme.", requires: ["c_simlogg"], a: "Snälla, säg inget till chefen. Ja, jag satt i maskinhallen. Men vänta – runt två minuter i tolv såg jag någon genom fönstret. Lång rock, gick från fårhuset rakt till ryttargången på körhuset. Jag tänkte inte mer på det då.",
          clue: { id: "c_jonas_sag", title: "Jonas såg någon vid ryttargången", text: "23.58 såg Jonas från maskinhallen en person i lång rock gå från fårhuset till körhusets ryttargång.", type: "vittne", time: "23:58", timeText: "En person i lång rock går från fårhuset in genom ryttargången." } }
      ]
    }
  ],

  hints: [
    "Vem påstår att han suttit still hela natten – och kan någon faktiskt bekräfta det före kl. 00.15?",
    "Bevattningen i körhuset gör sanden till en klocka. Räkna ut när den var klar – och fundera på vad skarpa spår i blöt sand betyder.",
    "Jämför stjärnan i klacken på galleriet och manegen med kängorna på elementet i domartornet. Och fråga Ingrid vems bricka 07 är."
  ],

  solution: {
    culprit: "p_tomas",
    motives: [
      { id: "m1", text: "Tomas hade i hemlighet tagit emot 400 000 kr från Wallgren via sin firma TB Agrokonsult för att få styrelsen att sälja hagen. När styrelsen sa nej hotade Wallgren att skicka kvittona till styrelsen och kommunen kl. 08.", correct: true },
      { id: "m2", text: "Tomas ville stoppa affären för att rädda hästhagarna och kvigornas bete.", correct: false },
      { id: "m3", text: "Wallgren hade upptäckt att Tomas förskingrat pengar från mjölkförsäljningen.", correct: false },
      { id: "m4", text: "Tomas ville själv köpa hagmarken billigt när Wallgren var ur vägen.", correct: false }
    ],
    keyEvidence: ["c_bricka07", "c_fotspar", "c_vattning", "c_kangor", "c_mobil", "c_laptop"],
    innocent: {
      p_ingrid: "Ingrid satt hemma i videosamtal med dottern i Perth 23.30–00.10 och svarade på Sixtens mms 23.54. Pannlampan tappade hon redan på kvällsrundan kvart i tio.",
      p_lennart: "Sixten drog ut kalven Snöstorm i kvigstallet 23.35–23.58 och mms:ade Ingrid 23.53. Figuren Elias såg bar lång rock, inte overall.",
      p_sanna: "Sanna pratade med veterinären från Kaxes box 23.40–23.52, precis när Wallgren föll. Hon ryckte upp mätkäpparna – men det var allt.",
      p_jonas: "Jonas ljög om var han var, men bara för att han spelade traktorsimulator i maskinhallen 23.22–00.21. Där såg han dessutom mördaren gå mot körhuset."
    },
    reveal: [
      "Tomas Brander hade ett hemligt avtal. I september fick hans egen firma, TB Agrokonsult, 400 000 kr av Wallgren för en ”förstudie” – i själva verket betalt för att Tomas skulle få styrelsen att sälja hagen. Men den 4 december sa styrelsen nej.",
      "Kl. 23.24 sms:ade Wallgren ett ultimatum: kom till ladugården nu, annars går kvittona till styrelsen och kommunen kl. 08. Tomas lämnade laptopen och lampan påslagna i domartornet – hans budgetfil sparades sista gången 23.21 – och gick ut genom huvudentrén medan sanden ännu var torr.",
      "Kl. 23.38 öppnade han ladugårdens personaldörr med sin bricka 07. Uppe på besöksgalleriet grälade de, och kl. 23.47 knuffade Tomas Wallgren, som föll i den branta trappan. Majros blev skrämd och sparkade av mjölkkopparna, och dunsen väckte Alva. Robotens logg minns allt.",
      "Tomas tog Wallgrens mobil och mappen med fakturan, gick ut 23.49 och sågs av Elias på väg mot fårhuset. Där grävde han ner allt i djupströbädden – men han räknade inte med Doris. Halmstråna fastnade i hans kängor.",
      "Sedan gjorde han sitt stora misstag. Han tog den närmaste vägen tillbaka, genom ryttargången, där Jonas såg honom 23.58. Bevattningen hade varit klar 23.57, så stjärnklacken lämnade skarpa spår rakt över den blöta manegen. Han ställde kängorna på elementet och satte sig vid datorn igen 00.14 – lagom tills Sanna kom 00.15 och ”kunde intyga” att han satt där.",
      "Tomas påstod att det var mörkt och tyst i körhuset hela kvällen. Men ingen som suttit i domartornet kan ha missat bevattningsrampens blinkande gula lampor och varningssignal 23.30–23.57. Hans alibi brast i blöt sand."
    ],
    epilogue: "När plogbilarna öppnade riksväg 70 i gryningen körde Vera Siljegren direkt till Rättvik, grep Tomas Brander i domartornet och tackade sitt utredningsteam med jubileumstårta i ladugårdens personalrum – medan Majros, som vanligt, gick först till roboten."
  }
};
