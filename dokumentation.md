# Dokumentation – DinMægler

**Udvikler:** Fatih  
**Uddannelse:** Webudvikler, Roskilde Tekniske Skole  
**Dato:** 18. december 2026

## 1. Projektbeskrivelse

Formålet med projektet er at udvikle en hjemmeside for en ejendomsmægler, hvor brugeren kan se boliger, læse detaljer om de enkelte boliger, oprette en bruger, logge ind og administrere sine favoritboliger.

## 2. Teknologivalg

Jeg har anvendt følgende teknologier:

- **Next.js:** Routing og server-side funktionalitet.
- **React:** Opbygning af genanvendelige komponenter.
- **JavaScript:** Funktionalitet og håndtering af data.
- **Tailwind CSS:** Styling og layout.
- **REST API:** Hentning og håndtering af data.
- **Git og GitHub:** Versionsstyring.
- **Vercel:** Deployment af hjemmesiden.

## 3. Projektstruktur og datahåndtering

Jeg har opdelt projektet i forskellige komponenter for at gøre koden mere overskuelig og genanvendelig.

Jeg har anvendt Data Access Layer (DAL) til at adskille API-kommunikationen fra brugergrænsefladen.

Funktionen `serverFetch` bruges til at kommunikere med API'et, så jeg undgår at gentage den samme fetch-logik flere steder i projektet.

## 4. Dynamiske routes og boligdetaljer

Jeg har anvendt dynamiske routes med `[slug]`, så hver bolig har sin egen detaljeside.

På detaljesiden vises blandt andet boligens pris, adresse, størrelse, antal værelser, beskrivelse og ejendomsmægler.

Jeg har desuden implementeret et billedgalleri med Lightbox, så brugeren kan se billederne i større format.

## 5. Login og autentificering

Ved login sendes brugerens oplysninger til API'et. Ved succesfuldt login gemmes brugerens token i cookies.

Tokenet anvendes ved efterfølgende API-kald, hvor brugeren skal være autentificeret.

Jeg har anvendt Server Actions til at håndtere handlinger på serversiden, blandt andet login.

## 6. Favoritfunktion

Brugeren kan tilføje og fjerne boliger fra sin favoritliste.

Dataflowet fungerer på følgende måde:

1. Siden henter brugerens token fra cookies.
2. Tokenet sendes til Data Access Layer.
3. Data Access Layer anvender `serverFetch`.
4. `serverFetch` kommunikerer med API'et.
5. Siden modtager data fra API'et.
6. Data sendes videre til Favorites-komponenten.

Jeg har også anvendt `useState` til at håndtere brugerens interaktion med favoritfunktionen.

## 7. Udfordringer og løsninger

Under udviklingen har jeg blandt andet arbejdet med udfordringer omkring dynamiske routes, API-kald, cookies, token og kommunikation mellem komponenter.

Jeg har anvendt `console.log`, fejlmeddelelser og browserens udviklerværktøjer til fejlfinding.

## 8. Deployment

Projektet er versionsstyret med Git og GitHub og deployet på Vercel.

**Live hjemmeside:**  
https://fw-dinmaegler-fatih.vercel.app/

## 9. Refleksion

Gennem projektet har jeg fået en bedre forståelse af Next.js, React, Server Actions, autentificering og API-kommunikation.

Jeg har især lært, hvordan Page, Data Access Layer, serverFetch og komponenter arbejder sammen, samt hvordan man strukturerer et projekt med genanvendelige komponenter.