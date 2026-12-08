// Mysteriet på Stiernhöök – fall 3: Stiernhööks sigill (Svår)
// OBS: Fyndet (lådan, skissen, sigillet och brevet från 1955) är helt påhittat för spelet.
// Alla personer är påhittade. Platser och skolhistoria är riktiga.
window.MM_CASE = {
  id: "sigillet",
  title: "Stiernhööks sigill",
  tagline: "En låda som legat inmurad i Kullans källare sedan 1955. En antikvarie som visste för mycket. Och ett chiffer som bara skolans egen historia kan låsa upp.",
  difficulty: "Svår",
  accent: "#b48ef0",
  icon: "🪶",
  setting: { date: "Tisdag 8 december 2026", time: "Kl. 07.40", weather: "Snöstorm, −14 °C, riksväg 70 avstängd" },

  briefing: [
    "Telefonen surrar. – Det här är kriminalinspektör Vera Siljegren. Jag sitter fast i Falun, riksväg 70 är stängd och plogbilarna ger upp. Ni är mina ögon och öron på Stiernhöök i dag. Lyssna noga.",
    "För tre veckor sedan hittade renoveringsfirman en inmurad trälåda i Kullans källare, den gamla lanthushållsskolan. På locket: R.S.L. 1955. I lådan låg en blyertsskiss signerad Zorn 1907, ett silversigill med en hök under en stjärna och ett brev. (Allt detta är påhittat för spelet – men skolans historia är äkta.)",
    "I går kom antikvarien Torsten Ahlgren från Uppsala för att värdera fyndet. I morse kl. 06.50 hittades han död vid Stiernhööksstenen på Hökbacken. Lådan står kvar i Kullan – men något stämmer inte.",
    "En sak till: på grund av stormvarningen stängde all handel och båda bensinmackarna i Rättvik kl. 20.00 i går. Kom ihåg det.",
    "Undersök platserna, förhör de misstänkta och lös de gåtor Ahlgren lämnade efter sig. När ni är säkra: peka ut gärningspersonen, motivet och tre bevis. Börja vid stenen. Jag väntar i luren."
  ],

  victim: {
    name: "Torsten Ahlgren",
    role: "Antikvarie och värderare från Uppsala (påhittad)",
    age: 64,
    found: "Vid Stiernhööksstenen på Hökbacken kl. 06.50 i tisdags morse, av Saga Lindholm, elev i åk 3 som bor på Stiftsgården.",
    cause: "Föll bakåt och slog huvudet mot stenens kant under måndagskvällen."
  },

  startLocation: "hokbacken",

  locations: {
    hokbacken: {
      intro: "Hökbacken ligger mellan kyrkan och järnvägen. Snön yr vågrätt över Stiernhööksstenen, rest 1896 där Kaplagården en gång stod. Här föddes pojken som blev Johan Stiernhöök – och här tog hans namn sin början: Hök-backen.",
      spots: [
        {
          id: "s_stenen", label: "Stiernhööksstenen", icon: "🪨",
          text: "Ahlgren ligger på rygg intill stenen, halvt täckt av snö. Han har tjock rock och mössa men inga vantar. I fickorna: plånbok och ett nyckelkort till Stiftsgården, rum 12. Ingen mobil. Ingen ficklampa, fast det var kolsvart här i går kväll.",
          clue: { id: "c_kropp", title: "Kroppen vid stenen", text: "Ahlgren föll och slog huvudet mot stenen. Mobilen och någon form av lampa saknas. Han bodde i rum 12 på Stiftsgården.",
                  type: "fysiskt", time: "06:50", timeText: "Saga Lindholm hittar Ahlgren vid stenen." }
        },
        {
          id: "s_klockan", label: "Armbandsuret", icon: "⌚",
          text: "Ahlgrens gamla mekaniska armbandsur har ett krossat glas. Visarna har stannat. Uret måste ha slagit i stenen när han föll.",
          clue: { id: "c_klockan", title: "Uret stannade 21.38", text: "Ahlgrens armbandsur krossades i fallet och stannade på 21.38.",
                  type: "fysiskt", time: "21:38", timeText: "Ahlgren faller mot stenen – uret stannar." }
        },
        {
          id: "s_dack", label: "Vändplanen vid järnvägen", icon: "🛞",
          text: "I lä bakom en granhäck finns däckspår som snön inte hunnit sudda ut. Breda däck med snökedjor, en tung bil. Den har backat, vänt och kört i väg österut mot riksvägen.",
          clue: { id: "c_dackspar", title: "Spår efter tung bil", text: "Breda däck med snökedjor vid Hökbacken, t.ex. en pickup. Bilen vände och körde österut mot riksväg 70.",
                  type: "fysiskt" }
        },
        {
          id: "s_tassar", label: "Spår längs stigen", icon: "🐾",
          text: "Längs stigen syns hundtassar och små kängavtryck, storlek 37 ungefär. De går förbi stenen på ett par meters avstånd och fortsätter norrut, mot Stiftsgården. Någon med hund var här i går kväll.",
          clue: { id: "c_tassar", title: "Hund och små kängor", text: "En person med hund (kängor ca storlek 37) passerade stenen och gick vidare norrut mot Stiftsgården.",
                  type: "fysiskt" }
        }
      ]
    },

    kullan: {
      intro: "Kullan är en av skolans äldsta byggnader, den före detta lanthushållsskolan. I dag bor elever i lägenheterna ovanför. Nere i källaren luktar det kalkdamm och fuktig sten. Ett hål i väggen visar var lådan satt inmurad i 71 år.",
      spots: [
        {
          id: "s_ladan", label: "Lådan i förrådet", icon: "📦",
          text: "Lådan är av mörk ek med mässingsbeslag. Ingraverat i locket: R.S.L. 1955 – ÖPPNAS NÄR SKOLAN FYLLER HUNDRA. I lådan ligger silversigillet och skissen: två pojkar bakom en plog, signerad ”Zorn 1907”. Men papperet är märkligt jämnvitt, kanterna skarpa och baksidan helt fri från fläckar. Det ser för nytt ut för att ha legat i en källare i 71 år.",
          clue: { id: "c_skissen", title: "Skissen ser för ny ut", text: "Zorn-skissen i lådan har jämnvitt papper och skarpa kanter. Troligen är den utbytt. Sigillet ligger kvar.",
                  type: "fysiskt" }
        },
        {
          id: "s_brev", label: "Brevet från 1955", icon: "📜",
          text: "Ett gulnat brev, skrivet med bläck: ”Till dem som öppnar lådan. Skissen fick de första lantbrukseleverna i Mora 1907. Efter att Emma Zorn sade upp lantmannaskolan 1941 vandrade lådan mellan gårdar. När Gagnef-beslutet revs upp 1944 lovade vi att den skulle följa med till Rättvik. Sigillet med höken skänktes av en Rättviksgård som minne av Kaplagården. Nu muras allt in i den nya skolan. Våren 1955, E. Halvars, lärare.”",
          clue: { id: "c_brev1955", title: "Brevet från 1955", text: "Lådan murades in 1955 när skolan flyttade till Rättvik. Skissen är från lantbruksutbildningens start 1907. (Påhittat fynd.)",
                  type: "dokument" }
        },
        {
          id: "s_laslogg", label: "Kodlåset på förrådet", icon: "🔐",
          text: "Förrådsdörren har ett elektroniskt lås med tagg. Displayen visar de senaste öppningarna: ”3 dec 06:05 – PROJEKT-2 (M. Hedin)”, ”7 dec 15:28 – INTERNAT-1 (E. Rask)”, ”7 dec 23:40 – INTERNAT-1 (E. Rask)”. Ingen annan har öppnat sedan lådan lades här.",
          clue: { id: "c_laslogg", title: "Låsloggen i Kullan", text: "Förrådet öppnades 3 dec 06:05 av Magnus Hedin (ensam, före arbetsdagen), 7 dec 15:28 och 23:40 av Elin Rask.",
                  type: "digitalt", time: "23:40", timeText: "Elin Rask öppnar Kullans förråd mitt i natten." }
        }
      ]
    },

    stiftsgarden: {
      intro: "Stiftsgården ligger strax norr om kyrkan vid Siljans strand. Här bor en del av skolans treor, och här hade Ahlgren sitt gästrum. Nattportieren har gråtit och kokar kaffe på kaffe.",
      spots: [
        {
          id: "s_rum12", label: "Rum 12 – anteckningsboken", icon: "📓",
          text: "På skrivbordet ligger Ahlgrens anteckningsbok. Sista sidan: ”Skissen lyser blåvit under UV-lampan = optiskt vitmedel = papper från efter 1950-talet. KOPIA! Sigillet äkta, 1600-tal.” Längre ner: ”Möte H. 21.30 vid stenen.” Och sist, i versaler: ”Vem bytte? MGRRLÖPY. Nyckel: lika många år som byggnadskommittén arbetade. Varje bokstav flyttad framåt i alfabetet A–Ö.”",
          clue: { id: "c_anteckningsbok", title: "Ahlgrens anteckningsbok", text: "Ahlgren avslöjade med UV-lampa att skissen är en kopia. Han skulle träffa ”H.” kl. 21.30 vid stenen. Chiffer: MGRRLÖPY, nyckel = byggnadskommitténs år.",
                  type: "dokument" }
        },
        {
          id: "s_hotbrev", label: "Brevet på nattduksbordet", icon: "✉️",
          text: "Ett handskrivet brev med prydlig, lite darrig stil: ”Herr antikvarie! Sigillet tillhör Kaplagårdens arv och Rättviks socken. Rör det inte och sälj det inte, annars får ni ångra er. – L. H.” Portieren säger att brevet lämnades i receptionen kl. 18.00.",
          clue: { id: "c_hotbrev", title: "Hotbrev från ”L. H.”", text: "Någon som signerar L. H. varnade Ahlgren: rör inte sigillet, ”annars får ni ångra er”. Lämnat kl. 18.00.",
                  type: "dokument", time: "18:00", timeText: "Hotbrevet från L. H. lämnas i receptionen." }
        },
        {
          id: "s_vaxel", label: "Receptionens växel", icon: "☎️",
          text: "Gästrummen ringer ut via receptionens växel. Loggen för måndagen: ”19:06 Rum 12 → 070-… (Hedin Bygg & Restaurering), 3 min.” Portieren minns: – Han bad mig leta fram numret till byggfirman. Han lät arg.",
          clue: { id: "c_vaxel", title: "Samtal till Hedin Bygg", text: "Kl. 19.06 ringde Ahlgren från rum 12 till Hedin Bygg & Restaurering. Samtalet varade 3 minuter. Han lät arg.",
                  type: "digitalt", time: "19:06", timeText: "Ahlgren ringer Magnus Hedins byggfirma." }
        },
        {
          id: "s_portier", label: "Nattportieren", icon: "🛎️",
          text: "– Birgitta Moberg kom in kl. 21.28 med sin hund, alldeles snöig. Hon lämnade ett brev till Ahlgren och satt sedan här vid disken och pratade med mig till kvart över tio. Hon var upprörd, men hon gick ingenstans. Brevet ligger kvar i facket: ”Snälla, låt skissen stanna på skolan.”",
          clue: { id: "c_mobergbrev", title: "Birgitta på Stiftsgården", text: "Birgitta Moberg kom till Stiftsgårdens reception kl. 21.28, lämnade ett bönebrev till Ahlgren och satt kvar till 22.15.",
                  type: "vittne", time: "21:28", timeText: "Birgitta Moberg kommer till Stiftsgården och stannar till 22.15." }
        }
      ]
    },

    kyrkan: {
      intro: "Rättviks kyrka står på udden ut i Siljan med kyrkstallarna i rader omkring sig. Inifrån hörs en orgel som någon övar på trots allt. Hökbacken ligger bara ett stenkast bort.",
      spots: [
        {
          id: "s_kor", label: "Kantorns körlista", icon: "🎼",
          text: "Kantorn visar närvarolistan från måndagens körövning: 18 sångare, kl. 19.30–21.45. – Lennart Hök sjöng bas hela kvällen. Sedan stod han och diskade kaffekoppar med mig i församlingssalen till 22.20. Han gick inte ut en enda gång, han är rädd för halkan.",
          clue: { id: "c_kor", title: "Körövningen", text: "Lennart Hök var på körövning 19.30–21.45 och diskade sedan med kantorn till 22.20. Han gick aldrig ut.",
                  type: "vittne", time: "21:45", timeText: "Körövningen slutar. Lennart Hök stannar och diskar till 22.20." }
        },
        {
          id: "s_tavlan", label: "Tavlan i vapenhuset", icon: "🖼️",
          text: "En inramad text från hembygdsföreningen: Johan Stiernhöök föddes 1596 som Johan Olofsson på Kaplagården på Hökbacken. Han adlades vid 53 års ålder och tog namnet efter barndomshemmet – Hök-backen. Han dog 1675 och kallas ”den svenska lagfarenhetens fader”. Hans liv finns målat av Jerk Werkmäster i Stiernhöökssalen i kommunhuset, invigt 1971."
        }
      ]
    },

    tunet: {
      intro: "Tunet är skolans huvudbyggnad. Infoteket ligger vid cafeterian, och det doftar kaffe och gammalt papper. Bibliotekarien har lämnat fram skolans historiepärm på bordet, uppslagen där Ahlgren lämnade den.",
      spots: [
        {
          id: "s_parm", label: "Skolans historiepärm", icon: "📚",
          text: "Pärmen: ”1907: Lantbruksutbildning startar i Mora på initiativ av Anders Zorn. 1941: Emma Zorn säger upp lantmannaskolan. 1943: Landstinget beslutar att flytta skolan till Gagnef. 1944: Beslutet rivs upp, Rättvik väljs och en byggnadskommitté börjar arbeta. 1955: Byggnaderna står klara, för 30 elever. 1968: Masens aula står färdig. 1995: Nya lokaler; skolan döps till Stiernhööksgymnasiet efter en namntävling. 2005–2008: Skolan kallas Rättviks gymnasium – tills man upptäcker att något politiskt beslut om namnbyte aldrig hade fattats. 2009: Stiernhööksgymnasiet heter officiellt så igen.”",
          clue: { id: "c_nyckel", title: "Chiffernyckeln: 11", text: "Byggnadskommittén arbetade 1944–1955, alltså 11 år. Det är nyckeln till Ahlgrens chiffer.",
                  type: "dokument" },
          puzzle: { prompt: "Ahlgrens nyckel var ”lika många år som byggnadskommittén arbetade”. Hur många år?", answers: ["11", "elva"],
                    hint: "Kommittén började när Gagnef-beslutet revs upp. Räkna fram till året då husen stod klara.",
                    solvedText: "1944 till 1955 – elva år. Nu har ni nyckeln. Leta upp chiffret och flytta varje bokstav 11 steg bakåt." }
        },
        {
          id: "s_skanner", label: "Skannerdatorn", icon: "🖥️",
          text: "Infoteket skannade skissen i hög upplösning den 25 november. Filen Zorn_skiss_600dpi.tif ligger i den delade mappen ”Kullan-fyndet”. Loggen: ”25/11 13:10 ISAHLIN skapade”, ”27/11 10:12 BMOBERG öppnade”, ”2/12 21:47 MHEDIN kopierade till USB-minne”.",
          clue: { id: "c_fillogg", title: "Vem tog skanningen?", text: "Skanningen av skissen öppnades av Birgitta Moberg 27/11 och kopierades till USB av Magnus Hedin 2/12 kl. 21.47.",
                  type: "digitalt" }
        },
        {
          id: "s_chiffer", label: "Grupprummet – knäck chiffret", icon: "🗝️",
          requires: ["c_anteckningsbok", "c_nyckel"],
          lockedText: "Ni behöver både chiffret och nyckeln innan ni kan börja.",
          text: "Ni skriver alfabetet på whiteboarden: A B C D E F G H I J K L M N O P Q R S T U V W X Y Z Å Ä Ö. Under det: Ahlgrens chiffer MGRRLÖPY. Varje bokstav ska flyttas bakåt med nyckeln.",
          clue: { id: "c_chiffer", title: "Chiffret: BYGGAREN", text: "Ahlgrens chiffer MGRRLÖPY betyder BYGGAREN. Han visste att det var byggaren som bytt ut skissen.",
                  type: "dokument" },
          puzzle: { prompt: "Avkoda MGRRLÖPY (flytta varje bokstav 11 steg bakåt i A–Ö). Vem bytte ut skissen?", answers: ["byggaren", "byggare", "byggaren bytte"],
                    hint: "M är bokstav nummer 13. Elva steg bakåt blir B. Ö bakåt elva steg blir R.",
                    solvedText: "B-Y-G-G-A-R-E-N. Ahlgren litade inte på att anteckningsboken skulle få vara i fred – men nu talar han till er." }
        }
      ]
    },

    masen: {
      intro: "Masen är byggnaden där allt möts: skolrestaurangen med utsikt över Siljan, aulan från 1968 och gymmet i källaren. Eleverna sitter i klungor och viskar om antikvarien.",
      spots: [
        {
          id: "s_matsal", label: "Matsalen", icon: "🍽️",
          text: "Två elever från naturbruk berättar: – Vid middagen i går, runt fem, stod bildläraren Birgitta Moberg vid Ahlgrens bord. Hon var röd i ansiktet och sa högt: ”Om den skissen lämnar Rättvik ska du få ångra att du nånsin kom hit!” Han svarade lugnt att han inte bestämde det, han bara värderade.",
          clue: { id: "c_grall", title: "Grälet i matsalen", text: "Kl. 17.00 skrek Birgitta Moberg åt Ahlgren att han skulle ”få ångra” sig om skissen lämnade Rättvik.",
                  type: "vittne", time: "17:00", timeText: "Birgitta Moberg grälar med Ahlgren i Masens matsal." }
        },
        {
          id: "s_aulan", label: "Aulan", icon: "🎨",
          text: "En plakett vid dörren: ”Masens aula, färdig 1968.” I foajén pågår utställningen ”Zorn och skolan” av Birgitta Moberg. Hennes egna kopior av Zorns teckningar hänger i rad – så skickliga att man måste läsa skylten för att se att de är kopior.",
          clue: { id: "c_zornkopior", title: "Birgittas Zorn-kopior", text: "Birgitta Moberg gör mycket skickliga kopior av Zorns teckningar för sin utställning i aulan.",
                  type: "fysiskt" }
        },
        {
          id: "s_gymmet", label: "Gymmet i källaren", icon: "🏋️",
          text: "Gymmet i Masens källare är tomt. På anslagstavlan: ”Måndag: personalinnebandy flyttad till Teknikhusets gymnastikhall kl. 20.30–22.30.” Någon har ritat en hök i marginalen."
        }
      ]
    },

    internat: {
      intro: "I internatet doftar det popcorn från biljardrummet. Elevernas korridorer heter Logen, Plogen och Harven – och lägenheterna Björnen, Vargen, Lodjuret och Järven. Ingen här har sovit mycket i natt.",
      spots: [
        {
          id: "s_biljard", label: "Biljardrummet", icon: "🎱",
          text: "Turneringsprotokollet sitter på väggen: ”Måndag kväll. Domare: Elin Rask. Start 21.00, final 22.45.” Tolv elever intygar att Elin dömde varenda match och bara lämnade rummet för att hämta kvällsfikat från pentryt i korridoren.",
          clue: { id: "c_biljard", title: "Biljardturneringen", text: "Elin Rask dömde biljardturneringen i internatet 21.00–22.45 inför tolv elever.",
                  type: "vittne", time: "21:00", timeText: "Biljardturneringen börjar, Elin Rask dömer till 22.45." }
        },
        {
          id: "s_expedition", label: "Internatexpeditionen", icon: "📋",
          text: "På expeditionen hänger en lista över vem som har taggar till Kullans källare: internatet (E. Rask), fastighetsskötaren (sjukskriven sedan oktober) och renoveringen (M. Hedin). En post-it: ”Vattenlarm Kullan? Kolla!”"
        }
      ]
    },

    teknikhuset: {
      intro: "Teknikhuset på tekniksidan, öster om riksvägen. Här finns café, gymnastikhall och de stora bygg- och murarhallarna. Renoveringen av Kullan planeras härifrån: ritningar, provbitar av puts och en plotter som brummar i ett hörn.",
      spots: [
        {
          id: "s_hallen", label: "Gymnastikhallen", icon: "🏑",
          text: "Slöjdläraren Kalle Nord spelade i samma innebandylag som Magnus Hedin. – Magnus gick ut kl. 21.08, sa att han skulle hämta en laddare i bilen. Han kom inte tillbaka förrän 22.05. Han hade snö på axlarna och var blöt om jeansen ända upp till knäna. Vi fick spela fyra mot fem i nästan en timme.",
          clue: { id: "c_innebandy", title: "Hedin borta i en timme", text: "Magnus Hedin lämnade innebandyn kl. 21.08 för att ”hämta en laddare” och kom tillbaka 22.05, snöig och blöt.",
                  type: "vittne", time: "21:08", timeText: "Magnus Hedin lämnar gymnastikhallen. Tillbaka 22.05." }
        },
        {
          id: "s_plotter", label: "Plottern i bygghallen", icon: "🖨️",
          text: "Bygghallens storformatsskrivare skriver ut ritningar. Utskriftsloggen: ”2/12 22:14 – MHEDIN – Zorn_skiss_600dpi.tif – A3 – tonat akvarellpapper”. Bredvid ligger ett paket tonat akvarellpapper från en konstnärsbutik. Ett ark saknas.",
          clue: { id: "c_plotterlogg", title: "Plottern skrev ut skissen", text: "Den 2/12 kl. 22.14 skrev Magnus Hedin ut skanningen av Zorn-skissen på tonat akvarellpapper i bygghallen.",
                  type: "digitalt" }
        },
        {
          id: "s_parmen", label: "Pärmen i byggboden", icon: "🗂️",
          text: "I byggboden ligger Hedin Bygg & Restaurerings pärm. Överst: ett krav från Kronofogden på 640 000 kronor. Under det ett utskrivet mejl från en anonym ”privat samlare”, daterat 28 november: ”Intresserad av skissen om den kan levereras diskret och utan papper. Bud: 850 000 kr.”",
          clue: { id: "c_skuld", title: "Skulder och en köpare", text: "Hedins firma är skyldig 640 000 kr. En anonym samlare bjöd 28/11 850 000 kr för skissen ”utan papper”.",
                  type: "dokument" }
        },
        {
          id: "s_skap", label: "Ritningsskåpet", icon: "🗄️",
          requires: ["c_chiffer"],
          lockedText: "Ett låst ritningsskåp. Ni behöver veta vem ni letar efter innan ni rotar bland byggfolkets saker.",
          text: "Ritningsskåpet har ett kodlås med fyra siffror. En gul lapp på insidan av byggbodens dörr: ”Kod till ritningsskåpet: året då skolan blev Stiernhööksgymnasiet igen – se historiepärmen på infoteket.”",
          clue: { id: "c_originalet", title: "Originalet i ritningsröret", text: "I bygghallens ritningsskåp låg den äkta Zorn-skissen, gulnad och fläckig, inrullad i ett ritningsrör märkt ”Kullan – källare, M.H.”",
                  type: "fysiskt" },
          puzzle: { prompt: "Vilken fyrsiffrig kod öppnar ritningsskåpet?", answers: ["2009"],
                    hint: "Skolan kallades Rättviks gymnasium 2005–2008. Vilket år tog den formellt tillbaka sitt rätta namn?",
                    solvedText: "Klick. Längst in ligger ett ritningsrör märkt ”Kullan – källare, M.H.” Inuti: en gulnad, fläckig skiss med två pojkar bakom en plog. Signaturen: Zorn 1907. Det här är originalet." }
        }
      ]
    },

    ladugarden: {
      intro: "Ladugården vid Dalhallavägen, invigd 2009, är varm och full av ljud: 75 kor, mjölkningsroboten som surrar och kalvar som råmar. Här har personalen jour kl. 19–07, och någon är alltid vaken.",
      spots: [
        {
          id: "s_jour", label: "Jourboken", icon: "📒",
          text: "Ladugårdsinstruktören som hade jour visar sin anteckning: ”21:12 – vit pickup, HEDIN BYGG & RESTAURERING på dörren, förbi på Dalhallavägen västerut mot riksvägen. Alldeles för fort i snön.” Och längre ner: ”21:56 – samma pickup tillbaka österut, mot maskinhallen.” Inga andra bilar passerade mellan 21 och 22.",
          clue: { id: "c_jourlogg", title: "Pickupen i jourboken", text: "Hedins vita pickup körde västerut mot riksväg 70 kl. 21.12 och kom tillbaka österut mot maskinhallen kl. 21.56.",
                  type: "vittne", time: "21:12", timeText: "Hedins pickup kör västerut. Tillbaka österut 21.56." }
        },
        {
          id: "s_robot", label: "Mjölkningsroboten", icon: "🐄",
          text: "Robotens logg visar att jourpersonalen kvitterade larm i ladugården var tjugonde minut hela kvällen. Instruktören var alltså på plats och kunde se vägen genom det stora fönstret."
        }
      ]
    },

    maskinhallen: {
      intro: "Maskinhallen är kall och dunkel. Traktorer står i rad och simulatorerna sover under presenningar. Vid porten står en vit pickup med snökedjor, smältvatten droppar ner på betongen.",
      locked: { requires: ["c_jourlogg"], text: "Vera: – Maskinhallen är låst och jag har ingen anledning att låta er rota där än. Ta reda på om någon bil kom hit i går kväll." },
      spots: [
        {
          id: "s_pickup", label: "Den vita pickupen", icon: "🛻",
          text: "HEDIN BYGG & RESTAURERING står det på dörren. Däcken är breda och har snökedjor. På passagerarsätet ligger en liten svart UV-ficklampa. I skaftet är initialerna T.A. ingraverade. Ingen mobilladdare syns till någonstans.",
          clue: { id: "c_uvlampa", title: "Ahlgrens UV-lampa i bilen", text: "Ahlgrens UV-ficklampa, märkt T.A., låg i Hedins pickup – som har breda däck med snökedjor.",
                  type: "fysiskt" }
        },
        {
          id: "s_container", label: "Skrotcontainern", icon: "🗑️",
          text: "Under ett lager sågspån och plåtbitar ligger en mobil med sprucket skal. Den startar fortfarande. Senaste sms:et, från Magnus Hedin kl. 19.24: ”Ok. 21.30 vid stenen. Kom ensam så löser vi det.” Ahlgren svarade: ”Ta med den. Annars ringer jag polisen kl. 9.”",
          clue: { id: "c_telefon", title: "Ahlgrens mobil i containern", text: "Ahlgrens mobil låg i skrotcontainern vid maskinhallen. Sms från Hedin 19.24: ”21.30 vid stenen. Kom ensam.”",
                  type: "digitalt", time: "19:24", timeText: "Hedin sms:ar Ahlgren: möte 21.30 vid stenen." }
        }
      ]
    }
  },

  suspects: [
    {
      id: "p_mats", name: "Magnus Hedin", role: "Byggkonsult, projektledare för renoveringen av Kullans källare", age: 51, emoji: "👷",
      bio: "Driver Hedin Bygg & Restaurering och hittade själv lådan bakom källarväggen. Kort i tonen, alltid med telefonen i handen.",
      alibi: "Spelade personalinnebandy i Teknikhusets gymnastikhall hela kvällen, 20.30–22.30.",
      questions: [
        { id: "q1", q: "Var var du i går kväll?", a: "Innebandy i Teknikhuset, från halv nio till halv elva. Fråga vem som helst. Jag sprang som en galning, jag har träningsvärk i dag." },
        { id: "q2", q: "Berätta om fyndet.", a: "Vi skulle göra tvättstuga av källaren. Gubbarna slog upp väggen och där stod den. Jag ringde rektorn direkt. Sen dess har den legat inlåst. Jag är byggare, inte konstexpert." },
        { id: "q3", q: "Varför kopierade du skanningen av skissen?", requires: ["c_fillogg"],
          a: "För dokumentationen. Renoveringsrapporten ska ha bilder på allt vi hittar. Det är rutin. Ska det vara konstigt nu?" },
        { id: "q4", q: "Din pickup syntes på väg västerut kl. 21.12. Vart åkte du?", requires: ["c_jourlogg"],
          a: "Jaha, det. Jag glömde laddaren, så jag åkte ner till macken vid rondellen och köpte en ny. Det tog en stund i snön. Var tillbaka strax före tio.",
          clue: { id: "c_mack", title: "Hedins förklaring: macken", text: "Hedin påstår att han åkte till macken kl. 21.12 för att köpa en laddare. Men all handel och båda mackarna stängde kl. 20.00 i går.",
                  type: "vittne" } },
        { id: "q5", q: "Vi hittade originalskissen i ritningsskåpet, i ditt ritningsrör.", requires: ["c_originalet"],
          a: "Han ... Det var inte meningen att någon skulle ... Nej. Jag säger inte ett ord till utan advokat. Ring er inspektör." }
      ]
    },
    {
      id: "p_birgitta", name: "Birgitta Moberg", role: "Bildlärare och Zorn-entusiast", age: 58, emoji: "👩‍🎨",
      bio: "Har undervisat i bild på skolan i trettio år och gör egna kopior av Zorns teckningar. Talar fort och med händerna.",
      alibi: "Var hemma hela kvällen med sin hund.",
      questions: [
        { id: "q1", q: "Var var du i går kväll?", a: "Hemma. Med Tusse, min hund. Jag lagade soppa och läste. Ingenting märkvärdigt." },
        { id: "q2", q: "Vad betyder skissen för dig?", a: "Allt! Zorn ritade två pojkar bakom en plog åt skolans allra första elever. Den hör hemma här, inte i någon samlares bankfack i Zürich." },
        { id: "q3", q: "Du skrek åt Ahlgren att han skulle få ångra sig.", requires: ["c_grall"],
          a: "Jag vet hur det låter. Men man säger sånt när man är arg! Han sa att skissen troligen skulle säljas på auktion. Jag blev arg. Jag är arg ofta. Jag skadar inte människor." },
        { id: "q4", q: "Spår av en hund och små kängor går förbi stenen mot Stiftsgården. Var det du?", requires: ["c_tassar"],
          a: "Okej. Jag ljög om att vara hemma, för jag var rädd att ni skulle tro precis det ni tror nu. Jag gick förbi stenen kl. 21.20. Ahlgren stod där ensam med en liten lila lampa. Han sa: ”Gå hem, fru Moberg. Jag väntar på någon som har lättare för betong än för konst.” Sen gick jag till Stiftsgården med mitt brev.",
          clue: { id: "c_sag2120", title: "Ahlgren levde 21.20", text: "Birgitta såg Ahlgren levande och ensam vid stenen kl. 21.20. Han väntade på någon som ”har lättare för betong än för konst”.",
                  type: "vittne", time: "21:20", timeText: "Birgitta ser Ahlgren ensam vid stenen." } },
        { id: "q5", q: "Du öppnade skanningen av skissen den 27 november.", requires: ["c_fillogg"],
          a: "Ja, till affischen för min utställning i aulan. Jag kan kopiera Zorn med blyerts, det erkänner jag. Men aldrig på en dator, och aldrig för att lura någon." }
      ]
    },
    {
      id: "p_lennart", name: "Lennart Hök", role: "Pensionerad hembygdsforskare och kyrkokorist", age: 72, emoji: "👴",
      bio: "Har skrivit tre böcker om Hökbacken och menar att hans släkt har rötter på Kaplagården. Talar som om han läste högt ur en lagbok.",
      alibi: "Sjöng i kyrkokören på övning i Rättviks kyrka.",
      questions: [
        { id: "q1", q: "Var var du i går kväll?", a: "I Rättviks kyrka, unge vän. Körövning från halv åtta. Vi övar på julottans psalmer. Bas, givetvis." },
        { id: "q2", q: "Vad tycker du om fyndet?", a: "Sigillet! En hök under en stjärna. Det är Hökbacken i silver. Det hör till socknen och till oss som bär arvet. Att en uppsalaantikvarie ska sätta prislapp på det är ett helgerån." },
        { id: "q3", q: "Skrev du det här brevet? ”Annars får ni ångra er.”", requires: ["c_hotbrev"],
          a: "Det är ingen hotelse, det är en rättslig erinran! Han skulle ångra sig inför historien, inte inför mig. Stiernhöök själv hade förstått skillnaden. Jag lämnade det klockan sex och gick sedan till kyrkan." },
        { id: "q4", q: "Ahlgren skulle träffa ”H.” vid stenen. Det är väl du?", requires: ["c_anteckningsbok"],
          a: "Hök börjar på H, ja, liksom halva Rättvik. Jag har inte stämt möte med någon. Kantorn kan intyga att jag stod med händerna i diskvattnet när det hände, vad det nu var som hände." }
      ]
    },
    {
      id: "p_elin", name: "Elin Rask", role: "Internathandledare med taggen till Kullans källare", age: 34, emoji: "🧑‍🏫",
      bio: "Har hand om internatet och Kullans lägenheter. Ordningsam, trött och lojal mot eleverna.",
      alibi: "Dömde biljardturnering i internatet från kl. 21.",
      questions: [
        { id: "q1", q: "Var var du i går kväll?", a: "Biljardturneringen. Jag var domare, fikaansvarig och plåsterlåda på samma gång. Tolv elever kan bekräfta det." },
        { id: "q2", q: "Hur gick värderingen till i går eftermiddag?", a: "Jag låste upp förrådet halv fyra. Ahlgren, Magnus Hedin och jag var där. Ahlgren var trevlig först. Sen sa han plötsligt att han behövde mer tid och att rapporten kommer i morgon." },
        { id: "q3", q: "Varför öppnade du förrådet kl. 23.40?", requires: ["c_laslogg"],
          a: "En elev i Kullan ringde halv tolv och sa att vattenlarmet tjöt i källaren. Det var kondens på en givare. Jag tittade, lådan stod där, jag låste och gick. Felanmälan ligger på expeditionen." },
        { id: "q4", q: "Märkte du något när Ahlgren tittade på skissen?", requires: ["c_skissen"],
          a: "Nu när ni säger det ... Han lyste på skissen med en liten lampa med lila ljus. Papperet lyste blåvitt. Han blev alldeles tyst. Sen tittade han länge på Magnus, som plötsligt hade bråttom därifrån.",
          clue: { id: "c_elin_obs", title: "Ahlgren stirrade på Hedin", text: "Under värderingen lyste skissen blåvit i Ahlgrens UV-lampa. Ahlgren blev tyst och stirrade på Magnus Hedin, som fick bråttom.",
                  type: "vittne", time: "15:40", timeText: "Ahlgren testar skissen med UV-lampa i Kullans källare." } }
      ]
    },
    {
      id: "p_ingrid", name: "Ingrid Sahlin", role: "Bibliotekarie på infoteket i Tunet", age: 41, emoji: "👩‍💼",
      bio: "Skannade skissen och vakar över skolans historiepärm som en drake över sin skatt. Älskar korsord och chiffer.",
      alibi: "Höll i en bokcirkel för internateleverna i Masen 20.00–22.00.",
      questions: [
        { id: "q1", q: "Var var du i går kväll?", a: "Bokcirkel i Masens dagrum, åtta till tio. Vi läste en deckare, ironiskt nog. Sju elever och en kanelbulle per person." },
        { id: "q2", q: "Vad gjorde Ahlgren på infoteket?", a: "Han kom vid halv sex och lånade historiepärmen. Han skrattade och sa att skolans historia var ”en utmärkt nyckel”. Jag trodde han menade bildligt." },
        { id: "q3", q: "Vem har haft tillgång till skanningen?", requires: ["c_fillogg"],
          a: "Ahlgren frågade exakt samma sak. Jag visade loggen kl. 17.40. När han såg att MHEDIN kopierat filen till ett USB-minne sent en kväll blev han vit i ansiktet. Han frågade om skolan hade någon stor skrivare. Jag sa: plottern i bygghallen.",
          clue: { id: "c_ingrid", title: "Ahlgren såg filloggen", text: "Kl. 17.40 såg Ahlgren att Magnus Hedin kopierat skanningen och frågade efter en stor skrivare. Ingrid nämnde plottern i bygghallen.",
                  type: "vittne", time: "17:40", timeText: "Ahlgren ser filloggen på infoteket och frågar efter plottern." } },
        { id: "q4", q: "Kan du hjälpa oss med chiffret?", requires: ["c_anteckningsbok"],
          a: "Ett förskjutningschiffer! Skriv hela alfabetet, A till Ö, tjugonio bokstäver. Och om nyckeln står i min pärm så är den ett tal. Räkna, flytta bakåt, läs." }
      ]
    }
  ],

  hints: [
    "Ahlgren visste redan på eftermiddagen att skissen var falsk. Läs hans anteckningsbok noga – och tänk på att flera personer har ett namn som börjar på H.",
    "Både chiffernyckeln och koden till ritningsskåpet finns i skolans historiepärm på infoteket i Tunet. Vem kunde skriva ut en skiss i hög kvalitet på skolan?",
    "Jämför Magnus Hedins alibi med jourboken i ladugården och vittnet i gymnastikhallen. Och kom ihåg vad Vera sa om när mackarna stängde."
  ],

  solution: {
    culprit: "p_mats",
    motives: [
      { id: "m1", text: "Magnus Hedin hade bytt ut Zorn-skissen mot en utskrift för att sälja originalet och rädda sitt skuldsatta företag. Ahlgren avslöjade bytet och krävde skissen tillbaka.", correct: true },
      { id: "m2", text: "Birgitta Moberg ville till varje pris stoppa att skissen såldes och lämnade Rättvik.", correct: false },
      { id: "m3", text: "Lennart Hök ville komma åt sigillet, som han anser tillhör Kaplagårdens arv.", correct: false },
      { id: "m4", text: "Elin Rask ville dölja att hon slarvat med taggen till Kullans förråd.", correct: false }
    ],
    keyEvidence: ["c_jourlogg", "c_innebandy", "c_plotterlogg", "c_chiffer", "c_originalet", "c_telefon"],
    innocent: {
      p_birgitta: "Hon hade motiv och kan kopiera Zorn, men hon satt i Stiftsgårdens reception 21.28–22.15, och Ahlgren dog 21.38. Hon har aldrig rört plottern.",
      p_lennart: "Hotbrevet och initialen H pekar på honom, men han sjöng i kören till 21.45 och diskade med kantorn till 22.20 utan att gå ut.",
      p_elin: "Hon öppnade förrådet 23.40 på grund av ett vattenlarm, långt efter mordet. Mellan 21.00 och 22.45 dömde hon biljard inför tolv elever.",
      p_ingrid: "Hon skannade skissen men ledde en bokcirkel i Masen 20–22. Det var hon som visade Ahlgren filloggen som avslöjade Hedin."
    },
    reveal: [
      "Magnus Hedin hittade lådan och förstod snabbt vad den var värd. Hans firma hade 640 000 kronor i skulder, och en anonym samlare bjöd 850 000 för skissen ”utan papper”. Den 2 december kopierade han infotekets skanning och skrev ut den på tonat akvarellpapper i bygghallens plotter. Kl. 06.05 den 3 december bytte han skisserna i Kullans förråd.",
      "Men en utskrift klarar inte en antikvaries UV-lampa. Kl. 15.40 lyste den falska skissen blåvit av optiskt vitmedel – papper från långt efter 1950-talet. Ahlgren sa ingenting, men han tittade på Hedin. Kl. 17.40 såg han filloggen på infoteket, och han lånade historiepärmen. Där hittade han nyckeln till sitt chiffer: elva år, byggnadskommitténs år. MGRRLÖPY blev BYGGAREN.",
      "Kl. 19.06 ringde Ahlgren Hedin från Stiftsgården, och kl. 19.24 kom sms:et: ”21.30 vid stenen. Kom ensam.” Kl. 21.08 lämnade Hedin innebandyn för att ”hämta en laddare”. Ladugårdens jour såg hans pickup köra västerut 21.12. Birgitta Moberg såg Ahlgren ensam och levande vid stenen 21.20.",
      "Vid Stiernhööksstenen krävde Ahlgren skissen tillbaka före kl. 9, annars polis. De bråkade. Hedin slet åt sig UV-lampan och knuffade honom. Ahlgren föll bakåt mot stenen och uret stannade på 21.38. Hedin tog mobilen och körde, med snökedjorna skramlande, österut. Jouren såg pickupen 21.56. Mobilen hamnade i skrotcontainern, UV-lampan glömde han på sätet.",
      "Kl. 22.05 var Hedin tillbaka i hallen, blöt om benen. Hans förklaring om macken föll direkt: alla mackar i Rättvik hade stängt kl. 20.00. Och i hans eget ritningsrör, bakom en kod ur skolans historia, låg originalet från 1907."
    ],
    epilogue: "När plogbilarna till slut öppnar riksväg 70 kör Vera Siljegren själv upp till Stiernhöök, hämtar Magnus Hedin – och ger tillbaka lådan till skolan med orden: ”Öppnas när skolan fyller hundra. Den här gången på riktigt.”"
  }
};
