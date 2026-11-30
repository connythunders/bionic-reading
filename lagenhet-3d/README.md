# Lägenhet 3D – 4 rok, ca 85 m²

Interaktiv 3D-modell av lägenheten i `planritning.jpg`, byggd med Three.js i en enda fil (`index.html`). Det finns ingen byggprocess.

## Öppna

- **Enklast:** dubbelklicka på `index.html`. Three.js laddas från jsDelivr, så du behöver vara uppkopplad.
- **Via lokal server** (om webbläsaren blockerar moduler från `file://`):

  ```bash
  npx serve lagenhet-3d
  ```

  Öppna sedan adressen som visas, oftast http://localhost:3000.

## Styrning

| Läge | Dator | Mobil/surfplatta |
|---|---|---|
| Gå runt | Klicka i bilden (låser musen, Esc släpper). WASD/piltangenter för att gå, musen för att titta, Shift för att gå fortare, Q/E för att vrida | Joysticken nere till vänster för att gå, dra i bilden för att titta |
| Översikt | `V` eller knappen 🗺️. Dra för att rotera, scrolla för zoom, högerklick för att panorera | Knappen 🗺️. Nyp för zoom, två fingrar för att panorera |

`H` visar eller döljer hjälprutan. Minikartan nere till höger visar var du är och vart du tittar.

## Ändra mått och möbler

Allt data ligger överst i `<script type="module">` i `index.html`, under rubriken **DATA**:

| Objekt | Innehåll |
|---|---|
| `H`, `T_EXT`, `T_INT`, `EYE` | Takhöjd, väggtjocklekar, ögonhöjd |
| `OUTLINE` | Ytterkonturen (används för tak, fasad och area) |
| `ROOMS` | Rum som rektanglar `[x0, z0, x1, z1]`, golvtyp (`wood`/`tile`/`deck`) och etikettposition |
| `WALLS` | Väggar som mittlinjer `a → b`. Ytterväggar har `t` och `out` (fasadsidan) |
| `OPENINGS` | Dörrar och öppningar per vägg (`from`/`to` längs väggen, gångjärnssida, uppslagsriktning) |
| `WINDOWS` | Fönster per vägg (`from`/`to`, bröstning `sill`, höjd `h`) |
| `FURNITURE` | Möbler: `type`, mittpunkt `x`,`z`, rotation `rot` i grader (0 = framsidan mot söder, 90 = öster, -90 = väster), storlek (`w`, `d`, `l`, `h`), `color`, `y` för saker som står på något, och `solid:false` för att kunna gå igenom |
| `START`, `LIGHTS` | Startposition och ljusstyrkor |

Koordinaterna anges i meter. Origo är nordvästra ytterhörnet, x går österut och z söderut (nedåt på ritningen).

Möbeltyperna byggs i objektet `BUILD` (till exempel `bed`, `sofa`, `kitchen`, `wardrobe`). Varje funktion bygger möbeln med framsidan mot +z. Kollisionslådor räknas ut automatiskt från möblernas storlek.

## Avvikelser från de givna måtten

Avvikelserna står också som kommentar i koden:

1. WC:s sydvägg ligger på z 1,5 och gränsen mellan sovrum 1 och 2 på z 2,45. Annars rymdes ingen dörr på 0,8 m till sovrum 1.
2. Sovrum 2 är L-format. Badrummet nås via en smal passage från en hallnisch (x 3,0–3,8, z 4,2–5,2), som ritningen visar. Sovrumsdörren sitter i nischen.
3. Entrédörren är breddad till 0,8 m.
4. Köket är öppet mot hallen i norr, som på ritningen. Kyl/frys är flyttad till z 3,15–3,8.
5. Balkongen är en halvellips, 2,1 m bred och 1,2 m djup.

## Ytor

Ytorna loggas i webbläsarens konsol (F12):

| Mått | Yta |
|---|---|
| Brutto (yttermått) | 85,1 m² |
| Boarea (innanför ytterväggarna) | ca 75,8 m² |
| Netto golvyta | ca 73,3 m² |

Om boarean ska bli 85 m² behöver alla mått skalas upp cirka 6 %.
