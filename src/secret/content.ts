import type { Lang } from '../lib/content'

/* Texts of the hidden back side (everything personal comes from Keve). Tone: plain, factual, adult. */

const hu = {
  brandPath: '/személyes',
  back: 'Vissza a portfólióhoz',
  backShort: 'Vissza',
  chapters: [
    { id: 's-adrenalin', label: 'Adrenalin' },
    { id: 's-edzes', label: 'Edzés' },
    { id: 's-zene', label: 'Zene' },
    { id: 's-gaming', label: 'Gaming' },
  ],
  gate: {
    label: 'Zárolt tartalom',
    title: 'Személyes oldal.',
    hint: 'A folytatáshoz add meg a hozzáférési kódot.',
    wrong: 'Hibás kód. Próbáld újra.',
    ok: 'Hozzáférés megadva.',
    input: 'Hozzáférési kód',
  },
  adrenalin: {
    n: '01',
    label: 'Adrenalin',
    pre: 'Az',
    title: 'Adrenalin.',
    intro:
      'Mindig az vonzott, ami teljes koncentrációt követel: a motorozás, a versenypálya és a küzdősport. Ezekben nincs helye a figyelmetlenségnek, és pont ezt a fókuszt keresem bennük.',
    scroll: 'Görgess',
    photoAlt: 'Tóth Keve Máté oldalasan ül a fekete motorján, bukósisakban, balra néz',
    cornerAlt: 'Tóth Keve Máté bedönt egy kanyarba a motorral',
    boxAlt: 'Tóth Keve Máté a bokszzsákot üti egy edzőteremben',
    bike: {
      kicker: 'A motor',
      name: 'Kawasaki ZX-6R',
      meta: '2005 · 636 cm³ · fekete',
      hp: 'lóerő',
      stock: 'gyárilag 131 LE',
      mods: ['Teljes nyitott kipufogórendszer', 'Mivv karbon kipufogódob', 'Újrahangolt motorvezérlés', 'Blokkcsere'],
      since: 'Több mint két éve motorozom.',
    },
    track: {
      kicker: 'A pálya',
      title: 'Pályanapok.',
      text: 'Rendszeresen járok motoros pályanapokra. Ott a saját köridőm a mérce, és minden alkalommal azon dolgozom, hogy javítsak rajta. A nagy sebességnek a pályán van a helye.',
    },
    ring: {
      kicker: 'Versenysport',
      title: 'Víz és ring.',
      text: 'Több mint tíz évig úsztam, utána a küzdősport következett: box és thai box, sok versennyel és jó eredményekkel. A sport fegyelemre és kitartásra tanított.',
      stats: [
        { v: '10+', l: 'év úszás' },
        { v: '5+', l: 'év box' },
        { v: '5+', l: 'év thai box' },
      ],
    },
  },
  edzes: {
    n: '02',
    label: 'Edzés',
    pre: 'Az',
    title: 'Edzés.',
    intro:
      'Három éve edzek rendszeresen. A célom egy esztétikusabb, szálkásabb alkat: több izom úgy, hogy a testzsír közben alacsony maradjon.',
    videoLabel: 'Saját fekete-fehér felvétel a formámról',
    stats: [
      { v: '3', l: 'év rendszeres edzés' },
      { v: '75–77', l: 'kg a jelenlegi testsúlyom' },
      { v: '~10%', l: 'testzsír' },
      { v: '80–85', l: 'kg a célom' },
    ],
    scale: {
      kicker: 'Testsúly',
      title: 'Merre tartok.',
      now: 'Most',
      target: 'Cél',
      unit: 'kg',
      note: 'A cél nem a puszta tömeg, hanem a minőség: az új kilók izomként érkezzenek, a testzsír pedig maradjon 10% körül.',
    },
    shirtAlt: 'Tóth Keve Máté edzőpólóban, bicepszpózban egy faburkolatú fal előtt',
  },
  zene: {
    n: '03',
    label: 'Zene',
    pre: 'A',
    title: 'Zene.',
    minutes: 'perc zenehallgatás idén a Spotifyon',
    top: 'Ezzel a hallgatók felső 0,5%-ába tartozom.',
    omni: 'Széles a zenei ízlésem.',
    taste: 'Nehéz néhány előadóra vagy műfajra szűkíteni, mit hallgatok. A leggyakrabban ez a négy szól:',
    bpm: 'BPM körül',
    genres: [
      { name: 'Dubstep', bpm: 140 },
      { name: 'Techno', bpm: 130 },
      { name: 'Hardstyle', bpm: 150 },
      { name: 'Rap', bpm: 90 },
    ],
    fav: 'Kedvenc előadó',
    artist: 'Skrillex',
    live: 'Sziget, 2026: először láttam élőben. A felvétel azon az estén készült.',
    videoLabel: 'Saját felvétel Skrillex koncertjéről a Szigeten, 2026-ban',
    spotify: {
      title: 'Spotify.',
      text: 'A teljes zenei profilom itt érhető el.',
      btn: 'Profil megnyitása',
    },
  },
  gaming: {
    n: '04',
    label: 'Gaming',
    title: '15+ év League of Legends.',
    facts: [
      { k: 'Pozíció', v: 'Mid' },
      { k: 'Legmagasabb rang', v: 'Challenger, több alkalommal' },
      { k: 'Versenyek', v: 'E-sport csapatok tagjaként' },
      { k: 'Edzői munka', v: 'Saját egyetemi csapat alapítója' },
    ],
    team: {
      kicker: 'Egyetemi csapat',
      story:
        'Az egyetemen saját e-sport csapatot alapítottam. Én állítottam össze a keretet, én vezettem az edzéseket, és én oktattam a játékosokat, az egyéni technikától a csapatstratégiáig.',
      note: 'Ugyanazt csináltam, amit ma a munkában mentorként: magyaráztam, visszajelzést adtam, és követtem a fejlődést.',
      groups: [
        {
          name: 'Micro',
          sub: 'Egyéni játék',
          items: ['Hullámkezelés: freeze, slow push, crash', 'Trade-ek és all-in helyzetek', 'Cooldownok követése', 'Helyezkedés és kombók', 'Farmolás (CS)'],
        },
        {
          name: 'Macro',
          sub: 'Döntések a térképen',
          items: ['Roam- és recall-időzítés', 'Látótér-kontroll', 'Objective-ok előkészítése', 'Rotációk és mellékvonalak', 'Tempó és erősödési pontok'],
        },
        {
          name: 'Csapat',
          sub: 'Közös játék',
          items: ['Draft: pickek és banok', 'Shotcalling', 'Helyezkedés csapatharcban', 'Kommunikáció meccs közben'],
        },
      ],
    },
    proof: 'Saját képernyőkép',
    proofAlt: 'Saját képernyőkép a Challenger rangomról',
    champsTitle: 'Champion pool.',
    champsSub: 'A legtöbbet játszott és legerősebb hőseim, mind mid pozícióban.',
    champs: [
      { id: 'leblanc', name: 'LeBlanc', title: 'The Deceiver', tag: 'Burst · kiszámíthatatlanság' },
      { id: 'katarina', name: 'Katarina', title: 'The Sinister Blade', tag: 'Resetek · csapatharc' },
      { id: 'vladimir', name: 'Vladimir', title: 'The Crimson Reaper', tag: 'Sustain · skálázódás' },
      { id: 'kassadin', name: 'Kassadin', title: 'The Void Walker', tag: 'Late game · mobilitás' },
    ],
    playstyle: {
      kicker: 'Játékstílus',
      title: 'Kezdeményező, de fegyelmezett.',
      lead: 'A champion poolom assassinokból és burst mage-ekből áll. Ezek a hősök akkor működnek, ha a játékos maga teremti meg a lehetőségeit, pontos időzítéssel és jó döntésekkel.',
      traits: [
        { k: 'Burst', v: 'Gyors, pontos sebzés. Az időzítésen múlik, hogy egy csere sikeres-e.', by: 'LeBlanc · Katarina' },
        { k: 'Roam', v: 'Ha a középső vonal stabil, a térkép többi részén keresem az előnyt.', by: 'LeBlanc · Katarina' },
        { k: 'Mechanika', v: 'Precíz mozgás és helyezkedés, amelyre az ellenfél nehezen tud felkészülni.', by: 'LeBlanc · Katarina · Kassadin' },
        { k: 'Türelem', v: 'Ha a meccs nehezen indul, kivárok, és a játék későbbi szakaszában fordítok.', by: 'Vladimir · Kassadin' },
      ],
    },
  },
  outro: {
    title: 'Munkán kívül.',
    sub: 'Ez az oldal rólam szól. A szakmai részleteket a portfólióban találod.',
    marquee: 'Vissza a portfólióhoz',
  },
  riot:
    "tothkevemate.com isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games, and all associated properties are trademarks or registered trademarks of Riot Games, Inc.",
}

