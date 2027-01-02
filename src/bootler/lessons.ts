/** The full Bootler guide. Every pair is [English, Hungarian]. Names of buttons and pages stay English, because the app itself is in English. */
export type Pair = [en: string, hu: string]
export type Item = { t: Pair; x: Pair; k?: string }
export type Group = { id: string; t: Pair; intro?: Pair; items: Item[] }

export const groups: Group[] = [
  {
    id: 'start',
    t: ['First steps', 'Első lépések'],
    items: [
      { t: ['The welcome', 'Az üdvözlő'], x: ['Boo walks you through five short steps: your name and language, what to turn on, permissions, AI and the key that opens Boolight. You can change all of it later in Settings.', 'Boo öt rövid lépésben végigvezet: a neved és a nyelved, mit kapcsoljon be, az engedélyek, az AI és a Boolightot nyitó gomb. Később mindent átállíthatsz a Settingsben.'] },
      { t: ['Accessibility permission', 'Accessibility engedély'], x: ['Lets Bootler place windows, find the menu bar icons and paste for you. Without it those features stay off.', 'Ezzel tud a Bootler ablakokat rendezni, megtalálni a menüsor ikonjait és beilleszteni helyetted. Nélküle ezek kikapcsolva maradnak.'] },
      { t: ['Screen Recording permission', 'Screen Recording engedély'], x: ['Lets Bootler draw the menu bar and show windows in the switcher. It never records your screen.', 'Ezzel tudja megrajzolni a menüsort és megmutatni az ablakokat a váltóban. A képernyődet soha nem veszi fel.'] },
      { t: ['Settings', 'Settings (beállítások)'], x: ['Right-click the arrow in the menu bar, or open Bootler from Applications. Every fun extra has its own switch.', 'Kattints jobb gombbal a nyílra a menüsorban, vagy nyisd meg a Bootlert az Alkalmazásokból. Minden extrának saját kapcsolója van.'] },
      { t: ['Your own AI key', 'Saját AI-kulcs'], x: ['Chat, AI translation and spelling need a key from Claude or OpenAI. Add it in Settings › Helpers. It is stored encrypted on your Mac, and you pay the maker directly. Everything else works without it.', 'A chathez, az AI-fordításhoz és a helyesíráshoz Claude- vagy OpenAI-kulcs kell. A Settings › Helpers oldalon adhatod meg. Titkosítva marad a Maceden, és közvetlenül a készítőnek fizetsz. Minden más nélküle is megy.'] },
      { t: ['Updates', 'Frissítések'], x: ['When a new version is out, the notch tells you. Click it, read what is new, then press Update Now. In News you can let Bootler install updates by itself, or turn the notices off.', 'Ha megjelent egy új verzió, a notch szól. Kattints rá, olvasd el az újdonságokat, aztán nyomd meg az Update Now gombot. A News oldalon azt is beállíthatod, hogy magától telepítsen, vagy ne is szóljon.'] },
    ],
  },
  {
    id: 'notch',
    t: ['At the notch', 'A notchnál'],
    intro: ['No notch? On a Mac without one, or on an external monitor, all of this comes out of the top edge of the screen.', 'Nincs notch? Notch nélküli Macen vagy külső monitoron mindez a képernyő felső széléről jön elő.'],
    items: [
      { t: ['The panel', 'A panel'], k: '⌃⌥P', x: ['Click the middle of the notch: your last five files, music controls with the volume, and a note that stays put. Drag a file out, or click it to convert, shrink, zip or AirDrop it.', 'Kattints a notch közepére: ott az utolsó öt fájlod, a zenevezérlő hangerővel, és egy jegyzet, ami ott marad. A fájlt kihúzhatod, vagy rákattintva átalakíthatod, kisebbítheted, becsomagolhatod vagy AirDroppal elküldheted.'] },
      { t: ['The Shelf', 'A Polc'], x: ['Drag a file, picture, link or text to the notch, or to the top middle of a monitor, and let go. Switch apps, open the notch panel and drag it out where you need it. Drag All takes everything at once, Bring Back returns what you removed. The original file never moves.', 'Húzz egy fájlt, képet, linket vagy szöveget a notchhoz, illetve a monitor tetejének közepéhez, és engedd el. Válts appot, nyisd meg a notch-panelt, és húzd ki, ahova kell. A Drag All egyszerre viszi az összeset, a Bring Back visszahozza, amit levettél. Az eredeti fájl a helyén marad.'] },
      { t: ['Notices', 'Jelzések'], x: ['Volume, brightness, charging, AirPods, Focus, music, downloads and calendar events come out of the notch. Click a finished download to open it.', 'A hangerő, a fényerő, a töltés, az AirPods, a Focus, a zene, a letöltések és a naptár eseményei a notchból jönnek elő. A kész letöltésre kattintva megnyílik a fájl.'] },
      { t: ['Battery forecast', 'Akku-előrejelzés'], x: ['The moment you unplug, it tells you how long you have. It warns you if your next event would outlast the battery.', 'Amint kihúzod a töltőt, kiírja, meddig bírja az akku. Szól, ha a következő programod tovább tart nála.'] },
      { t: ['Timer', 'Időzítő'], x: ['It runs around the edge of the notch, and Boo lets you know when it is up. Start one from the arrow’s menu, or type “timer 10” in Boolight.', 'A notch szélén fut körbe, és Boo szól, ha lejárt. Indítsd a nyíl menüjéből, vagy írd be a Boolightba: „timer 10”.'] },
      { t: ['Claude at work', 'Claude dolgozik'], x: ['If you use Claude Code, an orange light runs along the top while it is working. A card tells you when it is done or has a question.', 'Ha a Claude Code-ot használod, narancs fény jár a képernyő tetején, amíg dolgozik. Kártya szól, ha kész, vagy kérdése van.'] },
      { t: ['Preview capsule', 'Kapszula'], x: ['Optional: a small clock, date and battery when the pointer nears the notch. Turn it on in Settings › Notch.', 'Választható: kis óra, dátum és töltöttség, amikor az egér a notchhoz közelít. A Settings › Notch oldalon kapcsolhatod be.'] },
      { t: ['Hidden menu bar icons', 'Rejtett menüsorikonok'], x: ['The arrows open two sections of menu bar icons. Hold ⌘ and drag an icon past an arrow to change its section.', 'A nyilak a menüsorikonok két szakaszát nyitják. A ⌘ gombot nyomva tartva húzz át egy ikont a nyílon, és másik szakaszba kerül.'] },
    ],
  },
  {
    id: 'boolight',
    t: ['Boolight, the search bar', 'Boolight, a kereső'],
    intro: ['Opens with ⌥ Space, or ⌘ Space if you chose that. Just start typing.', 'A ⌥ Space nyitja, vagy a ⌘ Space, ha azt választottad. Csak kezdj el gépelni.'],
    items: [
      { t: ['Find anything', 'Bármit megtalál'], x: ['Apps, files and the text inside them, bookmarks, open windows, contacts, settings and the menu items of the app you are in.', 'Appokat, fájlokat és a bennük lévő szöveget, könyvjelzőket, nyitott ablakokat, névjegyeket, beállításokat, és az épp nyitott app menüpontjait.'] },
      { t: ['Quick answers', 'Gyors válaszok'], x: ['Try “20% off 80”, “49 usd”, “5pm london”, “week 44”, “255 in hex”, “9:30 to 17:15” or “weather london”. Return copies the answer.', 'Próbáld ki: „20% off 80”, „49 usd”, „5pm london”, „week 44”, „255 in hex”, „9:30 to 17:15” vagy „weather london”. A Return kimásolja a választ.'] },
      { t: ['Everything you can do with it', 'Minden művelet egy helyen'], k: '⌘K', x: ['Shows every action for the row you are on: open, reveal in Finder, copy, share, delete, give it a shortcut or a short name.', 'Megmutatja az adott sor összes műveletét: megnyitás, megjelenítés a Finderben, másolás, megosztás, törlés, gyorsgomb vagy rövid név.'] },
      { t: ['Favorites', 'Kedvencek'], k: '⇧⌘F', x: ['Pin apps, files, websites or commands to the top.', 'Appokat, fájlokat, weboldalakat vagy parancsokat tűzhetsz a lista tetejére.'] },
      { t: ['Preview', 'Előnézet'], k: 'Space', x: ['Step onto a file, a screenshot or something you copied and press Space. The arrows show the next one.', 'Állj rá egy fájlra, képernyőképre vagy kimásolt dologra, és nyomj Space-t. A nyilakkal lapozhatsz.'] },
      { t: ['Folders', 'Mappák'], x: ['Type ~/ to walk through your folders. Tab goes in, ⇧Tab goes back up.', 'A ~/ beírásával bejárhatod a mappáidat. A Tab belép, a ⇧Tab visszalép.'] },
      { t: ['Events and reminders', 'Programok és emlékeztetők'], x: ['“lunch with Anna tomorrow 13:00” adds an event, “remind me to call Anna tomorrow 10:00” adds a reminder, and “schedule” shows what is ahead.', 'A „lunch with Anna tomorrow 13:00” programot vesz fel, a „remind me to call Anna tomorrow 10:00” emlékeztetőt, a „schedule” pedig megmutatja, mi vár rád.'] },
      { t: ['Your Mac from the keyboard', 'A Mac billentyűzetről'], x: ['Switch the speaker or microphone, connect Bluetooth devices, keep the Mac awake, turn down one app with “volume spotify 40”, or see what works the hardest with “processes”.', 'Válts hangszórót vagy mikrofont, csatlakoztass Bluetooth-eszközt, tartsd ébren a Macet, halkíts le egyetlen appot a „volume spotify 40” paranccsal, vagy nézd meg a „processes” beírásával, mi terheli a gépet.'] },
      { t: ['Emoji and screenshots', 'Emojik és képernyőképek'], x: ['Type : for the emoji grid, or “screenshots” to search your screenshots by the text inside them.', 'A : megnyitja az emojikat, a „screenshots” pedig a képernyőképeidet, amikben a szövegre is kereshetsz.'] },
      { t: ['Work modes', 'Munkamódok'], x: ['“New Work Mode” saves the apps and windows you have open under one name. One word brings them all back.', 'A „New Work Mode” egy név alá menti a nyitott appokat és ablakokat. Később egy szóval mind visszajön.'] },
      { t: ['Widgets', 'Widgetek'], x: ['Weather, music, calendar and more under the search bar. Drag to reorder them, right-click to hide or widen one. “Compact Boolight” hides everything until you type.', 'Időjárás, zene, naptár és más a kereső alatt. Húzással átrendezheted, jobb kattintással elrejtheted vagy kiszélesítheted őket. A „Compact Boolight” mindent elrejt, amíg nem gépelsz.'] },
      { t: ['Move it', 'Áthelyezés'], x: ['Drag Boolight by its top edge. It snaps to the middle and remembers its place.', 'A felső szélénél fogva húzd arrébb a Boolightot. Középre ugrik, és megjegyzi a helyét.'] },
    ],
  },
  {
    id: 'ai',
    t: ['AI', 'AI'],
    intro: ['Your question, and anything you attach, goes to the company whose key you use. Nothing is sent until you ask.', 'A kérdésed, és amit csatolsz hozzá, ahhoz a céghez megy, amelyiknek a kulcsát használod. Amíg nem kérdezel, semmi nem megy el.'],
    items: [
      { t: ['Chat', 'Chat'], k: 'Tab', x: ['Press Tab in Boolight and ask. The model is picked to fit your question, or you choose one. ⌘J moves the chat to its own window. If Claude or ChatGPT is signed out, press Sign In under the message.', 'Nyomj Tabot a Boolightban, és kérdezz. A modellt a kérdésedhez választja, vagy te döntöd el. A ⌘J külön ablakba viszi a chatet. Ha a Claude vagy a ChatGPT kijelentkezett, nyomd meg az üzenet alatt a Sign In gombot.'] },
      { t: ['Fix my spelling here', 'Helyesírás-javítás helyben'], k: '⌃⌥X', x: ['Write anywhere and press the keys. It fixes the selected text, or the whole field if nothing is selected. It also puts back missing Hungarian accents.', 'Írj bárhova, és nyomd meg a gombokat. A kijelölt szöveget javítja, vagy ha nincs kijelölés, az egész mezőt. A hiányzó ékezeteket is pótolja.'] },
      { t: ['Translate window', 'Fordítóablak'], k: '⌃⌥L', x: ['Type on the left, and the translation appears on the right.', 'Bal oldalra írsz, jobb oldalon megjelenik a fordítás.'] },
      { t: ['AI on selected text', 'AI a kijelölt szövegre'], x: ['Select text in any app and open Boolight: shorten it, translate it, explain it or write a reply. ⌘Return puts the result in its place.', 'Jelölj ki szöveget bármelyik appban, és nyisd meg a Boolightot: rövidítsd, fordítsd, magyaráztasd el, vagy írass rá választ. A ⌘Return a helyére teszi.'] },
      { t: ['Look at my screen', 'Nézd meg a képernyőmet'], x: ['One click shows the AI the window you have open. Password apps are never shared.', 'Egy kattintással megmutatod az AI-nak a nyitott ablakot. A jelszókezelő appokat soha nem osztja meg.'] },
      { t: ['Ask my files', 'Kérdezd a fájljaimat'], x: ['Your Mac finds the files, and only the matching passages go to the AI. Files that look like passwords are left out.', 'A Maced keresi meg a fájlokat, és csak a találó részletek mennek az AI-hoz. A jelszónak tűnő fájlok kimaradnak.'] },
      { t: ['Let Boo do it', 'Csinálja meg Boo'], x: ['Write one sentence, like “open Chrome on the left, play music and focus for 25 minutes”. Boo shows the plan first when a step is hard to undo.', 'Írj egy mondatot, például: „open Chrome on the left, play music and focus for 25 minutes”. Ha egy lépést nehéz visszavonni, Boo előbb megmutatja a tervet.'] },
      { t: ['Memory and roles', 'Memória és szerepek'], x: ['Tell the chat “remember that I edit videos”, and it knows it in every chat. Roles save an instruction you use often. You can read and delete everything it keeps.', 'Mondd a chatnek: „remember that I edit videos”, és minden chatben tudni fogja. A szerepek egy gyakran használt utasítást mentenek el. Mindent megnézhetsz és törölhetsz, amit megjegyzett.'] },
    ],
  },
  {
    id: 'text',
    t: ['Text and clipboard', 'Szöveg és vágólap'],
    items: [
      { t: ['Clipboard history', 'Vágólap-előzmények'], k: '⌃⌥V', x: ['Everything you copied, searchable, even the text in images. Return pastes it. It is encrypted on your Mac, and password apps are skipped.', 'Minden, amit kimásoltál, kereshetően, a képeken lévő szöveggel együtt. A Return beilleszti. Titkosítva van a Maceden, és a jelszókezelőkből másolt dolgokat kihagyja.'] },
      { t: ['Copy text from the screen', 'Szöveg másolása a képernyőről'], k: '⌃⌥T', x: ['Select an area of a video, picture or app, and its text is on the clipboard. It reads tiny or pixelated print, tables, QR codes and barcodes too.', 'Jelölj ki egy területet egy videón, képen vagy appban, és a szövege a vágólapra kerül. Az apró vagy pixeles szöveget, a táblázatokat, a QR-kódot és a vonalkódot is olvassa.'] },
      { t: ['Smart clipboard', 'Okos vágólap'], x: ['Copy “49 USD”, “12 inches”, “3 PM EST”, a phone number or a date. The notch shows the answer or the next step.', 'Másold ki, hogy „49 USD”, „12 inches”, „3 PM EST”, egy telefonszámot vagy egy dátumot. A notch megmutatja a választ vagy a következő lépést.'] },
      { t: ['Dictation', 'Diktálás'], k: '⌃⌥S', x: ['Speak, and the text lands where your cursor is. Your voice stays on this Mac.', 'Beszélj, és a szöveg a kurzorodhoz kerül. A hangod a Maceden marad.'] },
      { t: ['Read aloud', 'Felolvasás'], k: '⌃⌥R', x: ['Select a text and your Mac reads it, in its own language.', 'Jelölj ki egy szöveget, és a Mac felolvassa a saját nyelvén.'] },
      { t: ['Snippets', 'Szövegsablonok'], x: ['Give a longer text a short name, like ;mail. Type the name anywhere and the text takes its place.', 'Adj egy hosszabb szövegnek rövid nevet, például ;mail. Írd be a nevet bárhol, és a szöveg a helyére kerül.'] },
      { t: ['Notes', 'Jegyzetek'], x: ['Headings, to-do lists and pictures. Type “notes” to search them, or “note” and a text to save one right away.', 'Címsorok, teendőlisták és képek. A „notes” beírásával keresel bennük, a „note” és egy szöveg pedig rögtön elment egyet.'] },
    ],
  },
  {
    id: 'windows',
    t: ['Windows', 'Ablakok'],
    items: [
      { t: ['Snap windows', 'Ablakok rendezése'], k: '⌃⌥ ← → ↑ ↓', x: ['Arrows for halves, U I J K for corners, D F G for thirds, Return to fill the screen, Delete to put it back. Or drag a window to an edge.', 'Nyilakkal fél képernyő, U I J K a sarkok, D F G a harmadok, a Return kitölti a képernyőt, a Delete visszateszi. Vagy húzd az ablakot a képernyő szélére.'] },
      { t: ['Window switcher', 'Ablakváltó'], k: '⌘Tab', x: ['Every window with a live picture, and buttons to close, minimize, go full screen, quit or force quit.', 'Minden ablak élő képpel, és gombokkal: bezárás, lekicsinyítés, teljes képernyő, kilépés, kényszerített kilépés.'] },
      { t: ['Window layouts', 'Ablakelrendezések'], x: ['Arrange your windows once and save them by name. Later every window goes back, even if the app was closed.', 'Rendezd el egyszer az ablakaidat, és mentsd el név szerint. Később minden ablak visszakerül, akkor is, ha az app be volt zárva.'] },
    ],
  },
  {
    id: 'files',
    t: ['Files and cleaning up', 'Fájlok és takarítás'],
    items: [
      { t: ['Uninstall apps completely', 'Appok teljes törlése'], x: ['Find an app in Boolight and press ⌘K, type “uninstall spotify”, or open Settings › Uninstall. You see every file that belongs to it. Everything goes to the Trash, and Put It Back undoes it.', 'Keress meg egy appot a Boolightban, és nyomj ⌘K-t, írd be, hogy „uninstall spotify”, vagy nyisd meg a Settings › Uninstall oldalt. Látod az összes hozzá tartozó fájlt. Minden a Kukába kerül, és a Put It Back visszateszi.'] },
      { t: ['Clean up', 'Takarítás'], x: ['Shows which caches and old downloads take up space. Nothing goes without your OK.', 'Megmutatja, melyik gyorsítótár és régi letöltés foglalja a helyet. A jóváhagyásod nélkül semmi nem törlődik.'] },
      { t: ['Smart downloads', 'Okos letöltések'], x: ['HEIC and WebP become JPG or PNG, zips are unpacked, and Boo offers to trash installers and duplicates.', 'A HEIC és WebP képekből JPG vagy PNG lesz, a zip kicsomagolódik, a telepítőket és a másolatokat pedig felajánlja a Kukába.'] },
      { t: ['Video helper', 'Videós segéd'], x: ['Select a video in Finder, open Boolight and type “video”: make it smaller, fit it under 10 MB, turn it vertical or get subtitles. The original always stays.', 'Jelölj ki egy videót a Finderben, nyisd meg a Boolightot, és írd be: „video”. Kisebbítheted, 10 MB alá viheted, állóra vághatod, vagy feliratot kérhetsz hozzá. Az eredeti mindig megmarad.'] },
      { t: ['Many files at once', 'Több fájl egyszerre'], x: ['Select files in Finder and type “zip”, “pdf” or “airdrop” in Boolight.', 'Jelölj ki fájlokat a Finderben, és írd be a Boolightba: „zip”, „pdf” vagy „airdrop”.'] },
    ],
  },
  {
    id: 'boo',
    t: ['Boo', 'Boo'],
    items: [
      { t: ['How much Boo?', 'Mennyi Boo?'], x: ['Off, quiet or lively. Everything else works without him. During a game he never shows up.', 'Kikapcsolva, visszafogottan vagy elevenen. Minden más nélküle is működik. Játék közben soha nem jön elő.'] },
      { t: ['Costumes and album', 'Jelmezek és album'], x: ['Boo dresses for the app you have just started. There are also 150 skins in three tiers, common, rare and legendary, and some only come at night, in winter or while music plays. Click one before he hides to catch it, then pick which one he wears in the Album.', 'Boo az épp elindított apphoz öltözik. Ezen felül 150 skin van három szinten: gyakori, ritka és legendás, és van, ami csak éjjel, télen vagy zene közben jön elő. Kattints rá, mielőtt elbújik, így begyűjtöd, és az Albumban kiválaszthatod, melyiket viselje.'] },
      { t: ['Skin scenes', 'Skinek jelenetei'], x: ['Every one of the 150 skins has at least two scenes of its own on the empty desktop and the lock screen: the cat pushes your mug off the table, the dragon guards his gold. Set Boo Wears to Random or My Skin to see them, or press Play next to Skin Scene in Settings › Boo. On battery Boo comes about half as often; Save Battery turns that off.', 'Mind a 150 skinnek legalább két saját jelenete van az üres asztalon és a zárolt képernyőn: a macska lelöki a bögrédet az asztalról, a sárkány a kincsét őrzi. Ehhez a Boo Wears legyen Random vagy My Skin, vagy nyomd meg a Play gombot a Settings › Boo › Skin Scene sorában. Akkun Boo kb. feleannyiszor jön, ezt a Save Battery kapcsolóval kikapcsolhatod.'] },
      { t: ['In Boolight', 'A Boolightban'], x: ['Boo sits in the corner of the search, watches your pointer and sometimes talks. While it is open he does not appear anywhere else.', 'Boo a kereső sarkában ül, a mutatót figyeli, és néha megszólal. Amíg nyitva van, máshol nem jön elő.'] },
      { t: ['On the lock screen', 'A zárolt képernyőn'], x: ['He skates, camps and plays ping-pong while the Mac is locked. Private things never show there.', 'Gördeszkázik, kempingezik és pingpongozik, amíg a Mac zárolva van. Személyes dolog ott soha nem látszik.'] },
      { t: ['Lock with a sign', 'Zárolás táblával'], x: ['Boo holds up when you will be back, or your own message.', 'Boo táblán mutatja, mikor jössz vissza, vagy a saját üzenetedet.'] },
      { t: ['Quiet hours', 'Csendes órák'], x: ['From 11 PM to 7 AM notices are smaller and dimmer, and Boo wears a nightcap. You can change the hours in Settings.', 'Este 11 és reggel 7 között a jelzések kisebbek és halványabbak, Boo pedig hálósipkát visel. Az idősávot a Settingsben átállíthatod.'] },
    ],
  },
]

