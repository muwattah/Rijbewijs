# MotorTheorie A — geïllustreerde opleiding (v2)

Onafhankelijke, gratis Nederlandstalige oefensite voor het Belgische motorrijbewijs A, met nadruk op Vlaanderen. Geen account, abonnement of server nodig.

## Inhoud

- **222 originele vragen**, waarvan **93 met eigen SVG-illustraties**.
- **22 theoriehoofdstukken**, met regels, bronnen en uitgewerkte voorbeelden.
- **42 voorrangssituaties** in een afzonderlijke oefenmodus: rechtsvoorrang, STOP, B1/B9/B11/B17, lichten, agenten, rotondes, afslaan, tram, bus, fietsers, manoeuvres en gecombineerde gevallen.
- Verkeerssituaties met voertuigen A–D, rijrichtingen, kruispunten, fietspaden, zebrapaden, rijstroken, wegenwerken, file, spooroverwegen en gladde oppervlakken.
- Motoronderdelen, banden, stuurbediening, beschermende kleding en verkeersborden in beeld.
- Oefeningen per hoofdstuk, 25 gemengde situaties, 42 voorrangscases en herhaling van gemaakte fouten.
- Proefexamens van 50 unieke vragen, met 25 geïllustreerde vragen en 25 andere vragen uit de verkeers- en motorleerstof. Die verdeling is een oefenkeuze en niet de officiële verdeling.
- Slaaggrens 41/50; één punt verlies per fout of onbeantwoorde vraag.
- Optionele timer van 15 seconden vanaf weergave (het officiële examen start de antwoordtijd na het voorlezen).
- Willekeurige volgorde van vragen en opties; volledige antwoordencontrole en lokaal opgeslagen voortgang.

## Starten

Open `index.html` in een browser. Houd `data.js` en `scenes.js` in dezelfde map.

Of draai lokaal:
```sh
python3 -m http.server 8000
```
Ga naar http://localhost:8000.

## Bronnen en beperkingen

De vragen en illustraties zijn zelf opgesteld; ze komen niet uit een commerciële vragenbank of officiële examenbank. De illustraties zijn schematisch en niet op schaal. Een pijl geeft de voorgenomen richting aan, niet wie voorrang heeft. De tekst onder iedere illustratie geeft de noodzakelijke context.

De relevante regels zijn geraadpleegd op 29 november 2026 via de huidige Belgische Wegcode (KB 1 december 1975), Vlaanderen.be, Vlaamse Stichting Verkeerskunde en 112 België. Bij regionale snelheidsvragen wordt Vlaanderen expliciet genoemd. De nieuwe Code van de openbare weg is gepland voor 1 juni 2027. Voor publicatie na wetswijzigingen is herziening nodig.

Dit is een uitgebreidere versie maar geen uitputtende, juridisch gecertificeerde of officiële opleiding. De inhoud en de schematische illustraties zijn nog niet onafhankelijk door een rijschool gevalideerd; een echte browser- en toegankelijkheidstest ontbreekt. Gebruik de officiële bronnen wanneer een regel onduidelijk is.

## Geautomatiseerde controle

```sh
node test.mjs
```

Test zonder externe bibliotheken: vraagstructuur, bronnen, aantallen, SVG-uitvoer, les- en oefenweergave, twintig examensteekproeven, 41/50 versus 40/50, foutenregistratie en geschiedenis in een gesimuleerde DOM. Een echte browserproef blijft noodzakelijk.

## GitHub Pages

Settings → Pages → Build and deployment → Deploy from a branch → `main`, `/ (root)` → Save. Na succesvolle publicatie: https://muwattah.github.io/Rijbewijs/.

## Bestanden

- `index.html`: interface, styling en quizlogica
- `data.js`: theorie, bronnen, vragen en scènegegevens
- `scenes.js`: originele SVG-tekeningen en scène-rendering
- `test.mjs`: regressietests
