# Gridpilot — website

Website van **Gridpilot**, het energiemanagementsysteem (EMS) van VB-TEC BV.
Live op **https://gridpilot.be** via GitHub Pages.

## Aanpassen

1. Pas `index.html` aan (of vervang een afbeelding in `img/`).
2. Commit en push naar `main`.
3. Na ongeveer een minuut staat de wijziging online.

## Inhoud

| Bestand | Wat |
| --- | --- |
| `index.html` | De volledige website (HTML, CSS en script in één bestand) |
| `img/` | Schermafbeeldingen van het dashboard, logo en videoposter |
| `gridpilot-video.mp4` | Video van 30 seconden |
| `gridpilot-datasheet.pdf` | Datasheet |
| `CNAME` | Koppelt GitHub Pages aan het domein gridpilot.be |

## Domein

De DNS van gridpilot.be (bij Combell) wijst naar GitHub Pages:

- `A`-records voor `gridpilot.be`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
- `CNAME` voor `www`: `baptistvermeulenvbtec.github.io`

De MX-records voor e-mail blijven ongewijzigd.

---
Gridpilot is een merk van VB-TEC BV · Brugsesteenweg 81, 8740 Pittem · BTW BE 0730.762.663

## Cookies, Google Tag Manager en Meta Pixel

- `consent.js` toont de cookiebanner (Weigeren / Instellingen / Alles accepteren) en zet Google Consent Mode v2.
- ID's invullen bovenaan in `consent.js` (`gtm`, of rechtstreeks `ga4`, `gads`, `metaPixel`) en pushen.
- Met Tag Manager: toestemming komt binnen als Consent Mode v2 én als dataLayer-event `gp_consent`
  (`gp_statistiek`, `gp_marketing`). Meta Pixel in GTM laten vuren op `gp_consent` met `gp_marketing = true`.
- Nieuwe soort cookie of dienst? Voeg ze toe in `cookies.html` en verhoog `version` in `consent.js`.
- Lettertypes staan lokaal in `fonts/` (geen Google Fonts).
