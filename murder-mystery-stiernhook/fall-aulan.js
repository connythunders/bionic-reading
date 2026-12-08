// Mysteriet på Stiernhöök – Fall 1: Sista ridån i aulan (Lätt)
//
// TIDSLINJE (för författaren – allt i fallet stämmer mot denna)
// 16:10  Annika besöker arkivet i Kullan och frågar vad Harald lånat (röd pärm "Namnbytet 2007").
// 18:00  Rolle låser upp grinden till ljusbryggan.
// 18:30  Generalrepetitionen börjar i Masens aula.
// 19:00  Bibbi ber receptionen på Stiftsgården om Haralds rumsnyckel – nekas.
// 20:20  Harald kortar luciatåget till 6 min. Siri skriver "Över min döda kropp!" på whiteboarden.
// 20:40  Rolle och Harald grälar om strålkastaren.
// 20:50  Bibbi grälar med Harald i foajén ("du har stulit min forskning").
// 21:05  Bibbi går ner till strandens gångväg.
// 21:10  Harald sms:ar Siri: "Du får dina 12 minuter."
// 21:15  Genrepet slut. Bibbi river en korrektursida vid bryggan. Rolle lämnar grinden öppen åt Harald.
// 21:25  Siri går till kyrkan med lucialinnen. Bibbi hämtar marschaller på Stiftsgården.
// 21:28  Mats ugnslogg (sedan var 12:e minut: 21:40, 21:52, 22:04, 22:16).
// 21:30  Rolle går till tvättstugan i Masens källare (Ella ser honom 21:35–22:10).
// 21:31  Annika skriver ut 120 program i infoteket (klart 21:37).
// 21:35  Siri på orgelläktaren i kyrkan med organisten (till 22:10).
// 21:40  Bibbi tänder marschaller vid Stiernhööksstenen.
// 21:41  Annika släcker i infoteket och går mot Masen (Noah ser).
// 21:44  Annika in genom scenentrén. 21:46 uppe på ljusbryggan, gräl om pärmen.
// 21:48  Elever fotar Bibbi vid stenen.
// 21:52  Harald faller (klockans falllarm). Annikas jubileumsnål lossnar på bryggan.
// 21:54  Annika lämnar aulan med den röda pärmen. 21:55 Mats ser henne genom köksfönstret.
// 21:56  Livestream från Logen visar ljus kappa med röd pärm på väg mot Tunet.
// 21:58  Annika tillbaka i Tunet. 21:59–22:03 dokumentförstöraren går.
// 22:06  Annika skriver ut "Tal_rattelse" – för att få en logg.
// 22:10  Rolle klar med torktumlaren. Bibbi tillbaka på Stiftsgården.
// 22:12  Rolle hittar Harald. 22:13 larmar 112. 22:20 Vera Siljegren ringer skolan.

