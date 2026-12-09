// Tomtens vikarie – ländernas jultraditioner
// Varje faktakort har en källa (kalla) för läraren.
window.LANDER = [
  {
    id: "australien", namn: "Australien", ort: "Sydney", flagga: "🇦🇺",
    lokaltid: "Kl. 00.00 – juldagen, 25 december (mitt i sommaren)",
    miljo: {
      himmel: ["#0b1d3a", "#2a5f8f"],
      mark: "#c9a86a",
      sno: false,
      tak: "platt",
      vaggar: ["#e8d8b8", "#f2c7a5", "#9fc7c2"],
      takfarger: ["#b5563a", "#d9a05b"],
      extra: ["palmer", "hav"]
    },
    karaktar: { namn: "Kylie", roll: "Livräddare på Bondi Beach", sprite: "p_australien" },
    halsning: [
      "G'day, vikarien! Snygg luva. Ingen solkräm? Modigt.",
      "Här är det 30 grader på juldagen. Folk grillar, surfar och badar i tomteluva.",
      "Och jag blir inte alls avundsjuk på dig som har snö. Eller jo. Lite."
    ],
    fakta: [
      { rubrik: "Jul i badbyxor", text: "I Australien infaller julen mitt i sommaren. Många firar juldagen på stranden, och på Bondi Beach syns massor av tomteluvor bland surfarna. Grillat och kalla rätter är vanligt på julbordet.", kalla: "https://en.wikipedia.org/wiki/Christmas_in_Australia" },
      { rubrik: "Sång i levande ljus", text: "Carols by Candlelight startade i Melbourne 1938, på initiativ av radioprataren Norman Banks. Tusentals människor sjunger julsånger med tända ljus på julafton. Den stora konserten hålls i Sidney Myer Music Bowl och sänds i tv över hela landet.", kalla: "https://carols.visionaustralia.org/about-us/our-history" }
    ],
    utmaningar: [
      { typ: "val", fraga: "Kylie grillar och badar på juldagen. Vilken årstid är det i Australien i december?", alternativ: ["Vinter", "Höst", "Vår", "Sommar"], ratt: 3, forklaring: "Australien ligger på södra halvklotet, där årstiderna är omvända jämfört med Sverige. Vår midvinter är deras högsommar." },
      { typ: "santfalskt", pastaende: "Carols by Candlelight startade i Sydney, där Kylie jobbar.", svar: false, forklaring: "Traditionen startade i Melbourne 1938 på initiativ av radioprataren Norman Banks. Den stora konserten hålls där i Sidney Myer Music Bowl, och namnet ”Sidney” kan lura vem som helst." },
      { typ: "ordning", fraga: "Midnatt rör sig västerut runt jorden. Sätt städerna i den ordning som midnatt når dem på julnatten.", poster: ["Sydney", "Tokyo", "Manila", "Addis Abeba"], forklaring: "Midnatt kommer först längst österut. Mellan Tokyo och Manila skiljer det bara en timme, men i Addis Abeba får man vänta fem timmar till." }
    ],
    avsked: "Flyg försiktigt! Och kom ihåg: solkräm. Även på renarna."
  },
  {
    id: "japan", namn: "Japan", ort: "Tokyo", flagga: "🇯🇵",
    lokaltid: "Kl. 00.00 – 25 december",
    miljo: {
      himmel: ["#0d0b2e", "#3a2a5c"],
      mark: "#4a4f5a",
      sno: false,
      tak: "pagod",
      vaggar: ["#e9e1d0", "#c94a3a", "#8a6b4f"],
      takfarger: ["#2e3540", "#5a3a2e"],
      extra: ["lyktor", "berg"]
    },
    karaktar: { namn: "Haruto", roll: "Tonåring med kycklinghink och jordgubbstårta", sprite: "p_japan" },
    halsning: [
      "Akta! Det här är en förbeställd hink. Jag köade i fyrtio minuter.",
      "Kyckling i ena handen, jordgubbstårta i andra. Det är julmenyn, typ.",
      "I morgon? Skola. Jul är ingen ledig dag här. Tragiskt, jag vet."
    ],
    fakta: [
      { rubrik: "Kentucky till jul!", text: "År 1974 startade KFC i Japan en julkampanj med slogan \"Kurisumasu ni wa Kentakkii!\", alltså \"Kentucky till jul!\". Den blev en riktig succé. I dag förbeställer många familjer sin julhink med friterad kyckling flera veckor i förväg.", kalla: "https://www.smithsonianmag.com/arts-culture/why-japan-celebrates-christmas-with-kfc-1-161666960/" },
      { rubrik: "Tårta och dejt", text: "Den japanska jultårtan är oftast en lätt sockerkaka med vispgrädde och jordgubbar, i rött och vitt. Julafton räknas som en romantisk kväll för par, ungefär som alla hjärtans dag. Den 25 december är ingen helgdag i Japan.", kalla: "https://www.atlasobscura.com/articles/japanese-christmas-cake" }
    ],
    utmaningar: [
      { typ: "val", fraga: "Haruto köade i fyrtio minuter för sin kycklinghink. Varför är det sådan rusning till KFC i Japan vid jul?", alternativ: ["En reklamkampanj från 1974 blev en jultradition", "Kyckling är Japans nationalrätt året runt", "Det är lag att äta fågel på julafton", "Tomten gör reklam för kyckling i japansk tv"], ratt: 0, forklaring: "Kampanjen ”Kentucky till jul!” blev en sådan succé att många familjer i dag förbeställer sin hink flera veckor i förväg. Ett bevis på att reklam faktiskt kan skapa traditioner." },
      { typ: "santfalskt", pastaende: "Juldagen den 25 december är en allmän helgdag i Japan.", svar: false, forklaring: "I Japan är 25 december en vanlig arbetsdag, och många vuxna jobbar som vanligt. Julen firas mest på julafton, som en mysig och ganska kommersiell fest." },
      { typ: "para", fraga: "Para ihop den japanska julgrejen med rätt beskrivning.", par: [["Kurisumasu ni wa Kentakkii!", "KFC:s slogan från 1974"], ["Jultårtan", "Sockerkaka med grädde och jordgubbar"], ["Julafton", "Romantisk kväll för par"], ["25 december", "Vanlig skol- och jobbdag"]], forklaring: "De flesta japaner är inte kristna, så julen har blivit en egen fest. Julafton liknar mer alla hjärtans dag än en familjehögtid." }
    ],
    avsked: "Merii Kurisumasu! Ta en kycklingbit till Dunder. Han stirrar på hinken."
  },
  {
    id: "filippinerna", namn: "Filippinerna", ort: "Manila", flagga: "🇵🇭",
    lokaltid: "Kl. 00.00 – 25 december, Noche Buena",
    miljo: {
      himmel: ["#1a0f3a", "#5a2a6a"],
      mark: "#6b5a3a",
      sno: false,
      tak: "sadel",
      vaggar: ["#f2d17a", "#7ac2a8", "#e88a6a"],
      takfarger: ["#a33a2a", "#3a6a8a"],
      extra: ["palmer", "lyktor", "ljusslingor"]
    },
    karaktar: { namn: "Ligaya", roll: "Barn med en stor parol-lykta", sprite: "p_filippinerna" },
    halsning: [
      "Maligayang Pasko! Titta, min parol! Jag har gjort stjärnan själv. Nästan.",
      "Vi började spela julmusik i september. September! Vi älskar jul.",
      "Nu ska alla äta Noche Buena mitt i natten. Är du hungrig?"
    ],
    fakta: [
      { rubrik: "Världens längsta jul?", text: "I Filippinerna börjar julstämningen redan i de så kallade \"ber-månaderna\": september, oktober, november och december. Julmusik hörs i affärer i flera månader. Natten mot juldagen äter familjen en stor festmåltid som heter Noche Buena.", kalla: "https://www.cnbc.com/2021/12/21/philippines-the-longest-christmas-celebrations-in-the-world-.html" },
      { rubrik: "Gryningsmässor och stjärnlyktor", text: "Simbang Gabi är nio mässor i gryningen, från 16 till 24 december. Efteråt köper många risbakelser som bibingka och puto bumbong. Den stjärnformade lyktan parol står för Betlehemsstjärnan, och namnet kommer från spanskans farol, lykta.", kalla: "https://en.wikipedia.org/wiki/Simbang_Gabi" }
    ],
    utmaningar: [
      { typ: "ordning", fraga: "Sätt den filippinska julsäsongen i rätt ordning.", poster: ["Julmusiken börjar spelas i september", "Första gryningsmässan, Simbang Gabi, 16 december", "Den nionde mässan, 24 december", "Familjen äter Noche Buena kring midnatt"], forklaring: "Efter gryningsmässorna köper många risbakelser som bibingka och puto bumbong. Den sista mässan hålls på julafton, och sedan väntar festmåltiden Noche Buena." },
      { typ: "santfalskt", pastaende: "Ordet parol kommer från spanskans farol, som betyder lykta.", svar: true, forklaring: "Filippinerna var spansk koloni i flera hundra år, och många ord kommer därifrån. Stjärnformen står för Betlehemsstjärnan, som enligt julberättelsen visade vägen till Jesusbarnet." },
      { typ: "val", fraga: "Ligaya säger att julmusiken började i september. Varför kallas september till december för ”ber-månaderna”?", alternativ: ["De är årets kallaste månader", "Ber betyder jul på filippinska", "Alla fyra månadsnamnen slutar på -ber", "Då börjar berg av julklappar dyka upp"], ratt: 2, forklaring: "September, October, November, December: på engelska slutar alla fyra på -ber. Julstämningen kan alltså pågå i en tredjedel av året!" }
    ],
    avsked: "Ta en parol med dig! Den lyser bättre än din mobilficklampa."
  },
  {
    id: "etiopien", namn: "Etiopien", ort: "Lalibela", flagga: "🇪🇹",
    lokaltid: "Kl. 00.00 – 25 december (men här är julen den 7 januari)",
    miljo: {
      himmel: ["#120d24", "#3d2b4f"],
      mark: "#8a5a3a",
      sno: false,
      tak: "kupol",
      vaggar: ["#b5764a", "#d9b48a", "#9a6040"],
      takfarger: ["#7a4a2a", "#c9a46a"],
      extra: ["berg", "kyrktorn"]
    },
    karaktar: { namn: "Dawit", roll: "Diakon i vit netela-sjal", sprite: "p_etiopien" },
    halsning: [
      "Välkommen, vikarie. Du kommer lite tidigt. Vi firar Genna, vår jul, den 7 januari.",
      "Den etiopisk-ortodoxa kyrkan följer en annan kalender. Så du har två veckors försprång.",
      "En förhandsleverans? Det uppskattar vi. Vi är vana vid att vänta, vi har fastat i veckor."
    ],
    fakta: [
      { rubrik: "Genna den 7 januari", text: "Den etiopisk-ortodoxa kyrkan firar jul, Genna, den 7 januari, eftersom den följer en annan kalender. Före julen fastar många troende i ungefär 40 dagar, ofta räknat som 43, och äter då inga animaliska produkter. Fastan bryts med festmåltid, ofta kycklinggrytan doro wat med det mjuka brödet injera.", kalla: "https://en.wikipedia.org/wiki/Ethiopian_Christmas" },
      { rubrik: "Vitt i Lalibela", text: "Inför Genna samlas stora skaror pilgrimer i Lalibela, känd för sina kyrkor uthuggna ur berget. Många bär vita bomullssjalar som kallas netela. På vissa håll spelar unga också ganna, ett spel med böjd klubba och träboll som påminner om hockey.", kalla: "https://www.roughguides.com/articles/ethiopian-christmas/" }
    ],
    utmaningar: [
      { typ: "val", fraga: "Vilket datum firar den etiopisk-ortodoxa kyrkan jul, Genna?", alternativ: ["6 januari", "7 januari", "24 december", "1 januari"], ratt: 1, forklaring: "Kyrkan följer en annan kalender än den vi använder i Sverige. Från den 25 december är det 13 dagar till Genna, så därför säger Dawit att vikarien har två veckors försprång." },
      { typ: "ordning", fraga: "Vikarien kommer tidigt till Dawit. Sätt händelserna i rätt ordning i tiden.", poster: ["Den cirka 43 dagar långa fastan börjar", "Vikarien lämnar en förhandsleverans den 25 december", "Nyårsafton i Sverige", "Genna: fastan bryts med doro wat och injera"], forklaring: "Räknar man 43 dagar bakåt från den 7 januari hamnar man i slutet av november. Fastan pågår alltså redan när vikarien kommer, och därför säger Dawit att de är vana vid att vänta." },
      { typ: "santfalskt", pastaende: "Under fastan före Genna avstår många troende från kött, mjölk och ägg.", svar: true, forklaring: "Under fastan äter många inga animaliska produkter alls, alltså varken kött, mjölk eller ägg. Därför blir festmåltiden med kycklinggrytan doro wat extra efterlängtad." }
    ],
    avsked: "Fred och välsignelse på din resa. Och glöm inte: vi ses igen den 7 januari."
  },
  {
    id: "ukraina", namn: "Ukraina", ort: "Lviv", flagga: "🇺🇦",
    lokaltid: "Kl. 00.00 – 25 december",
    miljo: {
      himmel: ["#0a1430", "#24406e"],
      mark: "#e8eef5",
      sno: true,
      tak: "sadel",
      vaggar: ["#f0e2c0", "#c9d8e8", "#e8c87a"],
      takfarger: ["#3a5a8a", "#8a3a2a"],
      extra: ["kyrktorn", "ljusslingor"]
    },
    karaktar: { namn: "Babusia Halyna", roll: "Mormor med spindelnätsprydnad", sprite: "p_ukraina" },
    halsning: [
      "Kom in, kom in! Du är alldeles blek. Har du ätit? Du ser ut att inte ha ätit sedan i somras.",
      "Vi väntade på första stjärnan innan vi åt. Tolv rätter, och ingen med kött.",
      "Ta lite kutia. Nej, ta mer. Det där var ingenting."
    ],
    fakta: [
      { rubrik: "Julen bytte datum", text: "I juli 2023 skrev president Zelenskyj under en lag som flyttade Ukrainas officiella jul från 7 januari till 25 december. Samma år firade landet officiellt jul den 25 december för första gången. Den ukrainska ortodoxa kyrkan bytte också datum.", kalla: "https://www.aljazeera.com/news/2023/12/25/ukraine-officially-celebrates-christmas-on-december-25-for-the-first-time" },
      { rubrik: "Tolv rätter och en svala", text: "På julafton, Svjatyj Vetjir, väntar många familjer på första stjärnan innan de äter tolv rätter utan kött. Den första rätten är ofta kutia, vetegröt med honung och vallmofrön. Julsången \"Carol of the Bells\" bygger på den ukrainska sången Sjtjedryk, som handlar om en svala.", kalla: "https://kyivindependent.com/the-12-dishes-of-ukrainian-christmas-eve" }
    ],
    utmaningar: [
      { typ: "santfalskt", pastaende: "Ukrainas officiella jul ligger fortfarande den 7 januari, samma dag som Genna i Etiopien.", svar: false, forklaring: "En lag från juli 2023 flyttade Ukrainas officiella jul till den 25 december, och den ukrainska ortodoxa kyrkan bytte också datum. Därför har Babusia Halyna redan firat julafton när vikarien landar." },
      { typ: "val", fraga: "Babusia Halyna har dukat upp tolv rätter på julafton. Vad gäller för dem?", alternativ: ["Ingen av dem innehåller kött", "Alla är efterrätter", "Varje gäst lagar en egen rätt", "Man äter en rätt i timmen"], ratt: 0, forklaring: "Tolv rätter utan kött kräver en uppfinningsrik kock. Den första rätten är ofta kutia, och man väntar på första stjärnan innan man börjar äta." },
      { typ: "para", fraga: "Para ihop det ukrainska julordet med vad det betyder.", par: [["Svjatyj Vetjir", "Julafton"], ["Kutia", "Vetegröt med honung och vallmofrön"], ["Sjtjedryk", "Sången bakom Carol of the Bells"], ["Första stjärnan", "Signalen att middagen kan börja"]], forklaring: "Sjtjedryk handlar om en svala som flyger in till en familj. På engelska blev melodin Carol of the Bells, som de flesta har hört i filmer." }
    ],
    avsked: "Här, en matlåda för resan. Och en till. Du är för smal för det där jobbet."
  },
  {
    id: "sverige", namn: "Sverige", ort: "Gävle", flagga: "🇸🇪",
    lokaltid: "Kl. 00.00 – juldagen (julafton är redan firad!)",
    miljo: {
      himmel: ["#081226", "#1c3354"],
      mark: "#eef3f8",
      sno: true,
      tak: "sadel",
      vaggar: ["#9a2a20", "#e8d8a8", "#f2f2ea"],
      takfarger: ["#2a2a30", "#5a3a30"],
      extra: ["ljusslingor", "kyrktorn"]
    },
    karaktar: { namn: "Bosse", roll: "Väktare som vaktar Gävlebocken", sprite: "p_sverige" },
    halsning: [
      "Stopp där! Ingen flyger närmare bocken än tio meter. Inte ens tomtens vikarie.",
      "Jag har brandsläckare, ficklampa och termos. Och noll tålamod med tändstickor.",
      "Kalle Anka klockan tre? Missade den. Jobbar. Bocken vaktar inte sig själv."
    ],
    fakta: [
      { rubrik: "Bocken som brinner", text: "Den första Gävlebocken byggdes 1966 på Slottstorget för att locka kunder till butikerna på Söder. Den brann upp redan på nyårsafton. Sedan dess har bocken bränts eller förstörts väldigt många gånger, så i dag är den bevakad.", kalla: "https://en.wikipedia.org/wiki/G%C3%A4vle_goat" },
      { rubrik: "Kalle Anka klockan tre", text: "Sedan 1960 visar SVT \"Kalle Anka och hans vänner önskar god jul\" klockan 15 på julafton. Programmet bygger på en amerikansk Disney-show från 1958. Mellan tre och fyra miljoner svenskar brukar titta.", kalla: "https://www.thelocal.se/20191216/adventcalendar-the-strange-things-that-happen-in-sweden-at-3pm-on-christmas-eve" }
    ],
    utmaningar: [
      { typ: "santfalskt", pastaende: "Den allra första Gävlebocken 1966 stod kvar ända till trettondagen.", svar: false, forklaring: "Den brann upp redan på nyårsafton. Bocken byggdes för att locka kunder till butikerna på Söder, och i dag är den världskänd, mycket tack vare alla gånger den förstörts." },
      { typ: "val", fraga: "Bosse missade det i år. Vad gör miljontals svenskar klockan 15 på julafton?", alternativ: ["Tittar på Kalle Anka", "Vaktar Gävlebocken", "Slår på en vedstock", "Väntar på första stjärnan"], ratt: 0, forklaring: "SVT har visat programmet sedan 1960, och det bygger på en amerikansk Disney-show från 1958. Mellan tre och fyra miljoner svenskar brukar titta." },
      { typ: "ordning", fraga: "Klurig! Sätt jultraditionerna från olika länder i ordning efter när de startade, äldst först.", poster: ["Carols by Candlelight i Melbourne", "Kalle Anka på svensk tv", "Den första Gävlebocken", "KFC:s julkampanj i Japan"], forklaring: "Årtalen är 1938, 1960, 1966 och 1974. Traditioner behöver inte vara urgamla, för ingen av de här är ens hundra år." }
    ],
    avsked: "God jul! Och om du ser någon med tändsticksask: ring mig. Direkt."
  },
  {
    id: "italien", namn: "Italien", ort: "Rom", flagga: "🇮🇹",
    lokaltid: "Kl. 00.00 – 25 december",
    miljo: {
      himmel: ["#100c28", "#33284f"],
      mark: "#6a5a48",
      sno: false,
      tak: "kupol",
      vaggar: ["#d98a4a", "#e8c48a", "#c96a4a"],
      takfarger: ["#a84a2a", "#7a5a3a"],
      extra: ["kyrktorn", "ljusslingor"]
    },
    karaktar: { namn: "La Befana", roll: "Vänlig häxa på kvast med säck", sprite: "p_befana" },
    halsning: [
      "Buonasera! Du flyger i min luftrymd, raring. Jag tar över om tolv dagar.",
      "Den 6 januari är det min tur. Strumpor, godis och lite kol till busungarna.",
      "Jag sopar golvet också. En kvast har fler användningsområden än du tror."
    ],
    fakta: [
      { rubrik: "Häxan som kommer på trettondagen", text: "La Befana är en vänlig gammal häxa som flyger på kvast natten mot den 6 januari, trettondagen. Hon fyller barnens strumpor med godis och små presenter, och busiga barn kan få sockerkol. Enligt legenden bjöd de tre vise männen med henne, men hon var för upptagen med att städa.", kalla: "https://www.italia.it/en/italy/things-to-do/epiphany-in-italy-befana-meaning-and-traditions" },
      { rubrik: "Marknad på Piazza Navona", text: "I Rom hålls en stor julmarknad på Piazza Navona fram till den 6 januari. Då kommer Befana själv och delar ut godis till barnen. Romarna har handlat på julmarknaden i över 200 år.", kalla: "https://www.turismoroma.it/en/node/42121" }
    ],
    utmaningar: [
      { typ: "val", fraga: "Enligt legenden bjöd de tre vise männen med La Befana på sin resa. Varför följde hon inte med?", alternativ: ["Hennes kvast var på service", "Hon var för upptagen med att städa", "Hon var rädd för kameler", "Hon väntade på bättre väder"], ratt: 1, forklaring: "Befana valde städningen framför resan. Kanske är det därför hon fortfarande har kvasten med sig, för den funkar både som flygmaskin och städredskap." },
      { typ: "para", fraga: "Para ihop Befanas jul med rätt beskrivning.", par: [["Strumpan", "Fylls med godis och små presenter"], ["Sockerkol", "Varning till busiga barn"], ["Piazza Navona", "Roms julmarknad med över 200 år på nacken"], ["Trettondagen", "Natten då Befana flyger"]], forklaring: "På Piazza Navona dyker Befana själv upp den 6 januari och delar ut godis. Kolet är numera oftast svart socker, så även busungarna får något sött." },
      { typ: "santfalskt", pastaende: "La Befana delar ut sina presenter på julafton, precis som tomten.", svar: false, forklaring: "Befana kommer natten mot den 6 januari, trettondagen. Det är därför hon säger att hon tar över om tolv dagar." }
    ],
    avsked: "Ciao! Och knyt luvan ordentligt. Vinden över Medelhavet är ingen lek."
  },
  {
    id: "katalonien", namn: "Katalonien, Spanien", ort: "Barcelona", flagga: "🇪🇸",
    lokaltid: "Kl. 00.00 – 25 december, Nadal",
    miljo: {
      himmel: ["#0e1030", "#2e3a6a"],
      mark: "#7a6a52",
      sno: false,
      tak: "platt",
      vaggar: ["#e8b86a", "#f0dcb0", "#c97a5a"],
      takfarger: ["#b84a2a", "#d9a43a"],
      extra: ["hav", "kyrktorn"]
    },
    karaktar: { namn: "Tió", roll: "Tió de Nadal – en pratande vedstock med röd mössa", sprite: "p_tio" },
    halsning: [
      "Hola! Ja, jag är en vedstock. Ja, jag pratar. Nej, du får inte elda med mig.",
      "Jag har ätit apelsinskal och bröd sedan den 8 december. Jag är så mätt.",
      "I kväll slår barnen på mig med pinnar och sjunger. Sedan kommer godiset ut under filten. Fråga inte hur."
    ],
    fakta: [
      { rubrik: "Vedstocken som \"bajsar\" godis", text: "Tió de Nadal är en vedstock med ansikte och röd mössa. Familjen matar Tió från den 8 december och håller den varm med en filt. På julafton slår barnen på stocken med pinnar och sjunger, och sedan hittar de godis som turrón under filten.", kalla: "https://www.barcelona.cat/nadal/en/traditions/christmas-traditions" },
      { rubrik: "Gubben i hörnet", text: "I katalanska julkrubbor gömmer sig ofta en caganer, en figur som sitter på huk och gör sina behov. Traditionen går tillbaka till åtminstone 1700-talet. I dag finns caganer-figurer av fotbollsstjärnor, politiker och popstjärnor.", kalla: "https://barcelona.cat/culturapopular/en/festivals-and-traditions/festival-characters-and-elements/caganer" }
    ],
    utmaningar: [
      { typ: "ordning", fraga: "Sätt Tiós december i rätt ordning.", poster: ["Familjen börjar mata Tió den 8 december", "Tió äter apelsinskal och bröd i flera veckor", "Julafton: barnen slår på Tió med pinnar och sjunger", "Barnen lyfter på filten och hittar godiset"], forklaring: "Under hela tiden hålls Tió varm under en filt. Ju bättre Tió tas om hand, desto mer godis sägs den ge på julafton." },
      { typ: "val", fraga: "Vad hittar barnen under Tiós filt på julafton?", alternativ: ["Apelsinskal", "Godis som turrón", "En caganer", "Kol av socker"], ratt: 1, forklaring: "Turrón är ett sött godis som liknar nougat. Apelsinskalen är det Tió äter, och det som kommer ut är betydligt godare." },
      { typ: "santfalskt", pastaende: "Det finns caganer-figurer som föreställer kända personer.", svar: true, forklaring: "Caganer-traditionen går tillbaka till åtminstone 1700-talet. I dag görs figurer av fotbollsstjärnor, politiker och popstjärnor, och det ses mest som folkhumor." }
    ],
    avsked: "Adéu! Om du har en apelsin över får du gärna lämna skalet. Bara säger det."
  },
  {
    id: "island", namn: "Island", ort: "Reykjavík", flagga: "🇮🇸",
    lokaltid: "Kl. 00.00 – 25 december (bara några timmar dagsljus)",
    miljo: {
      himmel: ["#05101f", "#13304a"],
      mark: "#f2f6fa",
      sno: true,
      tak: "sadel",
      vaggar: ["#c93a3a", "#f0f0e8", "#3a6a8a"],
      takfarger: ["#2a3a4a", "#8a2a2a"],
      extra: ["norrsken", "berg"]
    },
    karaktar: { namn: "Julkatten", roll: "Jólakötturinn – en enorm, fluffig katt", sprite: "p_julkatten" },
    halsning: [
      "Mjaaau. En vikarie. Låt mig titta på dig. Är den där hoodien ny?",
      "Jag äter folk som inte fått nya kläder till jul. Det är inget personligt. Det är tradition.",
      "Okej, den ser ny ut. Du får leva. Gå vidare innan jag ändrar mig."
    ],
    fakta: [
      { rubrik: "Tretton busiga jultomtar", text: "På Island finns 13 jólasveinar, jultomtar som kommer från bergen en i taget. Den förste, Stekkjastaur, kommer natten mot den 12 december, och den siste, Kertasníkir, kommer på julafton. Barn ställer en sko i fönstret varje natt och får godis, eller en ruttnande potatis om de varit busiga.", kalla: "https://en.wikipedia.org/wiki/Yule_Lads" },
      { rubrik: "Katten och bokfloden", text: "Jólakötturinn är en jättelik katt som enligt folktron äter den som inte fått några nya kläder till jul. På julafton får många islänningar böcker och läser hela kvällen. Traditionen kallas Jólabókaflóð, julbokfloden.", kalla: "https://www.re.is/blog/christmas-traditions" }
    ],
    utmaningar: [
      { typ: "val", fraga: "Isländska barn ställer en sko i fönstret varje natt, från natten mot 12 december till och med julafton. Hur många nätter blir det?", alternativ: ["11", "12", "13", "24"], ratt: 2, forklaring: "Räkna med båda ändarna: 12 till 24 december blir 13 nätter. Det blir en natt för varje jólasveinn, eftersom de kommer en i taget." },
      { typ: "para", fraga: "Para ihop den isländska julfiguren eller traditionen med rätt beskrivning.", par: [["Stekkjastaur", "Kommer först, natten mot 12 december"], ["Kertasníkir", "Den siste jultomten"], ["Jólakötturinn", "Äter den som inte fått nya kläder"], ["Jólabókaflóð", "Böcker och läsning på julafton"]], forklaring: "Hoppas vikariens hoodie verkligen var ny. Jólabókaflóð betyder julbokfloden, och många islänningar läser hela julaftonskvällen." },
      { typ: "santfalskt", pastaende: "Ett isländskt barn som varit busigt kan hitta en ruttnande potatis i skon.", svar: true, forklaring: "Snälla barn får godis i skon. Jämför med Italien, där busiga barn i stället kan få kol av Befana." }
    ],
    avsked: "Spring nu. Och nästa år vill jag se nya vantar. Jag håller koll."
  },
  {
    id: "venezuela", namn: "Venezuela", ort: "Caracas", flagga: "🇻🇪",
    lokaltid: "Kl. 00.00 – 25 december",
    miljo: {
      himmel: ["#140c30", "#3a2560"],
      mark: "#5a6a3a",
      sno: false,
      tak: "platt",
      vaggar: ["#f0c04a", "#5ab0c9", "#e87a5a"],
      takfarger: ["#a8402a", "#3a7a5a"],
      extra: ["berg", "palmer", "ljusslingor"]
    },
    karaktar: { namn: "Valentina", roll: "Tonåring på rullskridskor", sprite: "p_venezuela" },
    halsning: [
      "¡Feliz Navidad! Akta tårna, jag har inga bromsar. Typ.",
      "I december rullar vi till morgonmässan på skridskor. Släden är så förra året.",
      "Hemma knyter hela familjen hallacas. Jag är bäst på att äta dem."
    ],
    fakta: [
      { rubrik: "Rullskridskor till mässan", text: "I Caracas har det länge varit tradition att åka rullskridskor till de tidiga julmässorna, Misas de Aguinaldo, mellan 16 och 24 december. Seden går tillbaka till 1950-talet. I vissa områden har gator stängts för bilar på morgonen så att skridskoåkarna får plats.", kalla: "https://www.latinpost.com/articles/4882/20131217/christmas-latin-christmas-caracas-venezuela-venezuela-misas-de-aguinaldo-roller-skating-on-christmas.htm" },
      { rubrik: "Hallacas och gaita", text: "Hallacas är julens viktigaste rätt: majsdeg med fyllning som lindas in i bananblad, knyts ihop och kokas. Hela familjen hjälps åt och gör ofta väldigt många på en gång. Till julen hör också gaita, festlig musik från delstaten Zulia och staden Maracaibo.", kalla: "https://theworld.org/stories/2016-12-23/venezuelan-christmas-isnt-christmas-without-hallaca" }
    ],
    utmaningar: [
      { typ: "val", fraga: "Valentina rullar till morgonmässan. Varför har vissa gator i Caracas stängts för bilar tidigt på morgonen i december?", alternativ: ["För att hallacas ska kunna svalna på gatan", "För att det är förbjudet att köra bil i december", "För att skridskoåkare ska få plats på väg till mässan", "För att gaitaband ska kunna spela mitt i gatan"], ratt: 2, forklaring: "De tidiga julmässorna heter Misas de Aguinaldo och hålls mellan 16 och 24 december. Seden att åka rullskridskor dit går tillbaka till 1950-talet." },
      { typ: "ordning", fraga: "Sätt stegen när familjen gör hallacas i rätt ordning.", poster: ["Gör degen av majsmjöl", "Bre ut degen på bananbladet och lägg i fyllningen", "Vik ihop och knyt paketet", "Koka hallacas"], forklaring: "Familjen gör ofta väldigt många hallacas på en gång. Därför blir det ett löpande band där alla har sin uppgift, och Valentina har uppenbarligen valt sista steget: att äta." },
      { typ: "santfalskt", pastaende: "Julmusiken gaita kommer ursprungligen från Maracaibo-trakten i delstaten Zulia.", svar: true, forklaring: "Gaita är festlig musik som hör julen till i Venezuela. Att stilen kommer från ett visst område visar att jultraditioner kan vara lokala även inom ett land." }
    ],
    avsked: "¡Chao! Om släden går sönder kan du låna mina skridskor. Lycka till med uppförsbackarna."
  },
  {
    id: "mexiko", namn: "Mexiko", ort: "Oaxaca", flagga: "🇲🇽",
    lokaltid: "Kl. 00.00 – 25 december, Navidad",
    miljo: {
      himmel: ["#1a0c2e", "#4a2050"],
      mark: "#7a5a3a",
      sno: false,
      tak: "platt",
      vaggar: ["#e8508a", "#3ab0a0", "#f0b83a"],
      takfarger: ["#c9502a", "#5a3aa0"],
      extra: ["kaktusar", "lyktor", "kyrktorn"]
    },
    karaktar: { namn: "Mateo", roll: "Barn med en stjärnformad piñata", sprite: "p_mexiko" },
    halsning: [
      "¡Hola! Vill du slå på piñatan? Du får ha ögonbindel. Och jag står långt bort.",
      "I nio kvällar har vi gått från hus till hus i Las Posadas. Mina ben är slut.",
      "Och i förrgår, på rädisornas natt, såg jag en hel julkrubba gjord av rädisor. Rädisor!"
    ],
    fakta: [
      { rubrik: "Las Posadas", text: "Las Posadas firas i nio kvällar, från 16 till 24 december. Man spelar upp hur Maria och Josef letade efter husrum och går i procession från hus till hus. Ofta slutar kvällen med en piñata. Den traditionella stjärnan med sju uddar sägs stå för de sju dödssynderna.", kalla: "https://en.wikipedia.org/wiki/Las_Posadas" },
      { rubrik: "Rädisornas natt", text: "Den 23 december hålls Noche de Rábanos på torget i Oaxaca. Konstnärer snidar stora rädisor till figurer och hela julkrubbor. Stadens borgmästare gjorde tävlingen till en årlig tradition 1897.", kalla: "https://www.smithsonianmag.com/travel/why-radish-carving-has-become-popular-holiday-event-oaxaca-180971096/" }
    ],
    utmaningar: [
      { typ: "val", fraga: "Mateos piñata är en stjärna med sju uddar. Vad sägs uddarna traditionellt stå för?", alternativ: ["Veckans sju dagar", "De sju haven", "De sju kvällarna av Las Posadas", "De sju dödssynderna"], ratt: 3, forklaring: "Uddarna sägs stå för de sju dödssynderna, och när man slår sönder piñatan besegrar man det onda och belönas med godiset inuti. Las Posadas pågår för övrigt i nio kvällar, inte sju." },
      { typ: "para", fraga: "Para ihop den mexikanska traditionen med rätt beskrivning.", par: [["Las Posadas", "Nio kvällar, 16–24 december"], ["Processionen från hus till hus", "Visar hur Maria och Josef letade efter husrum"], ["Noche de Rábanos", "Snidade rädisor på torget i Oaxaca"], ["Piñatan", "Avslutar ofta kvällen"]], forklaring: "Ordet posada betyder ungefär härbärge. Kvällarna påminner om julberättelsen, där Maria och Josef inte fick plats någonstans." },
      { typ: "santfalskt", pastaende: "Rädistävlingen i Oaxaca blev en årlig tradition först på 2000-talet.", svar: false, forklaring: "Stadens borgmästare gjorde tävlingen årlig redan 1897. Den är alltså äldre än både Carols by Candlelight och Gävlebocken." }
    ],
    avsked: "¡Feliz Navidad! Nu hem till Nordpolen. Tomten väntar, och han har säkert slut på näsdukar."
  }
];
