import type { Lang } from '../lib/content'

/* Texts of the hidden back side (everything personal comes from Keve). */

const hu = {
  brandPath: '/hátoldal',
  back: 'Vissza az emberhez',
  backShort: 'Vissza',
  chapters: [
    { id: 's-adrenalin', label: 'Adrenalin' },
    { id: 's-zene', label: 'Zene' },
    { id: 's-gaming', label: 'Gaming' },
  ],
  gate: {
    label: 'Hátoldal · zárva',
    title: 'Ide kód kell.',
    hint: 'Írd be a háromjegyű kódot.',
    wrong: 'Nem ez a kód. Próbáld újra.',
    ok: 'Nyitva.',
    input: 'Háromjegyű kód',
  },
  adrenalin: {
    n: '01',
    label: 'Adrenalin',
    pre: 'Az',
    title: 'Adrenalin.',
    intro: 'Ami felgyorsítja a pulzusom, azt szeretem: a motor, a pálya, a ring. Ha nem dobog gyorsabban a szívem, nem is érdekel.',
    scroll: 'Görgess',
    photoAlt: 'Tóth Keve Máté oldalasan ül a fekete motorján, bukósisakban, balra néz',
    cornerAlt: 'Tóth Keve Máté bedönt egy kanyarba a motorral',
    boxAlt: 'Tóth Keve Máté a bokszzsákot üti egy edzőteremben',
    bike: {
      kicker: 'A gép',
      name: 'Kawasaki ZX-6R',
      meta: '2005 · 636 cm³ · full fekete',
      hp: 'lóerő',
      stock: 'gyárilag 131',
      mods: ['Teljes nyitott rendszer', 'Mivv karbon kipufogódob', 'Remap', 'Blokkcsere'],
      since: 'Lassan több mint 2 éve nyeregben.',
    },
    track: {
      kicker: 'A pálya',
      title: 'Pályanapok.',
      text: 'Sok motoros pályanap, ahol a saját rekordom a mérce: megdöntöm, felállítok egy újat, és kezdem elölről. A brutális sebességnek a pályán van a helye.',
    },
    ring: {
      kicker: 'A ring',
      title: 'Küzdősport.',
      text: 'Ugyanaz az érzés, csak motor nélkül. Sok verseny, jó eredmények.',
      stats: [
        { v: '5+', l: 'év box' },
        { v: '5+', l: 'év thai box' },
      ],
    },
  },
  zene: {
    n: '02',
    label: 'Zene',
    pre: 'A',
    title: 'Zene.',
    minutes: 'perc zene idén a Spotifyon',
    top: 'Ezzel a hallgatók felső 0,5%-ában vagyok.',
    omni: 'Teljesen mindenevő vagyok.',
    rainbow: ['Nehéz lenne felsorolni, mit hallgatok, mert olyan a Spotify-om, mint a ', 'szivárvány', '. A főbb műfajok:'],
    bpm: 'BPM körül',
    genres: [
      { name: 'Dubstep', bpm: 140 },
      { name: 'Techno', bpm: 130 },
      { name: 'Hardstyle', bpm: 150 },
      { name: 'Rap', bpm: 90 },
    ],
    fav: 'Kedvenc előadó',
    artist: 'Skrillex',
    live: 'Sziget, 2026. Először láttam élőben, és ez a felvétel ott készült.',
    videoLabel: 'Saját felvétel Skrillex koncertjéről a Szigeten, 2026-ban',
    spotify: {
      title: 'Hallgass bele.',
      text: 'A teljes szivárvány a Spotify-profilomon van.',
      btn: 'Spotify-profilom',
    },
  },
  gaming: {
    n: '03',
    label: 'Gaming',
    title: '15+ év League of Legends.',
    facts: [
      { k: 'Pozíció', v: 'Mid main' },
      { k: 'Rang', v: 'Challenger, többször is' },
      { k: 'Csapat', v: 'E-sport csapatokban játszottam, versenyeztünk is' },
      { k: 'Edző', v: 'Saját egyetemi csapat, én raktam össze' },
    ],
    team: {
      kicker: 'Az egyetemi csapat',
      story:
        'Az egyetemen saját e-sport csapatot raktam össze. Én válogattam a játékosokat, én vezettem az edzéseket, és én tanítottam nekik a játékot, a micro- és a macro-játéktól a draftig.',
      note: 'Ugyanaz, amit ma a munkában is csinálok: betanítok, és visszajelzést adok.',
      groups: [
        {
          name: 'Micro',
          sub: 'Ami a sávban dől el',
          items: ['Wave management: freeze, slow push, crash', 'Trade-ek és all-in', 'Cooldown-követés', 'Spacing és kombók', 'Last hit és CS'],
        },
        {
          name: 'Macro',
          sub: 'Ami a térképen dől el',
          items: ['Roam- és recall-időzítés', 'Vision control: ward és sweep', 'Objective setup: drake, herald, baron', 'Rotációk és side lane', 'Tempo és power spike-ok'],
        },
        {
          name: 'Csapat',
          sub: 'Ami a csapaton múlik',
          items: ['Draft: pick és ban', 'Shotcalling', 'Teamfight-pozicionálás', 'Kommunikáció a meccs alatt'],
        },
      ],
    },
    proof: 'És ez már az enyém:',
    proofAlt: 'Saját képernyőkép a Challenger rangomról',
    champsTitle: 'A kedvenceim.',
    champsSub: 'A legjobb és legkedvesebb hőseim. Mind mid.',
    champs: [
      { id: 'leblanc', name: 'LeBlanc', title: 'The Deceiver', tag: 'Burst · mind games' },
      { id: 'katarina', name: 'Katarina', title: 'The Sinister Blade', tag: 'Resetek · teamfight' },
      { id: 'vladimir', name: 'Vladimir', title: 'The Crimson Reaper', tag: 'Sustain · skálázódás' },
      { id: 'kassadin', name: 'Kassadin', title: 'The Void Walker', tag: 'Late game · mobilitás' },
    ],
    playstyle: {
      kicker: 'A játékstílusom',
      title: 'Én akarom eldönteni a meccset.',
      lead: 'Assassinok és burst mage-ek: ezek a champok nem várják, hogy történjen valami, hanem ők csinálják. Ilyen mid vagyok én is.',
      traits: [
        { k: 'Burst', v: 'Egy jó trade, egy tiszta kombó, és a célpont már nincs ott.', by: 'LeBlanc · Katarina' },
        { k: 'Roam', v: 'Ha a mid nyugodt, nem maradok ott: lemegyek botra vagy felmegyek topra, és ott is előnyt csinálok.', by: 'LeBlanc · Katarina' },
        { k: 'Outplay', v: 'Mozgás, cselek, resetek. Azt szeretem, ha az ellenfél nem tudja, honnan jövök.', by: 'LeBlanc · Katarina · Kassadin' },
        { k: 'Türelem', v: 'Ha a meccs nem jól indul, kivárok: farmolok, skálázódom, és a late game-ben nyerek.', by: 'Vladimir · Kassadin' },
      ],
      outro: 'A munkában is így működöm: gyorsan döntök, de tudom, mikor kell kivárni.',
    },
    hoverHint: 'Vidd fölé az egeret, és megkapja a színét.',
    touchHint: 'Görgess, és amelyik középre ér, megkapja a színét.',
  },
  outro: {
    title: 'Ennyi a hátoldal.',
    sub: 'Most már tudod, mi jön a munka után.',
    marquee: 'Vissza az emberhez',
  },
  riot:
    "tothkevemate.com isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games, and all associated properties are trademarks or registered trademarks of Riot Games, Inc.",
}