window.MM_CASE = {
  id: "aulan",
  title: "Sista ridån i aulan",
  tagline: "Kvällen före lucia släcks ljuset för skolans historieberättare – och någon vill skriva om historien.",
  difficulty: "Lätt",
  accent: "#e2b714",
  icon: "🎭",
  setting: { date: "Torsdag 10 december 2026", time: "Kl. 22.40", weather: "Tätt snöfall, −9 °C, riksväg 70 avstängd" },

  briefing: [
    "Telefonen surrar. ”Hej, det här är kriminalinspektör Vera Siljegren i Falun. Riksväg 70 är stängd av snön och jag kommer inte fram förrän i morgon. Jag behöver er.”",
    "”För en halvtimme sedan hittades lokalhistorikern Harald Wikner död i Masens aula, nedanför trappan till ljusbryggan. Han skulle hålla jubileumstal i morgon på luciafirandet. Han hade just skrivit skolans jubileumsbok.”",
    "”Det kan vara en olycka. Men något skaver. Fem vuxna var i närheten i kväll, och alla hade skäl att vara irriterade på Harald.”",
    "”Ni känner skolan bättre än jag. Undersök platserna, förhör de misstänkta och skriv upp tiderna. När ni är säkra: peka ut gärningspersonen, motivet och tre bevis. Jag har telefonen på.”"
  ],

  victim: {
    name: "Harald Wikner",
    role: "Lokalhistoriker, författare till jubileumsboken, elev på skogs- och lantbrukslinjen 1981–83",
    age: 61,
    found: "Nedanför trappan till ljusbryggan i Masens aula, kl. 22.12, av vaktmästaren Rolf ”Rolle” Backlund.",
    cause: "Föll nedför den branta trappan från ljusbryggan och slog i huvudet. Han dog direkt."
  },

  startLocation: "masen",

  locations: {
    masen: {
      intro: "Masen doftar saffran och nybakat. Från köket hörs ugnsfläktar och någon som visslar Staffansvisan. Aulan från 1968 ligger halvmörk: tomma stolsrader, glitter på scengolvet och en ensam strålkastare som lyser snett ut i salongen.",
      spots: [
        {
          id: "s_trappan", label: "Trappan till ljusbryggan", icon: "🪜",
          text: "Trappen upp till ljusbryggan är brant som en stege. Säkerhetskedjan högst upp hänger löst. Haralds glasögon ligger på golvet. Hans smartklocka blinkar fortfarande: ”Hårt fall upptäckt”. Märkligt nog saknas hans röda arkivpärm – den som han, enligt alla, bar på under hela genrepet.",
          clue: { id: "c_klocka", title: "Klockans falllarm", text: "Haralds smartklocka registrerade ett hårt fall kl. 21:52. Hans röda arkivpärm saknas.", type: "digitalt", time: "21:52", timeText: "Harald faller från ljusbryggan" }
        },
        {
          id: "s_bryggan", label: "Uppe på ljusbryggan", icon: "💡",
          text: "Bryggan är smal och dammig. Strålkastaren har vridits mot talarstolen. Mellan två kablar glimmar något guld: en nål formad som en sjua och en nolla – ”70 år på platsen”. På baksidan är det ingraverat: JUBILEUMSGENERAL.",
          clue: { id: "c_nal", title: "Guldnål på ljusbryggan", text: "En guldnål med texten JUBILEUMSGENERAL låg uppe på ljusbryggan. Bara jubileumssamordnaren Annika Svärd har en sådan.", type: "fysiskt" }
        },
        {
          id: "s_garderob", label: "Garderoben i foajén", icon: "🧥",
          text: "Haralds slitna vinterrock hänger kvar på en galge. I fickan: en halväten lussebulle, ett pastillask och en nyckel med en träbricka: ”Stiftsgården, rum 12”.",
          clue: { id: "c_rumsnyckel", title: "Nyckel till rum 12", text: "Harald bodde i rum 12 på Stiftsgården under jubileumsveckan. Nyckeln låg i rocken.", type: "fysiskt" }
        },
        {
          id: "s_whiteboard", label: "Whiteboarden bakom scenen", icon: "📋",
          text: "Körschemat för morgondagen. Någon har strukit över ”Luciatåget 12 min” och skrivit ”6 min – H.W.” Bredvid står, med röd tuschpenna och tre utropstecken: ”ÖVER MIN DÖDA KROPP!!! /Siri”.",
          clue: { id: "c_whiteboard", title: "Hot på whiteboarden", text: "Harald kortade luciatåget till 6 minuter. Musikläraren Siri skrev ”Över min döda kropp!!!” under.", type: "dokument", time: "20:20", timeText: "Harald kortar luciatåget, Siri blir rasande" }
        },
        {
          id: "s_koket", label: "Masens kök", icon: "🥐",
          text: "Plåt efter plåt med lussebullar – sexhundra stycken ska det bli. Den stora ugnen har en display som loggar varje gång luckan öppnas: 21:28, 21:40, 21:52, 22:04, 22:16. Kockens tidtagarur ringer var tolfte minut. Köksfönstret vetter mot aulans scenentré.",
          clue: { id: "c_ugnslogg", title: "Ugnens logg", text: "Ugnsluckan öppnades 21:28, 21:40, 21:52, 22:04 och 22:16. Kocken Mats stod vid ugnen exakt när Harald föll.", type: "digitalt", time: "21:52", timeText: "Mats öppnar ugnsluckan i köket" }
        },
        {
          id: "s_tvattstugan", label: "Tvättstugan i källaren", icon: "🧺",
          text: "Bredvid gymmet i källaren ligger internatets tvättstuga. En torktumlare står med luckan öppen och en skruvmejsel på toppen. Internateleven Ella sitter kvar med sin tvättkorg: ”Rolle har stått här och svurit åt torktumlaren sedan typ halv tio. Han kallar den Gunnel.”",
          clue: { id: "c_ella", title: "Ella i tvättstugan", text: "Eleven Ella såg vaktmästaren Rolle laga torktumlaren i Masens källare från 21:35 till 22:10.", type: "vittne", time: "21:35", timeText: "Rolle börjar laga torktumlaren i källaren" }
        }
      ]
    },

    tunet: {
      intro: "Tunet, skolans huvudbyggnad, är nästan tomt. Snön yr mot de stora fönstren. I cafeterian surrar en kaffeautomat, och bakom glasväggen till infoteket står en skrivare och blinkar grönt.",
      spots: [
        {
          id: "s_skrivare", label: "Skrivaren i infoteket", icon: "🖨️",
          text: "Skrivarens logg går att bläddra i på displayen. Kväll 10/12: ”21:31 – Luciaprogram.pdf – 120 sidor – A. Svärd – klar 21:37”. Sedan ingenting. Nästa jobb: ”22:06 – Tal_rattelse.docx – 1 sida – A. Svärd”.",
          clue: { id: "c_skrivarlogg", title: "Skrivarloggen", text: "Annika skrev ut 120 program 21:31–21:37. Sedan stod skrivaren still till 22:06, då hon skrev ut en enda sida.", type: "digitalt", time: "21:37", timeText: "Annikas utskrift klar – skrivaren tystnar" }
        },
        {
          id: "s_cafeteria", label: "Cafeterian", icon: "☕",
          text: "Noah, som går bandygymnasiet, sitter med en matteläxa och en kall chokladboll. ”Jag har suttit här sedan halv tio. Annika skrev ut grejer, sedan släckte hon i infoteket och gick, kanske 21:40. Hon kom tillbaka typ 21:58 med snö på axlarna och en röd pärm under armen. Hon gick in på kontoret bakom infoteket, och sen lät det som en mixer i flera minuter.”",
          clue: { id: "c_noah", title: "Noah i cafeterian", text: "Annika lämnade infoteket ca 21:41 och kom tillbaka 21:58 med snö på kappan och en röd pärm. Sedan hördes en maskin från kontoret.", type: "vittne", time: "21:41", timeText: "Annika släcker i infoteket och går ut i snön" }
        },
        {
          id: "s_kontoret", label: "Kontoret bakom infoteket", icon: "🗑️",
          requires: ["c_noah"],
          lockedText: "Kontoret ser ointressant ut. Kanske vet någon i cafeterian vad som hände här i kväll?",
          text: "Dokumentförstöraren är varm. Behållaren är full av färska pappersremsor. På flera remsor syns en gammal logga – ”Rättviks gymnasium” – och ett firmanamn: ”Svärds Skylt & Profil AB”. I papperskorgen ligger en röd plastrygg från en pärm, med Haralds handstil: ”Namnbytet 2007”.",
          clue: { id: "c_remsor", title: "Strimlade fakturor", text: "Någon strimlade fakturor från ”Svärds Skylt & Profil AB” med loggan ”Rättviks gymnasium”. Ryggen från Haralds röda pärm låg i papperskorgen.", type: "fysiskt", time: "21:59", timeText: "Dokumentförstöraren går i kontoret" }
        }
      ]
    },

    kullan: {
      intro: "Kullan, den gamla lanthushållsskolan, knarrar i varje golvplanka. I källaren luktar det papper och vinterkläder. Skolans gamla arkiv står i rader av gråa kartonger och pärmar.",
      spots: [
        {
          id: "s_arkivbok", label: "Arkivets lånebok", icon: "📒",
          text: "En liggande bok på ett skrivbord. ”9/12, kl. 14–17: Harald Wikner. Lånar röd pärm ’Namnbytet 2007 – fakturor’.” Under, med en annan penna: ”10/12, kl. 16.10: A. Svärd frågade vad H.W. lånat. Lånade inget själv.”",
          clue: { id: "c_arkivbok", title: "Lånebokens anteckning", text: "Harald lånade pärmen ”Namnbytet 2007 – fakturor”. Dagen efter, kl. 16.10, kom Annika Svärd och frågade vad han lånat.", type: "dokument", time: "16:10", timeText: "Annika frågar i arkivet vad Harald har lånat" }
        },
        {
          id: "s_foto", label: "Det inramade fotot", icon: "🖼️",
          text: "Ett svartvitt foto av unga män i kostym framför nya, ljusa hus. Under bilden: ”Invigningen av Rättviks skogs- och lantmannaskola. Skolan kom till Rättvik år 1955 och byggdes för 30 elever.” Någon har satt en gul post-it på glaset: ”Kap. 2 – kolla årtal / H.”",
          clue: { id: "c_foto1955", title: "Fotot från invigningen", text: "Skolan kom till Rättvik år 1955 (efter att landstinget först valt Gagnef). Harald använde fotot i boken.", type: "dokument" }
        },
        {
          id: "s_protokoll", label: "Hyllan med protokoll", icon: "📚",
          text: "Pärmar med nämndprotokoll 2005–2009. Harald har satt lappar i dem. På en lapp står: ”Inget beslut om att byta namn till Rättviks gymnasium – någonsin! Skolan hette formellt Stiernhööksgymnasiet hela tiden. Upptäcktes efter ett medborgarförslag, namnet togs tillbaka 2009. Men vem betalade alla nya skyltar?”",
          clue: { id: "c_protokoll", title: "Namnbytet som aldrig beslutades", text: "Namnbytet till ”Rättviks gymnasium” 2005–2009 beslutades aldrig. Harald undrade vem som betalat alla nya skyltar.", type: "dokument" }
        }
      ]
    },

    internat: {
      intro: "I internatets dagrum i Logen är det fullt av elever i pyjamasbyxor och luciaglitter. Någon spelar pingis, någon gråter av skratt. Från fönstret syns gångvägen mellan Masen och Tunet i gatlyktornas gula sken.",
      spots: [
        {
          id: "s_mobilbild", label: "Wilmas mobil", icon: "📱",
          text: "Wilma från Harven visar en bild: ”Vi gick till Stiernhööksstenen för att ta luciabild. Där stod en tant med en hund och tände marschaller.” På bilden: Bibbi Halvarsson med tändsticksask, framför stenen. Tidsstämpel: 21:48.",
          clue: { id: "c_bild", title: "Bilden vid stenen", text: "Elevers mobilbild visar Bibbi Halvarsson vid Stiernhööksstenen på Hökbacken kl. 21:48.", type: "digitalt", time: "21:48", timeText: "Bibbi fotograferas vid Stiernhööksstenen" }
        },
        {
          id: "s_livestream", label: "Pingis-livestreamen", icon: "🏓",
          text: "Två elever livestreamade en ”episk pingisturnering”. I bakgrunden syns fönstret och gångvägen. Kl. 21:56 passerar en person i lång, ljus dunkappa med pälskrage – snabbt, från Masen mot Tunet, med något rött under armen.",
          clue: { id: "c_livestream", title: "Person i ljus kappa", text: "Livestream kl. 21:56: en person i lång ljus dunkappa med pälskrage går snabbt från Masen mot Tunet med något rött under armen.", type: "digitalt", time: "21:56", timeText: "Ljus kappa med röd pärm på väg mot Tunet" }
        }
      ]
    },

    stiftsgarden: {
      intro: "Stiftsgården ligger tyst vid Siljan, norr om kyrkan. Isen ute på sjön knäpper i kylan. I receptionen brinner en adventsljusstake, och korridoren till gästrummen luktar grönsåpa.",
      locked: { requires: ["c_rumsnyckel"], text: "Receptionisten vill inte släppa in någon i Haralds rum utan hans nyckel. Kanske finns den bland hans saker i Masen?" },
      spots: [
        {
          id: "s_reception", label: "Receptionen", icon: "🛎️",
          text: "Receptionisten Lena lutar sig fram: ”Bibbi Halvarsson – hon som också bor här – ville ha Haralds nyckel vid sjutiden. Hon sa att han hade ’hennes papper’. Jag sa nej, förstås. Hon gick ut med en kasse marschaller 21:25 och kom tillbaka 22:10, alldeles snöig.”",
          clue: { id: "c_reception", title: "Bibbi ville ha nyckeln", text: "Bibbi försökte få Haralds rumsnyckel kl. 19. Hon gick ut med marschaller 21:25 och kom tillbaka 22:10.", type: "vittne", time: "19:00", timeText: "Bibbi försöker få Haralds rumsnyckel" }
        },
        {
          id: "s_portfolj", label: "Portföljen i rum 12", icon: "💼",
          text: "En gammal läderportfölj med kodlås. På en lapp på skrivbordet har Harald skrivit: ”Kod = året då skolan kom till Rättvik. Glöm inte, din gamla stofil!”",
          puzzle: {
            prompt: "Portföljens kodlås har fyra siffror. Vilket år kom skolan till Rättvik?",
            answers: ["1955", "nittonhundrafemtiofem"],
            hint: "Harald lånade ett foto i Kullan till kapitel 2. Vad står det under bilden?",
            solvedText: "Klick! Portföljen öppnas. Överst ligger ett anteckningsblock."
          },
          clue: { id: "c_anteckningar", title: "Haralds anteckningar", text: "Fakturor 2007: 186 400 kr till ”Svärds Skylt & Profil AB” (ägare Per Svärd, Annikas dåvarande make), attesterade av A. Svärd – för ett namnbyte som aldrig beslutats. ”Möte med A.S. på ljusbryggan ca 21.45, när alla gått.”", type: "dokument", time: "21:45", timeText: "Harald har stämt möte med A.S. på ljusbryggan" }
        }
      ]
    },

    kyrkan: {
      intro: "Rättviks kyrka lyser vit på udden. Snön ligger tung på taken till de gamla kyrkstallarna. Inifrån hörs orgeln, försiktigt, som om den också vet att något hänt.",
      spots: [
        {
          id: "s_orgel", label: "Orgelläktaren", icon: "🎹",
          text: "Organisten Gun Lindvall slår ihop noterna. ”Siri kom hit 21:35 med lucialinnena hon lånat. Sedan stod vi här och övade ’Sankta Lucia’ i stämmor till tio över tio. Hon sjöng så falskt av ilska att fönstren nästan sprack. Fast hon var på bättre humör efter ett sms.”",
          clue: { id: "c_organist", title: "Organistens vittnesmål", text: "Siri Nordqvist var i kyrkan med organisten från 21:35 till 22:10.", type: "vittne", time: "21:35", timeText: "Siri kommer till kyrkan" }
        },
        {
          id: "s_vapenhus", label: "Vapenhuset", icon: "🛷",
          text: "En pulka full av vikta lucialinnen och en kartong stjärngossestrutar. På kartongen sitter en lapp: ”Lånat från Masen – S.N.” Pulkans spår ute i snön leder söderut från skolan och är nästan igensnöade.",
          clue: { id: "c_pulka", title: "Siris pulka", text: "Siri drog en pulka med lucialinnen från skolan till kyrkan. Spåren är nästan igensnöade – hon kom tidigt och gick inte tillbaka.", type: "fysiskt" }
        }
      ]
    },

    hokbacken: {
      intro: "På Hökbacken, mellan kyrkan och järnvägen, står Stiernhööksstenen från 1896 i snön. Här föddes juristen Johan Stiernhöök 1596 – ”den svenska lagfarenhetens fader”. I kväll fladdrar marschaller runt stenen.",
      spots: [
        {
          id: "s_stenen", label: "Stiernhööksstenen", icon: "🪨",
          text: "Sex marschaller brinner i en halvcirkel. I snön syns små stövelavtryck och tassar från en liten hund. Ett tändsticksask med texten ”Rättviks hembygdsförening” ligger bredvid stenen.",
          clue: { id: "c_marschaller", title: "Marschaller vid stenen", text: "Någon med en liten hund tände marschaller vid Stiernhööksstenen i kväll. Tändsticksasken kommer från hembygdsföreningen.", type: "fysiskt", time: "21:40", timeText: "Marschallerna tänds vid Stiernhööksstenen" }
        },
        {
          id: "s_vagen", label: "Stigen mot skolan", icon: "🚶",
          text: "Härifrån till Masen måste man gå över järnvägen och upp genom snön. En skylt från hembygdsföreningen säger: ”Gångtid till skolan ca 15 minuter.” I kvällens snödrivor tar det nog längre.",
          clue: { id: "c_gangtid", title: "Gångtiden", text: "Från Hökbacken till Masen tar det minst 15 minuter att gå i snön.", type: "dokument" }
        }
      ]
    },

    strand: {
      intro: "Siljans strand är vit och öde. Strandcampingen är stängd för vintern, och bryggan sticker ut i isen som en svart linjal. Vinden river i granarna längs gångvägen.",
      spots: [
        {
          id: "s_brygga", label: "Bryggan", icon: "📄",
          text: "Fastfrusen i snön vid bryggan ligger en sönderriven sida ur jubileumsbokens korrektur. Någon har skrivit med röd penna i marginalen: ”STULET FRÅN MIN ARTIKEL 1998!!! /B.H.”",
          clue: { id: "c_korrektursida", title: "Riven korrektursida", text: "En riven sida ur jubileumsboken låg vid bryggan med texten ”STULET FRÅN MIN ARTIKEL 1998!!! /B.H.”", type: "dokument", time: "21:15", timeText: "Någon river en sida ur boken vid bryggan" }
        },
        {
          id: "s_gangvag", label: "Gångvägen", icon: "👣",
          text: "Längs gångvägen går ett enda par små stövelspår och hundtassar, från skolan ner mot stranden och vidare norrut mot Stiftsgården. Inga spår går tillbaka upp mot Masen.",
          clue: { id: "c_fotspar", title: "Spår längs stranden", text: "Små stövlar och hundtassar går från skolan, förbi bryggan, mot Stiftsgården. Inga spår tillbaka mot Masen.", type: "fysiskt" }
        }
      ]
    }
  },

  suspects: [
    {
      id: "p_annika", name: "Annika Svärd", role: "Administrativ chef och jubileumssamordnare", age: 57, emoji: "👩‍💼",
      bio: "Kallas ”jubileumsgeneralen” och har en komradio i ena handen och en checklista i den andra. Bär en lång, ljus dunkappa med pälskrage. Hon är en av två kandidater till tjänsten som förvaltningschef i kommunen – beslut på måndag.",
      alibi: "Satt i infoteket i Tunet hela tiden 21.30–22.10 och skrev ut luciaprogram.",
      questions: [
        { id: "q1", q: "Var var du mellan 21.30 och 22.10?", a: "I infoteket. Hela tiden. Hundratjugo program skrivs inte ut av sig själva, vet ni. Sedan korrläste jag talet. Någon måste ju hålla ordning på det här jubileet." },
        { id: "q2", q: "Vad tyckte du om Harald och boken?", a: "Harald var en fantastisk berättare. Lite ... för noggrann, kanske. Han grävde i varenda kartong. Men boken blir fin. Den kommer att säljas i cafeterian för 249 kronor." },
        { id: "q3", q: "Skrivaren stod still mellan 21.37 och 22.06. Vad gjorde du?", requires: ["c_skrivarlogg"], a: "Jag ... läste på skärmen. Man behöver inte skriva ut hela tiden för att arbeta. Är det här ett förhör eller ett utvecklingssamtal?" },
        { id: "q4", q: "Din guldnål låg uppe på ljusbryggan. Hur kom den dit?", requires: ["c_nal"], a: "Den nålen! Jag tappade den i förmiddags. Säkert när jag kollade strålkastarna. Ja. I förmiddags.",
          clue: { id: "c_annika_nal", title: "Annikas förklaring om nålen", text: "Annika påstår att hon tappade jubileumsnålen på ljusbryggan ”i förmiddags”.", type: "vittne" } },
        { id: "q5", q: "Harald skrev om fakturor till Svärds Skylt & Profil, attesterade av dig.", requires: ["c_anteckningar"], a: "Det var Pers firma, min dåvarande man. Alla trodde att namnbytet var beslutat! Skyltar, papper, jackor ... det var helt normalt. Att Harald skulle ta upp det i ett jubileumstal, inför hela kommunen, fyra dagar innan ... nej, jag har inget mer att säga.",
          clue: { id: "c_annika_faktura", title: "Annika om fakturorna", text: "Annika medger att hon attesterade fakturor till sin dåvarande makes firma 2007 och att hon visste att Harald tänkte ta upp det.", type: "vittne" } }
      ]
    },
    {
      id: "p_rolle", name: "Rolf ”Rolle” Backlund", role: "Vaktmästare och scentekniker i Masen", age: 63, emoji: "🔧",
      bio: "Har skött aulans ljus och ljud i 31 år och känner varje skruv i huset. Muttrar mest, men ler när ingen ser.",
      alibi: "Lagade torktumlaren i tvättstugan i Masens källare från halv tio. Gick upp för att låsa och hittade Harald 22.12.",
      questions: [
        { id: "q1", q: "Var var du i kväll efter genrepet?", a: "Nere i tvättstugan med Gunnel. Torktumlaren alltså. Hon har gnisslat sedan i september. Klockan tio över tio gick jag upp för att låsa aulan, och då ... då låg han där." },
        { id: "q2", q: "Ni grälade under genrepet. Om vad?", a: "Han vred min strålkastare! Trettioett år har jag riktat den där lampan. Ja, jag höjde rösten. Men man knuffar inte folk för en strålkastare. Man muttrar. Det är skillnad." },
        { id: "q3", q: "Varför var grinden till ljusbryggan öppen?", a: "Harald ville stanna och rikta ljuset till sitt tal. Han lovade att haka på kedjan efter sig. Jag borde ha stannat. Det kommer jag att tänka på länge." },
        { id: "q4", q: "Vi hittade Annikas guldnål uppe på ljusbryggan.", requires: ["c_nal"], a: "Annikas? Omöjligt att hon tappade den i förmiddags. Bryggan var låst ända till 18.00, nyckeln satt på mitt knippe. Under genrepet var bara jag och Harald där uppe. Annika sa att hon är höjdrädd.",
          clue: { id: "c_rolle_brygga", title: "Bryggan var låst till 18", text: "Rolle: ljusbryggan var låst till 18.00, och under genrepet var bara Rolle och Harald där uppe. Annika hade ingen anledning att vara där uppe.", type: "vittne", time: "18:00", timeText: "Rolle låser upp grinden till ljusbryggan" } }
      ]
    },
    {
      id: "p_siri", name: "Siri Nordqvist", role: "Musiklärare och luciaansvarig", age: 34, emoji: "🎤",
      bio: "Har repeterat luciatåget sedan oktober och har ett glitter-hårband som aldrig åker av. Talar fort och med stora gester.",
      alibi: "Gick till kyrkan med lånade lucialinnen 21.25 och övade med organisten till 22.10.",
      questions: [
        { id: "q1", q: "Var var du efter genrepet?", a: "I kyrkan! Med Gun på orgelläktaren. Vi övade stämmor. Det är tolv luciaelever, tre stjärngossar och en tomte som inte kan sitt manus. Jag hade fullt upp." },
        { id: "q2", q: "Hur var Harald att jobba med?", a: "Han var en sådan som pratar i fyrtio minuter om gödselstackar från 1955 och kallar det ”en kort inledning”. Men han var snäll. På sitt sätt." },
        { id: "q3", q: "Du skrev ”Över min döda kropp” på whiteboarden.", requires: ["c_whiteboard"], a: "Okej, det låter illa nu. Jag var arg! Men titta här – han sms:ade mig tio över nio och ångrade sig. Vi fick tillbaka alla tolv minuterna.",
          clue: { id: "c_siri_sms", title: "Haralds sms till Siri", text: "Kl. 21:10 sms:ade Harald Siri: ”Du får dina 12 minuter. Förlåt. /H.” Hennes motiv försvann före mordet.", type: "digitalt", time: "21:10", timeText: "Harald ger Siri tillbaka luciatågets 12 minuter" } },
        { id: "q4", q: "Såg du något konstigt när du gick?", a: "Annika sprang omkring med sin komradio som vanligt. Hon frågade Harald om han skulle stanna kvar. Han sa: ”Ja, vi ses där uppe.” Jag tänkte inte mer på det." }
      ]
    },
    {
      id: "p_mats", name: "Mats Ersson", role: "Kock i Masens restaurang", age: 47, emoji: "👨‍🍳",
      bio: "Bakar 600 lussebullar till i morgon och har mjöl på glasögonen. Påstår att lussebullereceptet kommer från hans mormor i Boda.",
      alibi: "Stod vid ugnen i köket hela kvällen. Tidtagaruret ringde var tolfte minut.",
      questions: [
        { id: "q1", q: "Var var du i kväll?", a: "Här! Vid ugnen! Sexhundra bullar, fem plåtar i taget, tolv minuter per omgång. Går jag ifrån blir det kol. Och kol äter ingen, inte ens bandygymnasiet." },
        { id: "q2", q: "Hade du något otalt med Harald?", a: "Han påstod att mitt lussebullerecept kommer från Kullans lanthushållsskola 1962. Min mormors recept! Det var ... det var faktiskt sant, visade det sig. Men man dödar inte någon för en bulle." },
        { id: "q3", q: "Ugnen öppnades 21.52. Såg du något genom fönstret?", requires: ["c_ugnslogg"], a: "Ja, nu när ni säger det. Strax efter, kanske 21.55, kom Annika ut från scenentrén. Hon gick fort, nästan sprang, med en röd pärm tryckt mot kappan. Jag tänkte att jubileumsgeneralen hade bråttom som vanligt.",
          clue: { id: "c_mats_fonster", title: "Mats såg Annika", text: "Kl. 21:55 såg Mats Annika komma ut från aulans scenentré med en röd pärm, på väg mot Tunet.", type: "vittne", time: "21:55", timeText: "Annika lämnar aulan med den röda pärmen" } },
        { id: "q4", q: "Hörde du något från aulan?", a: "Med fyra ugnsfläktar igång? Jag hör knappt mig själv. Fast Rolle och Harald grälade om en lampa under genrepet, det hörde hela Rättvik." }
      ]
    },
    {
      id: "p_bibbi", name: "Birgitta ”Bibbi” Halvarsson", role: "Pensionerad SO-lärare, ordförande i hembygdsföreningen", age: 68, emoji: "👵",
      bio: "Ville själv skriva jubileumsboken men fick inte uppdraget. Går aldrig någonstans utan sin tax Stiernhöök och en röd penna.",
      alibi: "Tände marschaller vid Stiernhööksstenen på Hökbacken inför morgondagens luciapromenad.",
      questions: [
        { id: "q1", q: "Var var du i kväll?", a: "Vid stenen, förstås. Marschaller till luciapromenaden. Någon i den här kommunen måste ju bry sig om Johan Stiernhöök. Stiernhöök – taxen alltså – var med som vittne. Fast han pratar inte." },
        { id: "q2", q: "Ni grälade i foajén. Varför?", a: "Harald har plockat halva kapitel tre från min artikel i hembygdsboken 1998. Utan att nämna mig! Det säger jag rakt ut. Men det är en sak att vara arg och en annan sak att ... nej." },
        { id: "q3", q: "Vi hittade en riven sida vid bryggan med dina initialer.", requires: ["c_korrektursida"], a: "Ja, ja. Jag rev ut den på vägen hem, kvart över nio, och slängde den. Det var barnsligt. Sedan gick jag till Stiftsgården, tog marschallerna och gick till Hökbacken. Fråga eleverna, de tog ju kort på mig.",
          clue: { id: "c_bibbi_sida", title: "Bibbi erkänner sidan", text: "Bibbi rev sidan vid bryggan 21:15 och gick sedan via Stiftsgården till Hökbacken.", type: "vittne", time: "21:15", timeText: "Bibbi river sidan och går mot Stiftsgården" } },
        { id: "q4", q: "Varför ville du ha Haralds rumsnyckel?", requires: ["c_reception"], a: "Han lånade mina originalanteckningar 1998 och lämnade aldrig tillbaka dem. Jag tänkte att de låg i hans portfölj. Snällt fråga, det var allt jag gjorde." }
      ]
    }
  ],

  hints: [
    "Jämför tiderna. Vem påstår sig ha varit på ett ställe hela kvällen, men har en lucka som ingen kan förklara?",
    "Någon tappade något uppe på ljusbryggan. Fråga den som har nyckeln till bryggan när den var öppen – och kolla vad som hände i kontoret i Tunet.",
    "Harald lämnade koden till sin portfölj i rum 12 på Stiftsgården. Svaret står under fotot i Kullan. Läs hans anteckningar – vem skulle han träffa kl. 21.45?"
  ],

  solution: {
    culprit: "p_annika",
    motives: [
      { id: "m1", text: "Harald tänkte avslöja i boken och talet att Annika 2007 attesterat 186 400 kr till sin dåvarande makes skyltfirma för ett namnbyte som aldrig beslutats – fyra dagar innan hon kunde bli förvaltningschef.", correct: true },
      { id: "m2", text: "Annika var rasande över att Harald kortade luciatåget och förstörde hennes körschema.", correct: false },
      { id: "m3", text: "Annika ville själv skriva jubileumsboken och sälja den i cafeterian.", correct: false },
      { id: "m4", text: "Harald hade lånat pengar av Annika till boken och vägrade betala tillbaka.", correct: false }
    ],
    keyEvidence: ["c_skrivarlogg", "c_noah", "c_nal", "c_remsor", "c_anteckningar", "c_mats_fonster"],
    innocent: {
      p_rolle: "Rolle var i tvättstugan i källaren 21:35–22:10, vilket Ella bekräftar. Han lämnade grinden öppen av vänlighet – inte för att skada någon.",
      p_siri: "Siri var i kyrkan med organisten 21:35–22:10. Dessutom hade Harald redan gett henne tillbaka de tolv minuterna kl. 21:10.",
      p_mats: "Ugnsluckan öppnades kl. 21:52 – exakt när Harald föll. Mats stod i köket och blev i stället ett nyckelvittne.",
      p_bibbi: "Bibbi fotograferades vid Stiernhööksstenen kl. 21:48. Härifrån tar det minst 15 minuter att gå till Masen, så hon kunde inte vara i aulan 21:52."
    },
    reveal: [
      "Harald hittade en röd pärm i arkivet i Kullan: fakturor från 2007 på 186 400 kronor till Svärds Skylt & Profil AB – Annikas dåvarande makes firma. Skyltar och papper med namnet ”Rättviks gymnasium”, ett namnbyte som aldrig beslutades. Annika hade själv attesterat fakturorna.",
      "Annika förstod vad som var på väg när hon frågade i arkivet kl. 16.10. Harald stämde möte med henne på ljusbryggan ”när alla gått”, ca 21.45. Han ville ge henne en chans att förklara innan talet.",
      "För att skaffa sig ett alibi skrev Annika ut 120 program i infoteket kl. 21:31. Men hon släckte och gick redan 21:41 – Noah såg det, och skrivaren stod tyst till 22:06.",
      "Uppe på bryggan grälade de. Annika ryckte åt sig pärmen och knuffade undan Harald, som stod vid den avhakade kedjan. Han föll kl. 21:52. I tumultet lossnade hennes guldnål – på en brygga som hon aldrig varit uppe på under kvällen, enligt Rolle.",
      "Annika gick med pärmen ut genom scenentrén. Mats såg henne genom köksfönstret 21:55 och livestreamen fångade hennes ljusa kappa 21:56. I Tunet körde hon fakturorna genom dokumentförstöraren och skrev ut en sida 22:06 för att loggen skulle se bra ut.",
      "Men Harald hade skrivit av allt i sitt anteckningsblock, inlåst i portföljen på Stiftsgården. Brustet alibi, motiv och möjlighet – historien gick inte att strimla."
    ],
    epilogue: "Vera Siljegren tar sig fram över riksväg 70 när plogbilarna gått, och lucia går i Masens aula som planerat – tolv minuter, med ett tänt ljus på talarstolen för Harald."
  }
};
