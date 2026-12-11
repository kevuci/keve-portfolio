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

## Animációk

Betöltőképernyő (munkamenetenként egyszer), magától kirajzolódó kijelölőkeret a portré körül
segédvonalakkal és lebegő KPI-címkékkel, az aktív menüpontra csúszó kijelölőkeret, a fejléc alján
lassan végigfutó fénycsík és pulzáló „elérhető” jelzés, olvasási folyamatjelző, szavanként előbukkanó
címek, görgetésre töltődő idővonal, KPI-k között lépkedő kijelölőkeret, végtelen készség-szalag,
döntődő kártyák, mágneses gombok, egérkövető kurzorgyűrű, számlálók, kör alakban kinyíló mobilmenü,
témaváltáskor a gombból körben szétterülő új színek.
Ha a rendszerben be van kapcsolva a „Mozgás csökkentése”, az oldal minden animációt kikapcsol.
