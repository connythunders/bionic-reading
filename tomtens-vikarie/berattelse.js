// berattelse.js – manus till "Tomtens vikarie"
// Sätter window.STORY. Inga externa beroenden.
window.STORY = {
  titel: "Tomtens vikarie",
  undertitel: "En natt. Elva länder. Noll erfarenhet.",

  intro: [
    { vem: "berattare", text: "Nordpolen, julafton, kl. 07:12. Allt är klart. Klapparna är packade. Släden är vaxad. Det finns bara ett litet problem." },
    { vem: "tomten", text: "Gnuttan... jag ser ett ljus... det är så vackert... är det där min mormor?" },
    { vem: "gnuttan", text: "Det är taklampan. Du har 39,2. Det är influensa, inte slutet." },
    { vem: "tomten", text: "Säg till barnen att jag älskade dem. Och att termosen ska ärvas av Blixten." },
    { vem: "gnuttan", text: "Okej. Kaffe nummer tre. Vi löser det här. Vi har fjorton timmar och en hel planet. Inga problem. INGA PROBLEM." },
    { vem: "berattare", text: "Gnuttan ringde alla. Påskharen hade semester. Tandfén svarade inte. Tre av tomtens kusiner hade också influensa, lite misstänkt." },
    { vem: "berattare", text: "Till slut hittade hon en ansökan längst ner i högen. En femtonåring. Erfarenhet: tidningsbud, en sommar. Referens: ”kom oftast i tid”." },
    { vem: "gnuttan", text: "Du delade ut tidningar i ur och skur i sex veckor? Hittade rätt brevlåda i mörker? Du är anställd." },
    { vem: "vikarien", text: "Vänta, jag kom hit för att jag trodde att det var en julmarknad med gratis glögg." },
    { vem: "gnuttan", text: "Det finns glögg. Efter jobbet. Här är en luva. Den är lånad, så tappa den inte. Den är äldre än internet." },
    { vem: "dunder", text: "Är det DEN där? Vi ska flyga runt jorden med någon som inte ens har körkort för moped?" },
    { vem: "blixten", text: "LET'S GOOO! Jag ser en vinnare! Jag ser en LEDARE! Jag har läst om dig i en bok som heter ”Du är redan tillräcklig”!" },
    { vem: "dunder", text: "Jag flyger ingenstans utan snacks. Det står i mitt avtal." },
    { vem: "vikarien", text: "Har renar avtal?" },
    { vem: "gnuttan", text: "Han skrev det själv. Med krita. På en dörr. Vi låter honom tro. Sätt dig, vi lyfter om fyra minuter." },
    { vem: "tomten", text: "(svagt från sovrummet) Ta... hand om... min släde... och sätt inte på någon konstig musik i den." }
  ],

  tutorial: [
    { vem: "gnuttan", text: "Snabbkurs, för vi har ingen tid. Piltangenterna eller W och S styr släden upp och ner. På mobil drar du med fingret." },
    { vem: "gnuttan", text: "Mellanslag eller klick släpper en klapp. Sikta på skorstenarna. Inte på taket bredvid. Inte på grannens katt." },
    { vem: "dunder", text: "Plocka pepparkakorna. De är pengar. Och om några försvinner så var det absolut inte jag." },
    { vem: "gnuttan", text: "Undvik drönare, flygplan, ugglor och stormmoln. Ugglorna är inte elaka, de är bara väldigt dåliga på att titta åt sidan." },
    { vem: "blixten", text: "Och glöm inte JULSTÄMNINGEN! Den är slädens livskraft! Om den tar slut faller vi! Men det gör vi inte! För vi TROR!" },
    { vem: "gnuttan", text: "Han har rätt, tyvärr. Julstämningen får inte ta slut. Lycka till. Jag sitter här med headset och ångest." }
  ],

  radio: {
    start: [
      { vem: "gnuttan", text: "Kontrolltornet här. Släden syns på radarn. Försök att inte göra något korkat." },
      { vem: "blixten", text: "LET'S GOOO! Det här är vår dag! Varje dag är vår dag!" },
      { vem: "dunder", text: "Har någon packat snacks? Jag frågar för en kompis. Kompisen är jag." },
      { vem: "gnuttan", text: "Kaffe fyra. Fokus. Du klarar det här. Jag säger det mest till mig själv." },
      { vem: "tomten", text: "(hosta) Gnuttan säger att jag ska vila. Jag vilar. Jag tittar bara på radarn. Vilande." },
      { vem: "vikarien", text: "Okej. Det är som att cykla med tidningar. Fast i 900 km/h. Och utan cykel." },
      { vem: "blixten", text: "Andas in julstämning! Andas ut tvivel! Nej Dunder, inte på mig!" },
      { vem: "dunder", text: "Jag vill bara säga att jag inte skrev på för vind i ansiktet." }
    ],
    traffserie: [
      { vem: "blixten", text: "TRÄFF! TRÄFF! Jag gråter! Det är bara is i ögat, men jag gråter!" },
      { vem: "gnuttan", text: "Okej, det där var faktiskt bra. Låtsas att jag inte sa det." },
      { vem: "tomten", text: "(från sängen) Den tekniken... den känner jag igen... det är min!" },
      { vem: "dunder", text: "Fint. Imponerande. Belöningen kan vara en kanelbulle. Till mig." },
      { vem: "vikarien", text: "Nio år av pappersbollar mot klassrummets papperskorg. Äntligen lönar det sig." },
      { vem: "blixten", text: "Du är inte en vikarie! Du är en MÄSTARE! Jag gör en t-shirt!" },
      { vem: "gnuttan", text: "Leveransstatistiken går upp. Jag har aldrig varit så känslosam för ett diagram." },
      { vem: "dunder", text: "Okej, jag erkänner. Lite bra. Säg inte till Blixten, han blir outhärdlig." }
    ],
    krock: [
      { vem: "dunder", text: "AJ! Jag vill tala med en chef. Är det du? Då vill jag tala med en annan chef." },
      { vem: "gnuttan", text: "Var det en drönare? Säg att det inte var en drönare. Det var en drönare." },
      { vem: "blixten", text: "Ingen fara! Misstag är bara lärdomar i rolig hatt!" },
      { vem: "tomten", text: "(hostar) Jag krockade också första året. Med en kyrktupp. Vi pratar inte än idag." },
      { vem: "vikarien", text: "Det där syntes inte. Det var helt klart inte där för en sekund sedan." },
      { vem: "dunder", text: "Jag såg mitt liv passera revy. Det var mest snacks." },
      { vem: "gnuttan", text: "Försäkringsbolaget kommer att älska det här. Eller inte. Mest inte." },
      { vem: "blixten", text: "Den ugglan såg oss inte, och det är okej! Vi förlåter ugglan! Vi växer!" }
    ],
    lagstamning: [
      { vem: "gnuttan", text: "Julstämningen sjunker. Släden låter som pappas bil i backe. Sikta på skorstenar!" },
      { vem: "blixten", text: "Tänk glada tankar! Pepparkakor! Ledigt i två veckor! Ingen läxa!" },
      { vem: "dunder", text: "Jag känner mig ungefär som en mobil på 3 procent. Utan laddare. I skogen." },
      { vem: "tomten", text: "(svagt) Släpp klappar... det ger stämning... lita på mig... jag har gjort det i 400 år." },
      { vem: "vikarien", text: "Okej. Lugn. Det här är som ett prov man inte pluggat till. Det går ofta ändå." }
    ],
    slut: [
      { vem: "gnuttan", text: "Landet närmar sig. Förbered landning. Och snälla, landa på marken den här gången." },
      { vem: "dunder", text: "Mark! Äntligen! Finns det en kiosk där nere? Jag ser en kiosk. Jag hoppas på en kiosk." },
      { vem: "blixten", text: "Vilken flygning! Jag vill ge dig en high five, men jag har hovar!" },
      { vem: "tomten", text: "(från sängen) Bra jobbat. Jag hade gjort det snyggare. Men bra." },
      { vem: "vikarien", text: "Hur bromsar man den här? Gnuttan? Var är bromsen? GNUTTAN?" },
      { vem: "gnuttan", text: "Du säger ”prrr”. Tyst. Bestämt. Som när en förälder säger ”vi får se”." }
    ]
  },

  efterLand: {
    australien: [
      { vem: "dunder", text: "Trettio grader på julafton. Jag har päls. Jag har ett vinterbaserat yrke. Jag svettas i ställen jag inte visste att jag hade." },
      { vem: "vikarien", text: "Livräddaren sa att jag har solkräm på näsan nu. Jag ser ut som en tomte som gett upp." },
      { vem: "blixten", text: "Jul på stranden! Vi utvecklas! Vi är inte längre bara snörenar, vi är ALLVÄDERSRENAR!" }
    ],
    japan: [
      { vem: "vikarien", text: "Stekt kyckling och jordgubbstårta på julafton. Okej, det låter som min drömmeny faktiskt." },
      { vem: "dunder", text: "De gav mig inte kycklingen. De gav mig ett leende. Ett leende är inte ett snacks, folk." },
      { vem: "gnuttan", text: "Bra jobbat. Tre länder kvar till min nästa kaffe. Nej, vänta, jag tar den nu." }
    ],
    filippinerna: [
      { vem: "blixten", text: "De där parol-lyktorna! Alla ljusen! Jag känner mig som en stjärna! För det ÄR jag!" },
      { vem: "vikarien", text: "De har firat jul sedan september. September! Min familj hinner inte ens köpa julklappar innan den 23:e." },
      { vem: "dunder", text: "Det luktar mat överallt. Det är en form av tortyr. Vacker tortyr." }
    ],
    etiopien: [
      { vem: "gnuttan", text: "Påminnelse: här firas jul den 7 januari. Det är en förhandsleverans. Ingen öppnar något i förväg." },
      { vem: "vikarien", text: "Så jag är två veckor för tidigt? Första gången jag är för tidigt till något i hela mitt liv." },
      { vem: "blixten", text: "Personlig utveckling! Vikarien kom i tid! Skriv in det i CV:t!" }
    ],
    ukraina: [
      { vem: "vikarien", text: "Mormor gav mig en spindelnätsprydnad. Jag var säker på att det var en riktig spindel i en sekund." },
      { vem: "dunder", text: "Hon gav mig också mat. Jag har bestämt mig. Jag flyttar in hos mormor." },
      { vem: "gnuttan", text: "Du flyttar ingenstans. Du har fyrtio miljoner skorstenar kvar." }
    ],
    sverige: [
      { vem: "vikarien", text: "Gävlebocken står kvar! Väktaren såg på mig som om jag var en misstänkt. Jag bar en tomteluva. Det hjälpte inte." },
      { vem: "dunder", text: "Hemma! Och de har kanelbullar, lussekatter och pepparkakor. Kan vi stanna? Vi stannar." },
      { vem: "tomten", text: "(från sängen) Sverige... hälsa på Kalle Anka för mig... klockan tre... han väntar." }
    ],
    italien: [
      { vem: "vikarien", text: "Befana flyger också med en säck. Hon gav mig flygtips. Hon sa att kvasten har bättre bränsleekonomi." },
      { vem: "blixten", text: "Hon är fantastisk! Hon är en INFLUENCER för luftburen leverans!" },
      { vem: "dunder", text: "Hon har ingen ren. Hon behöver ingen ren. Jag känner mig lite hotad nu." }
    ],
    katalonien: [
      { vem: "vikarien", text: "Jag har precis pratat med en vedträstock som har filt och mössa. Och han hade bättre koll på allt än jag." },
      { vem: "dunder", text: "Tió fick mat hela december. Jag är en levande ren och har fått en morot. Jag bara säger det." },
      { vem: "gnuttan", text: "Kan vi fokusera? Vi har inte tid att bli avundsjuka på möbler." }
    ],
    island: [
      { vem: "dunder", text: "Den katten. Den katten var STOR. Den tittade på mig som om jag var en räkmacka." },
      { vem: "vikarien", text: "Julkatten tar bara dem som inte fått nya kläder. Bra att jag fick en luva. Lånad, men ändå." },
      { vem: "blixten", text: "Jag var inte rädd! Jag stod helt still för att visa respekt! I tio minuter!" }
    ],
    venezuela: [
      { vem: "vikarien", text: "De åker rullskridskor till julmässan! Om jag fick rulla till skolan skulle jag aldrig komma sent igen." },
      { vem: "blixten", text: "Jag vill ha rullskridskor! Fyra stycken! En per hov! LET'S ROLL!" },
      { vem: "gnuttan", text: "Absolut inte. Försäkringen täcker inte renar på hjul. Jag har kollat." }
    ],
    mexiko: [
      { vem: "vikarien", text: "Piñatan hade sju uddar. Barnet förklarade att de står för saker man ska slå bort. Jag slog bort min matteångest." },
      { vem: "dunder", text: "Godiset ramlade ut över hela marken. Jag var snabb. Jag ångrar ingenting." },
      { vem: "gnuttan", text: "Sista landet. Nu åker vi hem. Om jag håller mig vaken. Kaffe nio. Det här är ett liv." }
    ]
  },

  verkstad: [
    "Välkommen till verkstaden! Jag är Pepparkaks-Pelle. Allt här kostar pepparkakor. Nej, du får inte prova att äta valutan.",
    "Turbohavre, magneter, västar. Allt du behöver för att inte göra om förra flygningen. Vi pratar inte om förra flygningen.",
    "Renarna har bett om massage och lönehöjning. Jag sa nej till båda. Men jag kan sälja dig en reflexväst.",
    "Jag har inget kvitto, ingen garanti och ingen ångerrätt. Men jag har ett väldigt tryggt handslag.",
    "Dunder har varit här tre gånger idag och frågat om turbohavre går att äta. Det går. Men det är en dålig idé.",
    "Ser ut att vara lite repor på släden. Jag ska inte döma. Jag ska bara skriva ner allt i en anteckningsbok.",
    "Säljer allt utom min stol. Den har jag haft sedan 1743. Den är formad efter mig nu.",
    "Kompassen visar alltid rätt. Till skillnad från förälderns GPS i bilen, som alltid hittar en ”genväg” via en grusväg."
  ],

  uppgraderingar: {
    turbohavre: "Havre med extra allt. Renarna flyger snabbare och säger att de mår bättre än någonsin. Tveksamt.",
    magnetbjallra: "Bjällran drar till sig pepparkakor. Även de du inte såg. Även Dunders gömda.",
    dubbelsack: "Två säckar. Dubbla klappar. Samma rygg. Pelle lovar att det inte gör ont. Pelle har ingen rygg.",
    reflexvast: "Gul väst till renarna. Tål en krock till. Blixten kallar den sin ”superhjältedräkt”.",
    kompass: "Nordstjärnekompassen pekar på nästa skorsten. Som en GPS, fast den säger aldrig ”omräknar”.",
    lagning: "Pelle fixar släden och fyller på julstämning. Med lite glögg, en julsång och en stor kram."
  },

  final: {
    guld: [
      { vem: "berattare", text: "Nordpolen, juldagen, kl. 05:58. Släden landar. Inte en enda klapp kvar i säcken. Gnuttan har tappat räkningen på koppar." },
      { vem: "gnuttan", text: "Alla klappar. Alla länder. Noll klagomål. Jag gråter. Det är inte kaffe den här gången. Okej, lite kaffe." },
      { vem: "tomten", text: "(kommer ut i morgonrock) Jag känner mig frisk! Det var nog ditt arbete som botade mig! Eller alvedonen." },
      { vem: "blixten", text: "LET'S GOOOOOOOOO! Jag visste det! Jag sa det redan i morse! Jag har skärmdumpar!" },
      { vem: "dunder", text: "Jag har förlorat tre kilo och vunnit ett nytt perspektiv på livet. Var finns frukosten?" },
      { vem: "tomten", text: "Jag behöver en ny ställföreträdare. Fast jobb. Lön i pepparkakor. Fri glögg. Vad säger du?" },
      { vem: "vikarien", text: "Kan jag få tänka på det? Jag måste fråga mina föräldrar. Och gruppchatten." },
      { vem: "gnuttan", text: "Det är okej. Vi kan vänta. Men bara till nästa julafton. Kaffe tolv? Nej. Jag går och lägger mig." }
    ],
    silver: [
      { vem: "berattare", text: "Nordpolen, juldagen, kl. 06:20. Släden landar lite snett. Säcken är nästan tom. Gnuttan andas ut." },
      { vem: "gnuttan", text: "De flesta fick sina klappar. Det är ett väldigt bra resultat för någon som igår hade jobbat sex veckor i livet." },
      { vem: "tomten", text: "(snörvlar) Bra jobbat! Jag hade nog gjort det i samma tid. Jag har rekord. Men du... du var bra." },
      { vem: "dunder", text: "Nästa gång vill jag ha en egen snacksbudget. Jag har redan skrivit ett argt meddelande i renarnas gruppchatt." },
      { vem: "blixten", text: "Silver betyder bara att guldet väntar nästa år! Vi har en PLAN!" }
    ],
    brons: [
      { vem: "berattare", text: "Nordpolen, juldagen, kl. 07:03. Släden landar. Det luktar lite bränt. Ingen vet riktigt varifrån." },
      { vem: "gnuttan", text: "Några barn fick klappar. Några barn fick... stämningsfulla minnen. Det räknas också. Typ." },
      { vem: "tomten", text: "Du flög runt jorden på en natt utan träning. Jag tappade säcken i Madrid mitt första år. Vi är kollegor nu." },
      { vem: "dunder", text: "Jag lever. Det var mitt enda mål. Jag har uppnått mitt mål." },
      { vem: "blixten", text: "Brons är också en metall! Den finns i STATYER! Vi är praktiskt taget en staty!" }
    ],
    kaos: [
      { vem: "berattare", text: "Nordpolen, juldagen, kl. 08:15. Släden landar mest av ren tur. Det finns fortfarande klappar i säcken. Ganska många." },
      { vem: "gnuttan", text: "Jag har fått mejl från fyra kontinenter. Och en från en uggla. Ugglan var faktiskt ganska trevlig." },
      { vem: "tomten", text: "(i morgonrock) Vet du vad? Du hoppade in när ingen annan gjorde det. Det är det som är julanda." },
      { vem: "dunder", text: "Det var den sämsta och bästa natten i mitt liv. Mest den sämsta. Men jag fick godis i Mexiko." },
      { vem: "blixten", text: "Det här var inte ett misslyckande! Det var en FÖRSTA VERSION!" },
      { vem: "gnuttan", text: "Kom tillbaka nästa år. Vi börjar med träningen i augusti. Jag tar med kaffe. Mycket kaffe." }
    ]
  },

  ranker: [
    { min: 0, titel: "Lärling i luvan", text: "Du har en luva. Den är lånad. Men du är med, och det är där allt börjar." },
    { min: 2000, titel: "Slädpraktikant", text: "Du hittar skorstenar oftare än du missar dem. Dunder har slutat himla med ögonen. Nästan." },
    { min: 4500, titel: "Paketpilot", text: "Stadigt, snabbt och nästan alltid rätt hus. Gnuttan har sparat ditt nummer i mobilen." },
    { min: 7000, titel: "Biträdande tomte", text: "Tomten har börjat fråga dig om råd. Det är både fint och lite oroande." },
    { min: 9000, titel: "Legendarisk vikarie", text: "Renarna skriver sånger om dig. Blixten har gjort en t-shirt. Dunder delade sina snacks. Det har aldrig hänt." }
  ],

  gameover: [
    { vem: "berattare", text: "Julstämningen tog slut. Släden landade mjukt i en snödriva. Mest snö. Lite skam." },
    { vem: "dunder", text: "Jag ligger här och väntar. Om någon vill rädda mig, så är det bra. Om någon har snacks, så är det bättre." },
    { vem: "blixten", text: "Det här är inte slutet! Det är en COMEBACK-SAGA! Det är bara mitten av filmen!" },
    { vem: "gnuttan", text: "Okej. Andas. Vi startar om från senaste landet. Jag hämtar kaffe. Det här är inget hinder. Det är bara ett... jo, det är ett hinder." }
  ]
};
