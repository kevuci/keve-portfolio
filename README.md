# Tóth Keve Máté – portfólió

Animált, kétnyelvű (HU/EN), világos és sötét módú személyes oldal „tervezővászon” koncepcióval:
a portré egy kijelölt keret, mint egy tervezőprogramban, körülötte a KPI-k.
Fókusz: ügyfélszolgálati, sales és betanító pozíciók, mellette a frontend munkák.
React 19 · TypeScript · Tailwind CSS 4 · Vite · Motion · Lenis.

## Futtatás

```bash
npm install
npm run dev      # fejlesztői szerver: http://localhost:5173
npm run build    # éles build a dist/ mappába
```

## Deploy Vercelre

Töltsd fel a mappát egy GitHub repóba, és importáld a Vercelen.
A Vercel magától felismeri a Vite-ot (Build: `npm run build`, Output: `dist`).

A `vercel.json` csak fejléceket állít: az önéletrajz PDF-je és a Nashor.gg feltételei `noindex`, így nem kerülnek be a Google-találatok közé.
Az elérhetőségek (e-mail, telefon, LinkedIn, helyszín) `data-nosnippet` jelölést kaptak, ezért Google nem idézheti őket a találatok leírásában és az AI-összefoglalókban.

## Hol mit szerkessz

- **Szövegek (HU és EN):** `src/lib/content.ts`, minden tartalom egy helyen
- **Elérhetőségek:** `contact` objektum ugyanott
- **Önéletrajz:** `public/Keve_Toth_CV.pdf` (új verziónál csak cseréld le ugyanezen a néven)
- **KPI-buborékok a portré körül:** `hero.chips`, a „Sales & CC” szekció KPI-sávja: `service.kpis`
- **Fotó:** `public/keve.jpg` és `public/keve.webp` (négyzetes, legalább 800×800 ajánlott)
- **Színek, betűk:** `src/index.css` (`--accent` a kiemelő szín, a többi szürkeárnyalat)
- **Világos / sötét mód:** alapból a rendszer beállítását követi; a fejlécben lévő nap/hold gombbal
  kézzel is váltható, és a böngésző megjegyzi (`src/lib/theme.ts`)
- **Szekciók:** `src/components/`

## Bootler

- **Szekció a főoldalon:** `src/components/Bootler.tsx`, szövegei: `src/lib/content.ts` (`bootler`)
- **Útmutató:** külön oldal a `/bootler/` címen (`bootler/index.html`), tartalma: `src/bootler/lessons.ts`
- **Új verzió:** a Bootler projektben a `Tools/kiadas.sh <ennek a repónak a mappája>` teszi ide az aláírt zipet, a DMG-t,
  a `public/bootler/update.json` fájlt (ezt nézik a telepített appok) és a `src/lib/bootlerRelease.ts`-t.
  Az újdonságok magyar szövege: `src/bootler/news.ts`. Élesítés után a telepített Bootlerek maguktól észreveszik.

## Animációk

Betöltőképernyő (munkamenetenként egyszer), magától kirajzolódó kijelölőkeret a portré körül
segédvonalakkal és lebegő KPI-címkékkel, az aktív menüpontra csúszó kijelölőkeret, a fejléc alján
lassan végigfutó fénycsík és pulzáló „elérhető” jelzés, olvasási folyamatjelző, szavanként előbukkanó
címek, görgetésre töltődő idővonal, KPI-k között lépkedő kijelölőkeret, végtelen készség-szalag,
döntődő kártyák, mágneses gombok, egérkövető kurzorgyűrű, számlálók, kör alakban kinyíló mobilmenü,
témaváltáskor a gombból körben szétterülő új színek.
Ha a rendszerben be van kapcsolva a „Mozgás csökkentése”, az oldal minden animációt kikapcsol.

## Rejtett hátoldal

Az oldal „mögött” van egy második, személyes oldal, fekete-fehérben, görgetésre mozgó animációkkal.
Négy fejezete van: **Adrenalin** (motor, pályanapok, versenysport), **Edzés** (forma, testsúlycél), **Zene** (Spotify-percek, műfajok, Skrillex) és **Gaming** (League of Legends, egyetemi csapat, játékstílus).
Három módon nyílik meg, és ilyenkor az egész oldal kártyaként átfordul:

- ötször gyorsan egymás után a profilképre kattintva vagy koppintva,
- a billentyűzeten begépelve, hogy `keve`,
- közvetlen linkkel: `tothkevemate.com/#hatoldal`.

Átfordulás után a tartalom elmosva látszik, amíg a látogató be nem írja a hétjegyű hozzáférési kódot.
Entert nyomni nem kell, az utolsó számjegy után magától ellenőrzi. A kód nincs benne a forráskódban: csak a sózott PBKDF2-SHA256 lenyomata (`src/secret/content.ts`).
Az ellenőrzés a böngészőben fut, és a képek, videók titkosítatlanul vannak a build fájljai között, ezért ez zár, nem valódi védelem.

Visszafelé a „Vissza a portfólióhoz” gomb, az Esc vagy a böngésző Vissza gombja fordítja vissza.
A hátoldal külön fájlba töltődik, csak akkor, ha valaki megnyitja, így a főoldalt nem lassítja.

- **Szövegek (HU és EN):** `src/secret/content.ts`
- **Képek és videók:** `src/secret/media/` (a fájlokból a helyadatok és egyéb metaadatok ki vannak szedve)
- **Szekciók és animációk:** `src/secret/Secret.tsx`, `src/secret/fx.tsx`, `src/secret/secret.css`
- **Az átfordulás:** `src/lib/secret.ts` és a `kt-flip` animációk az `src/index.css` végén
