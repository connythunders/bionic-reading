/*
 * Färdiga exempelkorsord för gymnasiet (Gy25-kurser).
 * Används direkt i korsordsgeneratorn utan AI.
 * Regler: ett ord per svar, endast A–Ö, 3–14 bokstäver, versaler.
 * Nivåer: 'grund' | 'medel' | 'avancerad'
 */
(function () {
  var root = typeof window !== 'undefined' ? window : globalThis;

  root.KORSORD_EXEMPEL = [
    // ---------------------------------------------------------------- BIOLOGI
    { id: 'bio-fotosyntes-grund', amne: 'Biologi', titel: 'Fotosyntes och cellandning', niva: 'grund',
      ord: [
        { answer: 'KLOROFYLL', clue: 'Grönt färgämne som fångar solljus i växtens celler.' },
        { answer: 'GLUKOS', clue: 'Sockerart som bildas i fotosyntesen och bryts ned i cellandningen.' },
        { answer: 'SYRE', clue: 'Gas som växter avger vid fotosyntesen och som djur behöver för att andas.' },
        { answer: 'KOLDIOXID', clue: 'Gas som växter tar upp från luften för att bygga socker.' },
        { answer: 'MITOKONDRIE', clue: 'Cellens kraftverk där cellandningen sker.' },
        { answer: 'KLOROPLAST', clue: 'Organell i växtceller där fotosyntesen sker.' },
        { answer: 'ENERGI', clue: 'Det som lagras i sockrets kemiska bindningar och frigörs i cellandningen.' },
        { answer: 'VATTEN', clue: 'Ämne som växten tar upp genom rötterna och som spjälkas i fotosyntesen.' },
        { answer: 'ATP', clue: 'Molekyl som fungerar som cellens energivaluta.' },
        { answer: 'STÄRKELSE', clue: 'Kolhydrat som växter lagrar socker i, till exempel i potatisknölar.' },
        { answer: 'CELLVÄGG', clue: 'Styvt yttre lager som omger växtceller men saknas hos djurceller.' },
        { answer: 'KLYVÖPPNING', clue: 'Liten por på bladets undersida där gaser passerar in och ut.' }
      ] },

    { id: 'bio-genetik-avancerad', amne: 'Biologi', titel: 'Genetik och molekylärbiologi', niva: 'avancerad',
      ord: [
        { answer: 'TRANSKRIPTION', clue: 'Process där en gens bassekvens kopieras till mRNA, hos eukaryoter i cellkärnan.' },
        { answer: 'TRANSLATION', clue: 'Steget där ribosomen bygger ett protein utifrån mRNA:s kodoner.' },
        { answer: 'KODON', clue: 'Tre baser i följd i mRNA som motsvarar en viss aminosyra eller en stoppsignal.' },
        { answer: 'RIBOSOM', clue: 'Cellstruktur av RNA och protein där proteinsyntesen sker.' },
        { answer: 'MUTATION', clue: 'Förändring i DNA:s bassekvens som kan ge nya egenskaper.' },
        { answer: 'ALLEL', clue: 'En av flera varianter av samma gen.' },
        { answer: 'RECESSIV', clue: 'Om anlag som bara syns när individen har två likadana kopior av det.' },
        { answer: 'MEIOS', clue: 'Celldelning som ger könsceller med halva kromosomantalet.' },
        { answer: 'CRISPR', clue: 'Gensaxteknik, hämtad från bakteriers immunförsvar, som används för att redigera DNA.' },
        { answer: 'HETEROZYGOT', clue: 'Individ som har två olika alleler för en viss gen.' },
        { answer: 'EPIGENETIK', clue: 'Förändringar i genuttryck som inte beror på ändrad DNA-sekvens, till exempel metylering.' },
        { answer: 'PROMOTOR', clue: 'DNA-region där RNA-polymeras binder för att starta avläsningen av en gen.' }
      ] },

    // ------------------------------------------------------------------- KEMI
    { id: 'kemi-atomer-grund', amne: 'Kemi', titel: 'Atomer och periodiska systemet', niva: 'grund',
      ord: [
        { answer: 'PROTON', clue: 'Positivt laddad partikel i atomkärnan.' },
        { answer: 'NEUTRON', clue: 'Oladdad partikel i atomkärnan.' },
        { answer: 'ELEKTRON', clue: 'Negativt laddad partikel som rör sig runt atomkärnan.' },
        { answer: 'GRUNDÄMNE', clue: 'Ämne som bara består av en sorts atomer.' },
        { answer: 'MOLEKYL', clue: 'Två eller flera atomer som sitter ihop med kovalenta bindningar.' },
        { answer: 'ISOTOP', clue: 'Atomer av samma grundämne men med olika antal neutroner.' },
        { answer: 'ÄDELGAS', clue: 'Ämne i grupp 18 som nästan aldrig reagerar med andra ämnen.' },
        { answer: 'METALL', clue: 'Typ av grundämne som leder ström väl, är formbart och har blank yta.' },
        { answer: 'PERIOD', clue: 'Vågrät rad i det system där grundämnena ordnas efter atomnummer.' },
        { answer: 'VALENSELEKTRON', clue: 'Elektron i det yttersta skalet som avgör hur atomen reagerar.' },
        { answer: 'JON', clue: 'Atom som har tagit upp eller avgett elektroner och därför är laddad.' },
        { answer: 'ATOMNUMMER', clue: 'Antalet protoner i kärnan, som bestämmer vilket grundämne det är.' },
        { answer: 'SALT', clue: 'Jonförening som bland annat bildas när en syra reagerar med en bas.' }
      ] },

    { id: 'kemi-organisk-avancerad', amne: 'Kemi', titel: 'Organisk kemi, energi och jämvikt', niva: 'avancerad',
      ord: [
        { answer: 'ALKAN', clue: 'Kolväte med enbart enkelbindningar, som metan och etan.' },
        { answer: 'ALKEN', clue: 'Kolväte med minst en dubbelbindning mellan två kolatomer.' },
        { answer: 'ESTER', clue: 'Ämne som bildas när en karboxylsyra reagerar med en alkohol.' },
        { answer: 'ISOMER', clue: 'Ämne med samma molekylformel som ett annat men med annan struktur.' },
        { answer: 'KATALYSATOR', clue: 'Ämne som sänker aktiveringsenergin utan att själv förbrukas.' },
        { answer: 'ENTALPI', clue: 'Storhet vars förändring anger reaktionsvärmen vid konstant tryck.' },
        { answer: 'ENTROPI', clue: 'Termodynamiskt mått på oordning i ett system.' },
        { answer: 'BUFFERT', clue: 'Lösning som motverkar stora pH-förändringar när syra eller bas tillsätts.' },
        { answer: 'TITRERING', clue: 'Analysmetod där en lösning med känd halt tillsätts tills ekvivalenspunkten nås.' },
        { answer: 'OXIDATION', clue: 'Delreaktion där ett ämne avger elektroner.' },
        { answer: 'POLYMER', clue: 'Jättemolekyl av många sammanlänkade monomerer, till exempel plast.' },
        { answer: 'KARBOXYLSYRA', clue: 'Organisk syra med gruppen COOH, till exempel ättiksyra.' }
      ] },

    // ------------------------------------------------------------------ FYSIK
    { id: 'fysik-kraft-energi-grund', amne: 'Fysik', titel: 'Kraft, rörelse och energi', niva: 'grund',
      ord: [
        { answer: 'KRAFT', clue: 'Det som kan ändra ett föremåls rörelse eller form och mäts i newton.' },
        { answer: 'ACCELERATION', clue: 'Ändring av hastighet per tidsenhet.' },
        { answer: 'HASTIGHET', clue: 'Sträcka per tidsenhet, till exempel meter per sekund.' },
        { answer: 'FRIKTION', clue: 'Kraft som motverkar rörelse när två ytor glider mot varandra.' },
        { answer: 'TYNGDKRAFT', clue: 'Kraft med vilken jorden drar föremål mot sig.' },
        { answer: 'MASSA', clue: 'Storhet som mäts i kilogram och anger hur mycket materia ett föremål har.' },
        { answer: 'DENSITET', clue: 'Massa per volymenhet.' },
        { answer: 'TRYCK', clue: 'Kraft per areaenhet, mäts i pascal.' },
        { answer: 'EFFEKT', clue: 'Energi som omvandlas per sekund, mäts i watt.' },
        { answer: 'ARBETE', clue: 'Kraft gånger sträcka i kraftens riktning, mäts i joule.' },
        { answer: 'LÄGESENERGI', clue: 'Energi som ett föremål har på grund av sin höjd över marken.' },
        { answer: 'RÖRELSEENERGI', clue: 'Energi som ett föremål har för att det rör sig.' },
        { answer: 'NEWTON', clue: 'Enhet för kraft, uppkallad efter en engelsk fysiker.' }
      ] },

    // --------------------------------------------------------------- HISTORIA
    { id: 'hist-revolutioner-medel', amne: 'Historia', titel: 'Revolutioner och industrialisering', niva: 'medel',
      ord: [
        { answer: 'BASTILJEN', clue: 'Fängelse i Paris som stormades den 14 juli 1789.' },
        { answer: 'GILJOTIN', clue: 'Avrättningsredskap som användes flitigt under skräckväldet.' },
        { answer: 'NAPOLEON', clue: 'Fransk general som krönte sig själv till kejsare 1804.' },
        { answer: 'JAKOBINER', clue: 'Medlemmar i den radikala politiska klubb som leddes av Robespierre.' },
        { answer: 'ÅNGMASKIN', clue: 'Uppfinning som James Watt förbättrade och som drev fabriker och lok.' },
        { answer: 'URBANISERING', clue: 'Process där allt fler människor flyttar från landsbygden till städer.' },
        { answer: 'PROLETARIAT', clue: 'Marx begrepp för arbetarklassen som bara äger sin arbetskraft.' },
        { answer: 'LIBERALISM', clue: 'Ideologi som betonar individens frihet, fri handel och rättsstat.' },
        { answer: 'NATIONALISM', clue: 'Idé om att varje folk bör ha en egen stat, en stark drivkraft under 1800-talet.' },
        { answer: 'EMIGRATION', clue: 'Utvandring, som när över en miljon svenskar reste till Amerika.' },
        { answer: 'KOLONIALISM', clue: 'Politik där europeiska stater tog kontroll över områden i Afrika och Asien.' },
        { answer: 'FEODALISM', clue: 'Samhällsordning med adelsprivilegier och bundna bönder som revolutionärerna avskaffade 1789.' },
        { answer: 'TREDJESTÅNDET', clue: 'Det stånd som omfattade borgare och bönder, alltså de flesta fransmän före 1789.' }
      ] },

    { id: 'hist-kalla-kriget-avancerad', amne: 'Historia', titel: 'Kalla kriget', niva: 'avancerad',
      ord: [
        { answer: 'JÄRNRIDÅN', clue: 'Churchills bild från 1946 för gränsen mellan öst och väst i Europa.' },
        { answer: 'MARSHALLPLANEN', clue: 'USA:s stödprogram från 1948 för att återuppbygga Västeuropas ekonomi.' },
        { answer: 'NATO', clue: 'Västlig försvarsallians som bildades 1949.' },
        { answer: 'KUBAKRISEN', clue: 'Konflikt 1962 om sovjetiska kärnvapenmissiler nära USA:s kust.' },
        { answer: 'AVSPÄNNING', clue: 'Period på 1970-talet med minskade spänningar och rustningsavtal som SALT.' },
        { answer: 'DOMINOTEORIN', clue: 'Föreställningen att om ett land blev kommunistiskt skulle grannländerna följa efter.' },
        { answer: 'BERLINMUREN', clue: 'Gränsanläggning som byggdes 1961, delade en tysk stad och föll 1989.' },
        { answer: 'WARSZAWAPAKTEN', clue: 'Militärallians som Sovjetunionen bildade med östeuropeiska stater 1955.' },
        { answer: 'GLASNOST', clue: 'Gorbatjovs politik för ökad öppenhet och yttrandefrihet.' },
        { answer: 'PERESTROJKA', clue: 'Gorbatjovs program för att omstrukturera den sovjetiska ekonomin.' },
        { answer: 'MCCARTHYISM', clue: 'Antikommunistisk förföljelse i USA under det tidiga 1950-talet.' },
        { answer: 'KOREAKRIGET', clue: 'Krig 1950–1953 där FN-styrkor under USA:s ledning och Kina stred på varsin sida.' }
      ] },

    // -------------------------------------------------------- SAMHÄLLSKUNSKAP
    { id: 'sh-demokrati-grund', amne: 'Samhällskunskap', titel: 'Demokrati och politik i Sverige', niva: 'grund',
      ord: [
        { answer: 'RIKSDAG', clue: 'Sveriges lagstiftande församling med 349 ledamöter.' },
        { answer: 'REGERING', clue: 'Den som styr landet och leds av statsministern.' },
        { answer: 'GRUNDLAG', clue: 'Lag som är svårare att ändra och skyddar demokratins spelregler.' },
        { answer: 'VALDELTAGANDE', clue: 'Andel av de röstberättigade som faktiskt röstar.' },
        { answer: 'PARTI', clue: 'Organisation av människor med gemensam ideologi som ställer upp i val.' },
        { answer: 'KOMMUN', clue: 'Lokal nivå som bland annat ansvarar för skola och äldreomsorg.' },
        { answer: 'REGION', clue: 'Nivå mellan stat och kommun med huvudansvar för hälso- och sjukvården.' },
        { answer: 'YTTRANDEFRIHET', clue: 'Rätten att fritt uttrycka tankar och åsikter.' },
        { answer: 'MAKTDELNING', clue: 'Princip om att lagstiftande, verkställande och dömande makt hålls isär.' },
        { answer: 'OPPOSITION', clue: 'Partier i riksdagen som inte ingår i eller stöder regeringen.' },
        { answer: 'MONARKI', clue: 'Statsskick där statsöverhuvudet ärver sin ställning.' },
        { answer: 'MEDBORGARE', clue: 'Person som tillhör en stat och har fulla rättigheter och skyldigheter där.' },
        { answer: 'RÖSTRÄTT', clue: 'Rättighet att delta i allmänna val.' }
      ] },

    // ------------------------------------------------------- RELIGIONSKUNSKAP
    { id: 're-varldsreligioner-medel', amne: 'Religionskunskap', titel: 'Världsreligioner', niva: 'medel',
      ord: [
        { answer: 'MONOTEISM', clue: 'Tro på en enda gud.' },
        { answer: 'KORANEN', clue: 'Islams heliga skrift.' },
        { answer: 'TORA', clue: 'De fem Moseböckerna, judendomens viktigaste skrift.' },
        { answer: 'KARMA', clue: 'Lagen om att handlingar får följder i kommande liv, inom hinduism och buddhism.' },
        { answer: 'NIRVANA', clue: 'Buddhismens mål: utslocknandet av begär och befrielse från återfödelse.' },
        { answer: 'REINKARNATION', clue: 'Tron att själen föds på nytt i en ny kropp.' },
        { answer: 'SAKRAMENT', clue: 'Helig handling i kyrkan, till exempel dop och nattvard.' },
        { answer: 'SABBAT', clue: 'Judendomens vilodag från fredag kväll till lördag kväll.' },
        { answer: 'SYNAGOGA', clue: 'Judisk gudstjänstlokal.' },
        { answer: 'PILGRIMSFÄRD', clue: 'Resa till en helig plats, som hajj till Mecka.' },
        { answer: 'SEKULARISERING', clue: 'Process där religionens inflytande över samhälle och individ minskar.' },
        { answer: 'ATMAN', clue: 'Hinduismens begrepp för den innersta själen, som till sist förenas med Brahman.' },
        { answer: 'TREENIGHETEN', clue: 'Kristen lära om Gud som Fadern, Sonen och den heliga Anden.' }
      ] },

    // ---------------------------------------------------------------- SVENSKA
    { id: 'sv-litteraturhistoria-medel', amne: 'Svenska', titel: 'Litteraturhistoria och stilfigurer', niva: 'medel',
      ord: [
        { answer: 'ROMANTIKEN', clue: 'Epok kring 1800 som hyllade känslor, naturen och det nationella.' },
        { answer: 'REALISMEN', clue: 'Epok då författare som Flaubert skildrade samhället och vardagen som de var.' },
        { answer: 'STRINDBERG', clue: 'Författare till Röda rummet, som ofta kallas Sveriges första moderna roman.' },
        { answer: 'LAGERLÖF', clue: 'Första kvinnan som fick Nobelpriset i litteratur, 1909.' },
        { answer: 'UPPLYSNINGEN', clue: '1700-talsepok som satte förnuftet och vetenskapen i centrum.' },
        { answer: 'SONETT', clue: 'Dikt med fjorton rader, ofta indelad i två kvartetter och två terzetter.' },
        { answer: 'METAFOR', clue: 'Bildligt uttryck där något kallas något annat, som "livet är en resa".' },
        { answer: 'ALLITTERATION', clue: 'Upprepning av samma begynnelseljud, som i "vilda vågor vräker".' },
        { answer: 'MODERNISMEN', clue: '1900-talsrörelse som bröt mot traditionen, bland annat med fri vers.' },
        { answer: 'EPOS', clue: 'Lång berättande dikt om hjältar och gudar, som Iliaden.' },
        { answer: 'ANTIKEN', clue: 'Den grekisk-romerska tiden då Homeros och Sofokles verkade.' },
        { answer: 'TRAGEDI', clue: 'Dramaform där huvudpersonen går under, som Kung Oidipus.' }
      ] },

    // --------------------------------------------------------------- ENGELSKA
    { id: 'eng-literary-terms-medel', amne: 'Engelska', titel: 'Literary and writing terms', niva: 'medel',
      ord: [
        { answer: 'PROTAGONIST', clue: 'The main character of a story.' },
        { answer: 'NARRATOR', clue: 'The voice that tells the story.' },
        { answer: 'SIMILE', clue: 'A comparison that uses the words "like" or "as".' },
        { answer: 'IRONY', clue: 'When the opposite of what is expected happens or is meant.' },
        { answer: 'THEME', clue: 'The central idea or message of a text.' },
        { answer: 'SETTING', clue: 'The time and place in which a story takes place.' },
        { answer: 'PERSUADE', clue: 'To convince someone to believe or do something.' },
        { answer: 'ARGUMENT', clue: 'A reason or set of reasons given to support an opinion.' },
        { answer: 'SYNONYM', clue: 'A word that means the same or nearly the same as another word.' },
        { answer: 'PARAGRAPH', clue: 'A section of text, usually about one idea, that begins on a new line.' },
        { answer: 'CONCLUSION', clue: 'The final part of an essay that sums up the main points.' },
        { answer: 'FORESHADOWING', clue: 'A hint early in a story about what will happen later.' },
        { answer: 'CLIMAX', clue: 'The point of highest tension in a plot.' }
      ] },

    // ------------------------------------------------------------- MATEMATIK
    { id: 'ma-derivata-avancerad', amne: 'Matematik', titel: 'Funktioner, derivata och integraler', niva: 'avancerad',
      ord: [
        { answer: 'DERIVATA', clue: 'Momentan förändringshastighet, alltså tangentens lutning i en punkt.' },
        { answer: 'INTEGRAL', clue: 'Begrepp som kan tolkas som arean mellan en kurva och x-axeln.' },
        { answer: 'ASYMPTOT', clue: 'Linje som grafen närmar sig allt mer när x eller y växer obegränsat.' },
        { answer: 'PRIMITIV', clue: 'Adjektiv för en funktion F vars derivata är f.' },
        { answer: 'LOGARITM', clue: 'Exponenten som basen måste upphöjas till för att ge ett visst tal.' },
        { answer: 'EXTREMPUNKT', clue: 'Gemensamt namn på maximi- och minimipunkter.' },
        { answer: 'TERRASSPUNKT', clue: 'Punkt där derivatan är noll men funktionen inte byter växtriktning.' },
        { answer: 'GRÄNSVÄRDE', clue: 'Värdet en funktion närmar sig när variabeln går mot ett visst tal.' },
        { answer: 'KEDJEREGELN', clue: 'Deriveringsregel för sammansatta funktioner: yttre derivata gånger inre derivata.' },
        { answer: 'ANDRADERIVATA', clue: 'Derivatan av derivatan, vars tecken avgör om en stationär punkt är max eller min.' },
        { answer: 'POLYNOM', clue: 'Uttryck som är en summa av termer på formen a·x^n där n är ett naturligt tal.' },
        { answer: 'KONTINUERLIG', clue: 'Egenskap hos en funktion vars graf kan ritas utan att lyfta pennan.' },
        { answer: 'RADIAN', clue: 'Vinkelenhet där ett helt varv motsvarar 2π.' }
      ] },

    // ---------------------------------------------------------- NATURKUNSKAP
    { id: 'nk-hallbarhet-halsa-grund', amne: 'Naturkunskap', titel: 'Hållbar utveckling och hälsa', niva: 'grund',
      ord: [
        { answer: 'VÄXTHUSEFFEKT', clue: 'Atmosfärens förmåga att hålla kvar värme, som förstärks av mänskliga utsläpp.' },
        { answer: 'METAN', clue: 'Kraftig växthusgas som bland annat bildas i kors matsmältning.' },
        { answer: 'OZONLAGRET', clue: 'Skikt i stratosfären som skyddar oss mot UV-strålning.' },
        { answer: 'KRETSLOPP', clue: 'Ämnens ständiga omsättning i naturen, som vattnets väg mellan hav och moln.' },
        { answer: 'EKOSYSTEM', clue: 'Samspelet mellan levande organismer och deras miljö inom ett område.' },
        { answer: 'ARTRIKEDOM', clue: 'Antalet olika arter inom ett område.' },
        { answer: 'FÖRNYBAR', clue: 'Om energikälla som inte tar slut, till exempel sol och vind.' },
        { answer: 'ÖVERGÖDNING', clue: 'Tillförsel av för mycket kväve och fosfor som leder till algblomning.' },
        { answer: 'NÄRINGSKEDJA', clue: 'Följd av organismer där den ena äter den andra, som gräs, hare och räv.' },
        { answer: 'KÄRNKRAFT', clue: 'Elproduktion där värme från klyvning av urankärnor driver turbiner.' },
        { answer: 'VACCIN', clue: 'Preparat som tränar immunförsvaret att känna igen ett smittämne.' },
        { answer: 'ANTIBIOTIKA', clue: 'Läkemedel mot bakterieinfektioner som inte hjälper mot virus.' },
        { answer: 'KOLHYDRAT', clue: 'Näringsämne som socker och stärkelse, kroppens främsta bränsle.' }
      ] },

    // -------------------------------------------------------------- PSYKOLOGI
    { id: 'psy-perspektiv-medel', amne: 'Psykologi', titel: 'Perspektiv, inlärning och minne', niva: 'medel',
      ord: [
        { answer: 'BETEENDEISM', clue: 'Perspektiv som bara studerar det observerbara och förklarar handlingar med inlärning.' },
        { answer: 'BETINGNING', clue: 'Inlärning genom koppling mellan stimulus och respons, som hos Pavlovs hundar.' },
        { answer: 'PSYKOANALYS', clue: 'Freuds teori och terapiform som betonar det omedvetna.' },
        { answer: 'KOGNITION', clue: 'Samlingsnamn för tankeprocesser som minne, uppmärksamhet och problemlösning.' },
        { answer: 'ARBETSMINNE', clue: 'Minnessystem som håller information aktiv under en kort stund medan vi tänker.' },
        { answer: 'HUMANISM', clue: 'Perspektiv med Maslow och Rogers som betonar fri vilja och personlig växt.' },
        { answer: 'FÖRTRÄNGNING', clue: 'Försvarsmekanism där obehagliga minnen omedvetet hålls borta från medvetandet.' },
        { answer: 'SOCIALISATION', clue: 'Processen då en individ lär sig samhällets normer och värderingar.' },
        { answer: 'STEREOTYP', clue: 'Förenklad och generaliserande bild av en grupp människor.' },
        { answer: 'PLACEBO', clue: 'Overksam behandling som ändå kan ge effekt eftersom personen tror på den.' },
        { answer: 'STRESS', clue: 'Kroppens reaktion på krav, med ökad utsöndring av bland annat kortisol.' },
        { answer: 'AMYGDALA', clue: 'Mandelformad struktur i hjärnan som är central för rädsla.' },
        { answer: 'EMPATI', clue: 'Förmåga att sätta sig in i och känna med andra människors känslor.' }
      ] },

    // --------------------------------------------------------------- FILOSOFI
    { id: 'fi-etik-kunskap-avancerad', amne: 'Filosofi', titel: 'Etik, kunskapsteori och metafysik', niva: 'avancerad',
      ord: [
        { answer: 'EPISTEMOLOGI', clue: 'Kunskapsteori, läran om vad vi kan veta och hur vi kan veta det.' },
        { answer: 'ONTOLOGI', clue: 'Läran om vad som existerar och om verklighetens grundläggande natur.' },
        { answer: 'UTILITARISM', clue: 'Etisk teori där rätt handling är den som ger mest lycka för flest.' },
        { answer: 'PLIKTETIK', clue: 'Etisk riktning, förknippad med Kant, där handlingens princip och inte följden avgör.' },
        { answer: 'RATIONALISM', clue: 'Uppfattning att förnuftet, inte sinnena, är främsta kunskapskällan, som hos Descartes.' },
        { answer: 'EMPIRISM', clue: 'Uppfattning att all kunskap ytterst kommer från sinneserfarenhet, som hos Locke.' },
        { answer: 'DETERMINISM', clue: 'Tanken att varje händelse är orsakad av föregående händelser enligt naturlagar.' },
        { answer: 'SOLIPSISM', clue: 'Hållningen att endast det egna medvetandet säkert kan sägas existera.' },
        { answer: 'DYGDETIK', clue: 'Aristoteles etik som fokuserar på karaktär och den gyllene medelvägen.' },
        { answer: 'RELATIVISM', clue: 'Uppfattningen att sanning eller moral beror på kultur eller perspektiv.' },
        { answer: 'SOKRATES', clue: 'Atensk filosof som dömdes till döden 399 f.Kr. och tömde giftbägaren.' },
        { answer: 'EXISTENTIALISM', clue: 'Sartres filosofi om att existensen föregår essensen.' },
        { answer: 'DUALISM', clue: 'Descartes syn att kropp och själ är två skilda substanser.' },
        { answer: 'PREMISS', clue: 'Påstående i ett argument som slutsatsen bygger på.' }
      ] }
  ];

  if (typeof module !== 'undefined') module.exports = root.KORSORD_EXEMPEL;
})();
