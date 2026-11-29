# MotorTheorie A

Gratis, onafhankelijk Nederlandstalig leerplatform voor het Belgische motorrijbewijs A, met nadruk op Vlaanderen.

## Starten

Open `index.html` in een browser. Er is geen account, server, buildproces of externe JavaScript-bibliotheek nodig. Laat `data.js` naast `index.html` staan.

Voor lokaal gebruik met een webserver:
```sh
python3 -m http.server 8000
```
Ga naar http://localhost:8000.

## Functies

- 11 theoriehoofdstukken met kernregels en bronverwijzingen.
- 110 originele meerkeuzevragen, met uitleg per antwoord.
- Gemengde oefeningen, hoofdstukquizzen en herhaling van eerder gemaakte fouten.
- Proefexamen met 50 verschillende vragen uit een bank van 102 verkeers- en motorvragen; examenvragen over het examen zelf worden niet meegenomen.
- Optionele timer van 15 seconden vanaf weergave (het officiële examen start de antwoordtijd na het voorlezen).
- Slaaggrens 41/50, één punt verlies per fout of ontbrekend antwoord.
- Willekeurige volgorde van vragen én antwoorden, resultaat en foutenoverzicht.
- Lokale voortgang in de browser, zonder verzending naar een server.
- Zelfgetekende vereenvoudigde verkeersborden en situaties; mobielvriendelijk.

## Bronbeleid

De vragen zijn zelf geschreven, geen kopieën uit een commerciële vragenbank of officiële examenvragen. Elke vraag heeft een bron-ID en artikel of onderwerp. Zie de bronnen in de applicatie en `data.js`.

De inhoud is opgesteld op 29 november 2026 aan de hand van de toen geldende regels, met voor regionale snelheidsvragen Vlaanderen als expliciete context. De nieuwe wegcode staat gepland voor 1 juni 2027. Voor publicatie of gebruik na wijzigingen in de regelgeving moeten de vragen, illustraties, bronverwijzingen en theorie opnieuw worden beoordeeld. De eerste versie is geen uitputtende opleiding en is niet juridisch of door een rijschool gecertificeerd. Een foutloze inhoud kan niet worden gegarandeerd.

## Controle

```sh
node test.mjs
```

De test gebruikt uitsluitend ingebouwde Node-modules en controleert de structuur van de vragenbank, de proefexamenselectie en de kernlogica in een gesimuleerde DOM. Een echte browser-, toegankelijkheids- en mobiele visuele test blijft nodig.

## Publiceren via GitHub Pages

Ga in de GitHub-repository naar Settings → Pages → Build and deployment → Deploy from a branch. Kies `main` en `/ (root)`, en sla op. Publicatie is niet vereist om de site lokaal te gebruiken.

## Bestanden

- `index.html`: interface, styling, quiz- en voortgangslogica
- `data.js`: hoofdstukken, bronnen en vragenbank
- `test.mjs`: geautomatiseerde kerncontroles
