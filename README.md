# Tóth Keve Máté – portfólió

Animált, kétnyelvű (HU/EN), minimalista személyes oldal „tervezővászon” koncepcióval:
a portré egy kijelölt keret, mint egy tervezőprogramban.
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
- **Fotó:** `public/keve.jpg` és `public/keve.webp` (négyzetes, legalább 800×800 ajánlott)
- **Színek, betűk:** `src/index.css` (`--accent` a kiemelő szín, a többi szürkeárnyalat)
- **Szekciók:** `src/components/`

## Animációk

Betöltőképernyő (munkamenetenként egyszer), magától kirajzolódó kijelölőkeret a portré körül
segédvonalakkal, lebegő címkékkel és egy vándorló „Keve” kurzorral, az aktív menüpontra csúszó
kijelölőkeret, olvasási folyamatjelző, szavanként előbukkanó címek, görgetésre töltődő idővonal,
végtelen technológia-szalag, döntődő kártyák, mágneses gombok, egérkövető kurzorgyűrű,
számlálók, kör alakban kinyíló mobilmenü.
Ha a rendszerben be van kapcsolva a „Mozgás csökkentése”, az oldal minden animációt kikapcsol.