/** Shortcuts as they are written on a Mac keyboard. */
export const shortcuts: { t: Pair; list: { k: string[]; t: Pair }[] }[] = [
  {
    t: ['Anywhere', 'Bárhol'],
    list: [
      { k: ['⌥', 'Space'], t: ['Open Boolight', 'A Boolight megnyitása'] },
      { k: ['⌃', '⌥', 'V'], t: ['Clipboard history', 'Vágólap-előzmények'] },
      { k: ['⌃', '⌥', '⇧', 'V'], t: ['Paste as plain text', 'Beillesztés sima szövegként'] },
      { k: ['⌃', '⌥', 'X'], t: ['Fix my spelling here', 'Helyesírás-javítás helyben'] },
      { k: ['⌃', '⌥', 'L'], t: ['Translate window', 'Fordítóablak'] },
      { k: ['⌃', '⌥', 'T'], t: ['Copy text from the screen', 'Szöveg másolása a képernyőről'] },
      { k: ['⌃', '⌥', 'R'], t: ['Read the selected text aloud', 'A kijelölt szöveg felolvasása'] },
      { k: ['⌃', '⌥', 'S'], t: ['Dictate', 'Diktálás'] },
      { k: ['⌃', '⌥', 'P'], t: ['Notch panel', 'Notch-panel'] },
    ],
  },
  {
    t: ['Windows', 'Ablakok'],
    list: [
      { k: ['⌘', 'Tab'], t: ['Window switcher', 'Ablakváltó'] },
      { k: ['⌃', '⌥', '← → ↑ ↓'], t: ['Half of the screen', 'Fél képernyő'] },
      { k: ['⌃', '⌥', 'U I J K'], t: ['Corners', 'Sarkok'] },
      { k: ['⌃', '⌥', 'D F G'], t: ['Thirds', 'Harmadok'] },
      { k: ['⌃', '⌥', '↩'], t: ['Fill the screen', 'A képernyő kitöltése'] },
      { k: ['⌃', '⌥', 'C'], t: ['Center', 'Középre'] },
      { k: ['⌃', '⌥', '⌫'], t: ['Put it back', 'Vissza a helyére'] },
      { k: ['⌃', '⌥', '⌘', '← →'], t: ['Other display', 'Másik kijelző'] },
    ],
  },
  {
    t: ['In Boolight', 'A Boolightban'],
    list: [
      { k: ['⌘', 'K'], t: ['All actions', 'Minden művelet'] },
      { k: ['Tab'], t: ['Ask the AI', 'Kérdezd az AI-t'] },
      { k: ['Space'], t: ['Preview', 'Előnézet'] },
      { k: ['⌘', '1 – 9'], t: ['Open that result', 'Az adott találat megnyitása'] },
      { k: ['⌘', '↩'], t: ['Show in Finder, or paste', 'Megjelenítés a Finderben vagy beillesztés'] },
      { k: ['⇧', '⌘', 'F'], t: ['Add to favorites', 'Kedvencek közé'] },
      { k: ['⌘', 'J'], t: ['Move the chat to its own window', 'A chat külön ablakba'] },
      { k: ['↑'], t: ['Last search', 'Utolsó keresés'] },
    ],
  },
]