export type SecretDict = typeof hu

const en: SecretDict = {
  brandPath: '/personal',
  back: 'Back to the portfolio',
  backShort: 'Back',
  chapters: [
    { id: 's-adrenalin', label: 'Adrenaline' },
    { id: 's-edzes', label: 'Training' },
    { id: 's-zene', label: 'Music' },
    { id: 's-gaming', label: 'Gaming' },
  ],
  gate: {
    label: 'Locked content',
    title: 'Personal page.',
    hint: 'Enter the access code to continue.',
    wrong: 'Incorrect code. Try again.',
    ok: 'Access granted.',
    input: 'Access code',
  },
  adrenalin: {
    n: '01',
    label: 'Adrenaline',
    pre: 'The',
    title: 'Adrenaline.',
    intro:
      'I have always been drawn to things that demand full concentration: riding, the race track and combat sports. There is no room for a lapse in focus, and that focus is exactly what I look for in them.',
    scroll: 'Scroll',
    photoAlt: 'Keve Máté Tóth sitting sideways on his black motorcycle in a helmet, looking left',
    cornerAlt: 'Keve Máté Tóth leaning the motorcycle into a corner',
    boxAlt: 'Keve Máté Tóth hitting a heavy bag in a gym',
    bike: {
      kicker: 'The bike',
      name: 'Kawasaki ZX-6R',
      meta: '2005 · 636 cc · black',
      hp: 'horsepower',
      stock: '131 hp from the factory',
      mods: ['Full open exhaust system', 'Mivv carbon silencer', 'Remapped engine management', 'Engine swap'],
      since: 'Riding for more than two years.',
    },
    track: {
      kicker: 'The track',
      title: 'Track days.',
      text: 'I ride track days regularly. My own lap time is the benchmark, and every session is about improving it. High speed belongs on the track.',
    },
    ring: {
      kicker: 'Competitive sport',
      title: 'Water and ring.',
      text: 'I swam for more than ten years, then moved on to combat sports: boxing and Muay Thai, with many competitions and good results. Sport taught me discipline and persistence.',
      stats: [
        { v: '10+', l: 'years of swimming' },
        { v: '5+', l: 'years of boxing' },
        { v: '5+', l: 'years of Muay Thai' },
      ],
    },
  },
  edzes: {
    n: '02',
    label: 'Training',
    pre: 'The',
    title: 'Training.',
    intro:
      'I have been training consistently for three years. My goal is a more aesthetic, leaner build: more muscle while keeping body fat low.',
    videoLabel: 'My own black-and-white footage of my physique',
    stats: [
      { v: '3', l: 'years of consistent training' },
      { v: '75–77', l: 'kg current body weight' },
      { v: '~10%', l: 'body fat' },
      { v: '80–85', l: 'kg target' },
    ],
    scale: {
      kicker: 'Body weight',
      title: 'Where I’m heading.',
      now: 'Now',
      target: 'Target',
      unit: 'kg',
      note: 'The goal is quality, not mass: the new kilos should come as muscle, with body fat staying around 10%.',
    },
    shirtAlt: 'Keve Máté Tóth in a training shirt, flexing his biceps in front of a wood-panelled wall',
  },
  zene: {
    n: '03',
    label: 'Music',
    pre: 'The',
    title: 'Music.',
    minutes: 'minutes of listening on Spotify this year',
    top: 'That puts me in the top 0.5% of listeners.',
    omni: 'My taste in music is broad.',
    taste: 'It is hard to narrow down to a few artists or genres. These four play most often:',
    bpm: 'BPM or so',
    genres: [
      { name: 'Dubstep', bpm: 140 },
      { name: 'Techno', bpm: 130 },
      { name: 'Hardstyle', bpm: 150 },
      { name: 'Rap', bpm: 90 },
    ],
    fav: 'Favourite artist',
    artist: 'Skrillex',
    live: 'Sziget, 2026: the first time I saw him live. The footage is from that night.',
    videoLabel: 'My own footage of Skrillex’s show at Sziget, 2026',
    spotify: {
      title: 'Spotify.',
      text: 'My full listening profile is here.',
      btn: 'Open profile',
    },
  },
  gaming: {
    n: '04',
    label: 'Gaming',
    title: '15+ years of League of Legends.',
    facts: [
      { k: 'Role', v: 'Mid' },
      { k: 'Highest rank', v: 'Challenger, several times' },
      { k: 'Competition', v: 'As a member of esports teams' },
      { k: 'Coaching', v: 'Founder of my own university team' },
    ],
    team: {
      kicker: 'University team',
      story:
        'At university I founded my own esports team. I put the roster together, ran the practice sessions and coached the players, from individual technique to team strategy.',
      note: 'It was the same work I do today as a mentor: explaining, giving feedback and tracking progress.',
      groups: [
        {
          name: 'Micro',
          sub: 'Individual play',
          items: ['Wave management: freeze, slow push, crash', 'Trades and all-ins', 'Cooldown tracking', 'Spacing and combos', 'Farming (CS)'],
        },
        {
          name: 'Macro',
          sub: 'Decisions on the map',
          items: ['Roam and recall timings', 'Vision control', 'Objective setup', 'Rotations and side lanes', 'Tempo and power spikes'],
        },
        {
          name: 'Team',
          sub: 'Playing together',
          items: ['Draft: picks and bans', 'Shotcalling', 'Teamfight positioning', 'In-game communication'],
        },
      ],
    },
    proof: 'My own screenshot',
    proofAlt: 'My own screenshot of my Challenger rank',
    champsTitle: 'Champion pool.',
    champsSub: 'My most played and strongest champions, all in the mid role.',
    champs: [
      { id: 'leblanc', name: 'LeBlanc', title: 'The Deceiver', tag: 'Burst · unpredictability' },
      { id: 'katarina', name: 'Katarina', title: 'The Sinister Blade', tag: 'Resets · teamfights' },
      { id: 'vladimir', name: 'Vladimir', title: 'The Crimson Reaper', tag: 'Sustain · scaling' },
      { id: 'kassadin', name: 'Kassadin', title: 'The Void Walker', tag: 'Late game · mobility' },
    ],
    playstyle: {
      kicker: 'Playstyle',
      title: 'Proactive, but disciplined.',
      lead: 'My champion pool is built on assassins and burst mages. They work when the player creates their own opportunities, with precise timing and sound decisions.',
      traits: [
        { k: 'Burst', v: 'Fast, precise damage. Timing decides whether a trade pays off.', by: 'LeBlanc · Katarina' },
        { k: 'Roam', v: 'When mid lane is stable, I look for the advantage elsewhere on the map.', by: 'LeBlanc · Katarina' },
        { k: 'Mechanics', v: 'Precise movement and positioning that is hard for the opponent to prepare for.', by: 'LeBlanc · Katarina · Kassadin' },
        { k: 'Patience', v: 'When a game starts badly, I wait and turn it around later in the game.', by: 'Vladimir · Kassadin' },
      ],
    },
  },
  outro: {
    title: 'Outside work.',
    sub: 'This page is about me. The professional details are in the portfolio.',
    marquee: 'Back to the portfolio',
  },
  riot: hu.riot,
}

export const secretContent: Record<Lang, SecretDict> = { hu, en }

// The access code is never stored in plain text, only as a salted PBKDF2-SHA256 hash.
export const SECRET_LENGTH = 7
const SECRET_SALT = 'tothkevemate:hatoldal:v2'
const SECRET_ITERATIONS = 300_000
const SECRET_HASH = 'ae35bbaf2278bfcf3697688990c8a3fc7f1d9a0a4ec20804744bcd87a44cf591'

export async function checkSecretCode(code: string): Promise<boolean> {
  if (code.length !== SECRET_LENGTH || !globalThis.crypto?.subtle) return false
  const enc = new TextEncoder()
  const key = await crypto.subtle.importKey('raw', enc.encode(code), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(SECRET_SALT), iterations: SECRET_ITERATIONS },
    key,
    256,
  )
  const hex = Array.from(new Uint8Array(bits), (b) => b.toString(16).padStart(2, '0')).join('')
  return hex === SECRET_HASH
}
export const SPOTIFY_PROFILE = 'https://open.spotify.com/user/ujncihpwd4wrkmfarqk8dkqtr'
