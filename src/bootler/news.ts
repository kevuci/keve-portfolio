/** Hungarian version of the release notes; the English ones come with every release in bootlerRelease.ts. */
export const hu: Record<string, { title: string; items: string[] }> = {
  '9.3.1': {
    title: 'Egyszerűbb belépés',
    items: ['Ha a Claude vagy a ChatGPT kijelentkezett, a chatben megjelenik egy Sign In gomb, és belépés után a kérdésed magától elindul.'],
  },
  '9.3': {
    title: 'A Polc',
    items: [
      'Húzz egy fájlt, képet, linket vagy szöveget a notchhoz, illetve a monitor tetejének közepéhez, és ott megvár, amíg appot váltasz.',
      'Nyisd meg a notch-panelt, és húzd ki, ahova kell, egyesével vagy egyszerre az összeset. Az eredeti fájl a helyén marad.',
      'A Settings › Helpers › Shelf kapcsolóval kikapcsolhatod.',
      'A Boolight beszélgetésébe húzott fájl már oda érkezik, nem a mögötte lévő appba.',
      'Az időjárás-widget megtartja az utolsó ismert helyedet, ha a macOS épp nem talál, és nem kér feleslegesen engedélyt.',
    ],
  },
  '9.2': {
    title: 'Minden skinnek saját műsora van',
    items: [
      'Mind a 150 skinnek saját jelenetei vannak az üres asztalon és a zárolt képernyőn, összesen 301. A Settings › Boo › Boo Wears résznél válaszd a Randomot vagy a My Skint, vagy nyomd meg a Play gombot.',
      'A Bootler sokkal kevesebbet dolgozik a háttérben, amíg nem mozdítod az egeret.',
      'Save Battery: akkun Boo kb. feleannyiszor jön elő. A Settings › Boo résznél kikapcsolhatod.',
      'Az asztali és a zárolt képernyős jelenetekben a skin a saját kalapját és szemüvegét hordja, és leteszi, ami a kezében van, ha kell a keze.',
    ],
  },
  '9.0': {
    title: '150 skin és egy élénkebb Boo',
    items: [
      'Már 150 skint gyűjthetsz, három szinten. Van, ami csak éjjel, télen, hétvégén vagy zene közben jön elő.',
      'A skin és az appos jelmez együtt megy: az arany Boo kódolós szemüveget visel, a panda fejhallgatót kap.',
      'Üres asztalon és a zárolt képernyőn Boo a képernyő alján sétál, nagyobban és árnyékkal.',
      'A Boolight sarkában ülő Boo a mutatót figyeli, felé dől, és néha megszólal. A Settings › Boo › In Boolight résznél választhatod ki, mit viseljen.',
      'Amíg nyitva van a Boolight, Boo nem jön elő sem a notchnál, sem az asztalon.',
    ],
  },
  '8.6.3': {
    title: 'Álmosabb, beszédesebb Boo',
    items: [
      'Csendes órák: a Settings › General résznél beállíthatod, mettől meddig tartsanak.',
      'A csendes órák alatt Boo hálósipkát visel, és néha ásít.',
      'Boo néha megszólal: köszön, tippet ad, vagy szól, hogy ideje aludni. Kikapcsolhatod.',
      'Amíg a Ne zavarjanak mód be van kapcsolva, Boo sehol nem jelenik meg.',
      'A Boo Wears új választása az Apps: csak a sima Boo és az appos jelmezek, gyűjtött skin nélkül.',
    ],
  },
  '8.6.2': {
    title: 'Sima jelzések, zene a panelben',
    items: [
      'A jelzések és Boo akkor is simán mozognak, amikor teljes képernyős appok között lapozol, és nem marad körülöttük világos keret.',
      'A notch-panelben zenevezérlő van: előző, lejátszás vagy szünet, következő és hangerő.',
      'A helyesírás-javítás visszateszi a hiányzó magyar ékezeteket, több hibát vesz észre, és nem cseréli le a szavaidat.',
      'A Claude munkáját jelző fény a menüsor nyitásakor sem áll meg.',
    ],
  },
  '8.6.1': {
    title: 'Párosítás a notchnál',
    items: [
      'Távirányítás: a párosítókód már a notch-panelben van, a Wi-Fi-megosztás mellett.',
      'Otthonról távol is működik, ha a Maceden és az iPhone-odon is fut a Tailscale.',
    ],
  },
  '8.6': {
    title: 'A Maced az iPhone-odról',
    items: [
      'Távirányítás: a Bootlerrel az iPhone-odról láthatod és irányíthatod ezt a Macet, ugyanazon a hálózaton. Alapból ki van kapcsolva, a beállításokban a Helpers résznél kapcsolhatod be. Az iPhone-app egyelőre nem tölthető le.',
      'A kapcsolat titkosított, a kódját csak az iPhone-od ismeri. A notch mindig szól, ha csatlakozik vagy lecsatlakozik.',
    ],
  },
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
