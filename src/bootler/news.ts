/** Hungarian version of the release notes; the English ones come with every release in bootlerRelease.ts. */
export const hu: Record<string, { title: string; items: string[] }> = {
  '8.5.3': {
    title: 'Szöveg táblázatból és apró betűből',
    items: [
      'A szövegkimásoló már az apró, elmosott és pixeles szöveget is kiolvassa.',
      'A táblázatok celláiban lévő számokat és szavakat is olvassa, és megtartja a sorokat. Egyből beillesztheted egy táblázatkezelőbe.',
    ],
  },
  '8.5.1': {
    title: 'Nyugodtabb Claude-fény',
    items: [
      'A narancs fény végig kint marad, amíg a Claude dolgozik, akkor is, ha épp őt nézed, és appváltáskor sem ugrik.',
      'Boolight: az egér mozgatása már nem viszi lejjebb a kijelölést. Lépkedni a nyilakkal lehet, vagy egyszerűen kattints.',
    ],
  },
  '8.5': {
    title: 'Frissítések és búcsú az appoktól',
    items: [
      'A Bootler frissíti magát. A notch szól, és előbb elolvashatod az újdonságokat, csak aztán mondasz igent.',
      'Uninstall: egy app törlése az összes fájljával együtt, a Boolightból vagy a beállításokból. Minden a Kukába kerül, és egy kattintással visszatehető.',
      'News a beállításokban: minden verzió újdonsága egy helyen.',
      'A gyorsgombok Mac- vagy Windows-billentyűzet szerint is látszhatnak.',
    ],
  },
  '8.3': {
    title: 'Bárki használhatja',
    items: [
      'Üdvözlő, ahol kiválasztod, mit csináljon a Bootler.',
      'Saját Claude- vagy OpenAI-kulcs az AI-hoz, titkosítva a Maceden.',
      'A saját nyelved és pénznemed a fordításhoz, a diktáláshoz és a kimásolt árakhoz.',
    ],
  },
}