export type SecretDict = typeof hu

const en: SecretDict = {
  brandPath: '/back-side',
  back: 'Back to the person',
  backShort: 'Back',
  chapters: [
    { id: 's-adrenalin', label: 'Adrenaline' },
    { id: 's-zene', label: 'Music' },
    { id: 's-gaming', label: 'Gaming' },
  ],
  gate: {
    label: 'Back side · locked',
    title: 'Code required.',
    hint: 'Type the three-digit code.',
    wrong: 'Wrong code. Try again.',
    ok: 'Unlocked.',
    input: 'Three-digit code',
  },
  adrenalin: {
    n: '01',
    label: 'Adrenaline',
    pre: 'The',
    title: 'Adrenaline.',
    intro: 'I love whatever speeds up my pulse: the bike, the track, the ring. If my heart doesn’t beat faster, I’m not interested.',
    scroll: 'Scroll',
    photoAlt: 'Keve Máté Tóth sitting sideways on his black motorcycle in a helmet, looking left',
    cornerAlt: 'Keve Máté Tóth leaning the motorcycle into a corner',
    boxAlt: 'Keve Máté Tóth hitting a heavy bag in a gym',
    bike: {
      kicker: 'The machine',
      name: 'Kawasaki ZX-6R',
      meta: '2005 · 636 cc · all black',
      hp: 'horsepower',
      stock: '131 from the factory',
      mods: ['Full open exhaust system', 'Mivv carbon silencer', 'Remap', 'Engine swap'],
      since: 'Riding for well over 2 years now.',
    },
    track: {
      kicker: 'The track',
      title: 'Track days.',
      text: 'Lots of track days where my own record is the benchmark: I break it, set a new one and start again. Brutal speed belongs on the track.',
    },
    ring: {
      kicker: 'The ring',
      title: 'Combat sports.',
      text: 'The same feeling, just without an engine. Plenty of competitions, good results.',
      stats: [
        { v: '5+', l: 'years of boxing' },
        { v: '5+', l: 'years of Muay Thai' },
      ],
    },
  },
  zene: {
    n: '02',
    label: 'Music',
    pre: 'The',
    title: 'Music.',
    minutes: 'minutes of music on Spotify this year',
    top: 'That puts me in the top 0.5% of listeners.',
    omni: 'I listen to absolutely everything.',
    rainbow: ['It’s hard to list what I listen to, because my Spotify looks like a ', 'rainbow', '. The main genres:'],
    bpm: 'BPM or so',
    genres: [
      { name: 'Dubstep', bpm: 140 },
      { name: 'Techno', bpm: 130 },
      { name: 'Hardstyle', bpm: 150 },
      { name: 'Rap', bpm: 90 },
    ],
    fav: 'Favourite artist',
    artist: 'Skrillex',
    live: 'Sziget, 2026. The first time I saw him live, and this clip is from that night.',
    videoLabel: 'My own clip of Skrillex’s show at Sziget, 2026',
    spotify: {
      title: 'Have a listen.',
      text: 'The whole rainbow is on my Spotify profile.',
      btn: 'My Spotify profile',
    },
  },
  gaming: {
    n: '03',
    label: 'Gaming',
    title: '15+ years of League of Legends.',
    facts: [
      { k: 'Role', v: 'Mid main' },
      { k: 'Rank', v: 'Challenger, more than once' },
      { k: 'Team', v: 'Played in esports teams and competed' },
      { k: 'Coach', v: 'My own university team, built by me' },
    ],
    team: {
      kicker: 'The university team',
      story:
        'At university I put together my own esports team. I picked the players, I ran the practice sessions, and I taught them the game, from micro and macro play to the draft.',
      note: 'The same thing I do at work today: I train people and give them feedback.',
      groups: [
        {
          name: 'Micro',
          sub: 'What gets decided in lane',
          items: ['Wave management: freeze, slow push, crash', 'Trades and all-ins', 'Cooldown tracking', 'Spacing and combos', 'Last hits and CS'],
        },
        {
          name: 'Macro',
          sub: 'What gets decided on the map',
          items: ['Roam and recall timings', 'Vision control: wards and sweeps', 'Objective setup: drake, herald, baron', 'Rotations and side lanes', 'Tempo and power spikes'],
        },
        {
          name: 'Team',
          sub: 'What the team decides',
          items: ['Draft: picks and bans', 'Shotcalling', 'Teamfight positioning', 'Comms during the game'],
        },
      ],
    },
    proof: 'And this one is mine:',
    proofAlt: 'My own screenshot of my Challenger rank',
    champsTitle: 'My favourites.',
    champsSub: 'My best and most loved champions. All mid.',
    champs: [
      { id: 'leblanc', name: 'LeBlanc', title: 'The Deceiver', tag: 'Burst · mind games' },
      { id: 'katarina', name: 'Katarina', title: 'The Sinister Blade', tag: 'Resets · teamfights' },
      { id: 'vladimir', name: 'Vladimir', title: 'The Crimson Reaper', tag: 'Sustain · scaling' },
      { id: 'kassadin', name: 'Kassadin', title: 'The Void Walker', tag: 'Late game · mobility' },
    ],
    playstyle: {
      kicker: 'My playstyle',
      title: 'I want to be the one who decides the game.',
      lead: 'Assassins and burst mages: these champions don’t wait for something to happen, they make it happen. That’s the kind of mid I am.',
      traits: [
        { k: 'Burst', v: 'One good trade, one clean combo, and the target is gone.', by: 'LeBlanc · Katarina' },
        { k: 'Roam', v: 'When mid is quiet I don’t stay there: I go bot or top and make a lead there too.', by: 'LeBlanc · Katarina' },
        { k: 'Outplay', v: 'Movement, tricks, resets. I like it when the enemy can’t tell where I’m coming from.', by: 'LeBlanc · Katarina · Kassadin' },
        { k: 'Patience', v: 'When a game starts badly I wait: I farm, I scale, and I win it late.', by: 'Vladimir · Kassadin' },
      ],
      outro: 'That’s how I work, too: I decide fast, but I know when to wait.',
    },
    hoverHint: 'Hover one and it gets its colour.',
    touchHint: 'Scroll, and the one in the middle gets its colour.',
  },
  outro: {
    title: 'That’s the back side.',
    sub: 'Now you know what comes after work.',
    marquee: 'Back to the person',
  },
  riot: hu.riot,
}

export const secretContent: Record<Lang, SecretDict> = { hu, en }

export const SECRET_CODE = '222'
export const SPOTIFY_PROFILE = 'https://open.spotify.com/user/ujncihpwd4wrkmfarqk8dkqtr'
