/* ==========================================================================
   PickOff — Core Application Engine
   5 Game Modes · Expanded Curated Catalogs · Async Link Challenges · Minimalist UI
   ========================================================================== */

(() => {
  'use strict';

  // =========================================================================
  // 1. CONSTANTS, PALETTES & CATEGORIES (EXACT REQUESTED ORDER)
  // =========================================================================
  const PALETTES = [
    ['#1d2432', '#0b0d13'],
    ['#2f1c24', '#100a0e'],
    ['#162735', '#091017'],
    ['#2e2316', '#100c08'],
    ['#162a22', '#09110e'],
    ['#262030', '#0e0c14'],
    ['#311e16', '#110b09'],
    ['#1a2234', '#0b0e16'],
  ];

  const PLAYER_COLORS = [
    { hex: '#dfc077', name: 'Gold' },
    { hex: '#60b8f0', name: 'Sky' },
    { hex: '#4fd198', name: 'Mint' },
    { hex: '#e87990', name: 'Rose' },
  ];

  const CREATOR_EMOJIS = [
    '🎬','⛩️','🎭','📺','🍛','⚡','🏅','🎮',
    '💼','🏏','⚽','✨','✈️','🧠','🏆','🔥',
    '⭐','👑','💎','🚀','🪐','🕵️','⚔️','🧙',
    '🤖','🦇','🐉','🍕','🍜','🍔','🍣','🌮',
    '☕','🍰','🏀','🏎️','♟️','🎸','📚','🎨',
    '🏔️','🏝️','🌌','🎯','💡','🔮','📸','🌊',
  ];

  const THEMES = [
    { id: 'default-dark', label: 'Default Dark', bg: '#08090c', accent: '#dfc077' },
    { id: 'legacy-dark', label: 'Legacy Dark', bg: '#0d0e12', accent: '#e0b34c' },
    { id: 'catppuccin', label: 'Catppuccin', bg: '#1e1e2e', accent: '#cba6f7' },
    { id: 'dracula', label: 'Dracula', bg: '#282a36', accent: '#bd93f9' },
    { id: 'everforest', label: 'Everforest', bg: '#272e33', accent: '#a7c080' },
    { id: 'gruvbox-material', label: 'Gruvbox Material', bg: '#1d2021', accent: '#d8a657' },
    { id: 'monokai', label: 'Monokai', bg: '#272822', accent: '#e6db74' },
    { id: 'nord', label: 'Nord', bg: '#2e3440', accent: '#88c0d0' },
    { id: 'one-dark-pro', label: 'One Dark Pro', bg: '#282c34', accent: '#61afef' },
    { id: 'tokyo-night', label: 'Tokyo Night', bg: '#1a1b26', accent: '#7aa2f7' },
    { id: 'solarized-dark', label: 'Solarized Dark', bg: '#002b36', accent: '#b58900' },
    { id: 'vesper', label: 'Vesper', bg: '#101010', accent: '#ffc799' },
  ];

  const GAME_MODES = [
    {
      id: 'multi',
      label: 'Multi Choice',
      short: 'Multi Choice',
      desc: 'Classic solo bracket across 10, 20, 30, 40, or 50 choices. Winner stays on until one champion remains.',
    },
    {
      id: 'personality40',
      label: '40-Round Personality',
      short: '40-Round',
      desc: '40 head-to-head matchups to uncover your deep taste profile and archetype.',
    },
    {
      id: 'picky',
      label: 'Picky Chooser',
      short: 'Picky Chooser',
      desc: 'Solo, Quick Name-Tap (2–4P), or Send Link. Compares everyone\'s personalities at the end.',
    },
    {
      id: 'majority',
      label: 'Majority Wins',
      short: 'Majority (3P)',
      desc: '3 players tap a poster and pick their name. Most votes moves to the next round.',
    },
    {
      id: 'ymn',
      label: 'Yeah · Meh · Nah',
      short: 'Yeah · Meh · Nah',
      desc: 'Rate 3 choices at a time across 10, 20, 30, or 40 rounds. Solo or group.',
    },
    {
      id: 'bracket',
      label: 'Knockout Bracket',
      short: 'Bracket',
      desc: 'True single-elimination tournament (8, 16, or 32). Play solo or 3P Quick Name-Tap.',
    },
    {
      id: 'blind',
      label: 'Blind Rank',
      short: 'Blind Rank',
      desc: 'Mystery posters arrive one by one. Lock each into #1–#5 or #1–#10 with zero takebacks.',
    },
    {
      id: 'quad',
      label: 'Keep 1, Cut 3',
      short: 'Keep 1 · Cut 3',
      desc: 'Full-screen 2×2 four-way showdown. Save one poster and eliminate three instantly.',
    },
    {
      id: 'veto',
      label: 'Movie-Night Veto',
      short: 'Group Veto',
      desc: '2–4 players tap posters to veto what they don\'t want until 1 unanimous pick survives.',
    },
    {
      id: 'blitz',
      label: '3-Second Blitz',
      short: '3s Blitz',
      desc: 'Pure gut-instinct speedrun with a 3-second countdown bar and reaction speed grade.',
    },
    {
      id: 'friend',
      label: 'Know Your Friend',
      short: 'Know Friend',
      desc: 'One player in the Hot Seat while 2–4 friends predict their pick using Quick Name-Tap.',
    },
    {
      id: 'tier',
      label: 'Tier List',
      short: 'Tier List',
      desc: 'Rank choices into S–D tiers (add SSS, SS, E, F & Best / Mid / Bad labels). One by one or all at once.',
    },
  ];

  const TIER_ORDER = ['SSS', 'SS', 'S', 'A', 'B', 'C', 'D', 'E', 'F'];
  const TIER_COLORS = {
    SSS: '#ff4d6d',
    SS: '#ff6b6b',
    S: '#ff7f50',
    A: '#ffaa4c',
    B: '#facc15',
    C: '#4ade80',
    D: '#38bdf8',
    E: '#818cf8',
    F: '#94a3b8',
  };
  const TIER_PRESETS = {
    classic: { SSS: 'SSS', SS: 'SS', S: 'S', A: 'A', B: 'B', C: 'C', D: 'D', E: 'E', F: 'F' },
    vibe: { SSS: 'GOAT', SS: 'Peak', S: 'Best', A: 'Great', B: 'Good', C: 'Mid', D: 'Meh', E: 'Bad', F: 'Trash' },
    cinema: { SSS: 'All-Timer', SS: 'Masterpiece', S: 'Must Watch', A: 'Awesome', B: 'Solid', C: 'Mid', D: 'Pass', E: 'Skip', F: 'Awful' },
  };

  function stableHash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  function slugifyId(prefix, title, year = '') {
    const slug = String(title).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    return year ? `${prefix}-${slug}-${year}` : `${prefix}-${slug}`;
  }

  function mk(id, name, emoji, seedVotes, paletteIdx, tag = '', wikiSlug = '', group = 'all', mediaType = 'wiki', year = '') {
    const baseStrength = Math.max(12, Math.min(95, Math.round(seedVotes / 52)));
    const seedDuels = 24 + (stableHash(id) % 28);
    const winFrac = Math.min(0.84, Math.max(0.36, 0.36 + (baseStrength / 100) * 0.48));
    const seedWins = Math.round(seedDuels * winFrac);
    const seedCrowns = Math.max(1, Math.round((baseStrength / 100) * 9));
    const seedPoints = seedWins + seedCrowns * 5;
    return {
      id,
      name,
      emoji,
      seedVotes,
      seedWins,
      seedDuels,
      seedCrowns,
      seedPoints,
      paletteIdx: paletteIdx % PALETTES.length,
      gradient: PALETTES[paletteIdx % PALETTES.length],
      tag,
      wikiSlug,
      group,
      mediaType,
      year: year ? String(year) : '',
      img: null,
    };
  }

  // Exact Requested Category Order:
  // 1. Movies, 2. Anime, 3. Actors & Actresses, 4. TV Series, 5. Food, then rest.
  const BUILTIN_CATEGORIES = [
    {
      id: 'movies',
      title: 'Movies',
      emoji: '🎬',
      defaultMediaType: 'tmdb-movie',
      seedTotalPlays: 12480,
      subFilters: [
        { id: 'all', label: 'All Movies' },
        { id: 'global', label: 'Global (1000)', groups: ['global'] },
        { id: 'kannada', label: 'Kannada (100)', groups: ['kannada'] },
        { id: 'hindi', label: 'Hindi (100)', groups: ['hindi'] },
        { id: 'south-india', label: 'South India incl. Kannada (200)', groups: ['kannada', 'south-india'] },
      ],
      choices: [
        mk('m-shawshank', 'The Shawshank Redemption', '🎬', 4420, 3, '1994 · Drama', '', 'global', 'tmdb-movie', '1994'),
        mk('m-dark-knight', 'The Dark Knight', '🦇', 4400, 0, '2008 · Action', '', 'global', 'tmdb-movie', '2008'),
        mk('m-interstellar', 'Interstellar', '🪐', 4360, 7, '2014 · Sci-Fi', '', 'global', 'tmdb-movie', '2014'),
        mk('m-inception', 'Inception', '🌀', 4280, 2, '2010 · Sci-Fi', '', 'global', 'tmdb-movie', '2010'),
        mk('m-parasite', 'Parasite', '🏆', 4220, 4, '2019 · Thriller', '', 'global', 'tmdb-movie', '2019'),
        mk('m-kantara', 'Kantara', '🪘', 4310, 6, '2022 · Kannada Folklore', '', 'kannada', 'tmdb-movie', '2022'),
        mk('m-kgf2', 'K.G.F: Chapter 2', '👑', 4240, 3, '2022 · Kannada Action', '', 'kannada', 'tmdb-movie', '2022'),
        mk('m-3idiots', '3 Idiots', '🎓', 4340, 3, '2009 · Hindi Comedy', '', 'hindi', 'tmdb-movie', '2009'),
        mk('m-dangal', 'Dangal', '🤼', 4290, 1, '2016 · Hindi Sports', '', 'hindi', 'tmdb-movie', '2016'),
        mk('m-rrr', 'RRR', '🔥', 4270, 1, '2022 · Telugu Action', '', 'south-india', 'tmdb-movie', '2022'),
        mk('m-vikram', 'Vikram', '🔫', 4190, 0, '2022 · Tamil Action', '', 'south-india', 'tmdb-movie', '2022'),
      ],
    },
    {
      id: 'anime',
      title: 'Anime',
      emoji: '⛩️',
      defaultMediaType: 'tmdb-tv',
      seedTotalPlays: 12910,
      choices: [
        mk('an-aot', 'Attack on Titan', '🧱', 4420, 1, '2013 · Dark Fantasy', '', 'all', 'tmdb-tv', '2013'),
        mk('an-one-piece', 'One Piece', '🏴‍☠️', 4450, 2, '1999 · Adventure', '', 'all', 'tmdb-tv', '1999'),
        mk('an-fmab', 'Fullmetal Alchemist: Brotherhood', '⚗️', 4390, 3, '2009 · Action Fantasy', '', 'all', 'tmdb-tv', '2009'),
        mk('an-death-note', 'Death Note', '📓', 4340, 0, '2006 · Psychological', '', 'all', 'tmdb-tv', '2006'),
        mk('an-naruto', 'Naruto Shippuden', '🍥', 4310, 6, '2007 · Shonen', '', 'all', 'tmdb-tv', '2007'),
        mk('an-hxh', 'Hunter x Hunter', '🃏', 4260, 4, '2011 · Adventure', '', 'all', 'tmdb-tv', '2011'),
        mk('an-solo-leveling', 'Solo Leveling', '🕶️', 4220, 7, '2024 · Action', '', 'all', 'tmdb-tv', '2024'),
        mk('an-frieren', "Frieren: Beyond Journey's End", '🪄', 4280, 5, '2023 · Fantasy', '', 'all', 'tmdb-tv', '2023'),
        mk('an-vinland', 'Vinland Saga', '🪓', 4180, 0, '2019 · Historical Seinen', '', 'all', 'tmdb-tv', '2019'),
        mk('an-steins-gate', 'Steins;Gate', '⏱️', 4210, 7, '2011 · Sci-Fi Thriller', '', 'all', 'tmdb-tv', '2011'),
        mk('an-jjk', 'Jujutsu Kaisen', '🔥', 4250, 1, '2020 · Supernatural', '', 'all', 'tmdb-tv', '2020'),
      ],
    },
    {
      id: 'actors',
      title: 'Actors & Actresses',
      emoji: '🎭',
      defaultMediaType: 'tmdb-person',
      seedTotalPlays: 11420,
      subFilters: [
        { id: 'all', label: 'All Stars' },
        { id: 'global', label: 'Global (300)', groups: ['global'] },
        { id: 'kannada', label: 'Kannada (100)', groups: ['kannada'] },
        { id: 'hindi', label: 'Hindi (100)', groups: ['hindi'] },
        { id: 'south-india', label: 'South India incl. Kannada (200)', groups: ['kannada', 'south-india'] },
      ],
      choices: [
        mk('ac-dicaprio', 'Leonardo DiCaprio', '🎬', 4420, 0, 'Hollywood · Oscar Winner', '', 'global', 'tmdb-person', ''),
        mk('ac-streep', 'Meryl Streep', '🏆', 4390, 3, 'Hollywood · 3x Oscar Winner', '', 'global', 'tmdb-person', ''),
        mk('ac-bale', 'Christian Bale', '🦇', 4350, 7, 'Hollywood · Method Icon', '', 'global', 'tmdb-person', ''),
        mk('ac-rajkumar', 'Dr. Rajkumar', '👑', 4460, 3, 'Kannada · Natasarvabhouma Legend', '', 'kannada', 'tmdb-person', ''),
        mk('ac-yash', 'Yash', '⚒️', 4340, 6, 'Kannada · Rocking Star', '', 'kannada', 'tmdb-person', ''),
        mk('ac-rishab', 'Rishab Shetty', '🪘', 4310, 1, 'Kannada · National Award Winner', '', 'kannada', 'tmdb-person', ''),
        mk('ac-srk', 'Shah Rukh Khan', '👑', 4440, 2, 'Hindi · King of Bollywood', '', 'hindi', 'tmdb-person', ''),
        mk('ac-amitabh', 'Amitabh Bachchan', '👑', 4430, 0, 'Hindi · Shahenshah Legend', '', 'hindi', 'tmdb-person', ''),
        mk('ac-rajini', 'Rajinikanth', '🕶️', 4450, 1, 'Tamil · Thalaivar Superstar', '', 'south-india', 'tmdb-person', ''),
        mk('ac-mohanlal', 'Mohanlal', '👑', 4380, 4, 'Malayalam · Complete Actor', '', 'south-india', 'tmdb-person', ''),
        mk('ac-prabhas', 'Prabhas', '⚔️', 4320, 6, 'Telugu · Pan-India Rebel Star', '', 'south-india', 'tmdb-person', ''),
      ],
    },
    {
      id: 'tv-serials',
      title: 'TV Series',
      emoji: '📺',
      defaultMediaType: 'tmdb-tv',
      seedTotalPlays: 11850,
      choices: [
        mk('tv-breaking-bad', 'Breaking Bad', '🧪', 4480, 4, '2008 · Crime Drama', 'Breaking_Bad', 'global', 'tmdb-tv', '2008'),
        mk('tv-got', 'Game of Thrones', '🐉', 4340, 1, '2011 · Fantasy', 'Game_of_Thrones', 'global', 'tmdb-tv', '2011'),
        mk('tv-bcs', 'Better Call Saul', '⚖️', 4390, 3, '2015 · Crime Drama', 'Better_Call_Saul', 'global', 'tmdb-tv', '2015'),
        mk('tv-sopranos', 'The Sopranos', '🦆', 4380, 0, '1999 · Mafia Drama', 'The_Sopranos', 'global', 'tmdb-tv', '1999'),
        mk('tv-wire', 'The Wire', '📡', 4360, 2, '2002 · Crime', 'The_Wire', 'global', 'tmdb-tv', '2002'),
        mk('tv-chernobyl', 'Chernobyl', '☢️', 4350, 0, '2019 · Historical Miniseries', 'Chernobyl_(miniseries)', 'global', 'tmdb-tv', '2019'),
        mk('tv-dark', 'Dark', '⏳', 4280, 7, '2017 · German Sci-Fi', 'Dark_(TV_series)', 'global', 'tmdb-tv', '2017'),
        mk('tv-stranger', 'Stranger Things', '🚲', 4250, 1, '2016 · Sci-Fi Horror', 'Stranger_Things', 'global', 'tmdb-tv', '2016'),
        mk('tv-office', 'The Office', '📎', 4270, 2, '2005 · Workplace Sitcom', 'The_Office_(American_TV_series)', 'global', 'tmdb-tv', '2005'),
        mk('tv-succession', 'Succession', '🚁', 4310, 3, '2018 · Corporate Drama', 'Succession_(TV_series)', 'global', 'tmdb-tv', '2018'),
        mk('tv-severance', 'Severance', '🏢', 4290, 7, '2022 · Sci-Fi Thriller', 'Severance_(TV_series)', 'global', 'tmdb-tv', '2022'),
      ],
    },
    {
      id: 'comfort-foods',
      title: 'Food',
      emoji: '🍛',
      defaultMediaType: 'wiki',
      seedTotalPlays: 14920,
      subFilters: [
        { id: 'all', label: 'All Dishes' },
        { id: 'karnataka', label: 'Karnataka', groups: ['karnataka'] },
        { id: 'south-indian', label: 'South Indian', groups: ['south-indian'] },
        { id: 'global', label: 'Pan-Indian & Global', groups: ['global'] },
      ],
      choices: [
        mk('f-bisi-bele-bath', 'Bisi Bele Bath', '🍲', 4320, 6, 'Karnataka · Spiced Rice & Lentil', 'Bisi_Bele_Bath', 'karnataka'),
        mk('f-benne-dosa', 'Davanagere Benne Dosa', '🧈', 4380, 3, 'Davanagere · Butter-Crisp Dosa', 'Benne_dose', 'karnataka'),
        mk('f-mysore-masala-dosa', 'Mysore Masala Dosa', '🥞', 4350, 3, 'Mysuru · Red Chutney & Crisp Dosa', 'Masala_dosa', 'karnataka'),
        mk('f-ragi-mudde', 'Ragi Mudde & Bassaru', '🥣', 4180, 4, 'Old Mysuru · Finger Millet & Greens', 'Ragi_mudde', 'karnataka'),
        mk('f-donne-biryani', 'Bengaluru Donne Biryani', '🍛', 4260, 4, 'Bengaluru · Herb Seeraga Samba', 'Biryani', 'karnataka'),
        mk('f-thatte-idli', 'Bidadi Thatte Idli', '⚪', 4140, 2, 'Bidadi · Soft Plate Idli & Butter', 'Idli', 'karnataka'),
        mk('f-ghee-roast', 'Mangalorean Chicken Ghee Roast', '🔥', 4220, 1, 'Kundapura · Byadgi Chilli Roast', 'Chicken_ghee_roast', 'karnataka'),
        mk('f-maddur-vada', 'Maddur Vada', '🍩', 4060, 6, 'Maddur · Crispy Onion Fritter', 'Maddur_vada', 'karnataka'),
        mk('f-hyderabadi-biryani', 'Hyderabadi Dum Biryani', '🍛', 4290, 3, 'Telangana · Royal Saffron Dum', 'Hyderabadi_biryani', 'south-indian'),
        mk('f-malabar-parotta', 'Malabar Parotta & Roast', '🫓', 4110, 6, 'Kerala · Flaky Layered Parotta', 'Parotta', 'south-indian'),
        mk('f-pizza', 'Wood-Fired Neapolitan Pizza', '🍕', 4250, 1, 'Italy · Blistered Margherita Crust', 'Neapolitan_pizza', 'global'),
      ],
    },
    // Rest of options kept cleanly after the 5 primary categories
    {
      id: 'pokemon',
      title: 'Pokémon',
      emoji: '⚡',
      defaultMediaType: 'pokemon',
      seedTotalPlays: 16420,
      subFilters: [
        { id: 'all', label: 'All' },
        { id: 'starters', label: 'Starters', groups: ['starters'] },
        { id: 'legendary', label: 'Legendary', groups: ['legendary'] },
        { id: 'mythical', label: 'Mythical', groups: ['mythical'] },
        { id: 'popular', label: 'Fan Favorites', groups: ['popular'] },
      ],
      choices: [
        mk('pokemon-pikachu-25', 'Pikachu', '⚡', 4520, 3, 'Gen 1 · Electric', '', 'starters', 'pokemon', '25'),
        mk('pokemon-charizard-6', 'Charizard', '🔥', 4500, 6, 'Gen 1 · Fire / Flying', '', 'starters', 'pokemon', '6'),
        mk('pokemon-greninja-658', 'Greninja', '🌊', 4420, 2, 'Gen 6 · Water / Dark', '', 'starters', 'pokemon', '658'),
        mk('pokemon-mewtwo-150', 'Mewtwo', '🔮', 4480, 5, 'Gen 1 · Psychic · Legendary', '', 'legendary', 'pokemon', '150'),
        mk('pokemon-rayquaza-384', 'Rayquaza', '🐉', 4460, 4, 'Gen 3 · Dragon / Flying · Legendary', '', 'legendary', 'pokemon', '384'),
        mk('pokemon-lugia-249', 'Lugia', '🪽', 4350, 2, 'Gen 2 · Psychic / Flying · Legendary', '', 'legendary', 'pokemon', '249'),
        mk('pokemon-mew-151', 'Mew', '✨', 4390, 5, 'Gen 1 · Psychic · Mythical', '', 'mythical', 'pokemon', '151'),
        mk('pokemon-arceus-493', 'Arceus', '👑', 4440, 3, 'Gen 4 · Normal · Mythical', '', 'mythical', 'pokemon', '493'),
        mk('pokemon-lucario-448', 'Lucario', '🥊', 4370, 7, 'Gen 4 · Fighting / Steel', '', 'popular', 'pokemon', '448'),
        mk('pokemon-gengar-94', 'Gengar', '👻', 4410, 5, 'Gen 1 · Ghost / Poison', '', 'popular', 'pokemon', '94'),
        mk('pokemon-umbreon-197', 'Umbreon', '🌙', 4340, 0, 'Gen 2 · Dark', '', 'popular', 'pokemon', '197'),
      ],
    },
    {
      id: 'sports',
      title: 'Sports',
      emoji: '🏅',
      defaultMediaType: 'wiki',
      seedTotalPlays: 11240,
      subFilters: [
        { id: 'all', label: 'All Sports' },
        { id: 'team', label: 'Team Sports', groups: ['team'] },
        { id: 'individual', label: 'Individual & Combat', groups: ['individual'] },
        { id: 'motor', label: 'Motor & Mind', groups: ['motor'] },
      ],
      choices: [
        mk('sp-cricket', 'Cricket', '🏏', 4460, 2, 'Bat & Ball · Global', 'Cricket', 'team'),
        mk('sp-football', 'Football (Soccer)', '⚽', 4510, 4, 'The World Game', 'Association_football', 'team'),
        mk('sp-kabaddi', 'Kabaddi', '🤼', 4190, 6, 'Indian Contact Sport', 'Kabaddi', 'team'),
        mk('sp-badminton', 'Badminton', '🏸', 4240, 4, 'Racquet Speed', 'Badminton', 'individual'),
        mk('sp-formula-1', 'Formula 1', '🏎️', 4280, 1, 'Pinnacle Motorsport', 'Formula_One', 'motor'),
        mk('sp-tennis', 'Tennis', '🎾', 4140, 3, 'Grand Slam', 'Tennis', 'individual'),
        mk('sp-basketball', 'Basketball', '🏀', 4090, 3, 'Hoops · NBA', 'Basketball', 'team'),
        mk('sp-chess', 'Chess', '♟️', 4160, 0, 'Mind Sport', 'Chess', 'motor'),
        mk('sp-mma', 'MMA / UFC', '🥊', 4020, 1, 'Mixed Martial Arts', 'Mixed_martial_arts', 'individual'),
        mk('sp-field-hockey', 'Field Hockey', '🏑', 3940, 2, 'Olympic Classic', 'Field_hockey', 'team'),
        mk('sp-boxing', 'Boxing', '🥊', 4040, 1, 'Sweet Science', 'Boxing', 'individual'),
      ],
    },
    {
      id: 'video-games',
      title: 'Video Games',
      emoji: '🎮',
      defaultMediaType: 'wiki',
      seedTotalPlays: 13680,
      subFilters: [
        { id: 'all', label: 'All Games' },
        { id: 'rpg', label: 'RPG & Open World', groups: ['rpg'] },
        { id: 'action', label: 'Action & FPS', groups: ['action'] },
        { id: 'multi-indie', label: 'Multiplayer & Indie', groups: ['multi-indie'] },
      ],
      choices: [
        mk('vg-rdr2', 'Red Dead Redemption 2', '🤠', 4380, 1, 'Rockstar · Open World', 'Red_Dead_Redemption_2', 'rpg'),
        mk('vg-elden-ring', 'Elden Ring', '💍', 4320, 3, 'FromSoftware · Action RPG', 'Elden_Ring', 'rpg'),
        mk('vg-botw', 'Zelda: Breath of the Wild', '🗡️', 4240, 4, 'Nintendo · Adventure', 'The_Legend_of_Zelda:_Breath_of_the_Wild', 'rpg'),
        mk('vg-witcher-3', 'The Witcher 3: Wild Hunt', '🐺', 4290, 0, 'CDPR · Fantasy RPG', 'The_Witcher_3:_Wild_Hunt', 'rpg'),
        mk('vg-gta-v', 'Grand Theft Auto V', '🚗', 4180, 6, 'Rockstar · Sandbox', 'Grand_Theft_Auto_V', 'rpg'),
        mk('vg-god-of-war', 'God of War (2018)', '🪓', 4210, 2, 'Santa Monica · Action', 'God_of_War_(2018_video_game)', 'action'),
        mk('vg-sekiro', 'Sekiro: Shadows Die Twice', '⚔️', 4150, 1, 'FromSoftware · Action', 'Sekiro:_Shadows_Die_Twice', 'action'),
        mk('vg-minecraft', 'Minecraft', '⛏️', 4260, 4, 'Sandbox Icon', 'Minecraft', 'multi-indie'),
        mk('vg-bg3', "Baldur's Gate 3", '🎲', 4190, 5, 'Larian · CRPG', "Baldur's_Gate_3", 'rpg'),
        mk('vg-hollow-knight', 'Hollow Knight', '🦋', 4080, 7, 'Team Cherry · Metroidvania', 'Hollow_Knight', 'multi-indie'),
        mk('vg-tlou', 'The Last of Us', '🌿', 4220, 4, 'Naughty Dog · Action', 'The_Last_of_Us', 'action'),
      ],
    },
    {
      id: 'careers',
      title: 'Careers',
      emoji: '💼',
      defaultMediaType: 'wiki',
      seedTotalPlays: 10940,
      subFilters: [
        { id: 'all', label: 'All Careers' },
        { id: 'tech', label: 'Tech & Science', groups: ['tech'] },
        { id: 'creative', label: 'Creative & Media', groups: ['creative'] },
        { id: 'impact', label: 'Sports & Leadership', groups: ['impact'] },
      ],
      choices: [
        mk('c-filmmaker', 'Filmmaker / Director', '🎬', 4280, 3, 'Cinema & Storytelling', 'Film_director', 'creative'),
        mk('c-astronaut', 'Astronaut', '👨‍🚀', 4340, 7, 'Spaceflight', 'Astronaut', 'tech'),
        mk('c-ai-researcher', 'AI Researcher', '🧠', 4210, 7, 'Artificial Intelligence', 'Artificial_intelligence', 'tech'),
        mk('c-f1-driver', 'Formula 1 Driver', '🏎️', 4260, 1, 'Motorsport', 'Formula_One', 'impact'),
        mk('c-fighter-pilot', 'Fighter Pilot', '✈️', 4180, 2, 'Aviation', 'Fighter_pilot', 'impact'),
        mk('c-surgeon', 'Neurosurgeon', '🩺', 4120, 2, 'Medicine', 'Neurosurgery', 'impact'),
        mk('c-game-dev', 'Game Director', '🕹️', 4060, 5, 'Interactive Worlds', 'Video_game_developer', 'tech'),
        mk('c-entrepreneur', 'Startup Founder / CEO', '🚀', 4190, 3, 'Entrepreneurship', 'Entrepreneurship', 'impact'),
        mk('c-ias', 'IAS / Civil Servant', '🏛️', 4150, 3, 'Public Leadership', 'Indian_Administrative_Service', 'impact'),
        mk('c-chef', 'Executive Chef', '👨‍🍳', 3990, 6, 'Culinary Arts', 'Chef', 'creative'),
        mk('c-architect', 'Architect', '🏛️', 4010, 0, 'Design & Space', 'Architect', 'creative'),
      ],
    },
    {
      id: 'cricketers',
      title: 'Cricketers',
      emoji: '🏏',
      defaultMediaType: 'wiki',
      seedTotalPlays: 15820,
      subFilters: [
        { id: 'all', label: 'All Cricketers' },
        { id: 'indian', label: 'Indian Stars', groups: ['indian'] },
        { id: 'international', label: 'International', groups: ['international'] },
      ],
      choices: [
        mk('cr-virat', 'Virat Kohli', '🏏', 4480, 1, 'IND · Batter', 'Virat_Kohli', 'indian'),
        mk('cr-dhoni', 'MS Dhoni', '🏆', 4460, 3, 'IND · Captain-Keeper', 'MS_Dhoni', 'indian'),
        mk('cr-sachin', 'Sachin Tendulkar', '👑', 4490, 2, 'IND · Legend Batter', 'Sachin_Tendulkar', 'indian'),
        mk('cr-rohit', 'Rohit Sharma', '🔥', 4320, 2, 'IND · Opener-Captain', 'Rohit_Sharma', 'indian'),
        mk('cr-bumrah', 'Jasprit Bumrah', '⚡', 4360, 7, 'IND · Fast Bowler', 'Jasprit_Bumrah', 'indian'),
        mk('cr-dravid', 'Rahul Dravid', '🧱', 4280, 0, 'IND · The Wall', 'Rahul_Dravid', 'indian'),
        mk('cr-abd', 'AB de Villiers', '💎', 4340, 4, 'RSA · Mr. 360', 'AB_de_Villiers', 'international'),
        mk('cr-warne', 'Shane Warne', '🌀', 4220, 3, 'AUS · Leg-Spin Legend', 'Shane_Warne', 'international'),
        mk('cr-ponting', 'Ricky Ponting', '⭐', 4190, 3, 'AUS · Batter-Captain', 'Ricky_Ponting', 'international'),
        mk('cr-kallis', 'Jacques Kallis', '🛡️', 4160, 4, 'RSA · All-Rounder GOAT', 'Jacques_Kallis', 'international'),
        mk('cr-lara', 'Brian Lara', '🏏', 4200, 1, 'WI · Batting Legend', 'Brian_Lara', 'international'),
      ],
    },
    {
      id: 'footballers',
      title: 'Footballers',
      emoji: '⚽',
      defaultMediaType: 'wiki',
      seedTotalPlays: 14710,
      subFilters: [
        { id: 'all', label: 'All Footballers' },
        { id: 'active', label: 'Active Stars', groups: ['active'] },
        { id: 'legends', label: 'All-Time Legends', groups: ['legends'] },
      ],
      choices: [
        mk('fb-messi', 'Lionel Messi', '🐐', 4510, 2, 'ARG · Forward', 'Lionel_Messi', 'active'),
        mk('fb-ronaldo', 'Cristiano Ronaldo', '⚡', 4470, 1, 'POR · Forward', 'Cristiano_Ronaldo', 'active'),
        mk('fb-pele', 'Pelé', '👑', 4390, 3, 'BRA · Legend', 'Pel%C3%A9', 'legends'),
        mk('fb-maradona', 'Diego Maradona', '🔥', 4360, 2, 'ARG · Legend', 'Diego_Maradona', 'legends'),
        mk('fb-zidane', 'Zinedine Zidane', '💎', 4310, 7, 'FRA · Midfielder', 'Zinedine_Zidane', 'legends'),
        mk('fb-mbappe', 'Kylian Mbappé', '🚀', 4260, 0, 'FRA · Forward', 'Kylian_Mbapp%C3%A9', 'active'),
        mk('fb-ronaldinho', 'Ronaldinho', '✨', 4320, 4, 'BRA · Playmaker', 'Ronaldinho', 'legends'),
        mk('fb-haaland', 'Erling Haaland', '🤖', 4180, 2, 'NOR · Striker', 'Erling_Haaland', 'active'),
        mk('fb-yamal', 'Lamine Yamal', '🌟', 4220, 1, 'ESP · Winger', 'Lamine_Yamal', 'active'),
        mk('fb-chhetri', 'Sunil Chhetri', '🇮🇳', 4240, 2, 'IND · Forward Legend', 'Sunil_Chhetri', 'active'),
        mk('fb-cruyff', 'Johan Cruyff', '👑', 4280, 6, 'NED · Total Football', 'Johan_Cruyff', 'legends'),
      ],
    },
    {
      id: 'superpowers',
      title: 'Superpowers',
      emoji: '✨',
      defaultMediaType: 'wiki',
      seedTotalPlays: 9840,
      choices: [
        mk('pw-time', 'Time Manipulation', '⏳', 4320, 7, 'Rewind & Slow', 'Time_travel'),
        mk('pw-teleport', 'Teleportation', '🌀', 4260, 2, 'Instant Jump', 'Teleportation'),
        mk('pw-freeze', 'Stopping Time', '⏸️', 4190, 0, 'Freeze World', 'Clock'),
        mk('pw-luck', 'Luck Manipulation', '🍀', 4210, 4, 'Bend Probability', 'Four-leaf_clover'),
        mk('pw-telekinesis', 'Telekinesis', '🧠', 4080, 5, 'Mind Over Matter', 'Telekinesis'),
        mk('pw-flight', 'Flight', '🦅', 4040, 2, 'Sky Travel', 'Flight'),
        mk('pw-invisibility', 'Invisibility', '👻', 3990, 0, 'Total Stealth', 'Invisibility'),
        mk('pw-healing', 'Healing Factor', '❤️‍🔥', 4110, 1, 'Regeneration', 'Regeneration_(biology)'),
        mk('pw-speed', 'Super Speed', '⚡', 4020, 3, 'Flash Velocity', 'Speed_of_light'),
        mk('pw-shapeshift', 'Shapeshifting', '🦎', 3960, 4, 'Morph Anyone', 'Shapeshifting'),
        mk('pw-mindread', 'Telepathy', '🔮', 4010, 5, 'Read Minds', 'Telepathy'),
      ],
    },
    {
      id: 'destinations',
      title: 'Destinations',
      emoji: '✈️',
      defaultMediaType: 'wiki',
      seedTotalPlays: 9420,
      choices: [
        mk('ds-tokyo', 'Tokyo', '🗼', 4290, 5, 'Japan · Neon Metropolis', 'Tokyo'),
        mk('ds-swiss', 'Swiss Alps', '🏔️', 4250, 2, 'Switzerland · Snow Peaks', 'Swiss_Alps'),
        mk('ds-kyoto', 'Kyoto', '⛩️', 4180, 1, 'Japan · Shrines & Bamboo', 'Kyoto'),
        mk('ds-ladakh', 'Ladakh', '🏍️', 4210, 2, 'India · High Himalayas', 'Ladakh'),
        mk('ds-coorg', 'Coorg (Kodagu)', '🌿', 4160, 4, 'Karnataka · Coffee Hills', 'Kodagu_district'),
        mk('ds-hampi', 'Hampi', '🏛️', 4140, 3, 'Karnataka · UNESCO Ruins', 'Hampi'),
        mk('ds-gokarna', 'Gokarna', '🏖️', 4090, 2, 'Karnataka · Coastal Beaches', 'Gokarna,_Karnataka'),
        mk('ds-iceland', 'Reykjavik & Iceland', '🌌', 4190, 7, 'Iceland · Northern Lights', 'Reykjav%C3%ADk'),
        mk('ds-santorini', 'Santorini', '🌊', 4060, 2, 'Greece · Aegean Cliffs', 'Santorini'),
        mk('ds-maldives', 'Maldives', '🐚', 4120, 2, 'Indian Ocean · Lagoons', 'Maldives'),
        mk('ds-bali', 'Bali', '🌺', 4100, 4, 'Indonesia · Island Escape', 'Bali'),
      ],
    },
    {
      id: 'skills',
      title: 'Skills',
      emoji: '🧠',
      defaultMediaType: 'wiki',
      seedTotalPlays: 8910,
      choices: [
        mk('sk-languages', 'Speaking 10 Languages', '🗣️', 4280, 2, 'Effortless Polyglot', 'Multilingualism'),
        mk('sk-martial', 'Martial Arts Mastery', '🥋', 4190, 1, 'Combat & Discipline', 'Martial_arts'),
        mk('sk-piano', 'Grand Piano Virtuoso', '🎹', 4140, 0, 'Classical & Jazz', 'Piano'),
        mk('sk-cooking', 'Gourmet Cooking', '🍳', 4160, 3, 'Michelin-Level Chef', 'Cooking'),
        mk('sk-jet', 'Flying a Jet', '✈️', 4120, 7, 'Aerobatic Pilot', 'Jet_aircraft'),
        mk('sk-coding', 'Full-Stack AI Coding', '💻', 4220, 7, 'Build Anything', 'Computer_programming'),
        mk('sk-music', 'Music Production', '🎛️', 4050, 5, 'Sound & Beats', 'Mixing_console'),
        mk('sk-film', 'Filmmaking & Directing', '🎥', 4090, 3, 'Cinema Storytelling', 'Filmmaking'),
        mk('sk-drift', 'Drift & Track Racing', '🏎️', 4070, 1, 'Motorsport', 'Drifting_(motorsport)'),
        mk('sk-chess', 'Speed Chess', '♟️', 4010, 3, 'Grandmaster Tactics', 'Chess'),
        mk('sk-photo', 'Master Photography', '📸', 3980, 2, 'Visual Storytelling', 'Photography'),
      ],
    },
  ];

  // =========================================================================
  // 2. EXTERNAL JSON CATALOG LOADER
  // =========================================================================
  function mergeEntriesIntoCategory(cat, list) {
    if (!cat || !Array.isArray(list)) return;
    const existingNames = new Set(cat.choices.map((c) => c.name.toLowerCase()));
    list.forEach((entry) => {
      if (!Array.isArray(entry)) return;
      const [name, tag = '', emoji = cat.emoji, group = 'all', year = '', wikiSlug = ''] = entry;
      if (!name || existingNames.has(String(name).toLowerCase())) return;
      existingNames.add(String(name).toLowerCase());
      const id = slugifyId(cat.id, name, year);
      const seedVotes = 2200 + (stableHash(id) % 1800);
      const palIdx = stableHash(id) % PALETTES.length;
      cat.choices.push(
        mk(id, String(name), emoji || cat.emoji, seedVotes, palIdx, String(tag || ''), String(wikiSlug || ''), String(group || 'all'), cat.defaultMediaType || 'wiki', year)
      );
    });
  }

  async function fetchFirstValidJson(urls) {
    for (const url of urls) {
      try {
        const res = await fetch(url, { cache: 'no-cache' });
        if (!res.ok) continue;
        return await res.json();
      } catch (_) {}
    }
    return null;
  }

  async function loadExternalCatalog() {
    await Promise.all(
      BUILTIN_CATEGORIES.map(async (cat) => {
        const list = await fetchFirstValidJson([`./${cat.id}.json`, `./data/${cat.id}.json`]);
        if (Array.isArray(list) && list.length > 0) {
          // Replace inline fallbacks with exact curated JSON order so counts & link indices match 100%
          cat.choices = [];
          mergeEntriesIntoCategory(cat, list);
        }
      })
    );

    const pokemonCat = BUILTIN_CATEGORIES.find((c) => c.id === 'pokemon');
    if (pokemonCat) {
      const extra = await fetchFirstValidJson(['./pokemona.json', './data/pokemona.json']);
      if (Array.isArray(extra)) mergeEntriesIntoCategory(pokemonCat, extra);
    }
  }

  // =========================================================================
  // 3. HD ARTWORK ENGINE (TMDB w780/h632 + POKEAPI + WIKI HD + COMMONS + OBSERVER)
  // =========================================================================
  const TMDB_PROXY_BASE = '/api/tmdb';
  const TMDB_POSTER_HD = 'https://image.tmdb.org/t/p/w780';
  const TMDB_PROFILE_HD = 'https://image.tmdb.org/t/p/h632';

  // Capture-phase artwork image handlers (no inline load/error attributes)
  document.addEventListener(
    'load',
    (e) => {
      const img = e.target;
      if (!img || img.tagName !== 'IMG' || !img.hasAttribute('data-art-img')) return;
      img.classList.add('loaded');
      if (img.parentElement) img.parentElement.classList.add('has-img');
    },
    true
  );

  document.addEventListener(
    'error',
    (e) => {
      const img = e.target;
      if (!img || img.tagName !== 'IMG' || !img.hasAttribute('data-art-img')) return;
      if (img.dataset.fb && img.src !== img.dataset.fb) {
        const fb = img.dataset.fb;
        img.dataset.fb = '';
        img.src = fb;
      } else {
        img.remove();
      }
    },
    true
  );
  const mediaCache = new Map();
  const mediaPending = new Map();
  const choiceRegistry = new Map();
  const fetchQueue = [];
  let activeFetches = 0;

  function registerChoice(choice) {
    if (choice && choice.id) choiceRegistry.set(choice.id, choice);
  }

  function enqueueMediaFetch(task) {
    return new Promise((resolve) => {
      fetchQueue.push({ task, resolve });
      drainMediaQueue();
    });
  }

  function drainMediaQueue() {
    while (activeFetches < 4 && fetchQueue.length > 0) {
      const next = fetchQueue.shift();
      activeFetches += 1;
      next.task()
        .then((res) => next.resolve(res))
        .catch(() => next.resolve({ url: null }))
        .finally(() => { activeFetches -= 1; drainMediaQueue(); });
    }
  }

  function isRasterImageUrl(url) {
    if (!url) return false;
    return !/\.(svg|ogv|webm|pdf|tif|tiff)(\?|$)/i.test(url);
  }

  function pickBestWikiImage(data) {
    const orig = data?.originalimage;
    const thumb = data?.thumbnail;
    const origOk = !!(orig?.source && isRasterImageUrl(orig.source));
    const thumbOk = !!(thumb?.source && isRasterImageUrl(thumb.source));

    if (origOk && (!orig.width || orig.width <= 2000)) {
      return {
        url: orig.source,
        fallbackUrl: thumbOk && thumb.source !== orig.source ? thumb.source : null,
      };
    }
    if (thumbOk) {
      // Wikimedia enforces standard thumbnail width buckets (330, 500, 960, 1280, 1920...)
      const upgraded = /\/\d+px-/.test(thumb.source)
        ? thumb.source.replace(/\/\d+px-/, '/960px-')
        : thumb.source;
      return {
        url: upgraded,
        fallbackUrl: upgraded !== thumb.source ? thumb.source : (origOk ? orig.source : null),
      };
    }
    if (origOk) {
      return { url: orig.source, fallbackUrl: null };
    }
    return null;
  }

  const INDIAN_LANGS = new Set(['kn', 'hi', 'ta', 'te', 'ml', 'mr', 'bn', 'pa']);

  function normalizeTitleKey(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '');
  }

  function getExpectedMediaContext(choice) {
    const grp = String(choice.group || '').toLowerCase();
    const tag = String(choice.tag || '');
    const id = String(choice.id || '');
    const slug = String(choice.wikiSlug || '');
    const isAnime = id.startsWith('anime') || id.startsWith('an-');

    let tmdbRef = null;
    const tmdbMatch = slug.match(/^tmdb(?:-(movie|tv|person))?:(\d+)$/i);
    if (tmdbMatch) {
      tmdbRef = {
        type: tmdbMatch[1] ? tmdbMatch[1].toLowerCase() : null,
        id: tmdbMatch[2],
      };
    }

    if (choice.mediaType === 'tmdb-movie') {
      if (grp === 'kannada' || /\bkannada\b/i.test(tag)) {
        return { langs: ['kn'], fallbackLangs: null, regionLabel: 'Kannada', isAnime: false, tmdbRef };
      }
      if (grp === 'hindi' || /\bhindi\b/i.test(tag)) {
        return { langs: ['hi'], fallbackLangs: null, regionLabel: 'Hindi', isAnime: false, tmdbRef };
      }
      if (grp === 'south-india') {
        if (/\btelugu\b/i.test(tag)) return { langs: ['te'], fallbackLangs: ['te', 'ta', 'ml', 'kn'], regionLabel: 'Telugu', isAnime: false, tmdbRef };
        if (/\btamil\b/i.test(tag)) return { langs: ['ta'], fallbackLangs: ['ta', 'te', 'ml', 'kn'], regionLabel: 'Tamil', isAnime: false, tmdbRef };
        if (/\bmalayalam\b/i.test(tag)) return { langs: ['ml'], fallbackLangs: ['ml', 'ta', 'te', 'kn'], regionLabel: 'Malayalam', isAnime: false, tmdbRef };
        if (/\bkannada\b/i.test(tag)) return { langs: ['kn'], fallbackLangs: ['kn', 'te', 'ta', 'ml'], regionLabel: 'Kannada', isAnime: false, tmdbRef };
        return { langs: ['te', 'ta', 'ml', 'kn'], fallbackLangs: null, regionLabel: 'Indian', isAnime: false, tmdbRef };
      }
      return { langs: null, fallbackLangs: null, regionLabel: '', isAnime: false, tmdbRef };
    }

    if (choice.mediaType === 'tmdb-tv') {
      if (isAnime) {
        return { langs: ['ja'], fallbackLangs: null, regionLabel: 'anime', isAnime: true, tmdbRef };
      }
      return { langs: null, fallbackLangs: null, regionLabel: '', isAnime: false, tmdbRef };
    }

    if (choice.mediaType === 'tmdb-person') {
      if (grp === 'kannada' || /\bkannada\b/i.test(tag)) {
        return { langs: ['kn'], fallbackLangs: ['kn', 'te', 'ta', 'ml', 'hi'], regionLabel: 'Kannada', isAnime: false, tmdbRef };
      }
      if (grp === 'hindi' || /\bhindi\b/i.test(tag)) {
        return { langs: ['hi'], fallbackLangs: ['hi', 'kn', 'te', 'ta', 'ml'], regionLabel: 'Hindi', isAnime: false, tmdbRef };
      }
      if (grp === 'south-india') {
        if (/\btamil\b/i.test(tag)) return { langs: ['ta'], fallbackLangs: ['ta', 'te', 'ml', 'kn', 'hi'], regionLabel: 'Tamil', isAnime: false, tmdbRef };
        if (/\btelugu\b/i.test(tag)) return { langs: ['te'], fallbackLangs: ['te', 'ta', 'ml', 'kn', 'hi'], regionLabel: 'Telugu', isAnime: false, tmdbRef };
        if (/\bmalayalam\b/i.test(tag)) return { langs: ['ml'], fallbackLangs: ['ml', 'ta', 'te', 'kn', 'hi'], regionLabel: 'Malayalam', isAnime: false, tmdbRef };
        if (/\bkannada\b/i.test(tag)) return { langs: ['kn'], fallbackLangs: ['kn', 'te', 'ta', 'ml', 'hi'], regionLabel: 'Kannada', isAnime: false, tmdbRef };
        return { langs: ['ta', 'te', 'ml', 'kn'], fallbackLangs: ['ta', 'te', 'ml', 'kn', 'hi'], regionLabel: 'Indian', isAnime: false, tmdbRef };
      }
      return { langs: null, fallbackLangs: null, regionLabel: '', isAnime: false, tmdbRef };
    }

    return { langs: null, fallbackLangs: null, regionLabel: '', isAnime: false, tmdbRef };
  }

  function buildSearchHint(choice) {
    const clean = choice.name.replace(/\s*\([^)]*\)$/, '').trim();
    const ctx = getExpectedMediaContext(choice);
    if (choice.mediaType === 'tmdb-movie') {
      return `${clean} ${choice.year || ''} ${ctx.regionLabel} film`.replace(/\s+/g, ' ').trim();
    }
    if (choice.mediaType === 'tmdb-person') {
      return `${clean} ${ctx.regionLabel} actor`.replace(/\s+/g, ' ').trim();
    }
    if (choice.mediaType === 'tmdb-tv') {
      return ctx.isAnime ? `${clean} anime` : `${clean} TV series`;
    }
    if ((choice.id || '').startsWith('comfort-foods') || (choice.id || '').startsWith('f-')) return `${clean} dish food`;
    if ((choice.id || '').startsWith('video-games') || (choice.id || '').startsWith('vg-')) return `${clean} video game`;
    return clean;
  }

  function scoreTmdbTitleCandidate(candidate, cleanQuery, choiceYear, isMovie, ctx) {
    const hasPoster = !!candidate.poster_path;
    const hasBackdrop = !!candidate.backdrop_path;
    if (!hasPoster && !hasBackdrop) return -9999;

    const lang = String(candidate.original_language || '').toLowerCase();
    const genres = Array.isArray(candidate.genre_ids) ? candidate.genre_ids : [];

    // Hard language guard: NEVER show an English/wrong-language poster for Kannada/Hindi/South Indian films
    if (ctx.langs && !ctx.isAnime) {
      if (!ctx.langs.includes(lang)) return -9999;
    }

    // Hard anime guard: must be Animation (genre 16) OR Japanese original language
    if (ctx.isAnime) {
      const isAnimGenre = genres.includes(16);
      if (!isAnimGenre && lang !== 'ja') return -9999;
    }

    let score = hasPoster ? 35 : 10;

    if (ctx.langs && ctx.langs.includes(lang)) score += 160;
    if (ctx.isAnime && genres.includes(16)) score += 120;

    const qNorm = normalizeTitleKey(cleanQuery);
    const tNorm = normalizeTitleKey(isMovie ? candidate.title : candidate.name);
    const otNorm = normalizeTitleKey(isMovie ? candidate.original_title : candidate.original_name);
    if (qNorm && (tNorm === qNorm || otNorm === qNorm)) {
      score += 120;
    } else if (qNorm && ((tNorm && tNorm.includes(qNorm)) || (otNorm && otNorm.includes(qNorm)) || (tNorm && qNorm.includes(tNorm)))) {
      score += 45;
    }

    const rawDate = isMovie ? candidate.release_date : candidate.first_air_date;
    const candYear = rawDate ? parseInt(rawDate.slice(0, 4), 10) : NaN;
    const targetYear = choiceYear ? parseInt(String(choiceYear).slice(0, 4), 10) : NaN;
    if (!Number.isNaN(targetYear) && !Number.isNaN(candYear)) {
      const diff = Math.abs(candYear - targetYear);
      if (diff === 0) score += 95;
      else if (diff === 1) score += 55;
      else if (diff === 2) score += 15;
      else score -= Math.min(80, diff * 10);
    }

    score += Math.min(25, Math.log10((candidate.popularity || 1) + 1) * 9);
    return score;
  }

  function scoreTmdbPersonCandidate(candidate, cleanQuery, ctx) {
    if (!candidate.profile_path) return -9999;
    const qNorm = normalizeTitleKey(cleanQuery);
    const nNorm = normalizeTitleKey(candidate.name);
    const isMultiWord = cleanQuery.trim().includes(' ');
    const exactName = !!(qNorm && nNorm === qNorm);

    let score = 0;
    if (exactName) score += 140;
    else if (qNorm && nNorm && (nNorm.includes(qNorm) || qNorm.includes(nNorm))) score += 40;
    else score -= 40;

    if (candidate.known_for_department === 'Acting') score += 35;

    if (ctx.langs) {
      const kfLangs = (candidate.known_for || [])
        .map((kf) => String(kf.original_language || '').toLowerCase())
        .filter(Boolean);
      const hasPrimary = kfLangs.some((l) => ctx.langs.includes(l));
      const hasIndian = kfLangs.some((l) => INDIAN_LANGS.has(l));
      if (hasPrimary) {
        score += 220;
      } else if (hasIndian) {
        score += 130;
      } else if (kfLangs.length > 0) {
        // Non-Indian credits only: reject non-exact or single-word collisions (e.g. Supriya Ganesh, Tara Strong, Ritu Arya)
        if (!exactName || !isMultiWord) return -9999;
        // Multi-word exact name (e.g. Irrfan Khan, Priyanka Chopra, Om Puri): allow only if no Indian candidate beats it
        score -= 100;
      }
    }

    score += Math.min(25, Math.log10((candidate.popularity || 1) + 1) * 8);
    return score;
  }

  async function fetchTmdbMedia(choice) {
    try {
      const cleanQuery = choice.name.replace(/\s*\([^)]*\)$/, '').trim();
      const ctx = getExpectedMediaContext(choice);

      // 1. Direct pinned TMDB ID (e.g. tmdb:282582 or tmdb-movie:23150) — 100% exact match
      if (ctx.tmdbRef) {
        const defaultEp =
          choice.mediaType === 'tmdb-person'
            ? 'person'
            : choice.mediaType === 'tmdb-movie'
              ? 'movie'
              : 'tv';
        const ep = ctx.tmdbRef.type || defaultEp;
        const res = await fetch(`${TMDB_PROXY_BASE}/${encodeURIComponent(ep)}/${encodeURIComponent(ctx.tmdbRef.id)}`);
        const d = res.ok ? await res.json() : null;
        if (ep === 'person' && d?.profile_path) {
          return {
            url: `${TMDB_PROFILE_HD}${d.profile_path}`,
            fallbackUrl: `https://image.tmdb.org/t/p/w500${d.profile_path}`,
          };
        }
        if (d?.poster_path) {
          return {
            url: `${TMDB_POSTER_HD}${d.poster_path}`,
            fallbackUrl: `https://image.tmdb.org/t/p/w500${d.poster_path}`,
          };
        }
        if (d?.backdrop_path) {
          return {
            url: `${TMDB_POSTER_HD}${d.backdrop_path}`,
            fallbackUrl: `https://image.tmdb.org/t/p/w500${d.backdrop_path}`,
          };
        }
      }

      // 2. Person search with regional Indian cinema & exact-name scoring
      if (choice.mediaType === 'tmdb-person') {
        const res = await fetch(`${TMDB_PROXY_BASE}/search/person?query=${encodeURIComponent(cleanQuery)}`);
        const data = res.ok ? await res.json() : null;
        const results = Array.isArray(data?.results) ? data.results : [];
        let best = null;
        let bestScore = -1;
        for (const r of results) {
          const sc = scoreTmdbPersonCandidate(r, cleanQuery, ctx);
          if (sc > bestScore) {
            bestScore = sc;
            best = r;
          }
        }
        if (best?.profile_path) {
          return {
            url: `${TMDB_PROFILE_HD}${best.profile_path}`,
            fallbackUrl: `https://image.tmdb.org/t/p/w500${best.profile_path}`,
          };
        }
        return { url: null, fallbackUrl: null };
      }

      // 3. Movie / TV / Anime search with strict language & animation-genre guards
      const isMovie = choice.mediaType === 'tmdb-movie';
      const endpoint = isMovie ? 'movie' : 'tv';
      const yearParam = choice.year
        ? (isMovie ? `&year=${encodeURIComponent(choice.year)}` : `&first_air_date_year=${encodeURIComponent(choice.year)}`)
        : '';

      const pool = [];
      const seenIds = new Set();
      const collect = (arr) => {
        if (!Array.isArray(arr)) return;
        for (const item of arr) {
          if (item && !seenIds.has(item.id)) {
            seenIds.add(item.id);
            pool.push(item);
          }
        }
      };

      const pickBest = (candidates, asMovie = isMovie) => {
        let best = null;
        let bestScore = -1;
        for (const c of candidates) {
          const sc = scoreTmdbTitleCandidate(c, cleanQuery, choice.year, asMovie, ctx);
          if (sc > bestScore) {
            bestScore = sc;
            best = c;
          }
        }
        return best;
      };

      // Pass A: Query with year (fast path)
      const res1 = await fetch(`${TMDB_PROXY_BASE}/search/${endpoint}?query=${encodeURIComponent(cleanQuery)}${yearParam}`);
      const data1 = res1.ok ? await res1.json() : null;
      collect(data1?.results);
      let hit = pickBest(pool, isMovie);

      // Pass B: If year-scoped query missed the right-language movie (e.g. off-by-1 release year or English collision), query without year
      if (!hit && yearParam) {
        const res2 = await fetch(`${TMDB_PROXY_BASE}/search/${endpoint}?query=${encodeURIComponent(cleanQuery)}`);
        const data2 = res2.ok ? await res2.json() : null;
        collect(data2?.results);
        hit = pickBest(pool, isMovie);
      }

      // Pass C: For anime film series not on TV (e.g. Kara no Kyoukai), check TMDB movie search with anime guard
      if (!hit && ctx.isAnime) {
        const res3 = await fetch(`${TMDB_PROXY_BASE}/search/movie?query=${encodeURIComponent(cleanQuery)}`);
        const data3 = res3.ok ? await res3.json() : null;
        hit = pickBest(data3?.results || [], true);
      }

      if (hit?.poster_path) {
        return {
          url: `${TMDB_POSTER_HD}${hit.poster_path}`,
          fallbackUrl: `https://image.tmdb.org/t/p/w500${hit.poster_path}`,
        };
      }
      if (hit?.backdrop_path) {
        return {
          url: `${TMDB_POSTER_HD}${hit.backdrop_path}`,
          fallbackUrl: `https://image.tmdb.org/t/p/w500${hit.backdrop_path}`,
        };
      }
    } catch (_) {}
    return { url: null, fallbackUrl: null };
  }

  async function fetchWikiSummaryMedia(choice) {
    const rawSlug = String(choice.wikiSlug || '');
    if (/^tmdb(?:-(?:movie|tv|person))?:/i.test(rawSlug)) return { url: null, fallbackUrl: null };
    const isTmdbType = choice.mediaType === 'tmdb-movie' || choice.mediaType === 'tmdb-tv' || choice.mediaType === 'tmdb-person';
    // Never blindly hit /page/summary/<MovieTitle> without an explicit wikiSlug (avoids English collisions like /Super, /Om, /A, /Black)
    if (isTmdbType && !rawSlug) return { url: null, fallbackUrl: null };
    const slug = rawSlug || encodeURIComponent(choice.name.replace(/\s+/g, '_'));
    try {
      const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${slug}`, { headers: { Accept: 'application/json' } });
      if (!res.ok) return { url: null, fallbackUrl: null };
      const data = await res.json();
      const picked = pickBestWikiImage(data);
      return picked || { url: null, fallbackUrl: null };
    } catch (_) {
      return { url: null, fallbackUrl: null };
    }
  }

  async function fetchWikiSearchImage(choice) {
    try {
      const q = buildSearchHint(choice);
      const url = `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(q)}&gsrlimit=4&prop=pageimages&piprop=original|thumbnail&pithumbsize=960&format=json&origin=*`;
      const res = await fetch(url);
      if (!res.ok) return { url: null, fallbackUrl: null };
      const data = await res.json();
      const pages = Object.values(data?.query?.pages || {}).sort((a, b) => (a.index || 99) - (b.index || 99));
      for (const page of pages) {
        const best = pickBestWikiImage({ originalimage: page.original, thumbnail: page.thumbnail });
        if (best?.url) return best;
      }
    } catch (_) {}
    return { url: null, fallbackUrl: null };
  }

  async function fetchCommonsPhoto(choice) {
    const clean = choice.name.replace(/\s*\([^)]*\)$/, '').trim();
    const queries = [clean];
    const parts = clean.split(/[\s&·-]+/).filter((w) => w.length > 2);
    if (parts.length > 2) queries.push(parts.slice(-2).join(' '));

    for (const q of queries) {
      try {
        const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(q)}&gsrlimit=6&prop=imageinfo&iiprop=url|mime&iiurlwidth=960&format=json&origin=*`;
        const res = await fetch(url);
        if (!res.ok) continue;
        const data = await res.json();
        const pages = Object.values(data?.query?.pages || {}).sort((a, b) => (a.index || 99) - (b.index || 99));
        for (const page of pages) {
          const info = page?.imageinfo?.[0];
          if (!info || !/^image\/(jpeg|png|webp)$/i.test(info.mime || '')) continue;
          const candidate = info.thumburl || info.url;
          if (candidate && isRasterImageUrl(candidate)) {
            const fb = info.thumburl && info.url && info.url !== info.thumburl && isRasterImageUrl(info.url) ? info.url : null;
            return { url: candidate, fallbackUrl: fb };
          }
        }
      } catch (_) {}
    }
    return { url: null, fallbackUrl: null };
  }

  function resolveMediaForChoice(choice) {
    if (!choice) return Promise.resolve({ url: null, fallbackUrl: null });
    registerChoice(choice);
    if (choice.img) return Promise.resolve({ url: choice.img, fallbackUrl: null });
    if (mediaCache.has(choice.id)) return Promise.resolve(mediaCache.get(choice.id));
    if (mediaPending.has(choice.id)) return mediaPending.get(choice.id);

    if (choice.mediaType === 'pokemon' && choice.year) {
      const dexNum = String(choice.year).replace(/[^0-9]/g, '');
      if (dexNum) {
        const res = {
          url: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${dexNum}.png`,
          fallbackUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${dexNum}.png`,
        };
        mediaCache.set(choice.id, res);
        return Promise.resolve(res);
      }
    }

    const p = enqueueMediaFetch(async () => {
      let result = { url: null, fallbackUrl: null };
      if (choice.mediaType === 'tmdb-movie' || choice.mediaType === 'tmdb-tv' || choice.mediaType === 'tmdb-person') {
        result = await fetchTmdbMedia(choice);
        if (!result.url) result = await fetchWikiSummaryMedia(choice);
        if (!result.url) result = await fetchWikiSearchImage(choice);
      } else {
        result = await fetchWikiSummaryMedia(choice);
        if (!result.url) result = await fetchWikiSearchImage(choice);
        if (!result.url) result = await fetchCommonsPhoto(choice);
      }
      mediaCache.set(choice.id, result);
      return result;
    }).finally(() => mediaPending.delete(choice.id));

    mediaPending.set(choice.id, p);
    return p;
  }

  function hydrateArtworkForChoice(choice) {
    if (!choice) return;
    registerChoice(choice);
    if (choice.img) return;
    const cached = mediaCache.get(choice.id);
    if (cached) {
      if (cached.url) injectImageIntoChoiceSlots(choice.id, cached.url, cached.fallbackUrl);
      return;
    }
    resolveMediaForChoice(choice).then((res) => {
      if (res?.url) injectImageIntoChoiceSlots(choice.id, res.url, res.fallbackUrl);
    });
  }

  function injectImageIntoChoiceSlots(choiceId, imgUrl, fallbackUrl = null) {
    document.querySelectorAll(`[data-art-id="${CSS.escape(choiceId)}"]`).forEach((slot) => {
      if (slot.querySelector('img')) return;
      const img = document.createElement('img');
      img.alt = '';
      img.decoding = 'async';
      img.loading = slot.classList.contains('card-art') ? 'eager' : 'lazy';
      if (slot.dataset.artFit === 'pokemon') img.classList.add('pokemon-fit');
      let triedFallback = false;
      const markLoaded = () => {
        img.classList.add('loaded');
        slot.classList.add('has-img');
      };
      img.onload = markLoaded;
      img.onerror = () => {
        if (!triedFallback && fallbackUrl && img.src !== fallbackUrl) {
          triedFallback = true;
          img.src = fallbackUrl;
          return;
        }
        img.remove();
      };
      img.src = imgUrl;
      slot.appendChild(img);
      if (img.complete && img.naturalWidth > 0) markLoaded();
    });
  }

  const artObserver =
    typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              const slot = entry.target;
              artObserver.unobserve(slot);
              const cid = slot.dataset.artId;
              const ch = choiceRegistry.get(cid);
              if (ch) hydrateArtworkForChoice(ch);
            });
          },
          { rootMargin: '220px 0px' }
        )
      : null;

  function observeArtworkSlots(container = document) {
    container.querySelectorAll('[data-art-id]').forEach((slot) => {
      if (slot.querySelector('img')) return;
      const cid = slot.dataset.artId;
      const ch = choiceRegistry.get(cid);
      if (!ch) return;
      if (artObserver) artObserver.observe(slot);
      else hydrateArtworkForChoice(ch);
    });
  }

  function prefetchUpcoming(list, startIdx, count = 4) {
    if (!Array.isArray(list)) return;
    for (let i = startIdx; i < Math.min(list.length, startIdx + count); i++) {
      const item = list[i];
      if (!item) continue;
      if (Array.isArray(item)) {
        item.forEach((c) => { if (c && !c.img && !mediaCache.has(c.id)) resolveMediaForChoice(c); });
      } else if (!item.img && !mediaCache.has(item.id)) {
        resolveMediaForChoice(item);
      }
    }
  }

  // =========================================================================
  // 4. SUBTLE TACTILE SOUND ENGINE
  // =========================================================================
  let soundEnabled = true;
  let audioCtx = null;

  function getAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function playTone(pitch = 430) {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(pitch, now);
      osc.frequency.exponentialRampToValueAtTime(pitch * 1.18, now + 0.05);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.07);
    } catch (_) {}
  }

  function playFinishChime() {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioCtx();
      if (!ctx) return;
      [440, 554.37, 659.25].forEach((freq, i) => {
        const now = ctx.currentTime + i * 0.07;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.038, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.32);
      });
    } catch (_) {}
  }

  // =========================================================================
  // 5. PERSISTENCE & LIVE STANDINGS STORAGE (WITH RESET SUPPORT)
  // =========================================================================
  const LOCAL_STORAGE_KEY = 'pickoff_v5_minimal';
  const categoryScoresCache = Object.create(null);
  const customDecksCache = Object.create(null);
  let userRoundHistory = [];

  const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
  const VALID_CUSTOM_DECK_ID_RE = /^d_[a-zA-Z0-9_-]{4,48}$/;

  function generateCustomDeckId() {
    const rand = crypto.getRandomValues(new Uint32Array(1))[0].toString(36);
    return `d_${Date.now().toString(36)}_${rand}`;
  }

  function safeMergePlain(target, src) {
    if (!src || typeof src !== 'object' || Array.isArray(src)) return;
    for (const key of Object.keys(src)) {
      if (FORBIDDEN_KEYS.has(key)) continue;
      target[key] = src[key];
    }
  }

  function sanitizeText(v, max) {
    return String(v ?? '')
      .normalize('NFKC')
      .replace(/[\u0000-\u001f\u007f-\u009f\u200e\u200f\u202a-\u202e\u2066-\u2069\u061c]/g, '')
      .trim()
      .slice(0, max);
  }

  function sanitizeHttpsImageUrl(raw) {
    const s = String(raw || '').trim();
    if (!s || s.length > 512) return null;
    try {
      const u = new URL(s);
      if (u.protocol !== 'https:') return null;
      return u.href;
    } catch (_) {
      return null;
    }
  }

  const state = {
    view: 'arena', // 'arena' | 'ymn' | 'picky-link' | 'results' | 'personality' | 'ymn-results' | 'standings' | 'creator'
    activeDeck: null,
    activeSubFilter: 'all',
    poolScope: 'all',      // 'all' | 'popular'

    // Active Game Mode & Configurable Options
    gameMode: 'multi',     // 'multi' | 'personality40' | 'picky' | 'majority' | 'ymn' | 'bracket' | 'blind' | 'quad' | 'veto' | 'blitz' | 'friend' | 'tier'
    multiChoiceCount: 10,  // 10 | 20 | 30 | 40 | 50 (for Multi Choice)
    choiceCount: 20,       // 10 | 20 | 30 | 40 (for picky, majority, ymn)
    repeatPrevious: false,
    pickyPlayStyle: 'solo', // 'solo' | 'pass' | 'link'
    pickyPlayerCount: 2,    // 2 | 3 | 4 (when pass or link)
    pickySecretHandoff: false, // false = instant Click-Poster -> Pick-Name (no permission curtain!)
    ymnPlayerCount: 1,      // 1 | 2 | 3 | 4
    bracketSize: 16,        // 8 | 16 | 32
    bracketPlayerCount: 1,  // 1 | 3
    blindSize: 5,           // 5 | 10
    quadRounds: 10,         // 5 | 10 | 15 | 20
    quadPlayerCount: 1,     // 1 | 3
    vetoPoolSize: 12,       // 8 | 12 | 16
    vetoPlayerCount: 3,     // 2 | 3 | 4
    blitzRounds: 10,        // 10 | 20 | 30
    friendRounds: 10,       // 5 | 10 | 15
    friendPlayerCount: 3,   // 2 | 3 | 4
    friendHotSeatIdx: 0,    // 0..3 or -1 for rotating
    tierCount: 20,          // 10 | 20 | 30 | 40 | 50
    tierViewMode: 'single', // 'single' | 'all'
    tierExtras: { SSS: false, SS: false, E: false, F: false },
    tierPreset: 'classic',  // 'classic' | 'vibe' | 'cinema' | 'custom'
    tierCustomLabels: { ...TIER_PRESETS.classic },
    playerNames: ['Player 1', 'Player 2', 'Player 3', 'Player 4'],

    // Quick Name-Tap State (zero-permission multiplayer voting on posters)
    quickVotes: {},         // { [playerIdx]: targetKey } ('top'|'bottom' or quad index '0'..'3')
    openPickerTarget: null, // 'top'|'bottom' or quad/veto index

    // Draft values inside Setup Modal
    draft: null,

    // Preferences
    theme: 'default-dark',
    layoutMode: 'auto',
    hideNames: false,
    tasteExpanded: false,
    tasteTab: 'post',
    lbMode: 'round',
    winnersExpanded: false,
    isAnimatingPick: false,

    // Standings UI
    standingsSearch: '',
    standingsSort: 'liveScore',
    standingsLimit: 50,
    resetStandingsArmed: false,
    resetStandingsTimer: null,
    resetAllArmed: false,

    // Pool tracking & repeat-previous memory
    seenByPoolKey: {},
    lastSessionCache: {}, // key: `${deckId}::${sub}::${mode}::${count}` -> saved items/pairs/trios

    // Active 1v1 Arena Session
    roundChoices: [],
    pairs: [],
    topChoice: null,
    bottomChoice: null,
    topStreak: 0,
    bottomStreak: 0,
    nextIndex: 2,
    roundIndex: 0,      // 0-indexed current round
    totalRounds: 10,
    duelHistory: [],
    champion: null,
    lastTasteMetrics: null,

    // Pass & Play / Multi-player Turn State
    activePlayerCount: 1,
    currentPlayerIdx: 0,
    viewingPlayerIdx: 0,
    privacyVisible: false,
    verdictVisible: false,
    pendingVerdictAction: null,

    // Picky Chooser Multi-player & Async Link State
    mpHistories: [],         // array of arrays [{ winner, loser, pickedSide }]
    mpReports: [],
    activeLinkChallenge: null,

    // Majority Wins (3P) State
    currentRoundVotes: [],
    majorityLog: [],

    // Knockout Bracket State
    bracketQueue: [],        // current round remaining contenders
    bracketNextRound: [],    // winners advancing to next round
    bracketRoundNum: 1,
    bracketMatchIdx: 0,
    bracketMatchesInRound: 8,
    bracketHistoryRounds: [], // [{ label, matches: [{ winner, loser, split }] }]
    bracketTotalMatches: 15,
    bracketCompletedMatches: 0,

    // Blind Rank State
    blindQueue: [],
    blindCurrentIdx: 0,
    blindSlots: [],          // array of length 5 or 10 (choice or null)

    // Keep 1, Cut 3 (Quad) State
    quadSets: [],            // array of 4-choice arrays
    quadRoundIdx: 0,
    quadSavedList: [],       // [{ round, saved, cut, votes }]

    // Movie-Night Veto State
    vetoPool: [],            // [{ choice, vetoedBy: null | playerIdx }]
    vetoLog: [],             // [{ choice, playerIdx }]

    // 3-Second Blitz State
    blitzTimerId: null,
    blitzStartTs: 0,
    blitzLimitMs: 3000,
    blitzTimes: [],          // ms per pick
    blitzTimeouts: 0,

    // Know Your Friend State
    friendPhase: 'guess',    // 'guess' | 'reveal'
    friendHotSeatPlayer: 0,
    friendScores: [],        // points per playerIdx
    friendRoundsLog: [],     // [{ pair, hotSeatIdx, actualSide, guesses }]

    // Tier List State
    tierItems: [],
    tierBuckets: {},         // { [tierCode]: choice[] }
    tierUnrankedIds: [],     // choice.id[]
    tierSelectedId: null,    // choice.id | null
    tierUndoStack: [],       // [{ itemId, from, to }]

    // Unified Mode Results Payload
    modeResults: null,

    // Yeah · Meh · Nah State
    ymnTrios: [],
    ymnRoundIdx: 0,
    ymnAssign: { yeah: null, meh: null, nah: null },
    ymnCurrentRoundPicks: [],
    ymnSessionLog: [],

    // Creator
    creatorSlots: [],
    lastCreatedDeck: null,
    activeEmojiSlotIdx: null,
  };

  function applyTheme(themeId, persist = true) {
    const valid = THEMES.find((t) => t.id === themeId) || THEMES[0];
    state.theme = valid.id;
    document.documentElement.setAttribute('data-theme', valid.id);
    if (persist) saveLocalState();
    renderThemeMenus();
  }

  function renderThemeMenus() {
    const checkSvg = `<svg class="theme-check" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>`;
    const buildItems = () =>
      THEMES.map((t) => {
        const active = t.id === state.theme;
        return `
          <button type="button" data-theme-pick="${t.id}" class="theme-item ${active ? 'active' : ''}" role="menuitemradio" aria-checked="${active}">
            <span class="theme-item-left">
              <span class="theme-swatch" style="background: linear-gradient(135deg, ${t.bg} 50%, ${t.accent} 50%);"></span>
              <span style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(t.label)}</span>
            </span>
            ${active ? checkSvg : ''}
          </button>`;
      }).join('');

    ['theme-popover-list', 'settings-theme-list'].forEach((id) => {
      const container = document.getElementById(id);
      if (!container) return;
      container.innerHTML = buildItems();
      container.querySelectorAll('[data-theme-pick]').forEach((btn) => {
        btn.addEventListener('click', () => {
          playTone(500);
          applyTheme(btn.dataset.themePick, true);
          if (id === 'theme-popover-list') closeThemePopover();
        });
      });
    });
  }

  function openThemePopover(anchorEl) {
    const pop = document.getElementById('theme-popover');
    if (!pop.classList.contains('hidden')) {
      closeThemePopover();
      return;
    }
    renderThemeMenus();
    const rect = anchorEl.getBoundingClientRect();
    const openUpward = rect.bottom > window.innerHeight * 0.62;
    pop.style.right = `${Math.max(12, window.innerWidth - rect.right)}px`;
    if (openUpward) {
      pop.style.top = 'auto';
      pop.style.bottom = `${Math.max(12, window.innerHeight - rect.top + 10)}px`;
    } else {
      pop.style.bottom = 'auto';
      pop.style.top = `${Math.min(window.innerHeight - 120, rect.bottom + 8)}px`;
    }
    pop.classList.remove('hidden');
    anchorEl.setAttribute('aria-expanded', 'true');
  }

  function closeThemePopover() {
    const pop = document.getElementById('theme-popover');
    if (pop) pop.classList.add('hidden');
    const btn = document.getElementById('btn-open-theme');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }

  function loadLocalState() {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed.scores) safeMergePlain(categoryScoresCache, parsed.scores);
      if (parsed.customDecks) safeMergePlain(customDecksCache, parsed.customDecks);
      if (Array.isArray(parsed.history)) userRoundHistory = parsed.history;
      if (parsed.settings) {
        if (typeof parsed.settings.soundEnabled === 'boolean') soundEnabled = parsed.settings.soundEnabled;
        if (typeof parsed.settings.hideNames === 'boolean') state.hideNames = parsed.settings.hideNames;
        if (['auto', 'vertical', 'horizontal'].includes(parsed.settings.layoutMode)) state.layoutMode = parsed.settings.layoutMode;
        if (parsed.settings.theme && THEMES.some((t) => t.id === parsed.settings.theme)) state.theme = parsed.settings.theme;
        if (Array.isArray(parsed.settings.playerNames) && parsed.settings.playerNames.length === 4) {
          state.playerNames = parsed.settings.playerNames.map((n, i) => String(n || '').trim() || `Player ${i + 1}`);
        }
        if (parsed.settings.poolScope === 'all' || parsed.settings.poolScope === 'popular') {
          state.poolScope = parsed.settings.poolScope;
        }
      }
    } catch (_) {}
  }

  function saveLocalState() {
    try {
      localStorage.setItem(
        LOCAL_STORAGE_KEY,
        JSON.stringify({
          scores: categoryScoresCache,
          customDecks: customDecksCache,
          history: userRoundHistory.slice(0, 60),
          settings: {
            soundEnabled,
            hideNames: state.hideNames,
            layoutMode: state.layoutMode,
            theme: state.theme,
            playerNames: state.playerNames,
            poolScope: state.poolScope,
          },
        })
      );
    } catch (_) {}
  }

  function ensureScoreDoc(deck) {
    const store = deck.isCustom ? customDecksCache : categoryScoresCache;
    if (FORBIDDEN_KEYS.has(deck.id)) {
      return { totalPlays: 0, totalDuels: 0, items: Object.create(null), clearedSeeds: true };
    }
    if (!Object.hasOwn(store, deck.id)) {
      store[deck.id] = deck.isCustom
        ? { ...deck, totalPlays: 0, totalDuels: 0, items: {}, clearedSeeds: true }
        : { totalPlays: 0, totalDuels: 0, items: {}, clearedSeeds: false };
    }
    if (!store[deck.id].items) store[deck.id].items = {};
    return store[deck.id];
  }

  function recordLiveVote(deck, winner, loser, bonusPts = 1) {
    if (!deck || !winner) return;
    const docObj = ensureScoreDoc(deck);
    docObj.totalDuels = (docObj.totalDuels || 0) + 1;
    docObj.updatedAt = Date.now();

    const w = docObj.items[winner.id] || { w: 0, d: 0, c: 0, p: 0 };
    w.w += 1;
    w.d += 1;
    w.p += bonusPts;
    docObj.items[winner.id] = w;

    if (loser) {
      const l = docObj.items[loser.id] || { w: 0, d: 0, c: 0, p: 0 };
      l.d += 1;
      docObj.items[loser.id] = l;
    }
    saveLocalState();
  }

  function recordChampionWin(deck, champion, metrics = null) {
    if (!deck || !champion) return;
    const docObj = ensureScoreDoc(deck);
    docObj.totalPlays = (docObj.totalPlays || 0) + 1;
    docObj.updatedAt = Date.now();
    const c = docObj.items[champion.id] || { w: 0, d: 0, c: 0, p: 0 };
    c.c += 1;
    c.p += 5;
    docObj.items[champion.id] = c;

    if (metrics) {
      userRoundHistory.unshift({
        playedAt: Date.now(),
        deckId: deck.id,
        deckTitle: deck.title,
        championId: champion.id,
        championName: champion.name,
        championEmoji: champion.emoji || '🏆',
        crowdSync: metrics.crowdSync,
        rareTaste: metrics.rareTaste,
        hotTakes: metrics.hotTakes,
        signature: metrics.signature,
      });
      userRoundHistory = userRoundHistory.slice(0, 60);
    }
    saveLocalState();
  }

  function resetCategoryStandings(deck) {
    if (!deck) return;
    const store = deck.isCustom ? customDecksCache : categoryScoresCache;
    if (deck.isCustom) {
      store[deck.id] = { ...deck, totalPlays: 0, totalDuels: 0, items: {}, clearedSeeds: true, updatedAt: Date.now() };
    } else {
      store[deck.id] = { totalPlays: 0, totalDuels: 0, items: {}, clearedSeeds: true, updatedAt: Date.now() };
    }
    saveLocalState();
  }

  // =========================================================================
  // 6. FILTERING, LEADERBOARD & PERSONALITY ANALYSIS ENGINE
  // =========================================================================
  function getFilteredPool(deck, subFilter = 'all', scope = state.poolScope) {
    if (!deck || !Array.isArray(deck.choices)) return [];
    let basePool = deck.choices;
    if (subFilter && subFilter !== 'all' && !deck.isCustom) {
      const sf = (deck.subFilters || []).find((f) => f.id === subFilter);
      const allowedGroups = sf?.groups || [subFilter];
      const filtered = deck.choices.filter((c) => allowedGroups.includes(c.group));
      basePool = filtered.length >= 2 ? filtered : deck.choices;
    }

    if (scope !== 'popular' || deck.isCustom) return basePool;

    // Curated "Only Popular" top iconic slices per category & filter
    const sub = subFilter || 'all';
    if (deck.id === 'movies') {
      if (sub === 'all' || sub === 'global') {
        const globalList = deck.choices.filter((c) => c.group === 'global');
        return (globalList.length ? globalList : basePool).slice(0, 300);
      }
      if (sub === 'kannada' || sub === 'hindi') return basePool.slice(0, 50);
      if (sub === 'south-india') return basePool.slice(0, 100);
      return basePool.slice(0, 300);
    }
    if (deck.id === 'pokemon') {
      if (sub === 'all') {
        const iconic = deck.choices.filter((c) => c.group !== 'pokedex');
        return (iconic.length >= 100 ? iconic : basePool).slice(0, 200);
      }
      return basePool.slice(0, Math.min(basePool.length, 60));
    }
    if (deck.id === 'actors') {
      if (sub === 'all') return basePool.slice(0, 150);
      if (sub === 'global') return basePool.slice(0, 120);
      if (sub === 'kannada' || sub === 'hindi') return basePool.slice(0, 40);
      if (sub === 'south-india') return basePool.slice(0, 80);
    }
    if (deck.id === 'anime') return basePool.slice(0, 80);
    if (deck.id === 'tv-serials') return basePool.slice(0, 75);
    if (deck.id === 'comfort-foods') return basePool.slice(0, sub === 'all' ? 100 : 40);
    if (deck.id === 'cricketers' || deck.id === 'footballers') return basePool.slice(0, sub === 'all' ? 60 : 35);

    return basePool.slice(0, Math.max(15, Math.min(basePool.length, Math.round(basePool.length * 0.5))));
  }

  function getPopularScopeDescription(deck, subFilter = 'all', scope = 'all') {
    const fullCnt = getFilteredPool(deck, subFilter, 'all').length;
    const popCnt = getFilteredPool(deck, subFilter, 'popular').length;
    const sub = subFilter || 'all';
    let popLabel = `Top ${popCnt.toLocaleString()} popular picks`;
    if (deck.id === 'movies' && (sub === 'all' || sub === 'global')) {
      popLabel = `IMDb Top ${popCnt} iconic movies`;
    } else if (deck.id === 'pokemon' && sub === 'all') {
      popLabel = `Top ${popCnt} fan-favorite Pokémon`;
    }
    if (scope === 'popular') return `Playing ${popLabel} (out of ${fullCnt.toLocaleString()})`;
    return `Playing all ${fullCnt.toLocaleString()} · Switch for ${popLabel}`;
  }

  function getDeckTotalVotes(deck) {
    if (!deck) return 0;
    const map = deck.isCustom ? customDecksCache : categoryScoresCache;
    const store = Object.hasOwn(map, deck.id) ? map[deck.id] : null;
    const liveDuels = store?.totalDuels || 0;
    const livePlays = store?.totalPlays || 0;
    const seed = (deck.isCustom || store?.clearedSeeds) ? 0 : (deck.seedTotalPlays || 8000);
    return seed + liveDuels + livePlays * 9;
  }

  function formatCount(num) {
    const n = Number(num) || 0;
    if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
    if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
    return String(n);
  }

  function getItemLiveStats(deck, choice) {
    const map = deck?.isCustom ? customDecksCache : categoryScoresCache;
    const store = (deck && Object.hasOwn(map, deck.id)) ? map[deck.id] : null;
    const entry = store?.items?.[choice.id] || { w: 0, d: 0, c: 0, p: 0 };
    const zeroBase = Boolean(deck?.isCustom || store?.clearedSeeds);

    const baseWins = zeroBase ? 0 : (choice.seedWins || 12);
    const baseDuels = zeroBase ? 0 : (choice.seedDuels || 24);
    const baseCrowns = zeroBase ? 0 : (choice.seedCrowns || 2);
    const basePoints = zeroBase ? 0 : (choice.seedPoints || 22);

    const wins = baseWins + (entry.w || 0);
    const duels = Math.max(wins, baseDuels + (entry.d || 0));
    const crowns = baseCrowns + (entry.c || 0);
    const livePoints = basePoints + (entry.p || 0);
    const winRate = duels > 0 ? Math.round((wins / duels) * 100) : 0;

    let liveScore = 0;
    if (duels > 0 || livePoints > 0 || crowns > 0) {
      const smoothRate = (wins + 4) / (duels + 8);
      const crownBoost = Math.min(18, Math.log1p(crowns) * 5.2);
      const ptsBoost = Math.min(12, Math.log1p(livePoints) * 2.1);
      liveScore = Math.min(99.9, Math.max(10.0, smoothRate * 72 + crownBoost + ptsBoost));
    }

    return { wins, duels, crowns, livePoints, winRate, liveScore };
  }

  function computeLeaderboard(deck, choices, sortBy = 'liveScore') {
    const list = Array.isArray(choices) ? choices : [];
    const enriched = list.map((choice) => ({
      ...choice,
      ...getItemLiveStats(deck, choice),
    }));

    enriched.sort((a, b) => {
      if (sortBy === 'winRate') return (b.winRate - a.winRate) || (b.liveScore - a.liveScore) || a.name.localeCompare(b.name);
      if (sortBy === 'crowns') return (b.crowns - a.crowns) || (b.liveScore - a.liveScore) || a.name.localeCompare(b.name);
      if (sortBy === 'livePoints') return (b.livePoints - a.livePoints) || (b.liveScore - a.liveScore) || a.name.localeCompare(b.name);
      return (b.liveScore - a.liveScore) || (b.livePoints - a.livePoints) || a.name.localeCompare(b.name);
    });

    const maxVal = Math.max(
      1,
      ...enriched.map((item) =>
        sortBy === 'winRate' ? item.winRate :
        sortBy === 'crowns' ? item.crowns :
        sortBy === 'livePoints' ? item.livePoints :
        item.liveScore
      )
    );

    return enriched.map((item, idx) => {
      const metricVal =
        sortBy === 'winRate' ? item.winRate :
        sortBy === 'crowns' ? item.crowns :
        sortBy === 'livePoints' ? item.livePoints :
        item.liveScore;
      return {
        ...item,
        rank: idx + 1,
        barWidthPct: metricVal > 0 ? Math.max(6, Math.round((metricVal / maxVal) * 100)) : 0,
      };
    });
  }

  function classifyArchetype(crowd, rare, hot, sig) {
    if (crowd >= 72 && hot <= 42) {
      return { title: 'Gold-Standard Consensus', desc: 'An uncanny instinct for timeless classics and crowd heavyweights.' };
    }
    if (hot >= 68 && rare >= 60) {
      return { title: 'Fearless Contrarian', desc: 'Happily knocks out top seeds to champion cult classics and bold underdogs.' };
    }
    if (rare >= 68) {
      return { title: 'Hidden-Gem Curator', desc: 'Gravitates toward deep cuts and distinctive picks most people overlook.' };
    }
    if (sig >= 72) {
      return { title: 'Signature Auteur', desc: 'Follows a razor-sharp personal taste with unmistakable conviction.' };
    }
    if (crowd >= 58 && hot >= 52) {
      return { title: 'Wildcard Tactician', desc: 'Aligned with the greats until pulling off a shocking bracket upset.' };
    }
    return { title: 'Balanced Critic', desc: 'A refined balance of beloved icons and thoughtful personal favorites.' };
  }

  function getMetricCaptions(crowd, rare, hot, sig) {
    return {
      crowdCap: crowd >= 70 ? 'Locked in with consensus' : crowd >= 45 ? 'Mix of classics & twists' : 'Walks an independent path',
      rareCap: rare >= 65 ? 'Drawn to deep cuts' : rare >= 42 ? 'Mainstream & hidden gems' : 'Backed the icons',
      hotCap: hot >= 65 ? 'Giant-killer upset energy' : hot >= 40 ? 'A few bold upsets' : 'Chalk precision',
      sigCap: sig >= 68 ? 'Unmistakably your style' : sig >= 45 ? 'Clear personal leanings' : 'Open-minded explorer',
    };
  }

  function calculateTasteRating(deck, roundChoices, duelHistory, champion) {
    const board = computeLeaderboard(deck, roundChoices, 'liveScore');
    const rankMap = new Map(board.map((b) => [b.id, b]));
    const total = Math.max(1, duelHistory.length);

    let consensusPicks = 0;
    let upsetPicks = 0;
    let upsetSeveritySum = 0;

    duelHistory.forEach(({ winner, loser }) => {
      const wStat = rankMap.get(winner.id) || getItemLiveStats(deck, winner);
      const lStat = rankMap.get(loser.id) || getItemLiveStats(deck, loser);
      if (wStat.liveScore >= lStat.liveScore) {
        consensusPicks += 1;
      } else {
        upsetPicks += 1;
        upsetSeveritySum += Math.min(20, lStat.liveScore - wStat.liveScore);
      }
    });

    const champBoardRow = rankMap.get(champion.id) || { rank: 5 };
    const champWins = duelHistory.filter((d) => d.winner.id === champion.id).length;

    const crowdSync = Math.max(12, Math.min(98, Math.round((consensusPicks / total) * 85 + (11 - Math.min(10, champBoardRow.rank)) * 1.5)));
    const rareTaste = Math.max(15, Math.min(98, Math.round(((champBoardRow.rank - 1) / Math.max(1, board.length - 1)) * 68 + (upsetPicks / total) * 32)));
    const hotTakes = Math.max(10, Math.min(99, Math.round((upsetPicks / total) * 70 + Math.min(29, upsetSeveritySum * 1.4))));
    const signature = Math.max(25, Math.min(99, Math.round(36 + champWins * 7 + (upsetPicks > 0 ? 10 : 4))));

    return {
      crowdSync,
      rareTaste,
      hotTakes,
      signature,
      champWins,
      archetype: classifyArchetype(crowdSync, rareTaste, hotTakes, signature),
      captions: getMetricCaptions(crowdSync, rareTaste, hotTakes, signature),
    };
  }

  function analyzePersonality(deck, pool, history) {
    const board = computeLeaderboard(deck, pool, 'liveScore');
    const statMap = new Map(board.map((b) => [b.id, b]));
    const total = Math.max(1, history.length);

    let consensusCount = 0;
    let upsetCount = 0;
    let rankPercentileSum = 0;
    let biggestUpset = null;
    let topRatedWin = null;
    const themeCounts = new Map();
    const winners = [];

    const stopWords = new Set(['the', 'and', 'all', 'gen', 'ind', 'usa', 'eng', 'aus', 'bra', 'arg', 'fra', 'esp', 'ger', 'por', 'ita', 'ned', 'pak', 'rsa', 'part', 'incl']);

    history.forEach(({ winner, loser }) => {
      if (!winner || !loser) return;
      winners.push(winner);

      const wStat = statMap.get(winner.id) || getItemLiveStats(deck, winner);
      const lStat = statMap.get(loser.id) || getItemLiveStats(deck, loser);

      if (!topRatedWin || wStat.liveScore > (statMap.get(topRatedWin.id)?.liveScore || 0)) {
        topRatedWin = winner;
      }

      if (wStat.liveScore >= lStat.liveScore) {
        consensusCount += 1;
      } else {
        upsetCount += 1;
        const gap = lStat.liveScore - wStat.liveScore;
        if (!biggestUpset || gap > biggestUpset.gap) {
          biggestUpset = { winner, loser, gap };
        }
      }

      const rankPct = wStat.rank ? (wStat.rank / Math.max(1, board.length)) : 0.5;
      rankPercentileSum += rankPct;

      if (winner.tag) {
        winner.tag
          .split(/[·,/|&()-]+/)
          .map((t) => t.trim())
          .filter((t) => t.length >= 3 && !/^\d{4}$/.test(t) && !stopWords.has(t.toLowerCase()))
          .forEach((tok) => themeCounts.set(tok, (themeCounts.get(tok) || 0) + 1));
      }
    });

    const topThemes = Array.from(themeCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);

    const crowdSync = Math.max(10, Math.min(98, Math.round((consensusCount / total) * 100)));
    const boldness = Math.max(8, Math.min(99, Math.round((upsetCount / total) * 100 + (biggestUpset ? Math.min(18, biggestUpset.gap * 1.1) : 0))));
    const rareTaste = Math.max(12, Math.min(98, Math.round((rankPercentileSum / total) * 105)));
    const topTwoThemeHits = (topThemes[0]?.[1] || 0) + (topThemes[1]?.[1] || 0);
    const focusRatio = Math.max(20, Math.min(98, Math.round((topTwoThemeHits / total) * 95 + 15)));

    let profile;
    if (boldness >= 58 && rareTaste >= 55) {
      profile = {
        title: 'The Visionary Rebel',
        emoji: '🔮',
        subtitle: 'Independent thinker who champions hidden gems over hype',
        narrative: `Across ${total} head-to-head matchups in ${deck.title}, you refused to follow the crowd—pulling off ${upsetCount} bold upsets and spotlighting distinctive underdogs. You trust instinct over consensus every time.`,
      };
    } else if (crowdSync >= 72 && focusRatio >= 55) {
      profile = {
        title: 'The Grand Connoisseur',
        emoji: '👑',
        subtitle: 'Sharp-eyed purist drawn to certified classics & icons',
        narrative: `Your ${total}-round run in ${deck.title} reveals refined taste for greatness—syncing with consensus ${crowdSync}% of the time while staying laser-focused on signature themes.`,
      };
    } else if (rareTaste >= 60) {
      profile = {
        title: 'The Midnight Curator',
        emoji: '🌙',
        subtitle: 'Deep-cut explorer with cultured, unconventional taste',
        narrative: `You gravitate toward nuanced, off-the-beaten-path picks in ${deck.title} that casual fans overlook. With a Rare Taste score of ${rareTaste}/100, your recommendations are the ones friends remember.`,
      };
    } else if (focusRatio >= 62) {
      profile = {
        title: 'The Devoted Specialist',
        emoji: '🎯',
        subtitle: 'Unwavering loyalty to your favorite lane and aesthetic',
        narrative: `When you know what you love in ${deck.title}, you commit wholeheartedly. Your ${total} choices clustered decisively around ${topThemes[0]?.[0] || 'a signature style'}, earning a Vibe Focus of ${focusRatio}/100.`,
      };
    } else if (boldness >= 45) {
      profile = {
        title: 'The Chaotic Strategist',
        emoji: '⚡',
        subtitle: 'Unpredictable blend of blockbuster icons and spicy upsets',
        narrative: `No one can predict your next move in ${deck.title}. You backed iconic favorites when they earned it, yet fired off ${upsetCount} memorable upsets across ${total} rounds.`,
      };
    } else {
      profile = {
        title: 'The Harmonious Explorer',
        emoji: '🧭',
        subtitle: 'Versatile, open-minded taste across eras and genres',
        narrative: `Your ${total} picks in ${deck.title} strike an effortless balance between timeless classics and fresh variety—appreciating craft across styles without being boxed into a single lane.`,
      };
    }

    return {
      ...profile,
      roundCount: total,
      crowdSync,
      boldness,
      rareTaste,
      focusRatio,
      topThemes,
      biggestUpset,
      topRatedWin,
      winners,
    };
  }

  function computePairwiseAgreement(histA, histB) {
    const len = Math.min(histA?.length || 0, histB?.length || 0);
    if (len === 0) return { same: 0, total: 0, pct: 0 };
    let same = 0;
    for (let i = 0; i < len; i++) {
      if (histA[i]?.winner?.id === histB[i]?.winner?.id) same += 1;
    }
    return { same, total: len, pct: Math.round((same / len) * 100) };
  }

  // =========================================================================
  // 7. SHUFFLING, DEALING & REPEAT PREVIOUS CHOICES ENGINE
  // =========================================================================
  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function drawItems(deck, subFilter, count, allowRepeat = false) {
    const pool = getFilteredPool(deck, subFilter);
    if (pool.length === 0) return [];
    if (allowRepeat) {
      // Allow previously seen choices to appear freely
      if (pool.length >= count) return shuffle(pool).slice(0, count);
      const out = [];
      while (out.length < count) {
        out.push(...shuffle(pool));
      }
      return out.slice(0, count);
    }

    const poolKey = `${deck.id}::${subFilter}::${state.poolScope}`;
    if (!state.seenByPoolKey[poolKey]) state.seenByPoolKey[poolKey] = new Set();
    const seen = state.seenByPoolKey[poolKey];

    const unseen = shuffle(pool.filter((c) => !seen.has(c.id)));
    const alreadySeen = shuffle(pool.filter((c) => seen.has(c.id)));

    let dealt;
    if (unseen.length >= count) {
      dealt = unseen.slice(0, count);
    } else if (pool.length >= count) {
      dealt = [...unseen, ...alreadySeen.slice(0, count - unseen.length)];
      seen.clear();
    } else {
      dealt = shuffle(pool);
      seen.clear();
    }
    dealt.forEach((c) => seen.add(c.id));
    return shuffle(dealt);
  }

  function buildDistinctPairs(deck, subFilter, numRounds, allowRepeat = false) {
    const pool = getFilteredPool(deck, subFilter);
    if (pool.length < 2) return [];

    // Ideal case: pool has at least 2 * numRounds unique choices
    if (pool.length >= numRounds * 2) {
      const drawn = drawItems(deck, subFilter, numRounds * 2, allowRepeat);
      const pairs = [];
      for (let i = 0; i < numRounds * 2; i += 2) {
        pairs.push([drawn[i], drawn[i + 1]]);
      }
      return pairs;
    }

    // Smaller pool (e.g., Skills with 45 items in 40-round mode): build non-repeating pairs evenly!
    const pairs = [];
    const usedPairKeys = new Set();
    let bucket = shuffle(pool);
    let safety = 0;

    while (pairs.length < numRounds && safety < numRounds * 25) {
      safety += 1;
      if (bucket.length < 2) bucket = shuffle(pool);
      const a = bucket.pop();
      let bIdx = bucket.findIndex((cand) => {
        if (cand.id === a.id) return false;
        const k = a.id < cand.id ? `${a.id}|${cand.id}` : `${cand.id}|${a.id}`;
        return !usedPairKeys.has(k);
      });
      if (bIdx === -1) {
        const candidates = shuffle(pool).filter((cand) => cand.id !== a.id);
        const pick = candidates.find((cand) => {
          const k = a.id < cand.id ? `${a.id}|${cand.id}` : `${cand.id}|${a.id}`;
          return !usedPairKeys.has(k);
        }) || candidates[0];
        const k = a.id < pick.id ? `${a.id}|${pick.id}` : `${pick.id}|${a.id}`;
        usedPairKeys.add(k);
        pairs.push([a, pick]);
      } else {
        const b = bucket.splice(bIdx, 1)[0];
        const k = a.id < b.id ? `${a.id}|${b.id}` : `${b.id}|${a.id}`;
        usedPairKeys.add(k);
        pairs.push([a, b]);
      }
    }
    return pairs;
  }

  function buildTrios(deck, subFilter, numRounds, allowRepeat = false) {
    const pool = getFilteredPool(deck, subFilter);
    if (pool.length < 3) return [];
    const trios = [];
    let working = [];

    if (!allowRepeat) {
      const drawn = drawItems(deck, subFilter, Math.min(pool.length, numRounds * 3), false);
      working = [...drawn];
    }

    for (let r = 0; r < numRounds; r++) {
      if (working.length < 3) {
        working = [...working, ...shuffle(pool).filter((c) => !working.some((w) => w.id === c.id))];
      }
      const trio = [];
      while (trio.length < 3 && working.length > 0) {
        const cand = working.shift();
        if (!trio.some((t) => t.id === cand.id)) trio.push(cand);
      }
      if (trio.length === 3) trios.push(trio);
    }
    return trios;
  }

  // =========================================================================
  // 8. URL ENCODING FOR PICKY CHOOSER LINK CHALLENGES & CUSTOM DECKS
  // =========================================================================
  function encodeB64Url(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    bytes.forEach((b) => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodeB64Url(b64) {
    const padded = b64.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64.length + 3) % 4);
    const bin = atob(padded);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  function buildPickyChallengeUrl(challenge) {
    const base = `${window.location.origin}${window.location.pathname}`;
    const payload = {
      v: 1,
      c: challenge.catId,
      s: challenge.sub || 'all',
      n: challenge.count,
      tp: challenge.totalPlayers,
      p: challenge.pairIndices,
      d: challenge.completedPlayers.map((pl) => [pl.name, pl.picks]),
    };
    return `${base}#picky=${encodeB64Url(JSON.stringify(payload))}`;
  }

  function parsePickyChallengeFromUrl(rawInput) {
    const text = String(rawInput || '').trim();
    const match = text.match(/#picky=([A-Za-z0-9_-]+)/);
    if (!match) return null;
    try {
      const obj = JSON.parse(decodeB64Url(match[1]));
      if (!obj || !obj.c || !Array.isArray(obj.p) || !Array.isArray(obj.d)) return null;
      const validPairs = obj.p
        .filter((pair) => Array.isArray(pair) && pair.length === 2 && Number.isInteger(pair[0]) && Number.isInteger(pair[1]) && pair[0] >= 0 && pair[1] >= 0)
        .slice(0, 40);
      if (!validPairs.length) return null;
      const validPlayers = obj.d
        .filter((arr) => Array.isArray(arr))
        .slice(0, 4)
        .map((arr) => ({
          name: sanitizeText(arr[0], 16) || 'Player',
          picks: String(arr[1] || '').slice(0, 40),
        }));
      const rawCount = Number(obj.n);
      const count = Number.isFinite(rawCount) && rawCount > 0 ? Math.min(40, Math.trunc(rawCount)) : validPairs.length;
      return {
        catId: sanitizeText(obj.c, 48),
        sub: sanitizeText(obj.s || 'all', 48) || 'all',
        count,
        totalPlayers: Math.max(2, Math.min(4, Number(obj.tp) || 2)),
        pairIndices: validPairs,
        completedPlayers: validPlayers,
      };
    } catch (_) {
      return null;
    }
  }

  function buildShareUrl(deck) {
    if (!deck) return window.location.href;
    const base = `${window.location.origin}${window.location.pathname}`;
    if (!deck.isCustom) {
      const sub = state.activeSubFilter && state.activeSubFilter !== 'all' ? `&sub=${encodeURIComponent(state.activeSubFilter)}` : '';
      return `${base}?cat=${encodeURIComponent(deck.id)}${sub}`;
    }
    const compact = {
      id: deck.id,
      t: deck.title,
      c: deck.categoryLabel || 'Custom',
      s: deck.subtitle || '',
      ch: (deck.choices || []).map((c) => [c.name, c.tag || '', c.emoji || '✨', c.paletteIdx || 0, c.img || '']),
    };
    return `${base}#deck=${encodeB64Url(JSON.stringify(compact))}`;
  }

  function parseCustomOrCatUrl(rawInput) {
    const text = String(rawInput || '').trim();
    if (!text) return null;
    try {
      const hashMatch = text.match(/#deck=([A-Za-z0-9_-]+)/);
      if (hashMatch) {
        const parsed = JSON.parse(decodeB64Url(hashMatch[1]));
        if (parsed && parsed.t && Array.isArray(parsed.ch) && parsed.ch.length === 10) {
          const rawId = typeof parsed.id === 'string' ? parsed.id.trim() : '';
          const safeId = (VALID_CUSTOM_DECK_ID_RE.test(rawId) && !FORBIDDEN_KEYS.has(rawId))
            ? rawId
            : generateCustomDeckId();
          const cleanTitle = sanitizeText(parsed.t, 60);
          if (!cleanTitle) return null;
          const cleanCategory = sanitizeText(parsed.c, 32) || 'Custom';
          const cleanSubtitle = sanitizeText(parsed.s, 90);
          return {
            id: safeId,
            title: cleanTitle,
            categoryLabel: cleanCategory,
            subtitle: cleanSubtitle,
            isCustom: true,
            createdAt: Date.now(),
            totalPlays: 0,
            totalDuels: 0,
            items: {},
            choices: parsed.ch.map((entry, idx) => {
              const arr = Array.isArray(entry) ? entry : [];
              const rawPal = Number(arr[3]);
              const palIdx = Math.abs(Math.trunc((Number.isFinite(rawPal) && arr[3] !== '' && arr[3] != null) ? rawPal : idx)) % PALETTES.length;
              return {
                id: `c${idx + 1}`,
                name: sanitizeText(arr[0], 52) || `Choice ${idx + 1}`,
                tag: sanitizeText(arr[1], 32),
                emoji: sanitizeText(arr[2], 8) || '✨',
                paletteIdx: palIdx,
                gradient: PALETTES[palIdx],
                img: sanitizeHttpsImageUrl(arr[4]),
                wikiSlug: '',
                mediaType:
                  cleanCategory === 'Movies' ? 'tmdb-movie' :
                  cleanCategory === 'Actors' ? 'tmdb-person' :
                  (cleanCategory === 'TV Series' || cleanCategory === 'Anime') ? 'tmdb-tv' :
                  cleanCategory === 'Pokemon' ? 'pokemon' : 'wiki',
                seedVotes: 0,
              };
            }),
          };
        }
      }
      const url = new URL(text, window.location.origin);
      const cat = url.searchParams.get('cat');
      if (cat) return { catIdOnly: cat, subFilter: url.searchParams.get('sub') || 'all' };
    } catch (_) {}
    return null;
  }

  // =========================================================================
  // 9. HELPERS
  // =========================================================================
  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getPlayerName(idx) {
    const raw = (state.playerNames[idx] || '').trim();
    return raw || `Player ${idx + 1}`;
  }

  function getActiveSubFilterLabel() {
    const deck = state.activeDeck;
    if (!deck || deck.isCustom || !deck.subFilters || state.activeSubFilter === 'all') return '';
    const sf = deck.subFilters.find((f) => f.id === state.activeSubFilter);
    return sf ? sf.label.replace(/\s*\(\d+\)$/, '') : '';
  }

  function showToast(msg, type = 'info') {
    const container = document.getElementById('toast-container');
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(6px)';
      el.style.transition = 'all 0.22s ease';
      setTimeout(() => el.remove(), 240);
    }, 2500);
  }

  function copyToClipboard(text, successMsg = 'Copied to clipboard') {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg, 'success')).catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      if (ok) { showToast(successMsg, 'success'); return; }
    } catch (_) {}
    showToast('Copy the link manually', 'warn');
  }

  function buildArtImgHtml(choice, altText = '', lazy = true) {
    const isPoke = choice.mediaType === 'pokemon';
    const cached = mediaCache.get(choice.id);
    const knownUrl = choice.img || cached?.url || null;
    if (!knownUrl) return '';
    const fbAttr = cached?.fallbackUrl ? ` data-fb="${esc(cached.fallbackUrl)}"` : '';
    const lazyAttr = lazy ? ' decoding="async" loading="lazy"' : '';
    return `<img src="${esc(knownUrl)}"${fbAttr} alt="${esc(altText)}"${lazyAttr} data-art-img="1" class="${isPoke ? 'pokemon-fit' : ''}" />`;
  }

  function buildThumbHtml(choice, size = 'thumb-md') {
    registerChoice(choice);
    const [c1, c2] = choice.gradient || PALETTES[0];
    const isPoke = choice.mediaType === 'pokemon';
    const imgHtml = buildArtImgHtml(choice, '', true);
    return `
      <div data-art-id="${esc(choice.id)}" data-art-fit="${isPoke ? 'pokemon' : 'cover'}" class="thumb ${size}" style="background: linear-gradient(135deg, ${c1}, ${c2});">
        <span>${esc(choice.emoji || '✨')}</span>
        ${imgHtml}
      </div>`;
  }

  // =========================================================================
  // 10. VIEW ROUTING & TOPBAR SYNC
  // =========================================================================
  function stopBlitzTimer() {
    if (state.blitzTimerId) {
      clearInterval(state.blitzTimerId);
      state.blitzTimerId = null;
    }
  }

  function showView(name) {
    if (name !== 'arena') stopBlitzTimer();
    state.view = name;
    document.body.dataset.view = name;
    const views = [
      'arena',
      'ymn',
      'quad',
      'blind',
      'veto',
      'tier',
      'picky-link',
      'results',
      'personality',
      'ymn-results',
      'mode-results',
      'standings',
      'creator',
    ];
    views.forEach((v) => {
      const el = document.getElementById(`view-${v}`);
      if (el) el.classList.toggle('hidden', v !== name);
    });
    document.getElementById('btn-nav-standings').classList.toggle('active', name === 'standings');
    document.getElementById('btn-nav-create').classList.toggle('active', name === 'creator');
    updateTopbarContext();
    if (window.scrollY > 0) {
      window.scrollTo({ top: 0, behavior: ['arena', 'quad', 'blind'].includes(name) ? 'auto' : 'smooth' });
    }
  }

  function updateTopbarContext() {
    const deck = state.activeDeck || BUILTIN_CATEGORIES[0];
    const subLabel = getActiveSubFilterLabel();
    const popTag = !deck.isCustom && state.poolScope === 'popular' ? ' · Top' : '';
    document.getElementById('ctx-category').textContent = deck.isCustom
      ? `✦ ${deck.title}`
      : `${deck.emoji} ${deck.title}${subLabel ? ` · ${subLabel}` : ''}${popTag}`;

    const modeMeta = GAME_MODES.find((m) => m.id === state.gameMode) || GAME_MODES[0];
    let modeText = modeMeta.short;
    if (state.gameMode === 'multi') {
      modeText = `Multi Choice · ${state.multiChoiceCount}`;
    } else if (state.gameMode === 'picky') {
      const styleTag = state.pickyPlayStyle === 'solo' ? '1P' : state.pickyPlayStyle === 'pass' ? `${state.pickyPlayerCount}P` : `${state.pickyPlayerCount}P Link`;
      modeText = `Picky · ${state.choiceCount} · ${styleTag}`;
    } else if (state.gameMode === 'majority') {
      modeText = `Majority · ${state.choiceCount} · 3P`;
    } else if (state.gameMode === 'ymn') {
      modeText = `Yeah·Meh·Nah · ${state.choiceCount}`;
    } else if (state.gameMode === 'bracket') {
      modeText = `Bracket · ${state.bracketSize}${state.bracketPlayerCount > 1 ? ' · 3P' : ''}`;
    } else if (state.gameMode === 'blind') {
      modeText = `Blind Rank · Top ${state.blindSize}`;
    } else if (state.gameMode === 'quad') {
      modeText = `Keep 1 Cut 3 · ${state.quadRounds}${state.quadPlayerCount > 1 ? ' · 3P' : ''}`;
    } else if (state.gameMode === 'veto') {
      modeText = `Veto · ${state.vetoPoolSize} · ${state.vetoPlayerCount}P`;
    } else if (state.gameMode === 'blitz') {
      modeText = `3s Blitz · ${state.blitzRounds}`;
    } else if (state.gameMode === 'friend') {
      modeText = `Know Friend · ${state.friendPlayerCount}P`;
    } else if (state.gameMode === 'tier') {
      modeText = `Tier List · ${state.tierCount}`;
    }
    document.getElementById('ctx-mode').textContent = modeText;
  }

  function applyLayoutMode() {
    const stage = document.getElementById('arena-stage');
    const wrap = document.getElementById('arena-stage-wrap');
    const meta = document.getElementById('arena-meta');
    if (!stage) return;
    stage.classList.remove('layout-vertical', 'layout-horizontal');
    wrap.classList.remove('narrow');
    meta.classList.remove('narrow');
    if (state.layoutMode === 'vertical') {
      stage.classList.add('layout-vertical');
      wrap.classList.add('narrow');
      meta.classList.add('narrow');
    } else if (state.layoutMode === 'horizontal') {
      stage.classList.add('layout-horizontal');
    }
    renderSettingsUI();
  }

  // =========================================================================
  // 11. GAME MODE LAUNCHERS
  // =========================================================================
  function getSessionCacheKey(deck, sub, mode, count) {
    return `${deck.id}::${sub}::${state.poolScope}::${mode}::${count}`;
  }

  function startCurrentGame(options = {}) {
    stopBlitzTimer();
    const deck = options.deck || state.activeDeck || BUILTIN_CATEGORIES[0];
    state.activeDeck = deck;
    if (options.subFilter !== undefined) state.activeSubFilter = options.subFilter;
    else if (!deck.subFilters) state.activeSubFilter = 'all';

    state.isAnimatingPick = false;
    state.privacyVisible = false;
    state.verdictVisible = false;
    state.pendingVerdictAction = null;
    state.quickVotes = {};
    state.openPickerTarget = null;
    state.activeLinkChallenge = options.linkChallenge || null;

    if (state.gameMode === 'multi') startMultiChoice(deck, options);
    else if (state.gameMode === 'personality40') startPersonality40(deck, options);
    else if (state.gameMode === 'picky') startPickyChooser(deck, options);
    else if (state.gameMode === 'majority') startMajorityWins(deck, options);
    else if (state.gameMode === 'ymn') startYeahMehNah(deck, options);
    else if (state.gameMode === 'bracket') startKnockoutBracket(deck, options);
    else if (state.gameMode === 'blind') startBlindRank(deck, options);
    else if (state.gameMode === 'quad') startKeepOneCutThree(deck, options);
    else if (state.gameMode === 'veto') startMovieNightVeto(deck, options);
    else if (state.gameMode === 'blitz') startBlitzMode(deck, options);
    else if (state.gameMode === 'friend') startKnowYourFriend(deck, options);
    else if (state.gameMode === 'tier') startTierList(deck, options);
  }

  // --- MODE 1: MULTI CHOICE (10, 20, 30, 40, OR 50 CHOICES) ---
  function startMultiChoice(deck, options = {}) {
    const pool = getFilteredPool(deck, state.activeSubFilter);
    const requestedRounds = Number(state.multiChoiceCount) || 10;
    const targetContenders = deck.isCustom
      ? Math.min(10, pool.length)
      : state.repeatPrevious
        ? requestedRounds + 1
        : Math.min(requestedRounds + 1, pool.length);
    const cacheKey = getSessionCacheKey(deck, state.activeSubFilter, 'multi', targetContenders);

    let contenders;
    if (options.explicitChoices && options.explicitChoices.length >= 2) {
      contenders = shuffle(options.explicitChoices);
    } else if ((options.repeatExact || state.repeatPrevious) && state.lastSessionCache[cacheKey] && !options.forceFresh) {
      contenders = shuffle(state.lastSessionCache[cacheKey]);
    } else {
      contenders = drawItems(deck, state.activeSubFilter, targetContenders, state.repeatPrevious);
    }
    state.lastSessionCache[cacheKey] = contenders;

    state.roundChoices = contenders;
    state.activePlayerCount = 1;
    state.currentPlayerIdx = 0;
    state.topChoice = contenders[0];
    state.bottomChoice = contenders[1];
    state.topStreak = 0;
    state.bottomStreak = 0;
    state.nextIndex = 2;
    state.roundIndex = 0;
    state.totalRounds = Math.max(1, contenders.length - 1);
    state.duelHistory = [];
    state.champion = null;
    state.lastTasteMetrics = null;
    state.tasteExpanded = false;
    state.lbMode = 'round';

    showView('arena');
    applyLayoutMode();
    renderArena(true, true);
    prefetchUpcoming(contenders, 2, 5);
  }

  // --- MODE 2: 40-ROUND PERSONALITY ---
  function startPersonality40(deck, options = {}) {
    const pool = getFilteredPool(deck, state.activeSubFilter);
    if (pool.length < 4) {
      showToast('This category needs at least 4 choices.', 'warn');
      state.gameMode = 'multi';
      startMultiChoice(deck);
      return;
    }

    const rounds = 40;
    const cacheKey = getSessionCacheKey(deck, state.activeSubFilter, 'personality40', rounds);
    let pairs;
    if (options.explicitPairs && options.explicitPairs.length > 0) {
      pairs = options.explicitPairs;
    } else {
      pairs = buildDistinctPairs(deck, state.activeSubFilter, rounds, false);
    }
    state.lastSessionCache[cacheKey] = pairs;

    state.pairs = pairs;
    state.activePlayerCount = 1;
    state.currentPlayerIdx = 0;
    state.viewingPlayerIdx = 0;
    state.roundIndex = 0;
    state.totalRounds = pairs.length;
    state.topChoice = pairs[0][0];
    state.bottomChoice = pairs[0][1];
    state.topStreak = 0;
    state.bottomStreak = 0;
    state.mpHistories = [[]];
    state.mpReports = [];
    state.winnersExpanded = false;

    showView('arena');
    applyLayoutMode();
    renderArena(true, true);
    prefetchUpcoming(pairs, 1, 3);
  }

  // --- MODE 3: PICKY CHOOSER (1P / PASS & PLAY 2-4P / SEND LINK 2-4P) ---
  function startPickyChooser(deck, options = {}) {
    const rounds = Number(state.choiceCount) || 20;
    const cacheKey = getSessionCacheKey(deck, state.activeSubFilter, 'picky', rounds);

    let pairs;
    if (options.explicitPairs && options.explicitPairs.length > 0) {
      pairs = options.explicitPairs;
    } else if ((options.repeatExact || state.repeatPrevious) && state.lastSessionCache[cacheKey] && !options.forceFresh) {
      pairs = state.lastSessionCache[cacheKey];
    } else {
      pairs = buildDistinctPairs(deck, state.activeSubFilter, rounds, state.repeatPrevious);
    }
    if (!pairs || pairs.length === 0) {
      showToast('Not enough choices in this filter.', 'warn');
      return;
    }
    state.lastSessionCache[cacheKey] = pairs;

    const isPass = state.pickyPlayStyle === 'pass' && !state.activeLinkChallenge;
    const isLink = state.pickyPlayStyle === 'link' || Boolean(state.activeLinkChallenge);

    state.pairs = pairs;
    state.activePlayerCount = isPass ? state.pickyPlayerCount : 1;
    state.currentPlayerIdx = 0;
    state.viewingPlayerIdx = 0;
    state.roundIndex = 0;
    state.totalRounds = pairs.length;
    state.topChoice = pairs[0][0];
    state.bottomChoice = pairs[0][1];
    state.topStreak = 0;
    state.bottomStreak = 0;
    state.mpHistories = Array.from({ length: state.activePlayerCount }, () => []);
    state.mpReports = [];
    state.winnersExpanded = false;

    if (isLink && !state.activeLinkChallenge) {
      // Host starting a new Send Link session
      const idxMap = new Map(deck.choices.map((c, i) => [c.id, i]));
      const pairIndices = pairs.map(([a, b]) => [idxMap.get(a.id) ?? 0, idxMap.get(b.id) ?? 1]);
      state.activeLinkChallenge = {
        catId: deck.id,
        sub: state.activeSubFilter,
        count: pairs.length,
        totalPlayers: state.pickyPlayerCount,
        pairIndices,
        completedPlayers: [],
        activePlayerName: getPlayerName(0),
      };
    }

    showView('arena');
    applyLayoutMode();
    renderArena(true, true);
    prefetchUpcoming(pairs, 1, 3);
  }

  // --- MODE 4: MAJORITY WINS (3P PASS & PLAY) ---
  function startMajorityWins(deck, options = {}) {
    const count = Number(state.choiceCount) || 20;
    const pool = getFilteredPool(deck, state.activeSubFilter);
    const targetCount = Math.min(count, Math.max(2, pool.length));
    const cacheKey = getSessionCacheKey(deck, state.activeSubFilter, 'majority', targetCount);

    let contenders;
    if (options.explicitChoices && options.explicitChoices.length >= 2) {
      contenders = shuffle(options.explicitChoices);
    } else if ((options.repeatExact || state.repeatPrevious) && state.lastSessionCache[cacheKey] && !options.forceFresh) {
      contenders = shuffle(state.lastSessionCache[cacheKey]);
    } else {
      contenders = drawItems(deck, state.activeSubFilter, targetCount, state.repeatPrevious);
    }
    state.lastSessionCache[cacheKey] = contenders;

    state.roundChoices = contenders;
    state.activePlayerCount = 3; // Always 3 players!
    state.currentPlayerIdx = 0;
    state.topChoice = contenders[0];
    state.bottomChoice = contenders[1];
    state.topStreak = 0;
    state.bottomStreak = 0;
    state.nextIndex = 2;
    state.roundIndex = 0;
    state.totalRounds = Math.max(1, contenders.length - 1);
    state.currentRoundVotes = [];
    state.majorityLog = [];
    state.duelHistory = [];
    state.champion = null;
    state.lbMode = 'round';

    showView('arena');
    applyLayoutMode();
    renderArena(true, true);
    prefetchUpcoming(contenders, 2, 4);
  }

  // --- MODE 5: YEAH · MEH · NAH (10 / 20 / 30 / 40 ROUNDS) ---
  function startYeahMehNah(deck, options = {}) {
    const rounds = Number(state.choiceCount) || 10;
    const cacheKey = getSessionCacheKey(deck, state.activeSubFilter, 'ymn', rounds);

    let trios;
    if (options.explicitTrios && options.explicitTrios.length > 0) {
      trios = options.explicitTrios;
    } else if ((options.repeatExact || state.repeatPrevious) && state.lastSessionCache[cacheKey] && !options.forceFresh) {
      trios = state.lastSessionCache[cacheKey];
    } else {
      trios = buildTrios(deck, state.activeSubFilter, rounds, state.repeatPrevious);
    }
    if (!trios || trios.length === 0) {
      showToast('Need at least 3 choices in this filter.', 'warn');
      return;
    }
    state.lastSessionCache[cacheKey] = trios;

    state.ymnTrios = trios;
    state.ymnRoundIdx = 0;
    state.totalRounds = trios.length;
    state.activePlayerCount = state.ymnPlayerCount;
    state.currentPlayerIdx = 0;
    state.ymnAssign = { yeah: null, meh: null, nah: null };
    state.ymnCurrentRoundPicks = [];
    state.ymnSessionLog = [];

    showView('ymn');
    renderYmnView();
    prefetchUpcoming(trios, 1, 2);
  }

  // =========================================================================
  // 11B. NEW GAME MODES (BRACKET, BLIND RANK, KEEP 1 CUT 3, VETO, BLITZ, FRIEND)
  // =========================================================================
  function getBracketRoundLabel(remaining) {
    if (remaining <= 2) return 'Grand Final';
    if (remaining <= 4) return 'Semifinal';
    if (remaining <= 8) return 'Quarterfinal';
    if (remaining <= 16) return 'Round of 16';
    return 'Round of 32';
  }

  // --- MODE 6: KNOCKOUT BRACKET (8 / 16 / 32 · 1P or 3P QUICK-TAP) ---
  function startKnockoutBracket(deck, options = {}) {
    const pool = getFilteredPool(deck, state.activeSubFilter);
    let desired = Number(state.bracketSize) || 16;
    while (desired > 4 && desired > pool.length) desired = Math.floor(desired / 2);
    if (pool.length < 4) {
      showToast('Need at least 4 choices for a bracket.', 'warn');
      state.gameMode = 'multi';
      startMultiChoice(deck);
      return;
    }
    const targetSize = Math.min(desired, pool.length >= 32 ? 32 : pool.length >= 16 ? 16 : pool.length >= 8 ? 8 : 4);
    const cacheKey = getSessionCacheKey(deck, state.activeSubFilter, 'bracket', targetSize);

    let contenders;
    if (options.explicitChoices && options.explicitChoices.length >= 4) {
      contenders = shuffle(options.explicitChoices.slice(0, targetSize));
    } else if ((options.repeatExact || state.repeatPrevious) && state.lastSessionCache[cacheKey] && !options.forceFresh) {
      contenders = shuffle(state.lastSessionCache[cacheKey]);
    } else {
      contenders = drawItems(deck, state.activeSubFilter, targetSize, state.repeatPrevious);
    }
    state.lastSessionCache[cacheKey] = contenders;

    state.roundChoices = contenders;
    state.activePlayerCount = state.bracketPlayerCount === 3 ? 3 : 1;
    state.currentPlayerIdx = 0;
    state.quickVotes = {};
    state.openPickerTarget = null;
    state.bracketQueue = [...contenders];
    state.bracketNextRound = [];
    state.bracketRoundNum = 1;
    state.bracketMatchIdx = 0;
    state.bracketMatchesInRound = Math.floor(contenders.length / 2);
    state.bracketHistoryRounds = [{ label: getBracketRoundLabel(contenders.length), matches: [] }];
    state.bracketTotalMatches = contenders.length - 1;
    state.bracketCompletedMatches = 0;
    state.roundIndex = 0;
    state.totalRounds = state.bracketTotalMatches;
    state.topChoice = contenders[0];
    state.bottomChoice = contenders[1];
    state.topStreak = 0;
    state.bottomStreak = 0;
    state.duelHistory = [];

    showView('arena');
    applyLayoutMode();
    renderArena(true, true);
    prefetchUpcoming(contenders, 2, 4);
  }

  function advanceBracketMatch(winner, loser, splitLabel = '') {
    const curRoundObj = state.bracketHistoryRounds[state.bracketHistoryRounds.length - 1];
    curRoundObj.matches.push({ winner, loser, split: splitLabel });
    state.bracketNextRound.push(winner);
    state.bracketCompletedMatches += 1;
    state.bracketMatchIdx += 1;
    state.roundIndex = Math.min(state.bracketTotalMatches - 1, state.bracketCompletedMatches);
    state.quickVotes = {};
    state.openPickerTarget = null;

    const nextPairStart = state.bracketMatchIdx * 2;
    if (nextPairStart + 1 < state.bracketQueue.length) {
      state.topChoice = state.bracketQueue[nextPairStart];
      state.bottomChoice = state.bracketQueue[nextPairStart + 1];
      renderArena(true, true);
      prefetchUpcoming(state.bracketQueue, nextPairStart + 2, 4);
      state.isAnimatingPick = false;
      return;
    }

    // Current bracket round complete!
    if (state.bracketNextRound.length === 1) {
      const champ = state.bracketNextRound[0];
      recordChampionWin(state.activeDeck, champ, null);
      state.champion = champ;
      state.isAnimatingPick = false;
      playFinishChime();
      state.modeResults = {
        kind: 'bracket',
        champion: champ,
        rounds: state.bracketHistoryRounds,
        size: state.roundChoices.length,
        playerCount: state.activePlayerCount,
      };
      showView('mode-results');
      renderModeResultsView();
      return;
    }

    state.bracketQueue = [...state.bracketNextRound];
    state.bracketNextRound = [];
    state.bracketRoundNum += 1;
    state.bracketMatchIdx = 0;
    state.bracketMatchesInRound = Math.floor(state.bracketQueue.length / 2);
    state.bracketHistoryRounds.push({ label: getBracketRoundLabel(state.bracketQueue.length), matches: [] });
    state.topChoice = state.bracketQueue[0];
    state.bottomChoice = state.bracketQueue[1];
    showToast(`${getBracketRoundLabel(state.bracketQueue.length)} begins!`, 'success');
    renderArena(true, true);
    prefetchUpcoming(state.bracketQueue, 2, 4);
    state.isAnimatingPick = false;
  }

  // --- MODE 7: BLIND RANK (TOP 5 OR TOP 10) ---
  function startBlindRank(deck, options = {}) {
    const size = Number(state.blindSize) === 10 ? 10 : 5;
    const pool = getFilteredPool(deck, state.activeSubFilter);
    if (pool.length < size) {
      showToast(`Need at least ${size} choices in this filter.`, 'warn');
      return;
    }
    const cacheKey = getSessionCacheKey(deck, state.activeSubFilter, 'blind', size);
    let items;
    if (options.explicitChoices && options.explicitChoices.length === size) {
      items = shuffle(options.explicitChoices);
    } else if ((options.repeatExact || state.repeatPrevious) && state.lastSessionCache[cacheKey] && !options.forceFresh) {
      items = shuffle(state.lastSessionCache[cacheKey]);
    } else {
      items = drawItems(deck, state.activeSubFilter, size, state.repeatPrevious);
    }
    state.lastSessionCache[cacheKey] = items;

    state.blindQueue = items;
    state.blindCurrentIdx = 0;
    state.blindSlots = Array(size).fill(null);
    state.activePlayerCount = 1;

    showView('blind');
    renderBlindRankView();
    prefetchUpcoming(items, 1, 4);
  }

  function renderBlindRankView() {
    const size = state.blindSlots.length;
    const current = state.blindQueue[state.blindCurrentIdx];
    const counter = document.getElementById('blind-counter');
    if (counter) counter.innerHTML = `Pick <strong>${Math.min(state.blindCurrentIdx + 1, size)}</strong> / ${size}`;
    const subEl = document.getElementById('blind-sub-label');
    if (subEl) subEl.textContent = `Top ${size} · ${state.activeDeck?.title || ''}`;

    const hero = document.getElementById('blind-hero-card');
    if (hero && current) {
      const [c1, c2] = current.gradient || PALETTES[0];
      const isPoke = current.mediaType === 'pokemon';
      const imgHtml = buildArtImgHtml(current, current.name, false);
      hero.innerHTML = `
        <div data-art-id="${esc(current.id)}" data-art-fit="${isPoke ? 'pokemon' : 'cover'}" class="card-art" style="background: radial-gradient(circle at 50% 35%, ${c1} 0%, ${c2} 85%);">
          <div class="card-art-fallback"><span class="card-art-emoji">${esc(current.emoji || '✨')}</span></div>
          ${imgHtml}
        </div>
        <div class="card-scrim"></div>
        <div class="card-label">
          ${current.tag ? `<span class="card-tag">${esc(current.tag)}</span>` : ''}
          <span class="card-title">${esc(current.name)}</span>
        </div>`;
      hydrateArtworkForChoice(current);
    }

    const grid = document.getElementById('blind-slots-grid');
    if (!grid) return;
    grid.classList.toggle('cols-2', size === 10);
    grid.innerHTML = state.blindSlots
      .map((item, idx) => {
        if (item) {
          return `
            <div class="blind-slot-btn filled" data-rank-idx="${idx}">
              <span class="blind-rank-num tabular">#${idx + 1}</span>
              ${buildThumbHtml(item, 'thumb-sm')}
              <div class="blind-slot-text">
                <div class="blind-slot-name">${esc(item.name)}</div>
              </div>
            </div>`;
        }
        return `
          <button type="button" class="blind-slot-btn" data-rank-idx="${idx}">
            <span class="blind-rank-num tabular">#${idx + 1}</span>
            <div class="blind-slot-text">
              <div class="blind-slot-empty">Lock into #${idx + 1}</div>
            </div>
          </button>`;
      })
      .join('');

    grid.querySelectorAll('button.blind-slot-btn').forEach((btn) => {
      btn.addEventListener('click', () => placeBlindRankSlot(Number(btn.dataset.rankIdx)));
    });
    observeArtworkSlots(grid);
  }

  function placeBlindRankSlot(slotIdx) {
    if (state.view !== 'blind' || state.blindSlots[slotIdx] !== null) return;
    const item = state.blindQueue[state.blindCurrentIdx];
    if (!item) return;

    state.blindSlots[slotIdx] = item;
    playTone(540 - slotIdx * 24);
    state.blindCurrentIdx += 1;

    if (state.blindCurrentIdx >= state.blindQueue.length) {
      // Record subtle standings boost for top-ranked items
      const top = state.blindSlots[0];
      const bot = state.blindSlots[state.blindSlots.length - 1];
      if (top && bot) recordLiveVote(state.activeDeck, top, bot, 2);
      if (top) recordChampionWin(state.activeDeck, top, null);
      playFinishChime();
      state.modeResults = {
        kind: 'blind',
        ranked: [...state.blindSlots],
        size: state.blindSlots.length,
      };
      showView('mode-results');
      renderModeResultsView();
      return;
    }

    renderBlindRankView();
    prefetchUpcoming(state.blindQueue, state.blindCurrentIdx + 1, 3);
  }

  // --- MODE 8: KEEP 1, CUT 3 (FULL-BLEED 2×2 CINEMA QUAD SPLIT) ---
  function startKeepOneCutThree(deck, options = {}) {
    const rounds = Number(state.quadRounds) || 10;
    const pool = getFilteredPool(deck, state.activeSubFilter);
    if (pool.length < 4) {
      showToast('Need at least 4 choices for Keep 1, Cut 3.', 'warn');
      return;
    }
    const cacheKey = getSessionCacheKey(deck, state.activeSubFilter, 'quad', rounds);

    let sets;
    if (options.explicitSets && options.explicitSets.length > 0) {
      sets = options.explicitSets;
    } else if ((options.repeatExact || state.repeatPrevious) && state.lastSessionCache[cacheKey] && !options.forceFresh) {
      sets = state.lastSessionCache[cacheKey];
    } else {
      sets = [];
      const needed = rounds * 4;
      const drawn = [];
      while (drawn.length < needed) {
        const chunk = drawItems(deck, state.activeSubFilter, Math.min(pool.length, needed - drawn.length), true);
        drawn.push(...chunk);
        if (chunk.length === 0) break;
      }
      for (let i = 0; i < rounds; i++) {
        const q = drawn.slice(i * 4, i * 4 + 4);
        if (q.length === 4) sets.push(q);
      }
    }
    state.lastSessionCache[cacheKey] = sets;

    state.quadSets = sets;
    state.quadRoundIdx = 0;
    state.quadSavedList = [];
    state.activePlayerCount = state.quadPlayerCount === 3 ? 3 : 1;
    state.quickVotes = {};
    state.openPickerTarget = null;
    state.isAnimatingPick = false;

    showView('quad');
    renderQuadView();
    prefetchUpcoming(sets, 1, 2);
  }

  function renderQuadView() {
    const quad = state.quadSets[state.quadRoundIdx];
    if (!quad) return;
    const rNum = state.quadRoundIdx + 1;
    const total = state.quadSets.length;
    const isGroup = state.activePlayerCount > 1;
    const voters = isGroup ? [0, 1, 2] : [];

    document.getElementById('quad-counter').innerHTML = `Round <strong>${rNum}</strong> / ${total}`;
    document.getElementById('quad-kicker').textContent = isGroup ? '3P Quick-Tap · Save 1' : 'Keep 1 · Cut 3';
    document.getElementById('quad-progress-fill').style.width = `${Math.round((rNum / total) * 100)}%`;

    const chipsEl = document.getElementById('quad-vote-chips');
    document.getElementById('view-quad')?.classList.toggle('has-vote-chips', isGroup);
    if (isGroup) {
      chipsEl.classList.remove('hidden');
      chipsEl.innerHTML = voters
        .map((pIdx) => {
          const v = state.quickVotes[pIdx];
          const col = PLAYER_COLORS[pIdx % 4].hex;
          return `<span class="vote-status-chip ${v !== undefined ? 'voted' : ''}" style="${v !== undefined ? `border-color:${col}; background:${col}28; color:${col};` : ''}"><span class="player-dot" style="background:${col};"></span>${esc(getPlayerName(pIdx))}${v !== undefined ? ' ✓' : ''}</span>`;
        })
        .join('');
    } else {
      chipsEl.classList.add('hidden');
    }

    const grid = document.getElementById('quad-grid');
    grid.innerHTML = quad
      .map((ch, idx) => {
        const [c1, c2] = ch.gradient || PALETTES[idx % PALETTES.length];
        const isPoke = ch.mediaType === 'pokemon';
        const imgHtml = buildArtImgHtml(ch, ch.name, false);
        const key = String(idx);
        const assignedBadges = isGroup
          ? voters
              .filter((p) => state.quickVotes[p] === key)
              .map((p) => `<span class="poster-vote-badge" style="background:${PLAYER_COLORS[p % 4].hex};">${esc(getPlayerName(p))}</span>`)
              .join('')
          : '';
        const pickerHtml =
          isGroup && state.openPickerTarget === key
            ? buildQuickVoteOverlayHtml(key, ch.name, voters, `Who saves ${ch.name}?`)
            : '';

        return `
          <div class="quad-card" role="button" tabindex="0" data-quad-idx="${idx}">
            <div data-art-id="${esc(ch.id)}" data-art-fit="${isPoke ? 'pokemon' : 'cover'}" class="card-art" style="background: radial-gradient(circle at 50% 35%, ${c1} 0%, ${c2} 85%);">
              <div class="card-art-fallback"><span class="card-art-emoji" style="font-size:44px;">${esc(ch.emoji || '✨')}</span></div>
              ${imgHtml}
            </div>
            <div class="card-scrim"></div>
            ${assignedBadges ? `<div class="poster-vote-badges">${assignedBadges}</div>` : ''}
            ${pickerHtml}
            <div class="card-label ${state.hideNames ? 'blind' : ''}">
              ${ch.tag ? `<span class="card-tag">${esc(ch.tag)}</span>` : ''}
              <span class="card-title">${esc(ch.name)}</span>
            </div>
          </div>`;
      })
      .join('');

    grid.querySelectorAll('.quad-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (state.isAnimatingPick) return;
        if (e.target.closest('.quick-vote-overlay')) return;
        const idx = Number(card.dataset.quadIdx);
        if (isGroup) {
          playTone(460);
          state.openPickerTarget = String(idx);
          renderQuadView();
        } else {
          finalizeQuadRound(idx);
        }
      });
    });

    bindQuickVoteOverlayEvents(grid, (pIdx, targetKey) => {
      playTone(480 + pIdx * 30);
      state.quickVotes[pIdx] = targetKey;
      state.openPickerTarget = null;
      if (Object.keys(state.quickVotes).length >= 3) {
        // Tally majority (or first-voted on 1-1-1 tie)
        const counts = {};
        Object.values(state.quickVotes).forEach((k) => { counts[k] = (counts[k] || 0) + 1; });
        const bestKey = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
        finalizeQuadRound(Number(bestKey), { ...state.quickVotes });
      } else {
        renderQuadView();
      }
    }, () => {
      state.openPickerTarget = null;
      renderQuadView();
    });

    quad.forEach((c) => hydrateArtworkForChoice(c));
  }

  function finalizeQuadRound(savedIdx, groupVotes = null) {
    if (state.isAnimatingPick) return;
    state.isAnimatingPick = true;
    const quad = state.quadSets[state.quadRoundIdx];
    const saved = quad[savedIdx];
    const cut = quad.filter((_, i) => i !== savedIdx);

    playTone(540);
    cut.forEach((loser) => recordLiveVote(state.activeDeck, saved, loser, 1));
    state.quadSavedList.push({ round: state.quadRoundIdx + 1, saved, cut, votes: groupVotes });

    const cards = document.querySelectorAll('#quad-grid .quad-card');
    cards.forEach((c, i) => c.classList.add(i === savedIdx ? 'quad-saved' : 'quad-cut'));

    setTimeout(() => {
      state.quadRoundIdx += 1;
      state.quickVotes = {};
      state.openPickerTarget = null;
      state.isAnimatingPick = false;

      if (state.quadRoundIdx >= state.quadSets.length) {
        playFinishChime();
        state.modeResults = {
          kind: 'quad',
          savedList: [...state.quadSavedList],
          playerCount: state.activePlayerCount,
        };
        showView('mode-results');
        renderModeResultsView();
      } else {
        renderQuadView();
        prefetchUpcoming(state.quadSets, state.quadRoundIdx + 1, 2);
      }
    }, 340);
  }

  // --- MODE 9: MOVIE-NIGHT VETO (2–4P GROUP ELIMINATION DECIDER) ---
  function startMovieNightVeto(deck, options = {}) {
    const size = Number(state.vetoPoolSize) || 12;
    const pool = getFilteredPool(deck, state.activeSubFilter);
    const target = Math.min(size, Math.max(4, pool.length));
    const cacheKey = getSessionCacheKey(deck, state.activeSubFilter, 'veto', target);

    let items;
    if (options.explicitChoices && options.explicitChoices.length >= 4) {
      items = shuffle(options.explicitChoices);
    } else if ((options.repeatExact || state.repeatPrevious) && state.lastSessionCache[cacheKey] && !options.forceFresh) {
      items = shuffle(state.lastSessionCache[cacheKey]);
    } else {
      items = drawItems(deck, state.activeSubFilter, target, state.repeatPrevious);
    }
    state.lastSessionCache[cacheKey] = items;

    state.vetoPool = items.map((choice) => ({ choice, vetoedBy: null }));
    state.vetoLog = [];
    state.activePlayerCount = state.vetoPlayerCount || 3;
    state.openPickerTarget = null;

    showView('veto');
    renderVetoView();
    items.forEach((c) => hydrateArtworkForChoice(c));
  }

  function renderVetoView() {
    const remaining = state.vetoPool.filter((e) => e.vetoedBy === null);
    const players = Array.from({ length: state.activePlayerCount }, (_, i) => i);

    document.getElementById('veto-remaining-pill').textContent = `${remaining.length} left`;
    document.getElementById('veto-headline').textContent =
      remaining.length === 2
        ? 'Final Veto — tap the one to cut!'
        : `Tap any poster to veto (${remaining.length} left)`;

    const vetoCounts = players.map((p) => state.vetoLog.filter((l) => l.playerIdx === p).length);
    document.getElementById('veto-player-bar').innerHTML = players
      .map((p) => {
        const col = PLAYER_COLORS[p % 4].hex;
        return `<span class="tag-pill" style="border-color:${col}55;"><span class="player-dot" style="background:${col};"></span>${esc(getPlayerName(p))} · ${vetoCounts[p]} veto${vetoCounts[p] === 1 ? '' : 'es'}</span>`;
      })
      .join('');

    const grid = document.getElementById('veto-grid');
    grid.innerHTML = state.vetoPool
      .map((entry, idx) => {
        const ch = entry.choice;
        const [c1, c2] = ch.gradient || PALETTES[idx % PALETTES.length];
        const isPoke = ch.mediaType === 'pokemon';
        const imgHtml = buildArtImgHtml(ch, ch.name, true);
        const isVetoed = entry.vetoedBy !== null;
        const key = String(idx);
        const pickerHtml =
          !isVetoed && state.openPickerTarget === key
            ? buildQuickVoteOverlayHtml(key, ch.name, players, `Who vetoes ${ch.name}?`, false)
            : '';

        return `
          <div class="veto-card ${isVetoed ? 'vetoed' : ''}" role="button" tabindex="0" data-veto-idx="${idx}">
            <div data-art-id="${esc(ch.id)}" data-art-fit="${isPoke ? 'pokemon' : 'cover'}" class="card-art" style="background: radial-gradient(circle at 50% 35%, ${c1} 0%, ${c2} 85%);">
              <div class="card-art-fallback"><span class="card-art-emoji" style="font-size:36px;">${esc(ch.emoji || '✨')}</span></div>
              ${imgHtml}
            </div>
            <div class="card-scrim"></div>
            ${isVetoed ? `<span class="veto-stamp">✕ ${esc(getPlayerName(entry.vetoedBy))}</span>` : ''}
            ${pickerHtml}
            <div class="card-label">
              <span class="card-title">${esc(ch.name)}</span>
              ${ch.tag ? `<span class="card-tag">${esc(ch.tag)}</span>` : ''}
            </div>
          </div>`;
      })
      .join('');

    grid.querySelectorAll('.veto-card:not(.vetoed)').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.quick-vote-overlay')) return;
        playTone(430);
        state.openPickerTarget = card.dataset.vetoIdx;
        renderVetoView();
      });
    });

    bindQuickVoteOverlayEvents(grid, (pIdx, targetKey) => {
      const idx = Number(targetKey);
      const entry = state.vetoPool[idx];
      if (!entry || entry.vetoedBy !== null) return;
      entry.vetoedBy = pIdx;
      state.vetoLog.push({ choice: entry.choice, playerIdx: pIdx });
      state.openPickerTarget = null;
      playTone(340);

      const left = state.vetoPool.filter((e) => e.vetoedBy === null);
      if (left.length <= 1) {
        const winner = left[0]?.choice || entry.choice;
        recordChampionWin(state.activeDeck, winner, null);
        playFinishChime();
        state.modeResults = {
          kind: 'veto',
          winner,
          vetoLog: [...state.vetoLog],
          playerCount: state.activePlayerCount,
        };
        showView('mode-results');
        renderModeResultsView();
      } else {
        renderVetoView();
      }
    }, () => {
      state.openPickerTarget = null;
      renderVetoView();
    });

    observeArtworkSlots(grid);
  }

  // --- MODE 10: 3-SECOND BLITZ (TIMED GUT-INSTINCT SPEEDRUN) ---
  function startBlitzMode(deck, options = {}) {
    const requestedRounds = Number(state.blitzRounds) || 10;
    const pool = getFilteredPool(deck, state.activeSubFilter);
    const targetContenders = Math.min(requestedRounds + 1, Math.max(2, pool.length));
    const cacheKey = getSessionCacheKey(deck, state.activeSubFilter, 'blitz', targetContenders);

    let contenders;
    if (options.explicitChoices && options.explicitChoices.length >= 2) {
      contenders = shuffle(options.explicitChoices);
    } else if ((options.repeatExact || state.repeatPrevious) && state.lastSessionCache[cacheKey] && !options.forceFresh) {
      contenders = shuffle(state.lastSessionCache[cacheKey]);
    } else {
      contenders = drawItems(deck, state.activeSubFilter, targetContenders, state.repeatPrevious);
    }
    state.lastSessionCache[cacheKey] = contenders;

    state.roundChoices = contenders;
    state.activePlayerCount = 1;
    state.topChoice = contenders[0];
    state.bottomChoice = contenders[1];
    state.topStreak = 0;
    state.bottomStreak = 0;
    state.nextIndex = 2;
    state.roundIndex = 0;
    state.totalRounds = Math.max(1, contenders.length - 1);
    state.duelHistory = [];
    state.blitzTimes = [];
    state.blitzTimeouts = 0;

    showView('arena');
    applyLayoutMode();
    renderArena(true, true);
    prefetchUpcoming(contenders, 2, 5);
    startBlitzRoundClock();
  }

  function startBlitzRoundClock() {
    stopBlitzTimer();
    if (state.gameMode !== 'blitz' || state.view !== 'arena') return;
    state.blitzStartTs = Date.now();
    const fill = document.getElementById('blitz-timer-fill');
    const clock = document.getElementById('blitz-clock-pill');
    if (fill) { fill.style.width = '100%'; fill.classList.remove('urgent'); }
    if (clock) { clock.textContent = '3.0s'; clock.classList.remove('urgent'); }

    state.blitzTimerId = setInterval(() => {
      if (state.view !== 'arena' || state.gameMode !== 'blitz') { stopBlitzTimer(); return; }
      const elapsed = Date.now() - state.blitzStartTs;
      const rem = Math.max(0, state.blitzLimitMs - elapsed);
      const pct = (rem / state.blitzLimitMs) * 100;
      const urgent = rem <= 1000;
      if (fill) { fill.style.width = `${pct.toFixed(1)}%`; fill.classList.toggle('urgent', urgent); }
      if (clock) { clock.textContent = `${(rem / 1000).toFixed(1)}s`; clock.classList.toggle('urgent', urgent); }

      if (rem <= 0) {
        stopBlitzTimer();
        state.blitzTimeouts += 1;
        state.blitzTimes.push(state.blitzLimitMs);
        showToast('Time up! Auto-advancing…', 'warn');
        handleArenaPick(Math.random() < 0.5 ? 'top' : 'bottom', { fromTimeout: true });
      }
    }, 50);
  }

  // --- MODE 11: KNOW YOUR FRIEND (2–4P HOT SEAT PREDICTION) ---
  function startKnowYourFriend(deck, options = {}) {
    const rounds = Number(state.friendRounds) || 10;
    const cacheKey = getSessionCacheKey(deck, state.activeSubFilter, 'friend', rounds);

    let pairs;
    if (options.explicitPairs && options.explicitPairs.length > 0) {
      pairs = options.explicitPairs;
    } else if ((options.repeatExact || state.repeatPrevious) && state.lastSessionCache[cacheKey] && !options.forceFresh) {
      pairs = state.lastSessionCache[cacheKey];
    } else {
      pairs = buildDistinctPairs(deck, state.activeSubFilter, rounds, state.repeatPrevious);
    }
    if (!pairs || pairs.length === 0) {
      showToast('Not enough choices in this filter.', 'warn');
      return;
    }
    state.lastSessionCache[cacheKey] = pairs;

    const pCount = Math.max(2, Math.min(4, Number(state.friendPlayerCount) || 3));
    state.pairs = pairs;
    state.activePlayerCount = pCount;
    state.roundIndex = 0;
    state.totalRounds = pairs.length;
    state.topChoice = pairs[0][0];
    state.bottomChoice = pairs[0][1];
    state.topStreak = 0;
    state.bottomStreak = 0;
    state.friendPhase = 'guess';
    state.friendHotSeatPlayer = state.friendHotSeatIdx === -1 ? 0 : Math.min(state.friendHotSeatIdx, pCount - 1);
    state.friendScores = Array(pCount).fill(0);
    state.friendRoundsLog = [];
    state.quickVotes = {};
    state.openPickerTarget = null;

    showView('arena');
    applyLayoutMode();
    renderArena(true, true);
    prefetchUpcoming(pairs, 1, 3);
  }

  // --- MODE 12: TIER LIST RANKER (S–D + OPTIONAL SSS/SS/E/F, ONE-BY-ONE OR VIEW ALL) ---
  function getActiveTierDefs(extras = state.tierExtras, preset = state.tierPreset, customLabels = state.tierCustomLabels) {
    const baseKeys = ['S', 'A', 'B', 'C', 'D'];
    const activeKeys = TIER_ORDER.filter((k) => baseKeys.includes(k) || Boolean(extras?.[k]));
    return activeKeys.map((code) => {
      let label = code;
      if (preset === 'custom') {
        label = String(customLabels?.[code] || '').trim() || code;
      } else {
        label = TIER_PRESETS[preset]?.[code] || code;
      }
      return { code, label, color: TIER_COLORS[code] || '#dfc077' };
    });
  }

  function startTierList(deck, options = {}) {
    const pool = getFilteredPool(deck, state.activeSubFilter);
    if (pool.length < 2) {
      showToast('Need at least 2 choices for a Tier List.', 'warn');
      return;
    }
    const requested = Number(state.tierCount) || 20;
    const count = Math.min(requested, pool.length);
    const cacheKey = getSessionCacheKey(deck, state.activeSubFilter, 'tier', count);

    let items;
    if (options.explicitChoices && options.explicitChoices.length >= 2) {
      items = shuffle(options.explicitChoices);
    } else if ((options.repeatExact || state.repeatPrevious) && state.lastSessionCache[cacheKey] && !options.forceFresh) {
      items = shuffle(state.lastSessionCache[cacheKey]);
    } else {
      items = drawItems(deck, state.activeSubFilter, count, state.repeatPrevious);
    }
    state.lastSessionCache[cacheKey] = items;

    state.tierItems = items;
    state.tierUnrankedIds = items.map((c) => c.id);
    state.tierBuckets = {};
    TIER_ORDER.forEach((k) => { state.tierBuckets[k] = []; });
    state.tierSelectedId = null;
    state.tierUndoStack = [];
    state.activePlayerCount = 1;

    showView('tier');
    renderTierView();
    prefetchUpcoming(items, 0, 8);
  }

  function getTierItemById(id) {
    return state.tierItems.find((c) => c.id === id) || null;
  }

  function findTierItemLocation(itemId) {
    if (state.tierUnrankedIds.includes(itemId)) return 'unranked';
    for (const k of TIER_ORDER) {
      if ((state.tierBuckets[k] || []).some((c) => c.id === itemId)) return k;
    }
    return null;
  }

  function placeTierItem(itemId, targetBucket, recordUndo = true) {
    const item = getTierItemById(itemId);
    if (!item) return;
    const prev = findTierItemLocation(itemId);
    if (!prev || prev === targetBucket) {
      state.tierSelectedId = null;
      renderTierView();
      return;
    }

    if (prev === 'unranked') {
      state.tierUnrankedIds = state.tierUnrankedIds.filter((id) => id !== itemId);
    } else if (state.tierBuckets[prev]) {
      state.tierBuckets[prev] = state.tierBuckets[prev].filter((c) => c.id !== itemId);
    }

    if (targetBucket === 'unranked') {
      state.tierUnrankedIds.unshift(itemId);
    } else {
      if (!state.tierBuckets[targetBucket]) state.tierBuckets[targetBucket] = [];
      state.tierBuckets[targetBucket].push(item);
    }

    if (recordUndo) {
      state.tierUndoStack.push({ itemId, from: prev, to: targetBucket });
    }
    state.tierSelectedId = null;

    const tierIdx = TIER_ORDER.indexOf(targetBucket);
    playTone(targetBucket === 'unranked' ? 350 : 580 - Math.max(0, tierIdx) * 26);
    renderTierView();

    // Prefetch next upcoming unranked items
    const upcoming = state.tierUnrankedIds.slice(0, 6).map(getTierItemById).filter(Boolean);
    prefetchUpcoming(upcoming, 0, 6);
  }

  function skipTierFocusItem() {
    if (state.tierUnrankedIds.length <= 1) return;
    const first = state.tierUnrankedIds.shift();
    state.tierUnrankedIds.push(first);
    playTone(410);
    renderTierView();
  }

  function undoTierPlacement() {
    const last = state.tierUndoStack.pop();
    if (!last) return;
    placeTierItem(last.itemId, last.from, false);
  }

  function buildTierTileHtml(choice, isSelected = false, interactive = true) {
    registerChoice(choice);
    const [c1, c2] = choice.gradient || PALETTES[0];
    const isPoke = choice.mediaType === 'pokemon';
    const imgHtml = buildArtImgHtml(choice, choice.name, true);
    const dragAttr = interactive ? `draggable="true" data-tier-item="${esc(choice.id)}" role="button" tabindex="0"` : '';
    return `
      <div class="tier-item-tile ${isSelected ? 'selected' : ''}" ${dragAttr} title="${esc(choice.name)}">
        <div data-art-id="${esc(choice.id)}" data-art-fit="${isPoke ? 'pokemon' : 'cover'}" class="card-art" style="background: radial-gradient(circle at 50% 35%, ${c1} 0%, ${c2} 85%);">
          <div class="card-art-fallback"><span class="card-art-emoji" style="font-size:24px;">${esc(choice.emoji || '✨')}</span></div>
          ${imgHtml}
        </div>
        <div class="tier-tile-title">${esc(choice.name)}</div>
      </div>`;
  }

  function renderTierView() {
    const deck = state.activeDeck || BUILTIN_CATEGORIES[0];
    const tiers = getActiveTierDefs();
    const total = state.tierItems.length;
    const unranked = state.tierUnrankedIds.map(getTierItemById).filter(Boolean);
    const rankedCount = total - unranked.length;
    const isSingle = state.tierViewMode === 'single';

    document.getElementById('btn-tier-mode-single')?.classList.toggle('active', isSingle);
    document.getElementById('btn-tier-mode-all')?.classList.toggle('active', !isSingle);

    const kicker = document.getElementById('tier-kicker');
    if (kicker) kicker.textContent = `${deck.emoji || '🏆'} ${deck.title} · Tier List`;
    const headline = document.getElementById('tier-headline');
    if (headline) headline.textContent = isSingle ? 'Rank One by One' : 'Rank All at Once';
    const progEl = document.getElementById('tier-progress-text');
    if (progEl) progEl.textContent = `${rankedCount} / ${total} ranked`;

    const undoBtn = document.getElementById('btn-tier-undo');
    if (undoBtn) undoBtn.classList.toggle('hidden', state.tierUndoStack.length === 0);

    const finishBtn = document.getElementById('btn-tier-finish');
    if (finishBtn) {
      finishBtn.textContent = rankedCount === total && total > 0 ? 'Finish & View Board →' : 'Finish →';
    }

    const hintEl = document.getElementById('tier-hint-text');
    if (hintEl) {
      const selItem = state.tierSelectedId ? getTierItemById(state.tierSelectedId) : null;
      if (selItem) {
        hintEl.innerHTML = `Selected <strong style="color:var(--accent);">${esc(selItem.name)}</strong> — tap any tier row to move it`;
      } else if (isSingle) {
        hintEl.textContent =
          unranked.length > 0
            ? `Tap a tier (or press 1–${tiers.length}) to place · Drag or tap tiles below to adjust`
            : `All ${total} ranked! Adjust any tile or click Finish →`;
      } else {
        hintEl.textContent = 'Drag posters into tiers, or tap a poster then tap a tier row';
      }
    }

    // 1. One-by-One Focus Stage
    const singleStage = document.getElementById('tier-single-stage');
    if (singleStage) {
      if (!isSingle) {
        singleStage.classList.add('hidden');
        singleStage.innerHTML = '';
      } else {
        singleStage.classList.remove('hidden');
        const current = unranked[0];
        if (current) {
          const [c1, c2] = current.gradient || PALETTES[0];
          const isPoke = current.mediaType === 'pokemon';
          const imgHtml = buildArtImgHtml(current, current.name, false);
          singleStage.innerHTML = `
            <div class="tier-focus-card">
              <div data-art-id="${esc(current.id)}" data-art-fit="${isPoke ? 'pokemon' : 'cover'}" class="card-art" style="background: radial-gradient(circle at 50% 35%, ${c1} 0%, ${c2} 85%);">
                <div class="card-art-fallback"><span class="card-art-emoji" style="font-size:64px;">${esc(current.emoji || '✨')}</span></div>
                ${imgHtml}
              </div>
              <div class="card-scrim"></div>
              <div class="card-label">
                ${current.tag ? `<span class="card-tag">${esc(current.tag)}</span>` : ''}
                <span class="card-title">${esc(current.name)}</span>
              </div>
            </div>
            <div class="surface tier-pick-panel">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
                <span class="kicker">Place into a tier (${unranked.length} left)</span>
                ${unranked.length > 1 ? `<button id="btn-tier-skip-one" type="button" class="nav-ghost" style="font-size:11.5px; padding:4px 8px;">Defer →</button>` : ''}
              </div>
              <div class="tier-pick-grid">
                ${tiers
                  .map(
                    (t, idx) => `
                    <button type="button" class="tier-pick-btn" data-tier-pick="${esc(t.code)}" style="--tier-col:${t.color};">
                      <span class="tier-pick-code">${esc(t.label)}</span>
                      <span class="tier-pick-sub">${t.label !== t.code ? `${esc(t.code)} · ` : ''}Key ${idx + 1}</span>
                    </button>`
                  )
                  .join('')}
              </div>
            </div>`;
          hydrateArtworkForChoice(current);

          singleStage.querySelectorAll('[data-tier-pick]').forEach((btn) => {
            btn.addEventListener('click', () => placeTierItem(current.id, btn.dataset.tierPick, true));
          });
          singleStage.querySelector('#btn-tier-skip-one')?.addEventListener('click', skipTierFocusItem);
        } else {
          singleStage.innerHTML = `
            <div class="surface" style="grid-column: 1 / -1; padding:18px 20px; display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; border-color:var(--accent-border);">
              <div>
                <div class="kicker kicker-accent">All ${total} Choices Ranked</div>
                <div style="font-size:14px; color:var(--text-muted); margin-top:3px;">Drag or tap any poster below to fine-tune your board, or finish to share your Tier List.</div>
              </div>
              <button id="btn-tier-done-cta" type="button" class="btn btn-primary">Finish &amp; View Board →</button>
            </div>`;
          singleStage.querySelector('#btn-tier-done-cta')?.addEventListener('click', finishTierList);
        }
      }
    }

    // 2. Live Tier Board
    const board = document.getElementById('tier-board');
    if (board) {
      const hasSel = Boolean(state.tierSelectedId);
      board.innerHTML = tiers
        .map((t) => {
          const bucketItems = state.tierBuckets[t.code] || [];
          const tilesHtml = bucketItems.length
            ? bucketItems.map((ch) => buildTierTileHtml(ch, state.tierSelectedId === ch.id, true)).join('')
            : `<span class="tier-row-placeholder">${hasSel ? `Tap to drop into ${esc(t.label)}` : 'Empty'}</span>`;
          return `
            <div class="tier-row ${hasSel ? 'drop-ready' : ''}" data-tier-row="${esc(t.code)}" style="--tier-col:${t.color};">
              <div class="tier-row-label">
                <span class="tier-row-name">${esc(t.label)}</span>
                <span class="tier-row-count tabular">${t.label !== t.code ? `${esc(t.code)} · ` : ''}${bucketItems.length}</span>
              </div>
              <div class="tier-row-items">${tilesHtml}</div>
            </div>`;
        })
        .join('');
    }

    // 3. View-All Unranked Tray
    const unrankedWrap = document.getElementById('tier-unranked-wrap');
    const unrankedTray = document.getElementById('tier-unranked-tray');
    const unrankedCount = document.getElementById('tier-unranked-count');
    if (unrankedWrap && unrankedTray) {
      unrankedWrap.classList.toggle('hidden', isSingle);
      if (unrankedCount) unrankedCount.textContent = `${unranked.length} left`;
      if (!isSingle) {
        unrankedTray.innerHTML = unranked.length
          ? unranked.map((ch) => buildTierTileHtml(ch, state.tierSelectedId === ch.id, true)).join('')
          : `<span class="tier-row-placeholder">All ${total} choices ranked! Click Finish → above to view &amp; copy your board.</span>`;
      }
    }

    // Bind tile selection + HTML5 Drag & Drop across Board & Unranked Tray
    const viewEl = document.getElementById('view-tier');
    if (viewEl) {
      viewEl.querySelectorAll('[data-tier-item]').forEach((tile) => {
        const id = tile.dataset.tierItem;
        tile.addEventListener('click', (e) => {
          e.stopPropagation();
          playTone(460);
          state.tierSelectedId = state.tierSelectedId === id ? null : id;
          renderTierView();
        });
        tile.addEventListener('dragstart', (e) => {
          e.dataTransfer.setData('text/plain', id);
          e.dataTransfer.effectAllowed = 'move';
          state.tierSelectedId = id;
        });
        tile.addEventListener('dragend', () => {
          viewEl.querySelectorAll('.drag-over').forEach((el) => el.classList.remove('drag-over'));
        });
      });

      viewEl.querySelectorAll('[data-tier-row]').forEach((row) => {
        const tierCode = row.dataset.tierRow;
        row.addEventListener('click', () => {
          if (state.tierSelectedId) {
            placeTierItem(state.tierSelectedId, tierCode, true);
          }
        });
        row.addEventListener('dragover', (e) => {
          e.preventDefault();
          e.dataTransfer.dropEffect = 'move';
          row.classList.add('drag-over');
        });
        row.addEventListener('dragleave', () => row.classList.remove('drag-over'));
        row.addEventListener('drop', (e) => {
          e.preventDefault();
          row.classList.remove('drag-over');
          const id = e.dataTransfer.getData('text/plain') || state.tierSelectedId;
          if (id) placeTierItem(id, tierCode, true);
        });
      });

      if (unrankedTray && !isSingle) {
        unrankedTray.onclick = () => {
          if (state.tierSelectedId && findTierItemLocation(state.tierSelectedId) !== 'unranked') {
            placeTierItem(state.tierSelectedId, 'unranked', true);
          }
        };
        unrankedTray.ondragover = (e) => {
          e.preventDefault();
          unrankedTray.style.outline = '1.5px dashed var(--accent)';
        };
        unrankedTray.ondragleave = () => { unrankedTray.style.outline = ''; };
        unrankedTray.ondrop = (e) => {
          e.preventDefault();
          unrankedTray.style.outline = '';
          const id = e.dataTransfer.getData('text/plain') || state.tierSelectedId;
          if (id) placeTierItem(id, 'unranked', true);
        };
      }

      observeArtworkSlots(viewEl);
    }
  }

  function finishTierList() {
    const tiers = getActiveTierDefs();
    const rankedTiers = tiers.map((t) => ({
      ...t,
      items: [...(state.tierBuckets[t.code] || [])],
    }));
    const unranked = state.tierUnrankedIds.map(getTierItemById).filter(Boolean);
    const totalRanked = state.tierItems.length - unranked.length;
    if (totalRanked === 0) {
      showToast('Rank at least one choice before finishing!', 'warn');
      return;
    }

    // Subtle live standings credit: top-tier picks beat bottom-tier picks
    const nonEmpty = rankedTiers.filter((t) => t.items.length > 0);
    if (nonEmpty.length >= 2) {
      const topPick = nonEmpty[0].items[0];
      const botPick = nonEmpty[nonEmpty.length - 1].items[0];
      if (topPick && botPick && topPick.id !== botPick.id) {
        recordLiveVote(state.activeDeck, topPick, botPick, 2);
      }
    }
    if (nonEmpty[0]?.items[0]) {
      recordChampionWin(state.activeDeck, nonEmpty[0].items[0], null);
    }

    playFinishChime();
    state.modeResults = {
      kind: 'tier',
      tiers: rankedTiers,
      unranked,
      deckTitle: state.activeDeck?.title || 'Choices',
      total: state.tierItems.length,
      rankedCount: totalRanked,
    };
    showView('mode-results');
    renderModeResultsView();
  }

  // =========================================================================
  // 12. QUICK NAME-TAP ENGINE & 1v1 ARENA PICK HANDLING
  // =========================================================================
  function getArenaVoterIndices() {
    if (state.gameMode === 'majority') return [0, 1, 2];
    if (state.gameMode === 'bracket' && state.activePlayerCount > 1) return [0, 1, 2];
    if (state.gameMode === 'picky' && state.activePlayerCount > 1 && !state.pickySecretHandoff) {
      return Array.from({ length: state.activePlayerCount }, (_, i) => i);
    }
    if (state.gameMode === 'friend' && state.friendPhase === 'guess') {
      return Array.from({ length: state.activePlayerCount }, (_, i) => i).filter((i) => i !== state.friendHotSeatPlayer);
    }
    return [];
  }

  function isArenaQuickVote() {
    return getArenaVoterIndices().length > 0;
  }

  function buildQuickVoteOverlayHtml(targetKey, itemName, voterIndices, promptLabel, showVoteState = true) {
    return `
      <div class="quick-vote-overlay" data-qv-overlay="1">
        <div class="quick-vote-title">${esc(promptLabel)}</div>
        <div class="quick-vote-pills">
          ${voterIndices
            .map((pIdx) => {
              const col = PLAYER_COLORS[pIdx % 4].hex;
              const cur = showVoteState ? state.quickVotes[pIdx] : undefined;
              const here = cur === targetKey;
              const other = cur !== undefined && !here;
              return `
                <button type="button" data-qv-player="${pIdx}" data-qv-target="${esc(targetKey)}" class="quick-vote-btn ${here ? 'assigned-here' : other ? 'assigned-other' : ''}" style="border-color:${col}; ${here ? `background:${col}; color:#090a0d;` : ''}">
                  <span class="player-dot" style="background:${here ? '#090a0d' : col};"></span>
                  <span>${esc(getPlayerName(pIdx))}${here ? ' ✓' : other ? ' (switch)' : ''}</span>
                </button>`;
            })
            .join('')}
        </div>
        <div class="quick-vote-actions">
          <button type="button" data-qv-cancel="1" class="quick-vote-link">Cancel</button>
          <button type="button" data-qv-edit-names="1" class="quick-vote-link">✎ Edit names</button>
        </div>
      </div>`;
  }

  function bindQuickVoteOverlayEvents(root, onPickPlayer, onCancel) {
    root.querySelectorAll('[data-qv-player]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        onPickPlayer(Number(btn.dataset.qvPlayer), btn.dataset.qvTarget);
      });
    });
    root.querySelectorAll('[data-qv-cancel]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        onCancel();
      });
    });
    root.querySelectorAll('[data-qv-edit-names]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        onCancel();
        openSettingsModal();
        setTimeout(() => {
          const inp = document.querySelector('#settings-player-names input');
          if (!inp) return;
          try { inp.focus({ preventScroll: true }); } catch (_) { inp.focus(); }
        }, 80);
      });
    });
  }

  function assignArenaQuickVote(playerIdx, side) {
    playTone(470 + playerIdx * 28);
    state.quickVotes[playerIdx] = side;
    state.openPickerTarget = null;

    const voters = getArenaVoterIndices();
    const allVoted = voters.every((p) => state.quickVotes[p] !== undefined);
    if (!allVoted) {
      renderArena(false, false);
      return;
    }

    // All players have voted! Resolve cleanly with ZERO permission screens!
    if (state.gameMode === 'friend') {
      state.friendPhase = 'reveal';
      renderArena(false, false);
      showToast(`All guesses in! Now ${getPlayerName(state.friendHotSeatPlayer)} taps their pick`, 'success');
      return;
    }

    if (state.gameMode === 'picky') {
      voters.forEach((pIdx) => {
        const s = state.quickVotes[pIdx];
        const w = s === 'top' ? state.topChoice : state.bottomChoice;
        const l = s === 'top' ? state.bottomChoice : state.topChoice;
        recordLiveVote(state.activeDeck, w, l, 1);
        state.mpHistories[pIdx].push({ winner: w, loser: l, side: s });
      });
      state.quickVotes = {};
      state.isAnimatingPick = true;
      setTimeout(() => advancePairRound(), 220);
      return;
    }

    if (state.gameMode === 'majority' || state.gameMode === 'bracket') {
      const votesArr = voters.map((pIdx) => {
        const s = state.quickVotes[pIdx];
        return { playerIdx: pIdx, side: s, choice: s === 'top' ? state.topChoice : state.bottomChoice };
      });
      const topVotes = votesArr.filter((v) => v.side === 'top').length;
      const bottomVotes = votesArr.length - topVotes;
      const majSide = topVotes >= bottomVotes ? 'top' : 'bottom';
      const majWinner = majSide === 'top' ? state.topChoice : state.bottomChoice;
      const majLoser = majSide === 'top' ? state.bottomChoice : state.topChoice;
      const majCount = Math.max(topVotes, bottomVotes);
      const minCount = votesArr.length - majCount;

      recordLiveVote(state.activeDeck, majWinner, majLoser, 1);
      state.duelHistory.push({ winner: majWinner, loser: majLoser });

      if (state.gameMode === 'bracket') {
        state.isAnimatingPick = true;
        const winEl = document.getElementById(majSide === 'top' ? 'card-top' : 'card-bottom');
        const loseEl = document.getElementById(majSide === 'top' ? 'card-bottom' : 'card-top');
        winEl.classList.add('picked-win');
        loseEl.classList.add('picked-lose');
        showToast(`${majCount}–${minCount} · ${majWinner.name} advances!`, 'success');
        setTimeout(() => {
          winEl.classList.remove('picked-win');
          loseEl.classList.remove('picked-lose');
          advanceBracketMatch(majWinner, majLoser, `${majCount}–${minCount}`);
        }, 560);
        return;
      }

      // Majority Wins (3P)
      state.majorityLog.push({
        round: state.roundIndex + 1,
        winner: majWinner,
        loser: majLoser,
        majSide,
        majCount,
        minCount,
        unanimous: majCount === 3,
        votes: votesArr,
      });
      if (majSide === 'top') { state.topStreak += 1; state.bottomStreak = 0; }
      else { state.bottomStreak += 1; state.topStreak = 0; }

      state.quickVotes = {};
      showMajorityVerdict(majSide, majWinner, majCount, minCount, votesArr);
    }
  }

  function handleArenaPick(side, opts = {}) {
    if (state.view !== 'arena' || state.isAnimatingPick || state.privacyVisible || state.verdictVisible) return;

    // 1. Zero-Permission Quick Name-Tap Mode: click poster -> player names pop up on that poster!
    if (isArenaQuickVote()) {
      playTone(side === 'top' ? 470 : 420);
      state.openPickerTarget = side;
      renderArena(false, false);
      return;
    }

    state.isAnimatingPick = true;
    const winner = side === 'top' ? state.topChoice : state.bottomChoice;
    const loser = side === 'top' ? state.bottomChoice : state.topChoice;
    const winEl = document.getElementById(side === 'top' ? 'card-top' : 'card-bottom');
    const loseEl = document.getElementById(side === 'top' ? 'card-bottom' : 'card-top');

    // 2. Optional Secret Handoff (only when Picky Chooser Secret Handoff toggle is explicitly enabled)
    const isBlindTurn = state.gameMode === 'picky' && state.activePlayerCount > 1 && state.pickySecretHandoff;
    playTone(side === 'top' ? 470 : 420);

    if (isBlindTurn) {
      recordLiveVote(state.activeDeck, winner, loser, 1);
      state.mpHistories[state.currentPlayerIdx].push({ winner, loser, side });

      if (state.currentPlayerIdx < state.activePlayerCount - 1) {
        const prevIdx = state.currentPlayerIdx;
        state.currentPlayerIdx += 1;
        state.isAnimatingPick = false;
        showArenaPrivacyCurtain(prevIdx, state.currentPlayerIdx);
        return;
      }
      setTimeout(() => {
        state.currentPlayerIdx = 0;
        advancePairRound();
      }, 160);
      return;
    }

    // 3. Know Your Friend — Hot Seat Reveal Tap!
    if (state.gameMode === 'friend' && state.friendPhase === 'reveal') {
      winEl.classList.add('picked-win');
      loseEl.classList.add('picked-lose');
      recordLiveVote(state.activeDeck, winner, loser, 1);

      const rightNames = [];
      const guessesCopy = { ...state.quickVotes };
      Object.entries(guessesCopy).forEach(([pStr, gSide]) => {
        const pIdx = Number(pStr);
        if (gSide === side) {
          state.friendScores[pIdx] = (state.friendScores[pIdx] || 0) + 1;
          rightNames.push(getPlayerName(pIdx));
        }
      });

      state.friendRoundsLog.push({
        pair: [state.topChoice, state.bottomChoice],
        hotSeatIdx: state.friendHotSeatPlayer,
        actualSide: side,
        actualChoice: winner,
        guesses: guessesCopy,
      });

      showToast(
        rightNames.length > 0
          ? `${winner.name}! +1 pt to ${rightNames.join(', ')}`
          : `${winner.name}! Nobody guessed it!`,
        rightNames.length > 0 ? 'success' : 'warn'
      );

      setTimeout(() => {
        winEl.classList.remove('picked-win');
        loseEl.classList.remove('picked-lose');
        state.quickVotes = {};
        state.openPickerTarget = null;
        state.friendPhase = 'guess';

        if (state.roundIndex + 1 >= state.pairs.length) {
          state.isAnimatingPick = false;
          playFinishChime();
          state.modeResults = {
            kind: 'friend',
            scores: [...state.friendScores],
            roundsLog: [...state.friendRoundsLog],
            playerCount: state.activePlayerCount,
          };
          showView('mode-results');
          renderModeResultsView();
          return;
        }

        state.roundIndex += 1;
        if (state.friendHotSeatIdx === -1) {
          state.friendHotSeatPlayer = state.roundIndex % state.activePlayerCount;
        }
        const nextPair = state.pairs[state.roundIndex];
        state.topChoice = nextPair[0];
        state.bottomChoice = nextPair[1];
        renderArena(true, true);
        prefetchUpcoming(state.pairs, state.roundIndex + 1, 3);
        state.isAnimatingPick = false;
      }, 650);
      return;
    }

    // 4. 3-Second Blitz reaction timing
    if (state.gameMode === 'blitz') {
      stopBlitzTimer();
      if (!opts.fromTimeout) {
        const elapsed = Math.min(state.blitzLimitMs, Math.max(80, Date.now() - state.blitzStartTs));
        state.blitzTimes.push(elapsed);
      }
    }

    // Standard visual pick animation (Solo Multi Choice, 40-Round, Picky Solo, Bracket Solo, Blitz)
    winEl.classList.add('picked-win');
    loseEl.classList.add('picked-lose');
    recordLiveVote(state.activeDeck, winner, loser, 1);

    setTimeout(() => {
      winEl.classList.remove('picked-win');
      loseEl.classList.remove('picked-lose');

      if (state.gameMode === 'personality40' || state.gameMode === 'picky') {
        state.mpHistories[0].push({ winner, loser, side });
        advancePairRound();
        return;
      }

      if (state.gameMode === 'bracket') {
        state.duelHistory.push({ winner, loser });
        advanceBracketMatch(winner, loser);
        return;
      }

      // Multi Choice & 3-Second Blitz knockout
      state.duelHistory.push({ winner, loser });
      if (side === 'top') { state.topStreak += 1; state.bottomStreak = 0; }
      else { state.bottomStreak += 1; state.topStreak = 0; }

      if (state.nextIndex >= state.roundChoices.length) {
        const metrics = calculateTasteRating(state.activeDeck, state.roundChoices, state.duelHistory, winner);
        recordChampionWin(state.activeDeck, winner, metrics);
        state.champion = winner;
        state.lastTasteMetrics = metrics;
        state.isAnimatingPick = false;
        playFinishChime();

        if (state.gameMode === 'blitz') {
          state.modeResults = {
            kind: 'blitz',
            champion: winner,
            times: [...state.blitzTimes],
            timeouts: state.blitzTimeouts,
            rounds: state.duelHistory.length,
          };
          showView('mode-results');
          renderModeResultsView();
        } else {
          showView('results');
          renderResultsView();
        }
      } else {
        const challenger = state.roundChoices[state.nextIndex];
        state.nextIndex += 1;
        state.roundIndex += 1;
        if (side === 'top') {
          state.bottomChoice = challenger;
          renderArena(false, true);
        } else {
          state.topChoice = challenger;
          renderArena(true, false);
        }
        prefetchUpcoming(state.roundChoices, state.nextIndex, 3);
        state.isAnimatingPick = false;
        if (state.gameMode === 'blitz') startBlitzRoundClock();
      }
    }, state.gameMode === 'blitz' ? 160 : 240);
  }

  function advancePairRound() {
    if (state.roundIndex + 1 >= state.pairs.length) {
      state.isAnimatingPick = false;
      finishPairMode();
      return;
    }
    state.roundIndex += 1;
    const nextPair = state.pairs[state.roundIndex];
    state.topChoice = nextPair[0];
    state.bottomChoice = nextPair[1];
    renderArena(true, true);
    prefetchUpcoming(state.pairs, state.roundIndex + 1, 3);
    state.isAnimatingPick = false;
  }

  function finishPairMode() {
    const deck = state.activeDeck;
    const pool = getFilteredPool(deck, state.activeSubFilter);
    playFinishChime();

    // Picky Chooser — Send Link flow
    if (state.gameMode === 'picky' && state.activeLinkChallenge) {
      const ch = state.activeLinkChallenge;
      const myPicksStr = state.mpHistories[0].map((h) => (h.side === 'top' ? '0' : '1')).join('');
      const myName = ch.activePlayerName || getPlayerName(0);
      ch.completedPlayers.push({ name: myName, picks: myPicksStr });

      if (ch.completedPlayers.length === 1) {
        showView('picky-link');
        renderPickyHostShareScreen(ch);
        return;
      }

      reconstructLinkComparison(deck, pool, ch);
      return;
    }

    // Standard 40-Round Personality or Picky Chooser (Solo / Quick-Tap / Pass & Play)
    state.mpReports = Array.from({ length: state.activePlayerCount }, (_, idx) => ({
      playerName: getPlayerName(idx),
      report: analyzePersonality(deck, pool, state.mpHistories[idx] || []),
      history: state.mpHistories[idx] || [],
    }));
    state.viewingPlayerIdx = 0;
    showView('personality');
    renderPersonalityView();
  }

  function reconstructLinkComparison(deck, pool, ch) {
    const pairs = ch.pairIndices.map(([iA, iB]) => [deck.choices[iA] || deck.choices[0], deck.choices[iB] || deck.choices[1]]);
    state.pairs = pairs;
    state.mpHistories = ch.completedPlayers.map((pl) => {
      const hist = [];
      for (let i = 0; i < pairs.length; i++) {
        const pickChar = pl.picks[i] === '1' ? '1' : '0';
        const winner = pickChar === '0' ? pairs[i][0] : pairs[i][1];
        const loser = pickChar === '0' ? pairs[i][1] : pairs[i][0];
        hist.push({ winner, loser, side: pickChar === '0' ? 'top' : 'bottom' });
      }
      return hist;
    });
    state.mpReports = ch.completedPlayers.map((pl, idx) => ({
      playerName: pl.name,
      report: analyzePersonality(deck, pool, state.mpHistories[idx]),
      history: state.mpHistories[idx],
    }));
    state.activePlayerCount = ch.completedPlayers.length;
    state.viewingPlayerIdx = ch.completedPlayers.length - 1;
    showView('personality');
    renderPersonalityView();
  }

  // --- PRIVACY CURTAIN & MAJORITY VERDICT OVERLAYS ---
  function showArenaPrivacyCurtain(prevIdx, nextIdx) {
    state.privacyVisible = true;
    const curtain = document.getElementById('arena-privacy-curtain');
    const prevName = getPlayerName(prevIdx);
    const nextName = getPlayerName(nextIdx);
    const color = PLAYER_COLORS[nextIdx % 4].hex;

    document.getElementById('privacy-prev-status').textContent = `✓ ${prevName} locked in`;
    const nextEl = document.getElementById('privacy-next-player');
    nextEl.textContent = `Pass to ${nextName}`;
    nextEl.style.color = color;

    document.getElementById('privacy-sub').textContent =
      `Round ${state.roundIndex + 1} of ${state.totalRounds} · Same pair. Previous picks stay hidden.`;

    document.getElementById('privacy-dots').innerHTML = Array.from({ length: state.activePlayerCount }, (_, i) => {
      const done = i < nextIdx;
      const active = i === nextIdx;
      const c = PLAYER_COLORS[i % 4].hex;
      return `<span class="tag-pill" style="font-size:11px; ${active ? `border-color:${c}; color:${c};` : done ? 'opacity:0.65;' : 'opacity:0.35;'}">${done ? '✓ ' : ''}${esc(getPlayerName(i))}</span>`;
    }).join('');

    document.getElementById('btn-privacy-ready').textContent = `I'm ${nextName} — Reveal Choices`;

    const turnPill = document.getElementById('arena-turn-pill');
    if (turnPill && state.activePlayerCount > 1) {
      turnPill.classList.remove('hidden');
      turnPill.style.borderColor = `${color}55`;
      turnPill.innerHTML = `<span class="player-dot" style="background:${color};"></span><span style="color:${color};">${esc(nextName)}</span><span style="color:var(--text-subtle); font-weight:500;">(${nextIdx + 1}/${state.activePlayerCount})</span>`;
    }

    curtain.classList.remove('hidden');
  }

  function dismissArenaPrivacyCurtain() {
    if (!state.privacyVisible) return;
    state.privacyVisible = false;
    document.getElementById('arena-privacy-curtain').classList.add('hidden');
    playTone(500);
    renderArena(false, false);
  }

  function showMajorityVerdict(majSide, majWinner, majCount, minCount, votes) {
    state.verdictVisible = true;
    const banner = document.getElementById('arena-verdict-banner');
    const isFinal = state.nextIndex >= state.roundChoices.length;

    document.getElementById('verdict-score-pill').textContent = majCount === 3 ? '3 – 0 Unanimous' : `${majCount} – ${minCount} Majority`;
    document.getElementById('verdict-winner-name').textContent = majWinner.name;
    document.getElementById('verdict-sub').textContent = isFinal ? 'Crowned Majority Champion!' : 'Moves on to the next round.';

    document.getElementById('verdict-votes').innerHTML = votes
      .map((v) => {
        const c = PLAYER_COLORS[v.playerIdx % 4].hex;
        const withMaj = v.side === majSide;
        return `<span class="vote-chip" style="${withMaj ? `border-color:${c};` : 'opacity:0.65;'}"><span class="player-dot" style="background:${c};"></span><strong>${esc(getPlayerName(v.playerIdx))}</strong> → ${esc(v.choice.name)}</span>`;
      })
      .join('');

    document.getElementById('btn-verdict-next').textContent = isFinal ? 'See Final Results →' : 'Next Round →';

    state.pendingVerdictAction = () => {
      if (!state.verdictVisible) return;
      state.verdictVisible = false;
      banner.classList.add('hidden');
      state.currentPlayerIdx = 0;
      state.currentRoundVotes = [];
      state.quickVotes = {};

      if (isFinal) {
        recordChampionWin(state.activeDeck, majWinner, null);
        state.champion = majWinner;
        playFinishChime();
        showView('results');
        renderResultsView();
      } else {
        const challenger = state.roundChoices[state.nextIndex];
        state.nextIndex += 1;
        state.roundIndex += 1;
        if (majSide === 'top') {
          state.bottomChoice = challenger;
          renderArena(false, true);
        } else {
          state.topChoice = challenger;
          renderArena(true, false);
        }
        prefetchUpcoming(state.roundChoices, state.nextIndex, 3);
      }
    };

    banner.classList.remove('hidden');
  }

  // =========================================================================
  // 13. ARENA RENDERER (CLEAN, MINIMALIST, CHOICE-CENTERED + QUICK NAME-TAP)
  // =========================================================================
  function renderArenaCard(el, choice, streak, animate, sideKey = 'top') {
    if (!choice) return;
    const [c1, c2] = choice.gradient || PALETTES[0];
    const isPoke = choice.mediaType === 'pokemon';
    const imgHtml = buildArtImgHtml(choice, choice.name, false);

    const showStreak = (state.gameMode === 'multi' || state.gameMode === 'majority' || state.gameMode === 'blitz') && streak >= 2;
    const streakHtml = showStreak ? `<span class="card-streak">${streak} streak</span>` : '';

    const voters = getArenaVoterIndices();
    const showQuickBadges = voters.length > 0 || (state.gameMode === 'friend' && state.friendPhase === 'reveal');
    const badgePlayers = showQuickBadges
      ? Object.entries(state.quickVotes)
          .filter(([, vSide]) => vSide === sideKey)
          .map(([pStr]) => Number(pStr))
      : [];
    const badgesHtml = badgePlayers.length
      ? `<div class="poster-vote-badges">${badgePlayers
          .map((p) => `<span class="poster-vote-badge" style="background:${PLAYER_COLORS[p % 4].hex};">${esc(getPlayerName(p))}</span>`)
          .join('')}</div>`
      : '';

    const isPickerOpen = voters.length > 0 && state.openPickerTarget === sideKey;
    const promptText =
      state.gameMode === 'friend'
        ? `Who thinks ${getPlayerName(state.friendHotSeatPlayer)} picks ${choice.name}?`
        : `Who picked ${choice.name}?`;
    const pickerHtml = isPickerOpen ? buildQuickVoteOverlayHtml(sideKey, choice.name, voters, promptText) : '';

    const cueText = voters.length > 0 ? 'Tap to assign name →' : 'Select choice →';

    el.innerHTML = `
      <div data-art-id="${esc(choice.id)}" data-art-fit="${isPoke ? 'pokemon' : 'cover'}" class="card-art" style="background: radial-gradient(circle at 50% 35%, ${c1} 0%, ${c2} 85%);">
        <div class="card-art-fallback">
          <span class="card-art-emoji">${esc(choice.emoji || '✨')}</span>
        </div>
        ${imgHtml}
      </div>
      <div class="card-scrim"></div>
      ${streakHtml}
      ${badgesHtml}
      ${pickerHtml}
      <div class="card-label ${state.hideNames ? 'blind' : ''}">
        ${choice.tag ? `<span class="card-tag">${esc(choice.tag)}</span>` : ''}
        <span class="card-title">${esc(choice.name)}</span>
        <span class="card-cue" aria-hidden="true">${cueText}</span>
      </div>`;

    el.style.setProperty('--card-glow', c1);
    el.setAttribute('aria-label', `Choose ${choice.name}`);
    if (animate) {
      el.classList.remove('card-enter');
      void el.offsetWidth;
      el.classList.add('card-enter');
    }

    if (isPickerOpen) {
      bindQuickVoteOverlayEvents(
        el,
        (pIdx, sKey) => assignArenaQuickVote(pIdx, sKey),
        () => {
          state.openPickerTarget = null;
          renderArena(false, false);
        }
      );
    }

    hydrateArtworkForChoice(choice);
  }

  function renderArena(animateTop = false, animateBottom = false) {
    const rNum = state.roundIndex + 1;
    const total = Math.max(1, state.totalRounds);
    const isFinal = rNum === total;

    const counterEl = document.getElementById('arena-counter');
    counterEl.className = `arena-counter tabular ${isFinal ? 'final' : ''}`;
    if (state.gameMode === 'bracket') {
      const stageLbl = getBracketRoundLabel(state.bracketQueue.length);
      counterEl.innerHTML = `${esc(stageLbl)} · <strong>${state.bracketMatchIdx + 1}</strong> / ${state.bracketMatchesInRound}`;
    } else {
      counterEl.innerHTML = isFinal
        ? `Final Round · <strong>${rNum}</strong> / ${total}`
        : `Round <strong>${rNum}</strong> / ${total}`;
    }

    const pct = state.gameMode === 'bracket'
      ? Math.round(((state.bracketCompletedMatches + 1) / Math.max(1, state.bracketTotalMatches)) * 100)
      : Math.round((rNum / total) * 100);
    document.getElementById('arena-progress-fill').style.width = `${Math.min(100, pct)}%`;

    // Blitz timer visibility
    const isBlitz = state.gameMode === 'blitz';
    document.getElementById('blitz-timer-bar')?.classList.toggle('hidden', !isBlitz);
    document.getElementById('blitz-clock-pill')?.classList.toggle('hidden', !isBlitz);

    // Quick-Vote Chips vs. Secret-Handoff Turn Pill vs. Hot Seat Banner
    const voters = getArenaVoterIndices();
    const turnPill = document.getElementById('arena-turn-pill');
    const chipsEl = document.getElementById('arena-vote-chips');
    const hotseatBar = document.getElementById('arena-hotseat-bar');

    if (state.gameMode === 'friend') {
      const hsName = getPlayerName(state.friendHotSeatPlayer);
      const hsCol = PLAYER_COLORS[state.friendHotSeatPlayer % 4].hex;
      turnPill.classList.remove('hidden');
      turnPill.style.borderColor = `${hsCol}66`;
      turnPill.innerHTML = `<span class="player-dot" style="background:${hsCol};"></span><span>Hot Seat: <strong style="color:${hsCol};">${esc(hsName)}</strong></span>`;
    } else if (state.gameMode === 'picky' && state.activePlayerCount > 1 && state.pickySecretHandoff) {
      const c = PLAYER_COLORS[state.currentPlayerIdx % 4].hex;
      turnPill.classList.remove('hidden');
      turnPill.style.borderColor = `${c}55`;
      turnPill.innerHTML = `<span class="player-dot" style="background:${c};"></span><span style="color:${c};">${esc(getPlayerName(state.currentPlayerIdx))}</span><span style="color:var(--text-subtle); font-weight:500;">(${state.currentPlayerIdx + 1}/${state.activePlayerCount})</span>`;
    } else if (voters.length > 0) {
      turnPill.classList.add('hidden');
    } else {
      turnPill.classList.add('hidden');
    }

    if (voters.length > 0) {
      chipsEl.classList.remove('hidden');
      chipsEl.innerHTML = voters
        .map((pIdx) => {
          const voted = state.quickVotes[pIdx] !== undefined;
          const col = PLAYER_COLORS[pIdx % 4].hex;
          return `<span class="vote-status-chip ${voted ? 'voted' : ''}" style="${voted ? `border-color:${col}; background:${col}28; color:${col};` : ''}"><span class="player-dot" style="background:${col};"></span>${esc(getPlayerName(pIdx))}${voted ? ' ✓' : ''}</span>`;
        })
        .join('');
    } else {
      chipsEl.classList.add('hidden');
      chipsEl.innerHTML = '';
    }

    if (state.gameMode === 'friend' && state.friendPhase === 'reveal') {
      const hsName = getPlayerName(state.friendHotSeatPlayer);
      const hsCol = PLAYER_COLORS[state.friendHotSeatPlayer % 4].hex;
      hotseatBar.classList.remove('hidden');
      hotseatBar.innerHTML = `<span class="player-dot" style="background:${hsCol};"></span><span>All guesses locked — <strong style="color:${hsCol};">${esc(hsName)}</strong>, tap your real pick!</span>`;
    } else {
      hotseatBar.classList.add('hidden');
    }

    // Custom deck subtle caption
    const customCap = document.getElementById('arena-custom-caption');
    if (state.activeDeck?.isCustom) {
      customCap.classList.remove('hidden');
      document.getElementById('arena-custom-title').textContent = state.activeDeck.title;
      document.getElementById('arena-custom-subtitle').textContent = state.activeDeck.subtitle || '';
    } else {
      customCap.classList.add('hidden');
    }

    // Blind icon state
    document.getElementById('icon-eye-open').classList.toggle('hidden', state.hideNames);
    document.getElementById('icon-eye-closed').classList.toggle('hidden', !state.hideNames);

    const arenaViewEl = document.getElementById('view-arena');
    if (arenaViewEl) {
      arenaViewEl.classList.toggle('has-vote-chips', voters.length > 0);
      if (state.topChoice?.gradient?.[0]) arenaViewEl.style.setProperty('--deck-glow-a', state.topChoice.gradient[0]);
      if (state.bottomChoice?.gradient?.[0]) arenaViewEl.style.setProperty('--deck-glow-b', state.bottomChoice.gradient[0]);
    }

    renderArenaCard(document.getElementById('card-top'), state.topChoice, state.topStreak, animateTop, 'top');
    renderArenaCard(document.getElementById('card-bottom'), state.bottomChoice, state.bottomStreak, animateBottom, 'bottom');
  }

  // =========================================================================
  // 13B. UNIFIED RESULTS VIEW FOR ALL 6 NEW MODES
  // =========================================================================
  function renderModeResultsView() {
    const res = state.modeResults;
    const root = document.getElementById('mode-results-content');
    if (!res || !root) return;

    const actionsHtml = `
      <div class="action-bar" style="padding-top:6px;">
        <button id="btn-mr-again" type="button" class="btn btn-primary">Play Again →</button>
        <button id="btn-mr-standings" type="button" class="btn btn-secondary">Live Standings</button>
        <button id="btn-mr-setup" type="button" class="btn btn-secondary">Switch Mode</button>
      </div>`;

    if (res.kind === 'bracket') {
      const roundsHtml = res.rounds
        .map(
          (rd) => `
          <div class="bracket-round-col">
            <div class="kicker">${esc(rd.label)}</div>
            ${rd.matches
              .map(
                (m) => `
                <div class="bracket-match-row">
                  <span class="bracket-winner">${esc(m.winner.name)}</span>
                  <span style="font-size:11px; color:var(--text-subtle);">${m.split ? esc(m.split) : 'def.'}</span>
                  <span class="bracket-loser">${esc(m.loser.name)}</span>
                </div>`
              )
              .join('')}
          </div>`
        )
        .join('');

      root.innerHTML = `
        <div class="surface champion-bar">
          <div style="display:flex; align-items:center; gap:14px; min-width:0;">
            ${buildThumbHtml(res.champion, 'thumb-lg')}
            <div style="min-width:0;">
              <div class="kicker kicker-accent">Tournament Champion · ${res.size}-Team Bracket${res.playerCount > 1 ? ' (3P)' : ''}</div>
              <div class="serif" style="font-size:clamp(26px,4vw,36px); margin-top:2px;">${esc(res.champion.name)}</div>
              <div style="font-size:12.5px; color:var(--text-muted);">${esc(res.champion.tag || '')}</div>
            </div>
          </div>
        </div>
        <div class="surface" style="padding:18px 20px;">
          <div class="kicker" style="margin-bottom:12px;">Bracket Path</div>
          <div class="bracket-rounds-grid">${roundsHtml}</div>
        </div>
        ${actionsHtml}`;
    } else if (res.kind === 'blind') {
      const top = res.ranked[0];
      root.innerHTML = `
        <div class="surface champion-bar">
          <div style="display:flex; align-items:center; gap:14px; min-width:0;">
            ${top ? buildThumbHtml(top, 'thumb-lg') : ''}
            <div style="min-width:0;">
              <div class="kicker kicker-accent">Blind Rank · Top ${res.size}</div>
              <div class="serif" style="font-size:clamp(26px,4vw,36px); margin-top:2px;">#1 ${esc(top?.name || '')}</div>
              <div style="font-size:12.5px; color:var(--text-muted);">Locked blind with zero takebacks</div>
            </div>
          </div>
        </div>
        <div class="surface" style="padding:16px 18px; display:flex; flex-direction:column; gap:8px;">
          ${res.ranked
            .map(
              (item, idx) => `
              <div class="lb-row">
                <div class="lb-rank ${idx === 0 ? 'top-1' : idx === 1 ? 'top-2' : idx === 2 ? 'top-3' : ''} tabular">#${idx + 1}</div>
                ${buildThumbHtml(item, 'thumb-sm')}
                <div class="lb-info">
                  <div class="lb-name">${esc(item.name)}</div>
                  <div class="lb-sub">${esc(item.tag || '')}</div>
                </div>
              </div>`
            )
            .join('')}
        </div>
        ${actionsHtml}`;
    } else if (res.kind === 'quad') {
      root.innerHTML = `
        <div class="surface hero-result">
          <div class="kicker kicker-accent">Keep 1, Cut 3 · ${res.savedList.length} Survivors${res.playerCount > 1 ? ' (3P)' : ''}</div>
          <h2 class="serif" style="margin:6px 0 4px; font-size:clamp(28px,4.5vw,38px);">Your Chosen Survivors</h2>
          <p style="margin:0; font-size:13px; color:var(--text-muted);">${res.savedList.length * 3} contenders cut, ${res.savedList.length} saved.</p>
        </div>
        <div class="surface" style="padding:16px 18px; display:flex; flex-direction:column; gap:8px;">
          ${res.savedList
            .map(
              (row) => `
              <div class="lb-row">
                <div class="lb-rank tabular">R${row.round}</div>
                ${buildThumbHtml(row.saved, 'thumb-sm')}
                <div class="lb-info">
                  <div class="lb-name">${esc(row.saved.name)}</div>
                  <div class="lb-sub">Cut: ${row.cut.map((c) => esc(c.name)).join(' · ')}</div>
                </div>
              </div>`
            )
            .join('')}
        </div>
        ${actionsHtml}`;
    } else if (res.kind === 'veto') {
      root.innerHTML = `
        <div class="surface champion-bar">
          <div style="display:flex; align-items:center; gap:14px; min-width:0;">
            ${buildThumbHtml(res.winner, 'thumb-lg')}
            <div style="min-width:0;">
              <div class="kicker kicker-accent">Unanimous Tonight's Pick · ${res.playerCount}P Veto</div>
              <div class="serif" style="font-size:clamp(26px,4vw,36px); margin-top:2px;">${esc(res.winner.name)}</div>
              <div style="font-size:12.5px; color:var(--text-muted);">Survived all ${res.vetoLog.length} vetoes!</div>
            </div>
          </div>
        </div>
        <div class="surface" style="padding:16px 18px; display:flex; flex-direction:column; gap:8px;">
          <div class="kicker" style="margin-bottom:4px;">Veto History</div>
          ${res.vetoLog
            .map((entry, idx) => {
              const col = PLAYER_COLORS[entry.playerIdx % 4].hex;
              return `
                <div class="lb-row">
                  <div class="lb-rank tabular">#${idx + 1}</div>
                  ${buildThumbHtml(entry.choice, 'thumb-sm')}
                  <div class="lb-info">
                    <div class="lb-name">${esc(entry.choice.name)}</div>
                    <div class="lb-sub" style="color:${col};">Vetoed by ${esc(getPlayerName(entry.playerIdx))}</div>
                  </div>
                </div>`;
            })
            .join('')}
        </div>
        ${actionsHtml}`;
    } else if (res.kind === 'blitz') {
      const avgMs = res.times.length ? Math.round(res.times.reduce((a, b) => a + b, 0) / res.times.length) : 1500;
      const fastestMs = res.times.length ? Math.min(...res.times) : 0;
      const grade = avgMs < 900 && res.timeouts === 0 ? 'S' : avgMs < 1350 && res.timeouts <= 1 ? 'A' : avgMs < 1900 ? 'B' : 'C';
      const title =
        grade === 'S' ? 'Lightning Instinct' : grade === 'A' ? 'Sharp Gut Reflex' : grade === 'B' ? 'Steady Thinker' : 'Overthinker';

      root.innerHTML = `
        <div class="surface champion-bar">
          <div style="display:flex; align-items:center; gap:14px; min-width:0;">
            ${buildThumbHtml(res.champion, 'thumb-lg')}
            <div style="min-width:0;">
              <div class="kicker kicker-accent">3-Second Blitz Champion</div>
              <div class="serif" style="font-size:clamp(26px,4vw,36px); margin-top:2px;">${esc(res.champion.name)}</div>
              <div style="font-size:12.5px; color:var(--text-muted);">${esc(title)} · ${res.rounds} rounds</div>
            </div>
          </div>
          <div class="blitz-grade-badge">${grade}</div>
        </div>
        <div class="metrics-grid">
          <div class="metric-box"><div class="metric-label">Avg Speed</div><div class="metric-num tabular">${(avgMs / 1000).toFixed(2)}s</div><div class="metric-cap">Per decision</div></div>
          <div class="metric-box"><div class="metric-label">Fastest Pick</div><div class="metric-num tabular">${(fastestMs / 1000).toFixed(2)}s</div><div class="metric-cap">Pure reflex</div></div>
          <div class="metric-box"><div class="metric-label">Timeouts</div><div class="metric-num tabular">${res.timeouts}</div><div class="metric-cap">Out of ${res.rounds}</div></div>
          <div class="metric-box"><div class="metric-label">Grade</div><div class="metric-num">${grade}</div><div class="metric-cap">${esc(title)}</div></div>
        </div>
        ${actionsHtml}`;
    } else if (res.kind === 'friend') {
      const totalR = res.roundsLog.length;
      const leaderboard = Array.from({ length: res.playerCount }, (_, pIdx) => {
        const guessOpportunities = res.roundsLog.filter((r) => r.hotSeatIdx !== pIdx).length;
        const pts = res.scores[pIdx] || 0;
        const acc = guessOpportunities > 0 ? Math.round((pts / guessOpportunities) * 100) : 0;
        return { pIdx, name: getPlayerName(pIdx), pts, guessOpportunities, acc };
      })
        .filter((e) => e.guessOpportunities > 0)
        .sort((a, b) => b.pts - a.pts || b.acc - a.acc);

      const topFriend = leaderboard[0];
      root.innerHTML = `
        <div class="surface hero-result">
          <div class="kicker kicker-accent">Know Your Friend · ${totalR} Rounds</div>
          <h2 class="serif" style="margin:6px 0 4px; font-size:clamp(28px,4.5vw,40px);">
            ${topFriend ? `${esc(topFriend.name)} Wins Telepathy!` : 'Squad Complete!'}
          </h2>
          <p style="margin:0; font-size:13px; color:var(--text-muted);">
            ${topFriend ? `${topFriend.pts}/${topFriend.guessOpportunities} predictions right (${topFriend.acc}% accuracy)` : ''}
          </p>
        </div>
        <div class="surface" style="padding:16px 18px; display:flex; flex-direction:column; gap:8px;">
          <div class="kicker" style="margin-bottom:4px;">Friendship Leaderboard</div>
          ${leaderboard
            .map((e, i) => {
              const col = PLAYER_COLORS[e.pIdx % 4].hex;
              return `
                <div class="lb-row">
                  <div class="lb-rank ${i === 0 ? 'top-1' : i === 1 ? 'top-2' : ''} tabular">#${i + 1}</div>
                  <span class="player-dot" style="background:${col}; width:12px; height:12px;"></span>
                  <div class="lb-info">
                    <div class="lb-name">${esc(e.name)}</div>
                    <div class="lb-sub">${e.pts} / ${e.guessOpportunities} correct guesses</div>
                  </div>
                  <div class="lb-score tabular" style="color:${col};">${e.acc}%</div>
                </div>`;
            })
            .join('')}
        </div>
        ${actionsHtml}`;
    } else if (res.kind === 'tier') {
      const boardRowsHtml = res.tiers
        .map(
          (t) => `
          <div class="tier-row" style="--tier-col:${t.color};">
            <div class="tier-row-label">
              <span class="tier-row-name">${esc(t.label)}</span>
              <span class="tier-row-count tabular">${t.label !== t.code ? `${esc(t.code)} · ` : ''}${t.items.length}</span>
            </div>
            <div class="tier-row-items">
              ${t.items.length
                ? t.items.map((ch) => buildTierTileHtml(ch, false, false)).join('')
                : `<span class="tier-row-placeholder">—</span>`}
            </div>
          </div>`
        )
        .join('');

      root.innerHTML = `
        <div class="surface hero-result">
          <div class="hero-result-top">
            <div>
              <div class="kicker kicker-accent">Tier List Complete · ${esc(res.deckTitle)}</div>
              <h2 class="serif" style="margin:6px 0 4px; font-size:clamp(26px,4.2vw,38px);">Your ${esc(res.deckTitle)} Tier List</h2>
              <p style="margin:0; font-size:13px; color:var(--text-muted);">${res.rankedCount} of ${res.total} choices ranked across ${res.tiers.length} tiers.</p>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button id="btn-mr-edit-tier" type="button" class="btn btn-secondary btn-sm">← Edit Board</button>
              <button id="btn-mr-copy-tier" type="button" class="btn btn-accent btn-sm">Copy Tier List</button>
            </div>
          </div>
        </div>
        <div class="tier-board">${boardRowsHtml}</div>
        ${actionsHtml}`;

      document.getElementById('btn-mr-edit-tier')?.addEventListener('click', () => {
        playTone(460);
        showView('tier');
        renderTierView();
      });
      document.getElementById('btn-mr-copy-tier')?.addEventListener('click', () => {
        const lines = res.tiers
          .filter((t) => t.items.length > 0)
          .map((t) => `${t.label}${t.label !== t.code ? ` (${t.code})` : ''}: ${t.items.map((c) => c.name).join(', ')}`);
        copyToClipboard(`${res.deckTitle} Tier List (PickOff):\n${lines.join('\n')}`, 'Tier List copied!');
      });
    }

    document.getElementById('btn-mr-again')?.addEventListener('click', () => { playTone(500); startCurrentGame({ forceFresh: true }); });
    document.getElementById('btn-mr-standings')?.addEventListener('click', () => { showView('standings'); renderLiveStandings(); });
    document.getElementById('btn-mr-setup')?.addEventListener('click', openSetupModal);
    observeArtworkSlots(root);
  }

  // =========================================================================
  // 14. YEAH · MEH · NAH ENGINE & RENDERER
  // =========================================================================
  function assignYmnRole(cardIdx, forcedRole = null) {
    const a = state.ymnAssign;
    const cur = a.yeah === cardIdx ? 'yeah' : a.meh === cardIdx ? 'meh' : a.nah === cardIdx ? 'nah' : null;
    if (forcedRole) {
      if (cur === forcedRole) a[forcedRole] = null;
      else {
        if (cur) a[cur] = null;
        a[forcedRole] = cardIdx;
      }
    } else {
      if (cur) a[cur] = null;
      else if (a.yeah === null) a.yeah = cardIdx;
      else if (a.meh === null) a.meh = cardIdx;
      else if (a.nah === null) a.nah = cardIdx;
    }
    playTone(forcedRole === 'yeah' ? 520 : forcedRole === 'nah' ? 330 : 430);
    renderYmnView();
  }

  function submitYmnRound() {
    const { yeah, meh, nah } = state.ymnAssign;
    if (yeah === null || meh === null || nah === null) return;
    const trio = state.ymnTrios[state.ymnRoundIdx];
    const yeahItem = trio[yeah];
    const mehItem = trio[meh];
    const nahItem = trio[nah];

    // Update live standings
    recordLiveVote(state.activeDeck, yeahItem, mehItem, 2);
    recordLiveVote(state.activeDeck, yeahItem, nahItem, 1);
    recordLiveVote(state.activeDeck, mehItem, nahItem, 1);

    state.ymnCurrentRoundPicks.push({
      playerIdx: state.currentPlayerIdx,
      playerName: getPlayerName(state.currentPlayerIdx),
      yeah: yeahItem,
      meh: mehItem,
      nah: nahItem,
    });

    if (state.activePlayerCount > 1 && state.currentPlayerIdx < state.activePlayerCount - 1) {
      const prevName = getPlayerName(state.currentPlayerIdx);
      state.currentPlayerIdx += 1;
      state.ymnAssign = { yeah: null, meh: null, nah: null };
      playTone(480);

      // Show privacy curtain for next player
      document.getElementById('ymn-privacy-status').textContent = `✓ ${prevName} locked in`;
      const nextEl = document.getElementById('ymn-privacy-next');
      nextEl.textContent = `Pass to ${getPlayerName(state.currentPlayerIdx)}`;
      nextEl.style.color = PLAYER_COLORS[state.currentPlayerIdx % 4].hex;
      document.getElementById('btn-ymn-privacy-ready').textContent = `I'm ${getPlayerName(state.currentPlayerIdx)} — Reveal`;
      document.getElementById('ymn-privacy-curtain').classList.remove('hidden');
      renderYmnView();
      return;
    }

    state.ymnSessionLog.push({
      round: state.ymnRoundIdx + 1,
      trio,
      picks: [...state.ymnCurrentRoundPicks],
    });
    state.ymnCurrentRoundPicks = [];
    state.currentPlayerIdx = 0;
    state.ymnAssign = { yeah: null, meh: null, nah: null };

    if (state.ymnRoundIdx + 1 >= state.ymnTrios.length) {
      playFinishChime();
      showView('ymn-results');
      renderYmnResultsView();
    } else {
      playTone(540);
      state.ymnRoundIdx += 1;
      renderYmnView();
      prefetchUpcoming(state.ymnTrios, state.ymnRoundIdx + 1, 2);
    }
  }

  function renderYmnView() {
    const trio = state.ymnTrios[state.ymnRoundIdx];
    if (!trio) return;
    const a = state.ymnAssign;
    const rNum = state.ymnRoundIdx + 1;
    const total = state.ymnTrios.length;

    document.getElementById('ymn-counter').innerHTML = `Round <strong>${rNum}</strong> / ${total}`;
    document.getElementById('ymn-progress-fill').style.width = `${Math.round((rNum / total) * 100)}%`;

    const turnPill = document.getElementById('ymn-turn-pill');
    if (state.activePlayerCount > 1) {
      const c = PLAYER_COLORS[state.currentPlayerIdx % 4].hex;
      turnPill.classList.remove('hidden');
      turnPill.style.borderColor = `${c}55`;
      turnPill.innerHTML = `<span class="player-dot" style="background:${c};"></span><span style="color:${c};">${esc(getPlayerName(state.currentPlayerIdx))}</span>`;
    } else {
      turnPill.classList.add('hidden');
    }

    const instr = document.getElementById('ymn-instruction');
    if (a.yeah === null) instr.innerHTML = `Pick <strong style="color:var(--yeah);">Yeah</strong>`;
    else if (a.meh === null) instr.innerHTML = `Pick <strong style="color:var(--meh);">Meh</strong>`;
    else if (a.nah === null) instr.innerHTML = `Pick <strong style="color:var(--nah);">Nah</strong>`;
    else instr.innerHTML = `<strong style="color:var(--accent);">Ready</strong> — lock in or tap to swap`;

    const ready = a.yeah !== null && a.meh !== null && a.nah !== null;
    const submitBtn = document.getElementById('btn-ymn-submit');
    submitBtn.disabled = !ready;
    submitBtn.textContent =
      state.activePlayerCount > 1 && state.currentPlayerIdx < state.activePlayerCount - 1
        ? `Lock In ${getPlayerName(state.currentPlayerIdx)} →`
        : rNum === total
          ? 'Finish Session →'
          : 'Next Trio →';

    const grid = document.getElementById('ymn-grid');
    grid.innerHTML = trio
      .map((ch, idx) => {
        const [c1, c2] = ch.gradient || PALETTES[idx % PALETTES.length];
        const isPoke = ch.mediaType === 'pokemon';
        const role = a.yeah === idx ? 'yeah' : a.meh === idx ? 'meh' : a.nah === idx ? 'nah' : null;
        const imgHtml = buildArtImgHtml(ch, ch.name, false);
        const roleTag = role ? `<span class="ymn-role-tag ${role}">${role}</span>` : '';

        return `
          <div class="ymn-card ${role ? `role-${role}` : ''}" data-ymn-card="${idx}">
            <div data-art-id="${esc(ch.id)}" data-art-fit="${isPoke ? 'pokemon' : 'cover'}" class="card-art" style="background: radial-gradient(circle at 50% 35%, ${c1} 0%, ${c2} 85%);">
              <div class="card-art-fallback"><span class="card-art-emoji" style="font-size:48px;">${esc(ch.emoji || '✨')}</span></div>
              ${imgHtml}
            </div>
            <div class="card-scrim"></div>
            ${roleTag}
            <div class="ymn-card-body">
              <div>
                <div class="ymn-card-title">${esc(ch.name)}</div>
                ${ch.tag ? `<div class="ymn-card-sub">${esc(ch.tag)}</div>` : ''}
              </div>
              <div class="ymn-pills">
                <button type="button" data-ymn-idx="${idx}" data-ymn-role="yeah" class="ymn-pill ${role === 'yeah' ? 'active-yeah' : ''}">Yeah</button>
                <button type="button" data-ymn-idx="${idx}" data-ymn-role="meh" class="ymn-pill ${role === 'meh' ? 'active-meh' : ''}">Meh</button>
                <button type="button" data-ymn-idx="${idx}" data-ymn-role="nah" class="ymn-pill ${role === 'nah' ? 'active-nah' : ''}">Nah</button>
              </div>
            </div>
          </div>`;
      })
      .join('');

    grid.querySelectorAll('.ymn-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.ymn-pill')) return;
        assignYmnRole(Number(card.dataset.ymnCard), null);
      });
    });
    grid.querySelectorAll('.ymn-pill').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        assignYmnRole(Number(btn.dataset.ymnIdx), btn.dataset.ymnRole);
      });
    });

    trio.forEach((c) => hydrateArtworkForChoice(c));
  }

  function renderYmnResultsView() {
    const deck = state.activeDeck;
    const total = state.ymnSessionLog.length;
    document.getElementById('ymn-res-title').textContent = `${deck.title} · ${total} Rounds Rated`;
    document.getElementById('ymn-res-sub').textContent =
      state.activePlayerCount > 1
        ? `Combined verdicts from ${state.activePlayerCount} players across ${total} trios.`
        : `Every Yeah, Meh, and Nah from your ${total}-round session.`;

    const buckets = { yeah: [], meh: [], nah: [] };
    state.ymnSessionLog.forEach((entry) => {
      entry.picks.forEach((p) => {
        buckets.yeah.push({ item: p.yeah, who: p.playerName });
        buckets.meh.push({ item: p.meh, who: p.playerName });
        buckets.nah.push({ item: p.nah, who: p.playerName });
      });
    });

    const cols = [
      { key: 'yeah', label: 'Yeah', color: 'var(--yeah)' },
      { key: 'meh', label: 'Meh', color: 'var(--meh)' },
      { key: 'nah', label: 'Nah', color: 'var(--nah)' },
    ];

    document.getElementById('ymn-res-columns').innerHTML = cols
      .map(
        (col) => `
        <div class="config-box" style="gap:8px;">
          <div class="kicker" style="color:${col.color};">${col.label} (${buckets[col.key].length})</div>
          <div style="display:flex; flex-direction:column; gap:6px; max-height:360px; overflow-y:auto;">
            ${buckets[col.key]
              .map(
                ({ item, who }) => `
              <div class="winner-mini" style="padding:7px 9px;">
                ${buildThumbHtml(item, 'thumb-sm')}
                <div style="min-width:0; flex:1;">
                  <div style="font-size:12.5px; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(item.name)}</div>
                  ${state.activePlayerCount > 1 ? `<div style="font-size:10.5px; color:var(--text-subtle);">${esc(who)}</div>` : ''}
                </div>
              </div>`
              )
              .join('')}
          </div>
        </div>`
      )
      .join('');

    observeArtworkSlots(document.getElementById('view-ymn-results'));
  }

  // =========================================================================
  // 15. PICKY CHOOSER LINK CHALLENGE HUB (HOST SHARE & FRIEND LANDING)
  // =========================================================================
  function renderPickyHostShareScreen(ch) {
    const url = buildPickyChallengeUrl(ch);
    const deck = state.activeDeck;
    const canNativeShare = typeof navigator.share === 'function';

    document.getElementById('picky-link-content').innerHTML = `
      <span class="kicker kicker-accent">Picky Chooser · Link Ready</span>
      <h2 class="serif" style="margin:0; font-size:36px;">Send to Your Friends</h2>
      <p class="hero-result-copy" style="max-width:400px;">
        Your ${ch.count} picks in <strong>${esc(deck.title)}</strong> are locked inside this link.
        Send it to Player 2 (${ch.totalPlayers} players total) — your answers stay completely hidden until they finish!
      </p>
      <div class="share-link-box">
        <input id="picky-share-input" type="text" readonly class="input-field" value="${esc(url)}" style="font-family:monospace; font-size:12px;" />
        <button id="btn-copy-picky-link" type="button" class="btn btn-accent btn-sm">Copy</button>
      </div>
      <div class="action-bar" style="margin-top:6px;">
        ${canNativeShare ? `<button id="btn-native-share-picky" type="button" class="btn btn-primary">Share Link</button>` : ''}
        <button id="btn-view-my-picky" type="button" class="btn btn-secondary">View My Report</button>
        <button id="btn-picky-home" type="button" class="btn btn-secondary">New Game</button>
      </div>`;

    document.getElementById('btn-copy-picky-link').addEventListener('click', () => copyToClipboard(url, 'Challenge link copied!'));
    const nativeBtn = document.getElementById('btn-native-share-picky');
    if (nativeBtn) {
      nativeBtn.addEventListener('click', () => {
        navigator.share({ title: `PickOff — ${deck.title} Challenge`, text: `Take my ${ch.count}-round Picky Chooser challenge and compare our personalities!`, url }).catch(() => {});
      });
    }
    document.getElementById('btn-view-my-picky').addEventListener('click', () => {
      const pool = getFilteredPool(deck, state.activeSubFilter);
      state.mpReports = [{ playerName: ch.completedPlayers[0].name, report: analyzePersonality(deck, pool, state.mpHistories[0]), history: state.mpHistories[0] }];
      state.activePlayerCount = 1;
      state.viewingPlayerIdx = 0;
      showView('personality');
      renderPersonalityView();
    });
    document.getElementById('btn-picky-home').addEventListener('click', () => {
      state.activeLinkChallenge = null;
      startCurrentGame({ forceFresh: true });
    });
  }

  function openIncomingPickyChallenge(challenge) {
    const deck = BUILTIN_CATEGORIES.find((c) => c.id === challenge.catId) || BUILTIN_CATEGORIES[0];
    state.activeDeck = deck;
    state.activeSubFilter = challenge.sub || 'all';
    state.gameMode = 'picky';
    state.pickyPlayStyle = 'link';
    state.choiceCount = challenge.count;
    state.pickyPlayerCount = challenge.totalPlayers;
    state.activeLinkChallenge = challenge;

    // If all players have already completed, jump straight to full Squad Comparison!
    if (challenge.completedPlayers.length >= challenge.totalPlayers) {
      const pool = getFilteredPool(deck, state.activeSubFilter);
      reconstructLinkComparison(deck, pool, challenge);
      return;
    }

    const doneNames = challenge.completedPlayers.map((p) => p.name).join(', ');
    const nextNum = challenge.completedPlayers.length + 1;

    showView('picky-link');
    document.getElementById('picky-link-content').innerHTML = `
      <span class="kicker kicker-accent">Picky Chooser Challenge</span>
      <h2 class="serif" style="margin:0; font-size:36px;">${esc(challenge.completedPlayers[0]?.name || 'A friend')} challenged you</h2>
      <p class="hero-result-copy" style="max-width:420px;">
        <strong>${deck.emoji} ${esc(deck.title)}</strong> · ${challenge.count} blind rounds.<br/>
        Already locked in: <strong>${esc(doneNames)}</strong> (${challenge.completedPlayers.length} of ${challenge.totalPlayers}).
        Their choices stay hidden until you finish!
      </p>
      <div style="width:100%; max-width:300px;">
        <label for="incoming-player-name" class="kicker" style="display:block; text-align:left; margin-bottom:6px;">Your Name</label>
        <input id="incoming-player-name" type="text" maxlength="16" class="input-field" value="Player ${nextNum}" />
      </div>
      <div class="action-bar" style="margin-top:6px;">
        <button id="btn-accept-picky-challenge" type="button" class="btn btn-primary btn-lg">Start My Turn →</button>
        ${challenge.completedPlayers.length >= 2 ? `<button id="btn-view-current-compare" type="button" class="btn btn-secondary">View Results So Far</button>` : ''}
      </div>`;

    document.getElementById('btn-accept-picky-challenge').addEventListener('click', () => {
      const name = document.getElementById('incoming-player-name').value.trim() || `Player ${nextNum}`;
      challenge.activePlayerName = name;
      const pairs = challenge.pairIndices.map(([iA, iB]) => [deck.choices[iA] || deck.choices[0], deck.choices[iB] || deck.choices[1]]);
      startPickyChooser(deck, { explicitPairs: pairs, linkChallenge: challenge });
    });

    const viewSoFar = document.getElementById('btn-view-current-compare');
    if (viewSoFar) {
      viewSoFar.addEventListener('click', () => {
        const pool = getFilteredPool(deck, state.activeSubFilter);
        reconstructLinkComparison(deck, pool, challenge);
      });
    }
  }

  // =========================================================================
  // 16. RESULTS VIEWS (10-ROUND CHOICE, MAJORITY WINS & PERSONALITY / COMPARE)
  // =========================================================================
  function renderResultsView() {
    const deck = state.activeDeck;
    const champ = state.champion;
    if (!deck || !champ) return;

    const isMajority = state.gameMode === 'majority';
    const majCard = document.getElementById('majority-summary-card');
    const majLogCard = document.getElementById('majority-log-card');
    const tasteCard = document.getElementById('taste-card');

    if (isMajority) {
      tasteCard.classList.add('hidden');
      majCard.classList.remove('hidden');
      majLogCard.classList.remove('hidden');

      const totalDuels = state.majorityLog.length;
      const unanCount = state.majorityLog.filter((l) => l.unanimous).length;
      const splitCount = totalDuels - unanCount;

      // Calculate each player's alignment with winning majority
      const alignCounts = [0, 1, 2].map((idx) => {
        const hits = state.majorityLog.filter((l) => l.votes.find((v) => v.playerIdx === idx)?.side === l.majSide).length;
        return { idx, name: getPlayerName(idx), hits, pct: totalDuels ? Math.round((hits / totalDuels) * 100) : 0 };
      });
      const sortedAlign = [...alignCounts].sort((a, b) => b.hits - a.hits);
      const magnet = sortedAlign[0];
      const rebel = sortedAlign[sortedAlign.length - 1];

      majCard.innerHTML = `
        <div class="hero-result-top">
          <div>
            <div class="kicker kicker-accent">Majority Wins · 3 Players</div>
            <h2 class="hero-result-title serif">${esc(champ.name)} Takes the Crown</h2>
            <p class="hero-result-copy" style="margin-top:6px;">
              Across ${totalDuels} head-to-head votes, the squad agreed unanimously ${unanCount} times and split 2–1 in ${splitCount} battles.
            </p>
          </div>
          <div class="hero-emoji-box">👑</div>
        </div>
        <div class="metrics-grid">
          <div class="metric-box"><div class="metric-label">Unanimous (3–0)</div><div class="metric-num tabular">${unanCount}</div><div class="metric-cap">Full squad consensus</div></div>
          <div class="metric-box"><div class="metric-label">Split (2–1)</div><div class="metric-num tabular">${splitCount}</div><div class="metric-cap">Close majority calls</div></div>
          <div class="metric-box"><div class="metric-label">Majority Magnet</div><div class="metric-num" style="font-size:18px; line-height:1.3;">${esc(magnet.name)}</div><div class="metric-cap">${magnet.pct}% with majority</div></div>
          <div class="metric-box"><div class="metric-label">Lone Wolf</div><div class="metric-num" style="font-size:18px; line-height:1.3;">${esc(rebel.name)}</div><div class="metric-cap">${100 - rebel.pct}% minority votes</div></div>
        </div>`;

      document.getElementById('majority-log-list').innerHTML = state.majorityLog
        .map(
          (l) => `
          <div class="winner-mini" style="justify-content:space-between; flex-wrap:wrap;">
            <div style="display:flex; align-items:center; gap:10px; min-width:0;">
              <span class="tabular" style="font-size:11px; color:var(--text-subtle); width:24px;">#${l.round}</span>
              ${buildThumbHtml(l.winner, 'thumb-sm')}
              <div style="min-width:0;">
                <div style="font-size:13px; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(l.winner.name)}</div>
                <div style="font-size:11px; color:var(--text-subtle);">beat ${esc(l.loser.name)}</div>
              </div>
            </div>
            <span class="tag-pill" style="font-size:11px; ${l.unanimous ? 'color:var(--yeah); border-color:rgba(79,209,152,0.3);' : ''}">${l.majCount}–${l.minCount} ${l.unanimous ? 'Unanimous' : 'Majority'}</span>
          </div>`
        )
        .join('');
    } else {
      majCard.classList.add('hidden');
      majLogCard.classList.add('hidden');
      tasteCard.classList.remove('hidden');

      const m = state.lastTasteMetrics;
      if (m) {
        document.getElementById('taste-header-archetype').textContent = m.archetype.title;
        document.getElementById('post-archetype-title').textContent = m.archetype.title;
        document.getElementById('post-archetype-desc').textContent = m.archetype.desc;
        document.getElementById('metric-crowd-val').textContent = m.crowdSync;
        document.getElementById('metric-crowd-cap').textContent = m.captions.crowdCap;
        document.getElementById('metric-rare-val').textContent = m.rareTaste;
        document.getElementById('metric-rare-cap').textContent = m.captions.rareCap;
        document.getElementById('metric-hot-val').textContent = m.hotTakes;
        document.getElementById('metric-hot-cap').textContent = m.captions.hotCap;
        document.getElementById('metric-sig-val').textContent = m.signature;
        document.getElementById('metric-sig-cap').textContent = m.captions.sigCap;
        updateTasteAccordion();
        renderPersonaPanel();
      }
    }

    // Champion bar
    document.getElementById('champion-kicker').textContent = isMajority ? 'Squad Majority Champion' : 'Your Champion';
    document.getElementById('champion-thumb').innerHTML = buildThumbHtml(champ, 'thumb-lg');
    document.getElementById('champion-name').textContent = champ.name;
    document.getElementById('champion-sub').textContent = champ.tag || deck.title;
    const wins = state.duelHistory.filter((d) => d.winner.id === champ.id).length;
    document.getElementById('champion-streak-pill').textContent = `Won ${wins} ${wins === 1 ? 'round' : 'rounds'}`;
    hydrateArtworkForChoice(champ);

    const pool = getFilteredPool(deck, state.activeSubFilter);
    document.getElementById('btn-lb-all').textContent = `All-Time (${pool.length})`;
    renderResultsLeaderboard();
  }

  function updateTasteAccordion() {
    document.getElementById('taste-accordion').classList.toggle('open', state.tasteExpanded);
    document.getElementById('taste-chevron').style.transform = state.tasteExpanded ? 'rotate(180deg)' : 'rotate(0deg)';
    document.getElementById('btn-toggle-taste').setAttribute('aria-expanded', String(state.tasteExpanded));

    const isPost = state.tasteTab === 'post';
    document.getElementById('tab-this-post').classList.toggle('active', isPost);
    document.getElementById('tab-your-persona').classList.toggle('active', !isPost);
    document.getElementById('panel-this-post').classList.toggle('hidden', !isPost);
    document.getElementById('panel-your-persona').classList.toggle('hidden', isPost);
  }

  function renderPersonaPanel() {
    const hist = userRoundHistory;
    if (!hist.length) return;
    const avg = (k) => Math.round(hist.reduce((s, r) => s + (r[k] || 0), 0) / hist.length);
    const crowd = avg('crowdSync');
    const rare = avg('rareTaste');
    const hot = avg('hotTakes');
    const sig = avg('signature');
    const arch = classifyArchetype(crowd, rare, hot, sig);
    const caps = getMetricCaptions(crowd, rare, hot, sig);

    document.getElementById('persona-archetype-title').textContent = arch.title;
    document.getElementById('persona-archetype-desc').textContent = arch.desc;
    document.getElementById('persona-rounds-badge').textContent = `${hist.length} ${hist.length === 1 ? 'session' : 'sessions'}`;
    document.getElementById('persona-crowd-val').textContent = crowd;
    document.getElementById('persona-crowd-cap').textContent = caps.crowdCap;
    document.getElementById('persona-rare-val').textContent = rare;
    document.getElementById('persona-rare-cap').textContent = caps.rareCap;
    document.getElementById('persona-hot-val').textContent = hot;
    document.getElementById('persona-hot-cap').textContent = caps.hotCap;
    document.getElementById('persona-sig-val').textContent = sig;
    document.getElementById('persona-sig-cap').textContent = caps.sigCap;
    document.getElementById('persona-recent-list').innerHTML = hist
      .slice(0, 8)
      .map((r) => `<span class="tag-pill">${esc(r.championEmoji || '🏆')} ${esc(r.championName)}</span>`)
      .join('');
  }

  function renderResultsLeaderboard() {
    const deck = state.activeDeck;
    if (!deck) return;
    const pool = getFilteredPool(deck, state.activeSubFilter);
    const isRound = state.lbMode === 'round' || pool.length <= state.roundChoices.length;
    document.getElementById('btn-lb-round').classList.toggle('active', isRound);
    document.getElementById('btn-lb-all').classList.toggle('active', !isRound);

    const rows = computeLeaderboard(deck, isRound ? state.roundChoices : pool, 'liveScore').slice(0, 20);
    document.getElementById('leaderboard-list').innerHTML = rows
      .map((item) => {
        const rankCls = item.rank === 1 ? 'r1' : item.rank === 2 ? 'r2' : item.rank === 3 ? 'r3' : '';
        const isChamp = state.champion && item.id === state.champion.id;
        return `
          <div class="lb-row" style="${isChamp ? 'border-color:var(--accent-border);' : ''}">
            <div class="lb-row-fill" style="width:${item.barWidthPct}%;"></div>
            <div class="lb-row-inner">
              <div style="display:flex; align-items:center; gap:10px; min-width:0;">
                <span class="lb-rank tabular ${rankCls}">#${item.rank}</span>
                ${buildThumbHtml(item, 'thumb-sm')}
                <div style="min-width:0;">
                  <div style="font-size:13.5px; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(item.name)} ${isChamp ? '👑' : ''}</div>
                  <div style="font-size:11px; color:var(--text-subtle);">${item.winRate}% win · ${item.crowns} crowns</div>
                </div>
              </div>
              <div style="text-align:right; flex-shrink:0;">
                <div class="tabular" style="font-size:14px; font-weight:700;">${item.liveScore.toFixed(1)}</div>
              </div>
            </div>
          </div>`;
      })
      .join('');
    observeArtworkSlots(document.getElementById('view-results'));
  }

  // --- PERSONALITY & MULTIPLAYER COMPARISON RENDERER ---
  function renderPersonalityView() {
    const reports = state.mpReports;
    if (!reports || reports.length === 0) return;

    const isMulti = reports.length > 1;
    const linkBanner = document.getElementById('pers-link-banner');
    const compareBox = document.getElementById('mp-personality-compare');

    // Async Picky Chooser link-forward / share-back banner
    if (state.gameMode === 'picky' && state.activeLinkChallenge) {
      const ch = state.activeLinkChallenge;
      const url = buildPickyChallengeUrl(ch);
      const remaining = ch.totalPlayers - ch.completedPlayers.length;
      linkBanner.classList.remove('hidden');
      linkBanner.innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
          <div>
            <div class="kicker kicker-accent">${remaining > 0 ? `Pass Link to Player ${ch.completedPlayers.length + 1}` : 'All Players Finished'}</div>
            <div style="font-size:13px; color:var(--text-muted); margin-top:3px;">
              ${remaining > 0
                ? `${ch.completedPlayers.length} of ${ch.totalPlayers} completed. Send this updated link so the next player joins the comparison.`
                : `Send this results link back so everyone can view the complete ${ch.totalPlayers}-player comparison!`}
            </div>
          </div>
          <button id="btn-copy-updated-picky" type="button" class="btn btn-accent btn-sm">Copy ${remaining > 0 ? 'Next Player Link' : 'Results Link'}</button>
        </div>`;
      document.getElementById('btn-copy-updated-picky').addEventListener('click', () => copyToClipboard(url, 'Link copied!'));
    } else {
      linkBanner.classList.add('hidden');
    }

    if (isMulti) {
      compareBox.classList.remove('hidden');
      document.getElementById('mp-compare-pill').textContent = `${reports.length} Players · ${state.pairs.length} Rounds`;

      // 1. Player Archetype Cards
      document.getElementById('mp-pers-cards').innerHTML = reports
        .map((entry, idx) => {
          const c = PLAYER_COLORS[idx % 4].hex;
          const selected = idx === state.viewingPlayerIdx;
          const r = entry.report;
          return `
            <button type="button" data-pers-idx="${idx}" class="player-summary-card ${selected ? 'selected' : ''}" style="${selected ? `border-color:${c};` : ''}">
              <div style="display:flex; align-items:center; justify-content:space-between; width:100%;">
                <span style="display:inline-flex; align-items:center; gap:7px; font-size:12px; font-weight:700; color:${c};">
                  <span class="player-dot" style="background:${c};"></span>${esc(entry.playerName)}
                </span>
                <span style="font-size:20px;">${r.emoji}</span>
              </div>
              <div style="font-size:16px; font-weight:700; color:var(--text);">${esc(r.title)}</div>
              <div style="font-size:11.5px; color:var(--text-muted);">Sync ${r.crowdSync}% · Bold ${r.boldness}% · Rare ${r.rareTaste}%</div>
            </button>`;
        })
        .join('');

      // 2. Pairwise Compatibility
      const compatChips = [];
      for (let i = 0; i < reports.length; i++) {
        for (let j = i + 1; j < reports.length; j++) {
          const ag = computePairwiseAgreement(reports[i].history, reports[j].history);
          const tone = ag.pct >= 70 ? 'high' : ag.pct >= 45 ? 'mid' : 'low';
          compatChips.push(`<span class="compat-chip ${tone}">${esc(reports[i].playerName)} &amp; ${esc(reports[j].playerName)}: ${ag.pct}% (${ag.same}/${ag.total})</span>`);
        }
      }
      document.getElementById('mp-pers-compat-list').innerHTML = compatChips.join('');

      // 3. Trait-by-Trait Visual Comparison Bars across all players
      const traitDefs = [
        { key: 'crowdSync', label: 'Crowd Sync' },
        { key: 'boldness', label: 'Boldness' },
        { key: 'rareTaste', label: 'Rare Taste' },
        { key: 'focusRatio', label: 'Vibe Focus' },
      ];
      document.getElementById('mp-pers-trait-compare').innerHTML = traitDefs
        .map(
          (td) => `
          <div class="compare-trait-row">
            <div class="kicker" style="font-size:9.5px; margin-bottom:2px;">${td.label}</div>
            ${reports
              .map((entry, idx) => {
                const c = PLAYER_COLORS[idx % 4].hex;
                const val = entry.report[td.key];
                return `
                  <div class="compare-bar-line">
                    <span style="color:${c}; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(entry.playerName)}</span>
                    <div class="compare-bar-track"><div class="compare-bar-fill" style="width:${val}%; background:${c};"></div></div>
                    <span class="tabular" style="text-align:right; color:var(--text-muted);">${val}</span>
                  </div>`;
              })
              .join('')}
          </div>`
        )
        .join('');

      // 4. Unanimous Picks vs Biggest Clashes
      const unanimousPicks = [];
      const clashRounds = [];
      for (let r = 0; r < state.pairs.length; r++) {
        const pickedIds = new Set(reports.map((e) => e.history[r]?.winner?.id).filter(Boolean));
        if (pickedIds.size === 1) {
          unanimousPicks.push(reports[0].history[r].winner);
        } else if (pickedIds.size > 1) {
          clashRounds.push(state.pairs[r]);
        }
      }
      document.getElementById('mp-pers-consensus-wrap').innerHTML = `
        <div class="compare-trait-row">
          <div class="kicker" style="color:var(--yeah);">Unanimous Picks (${unanimousPicks.length})</div>
          <div class="pill-list" style="margin-top:4px;">
            ${unanimousPicks.length > 0
              ? unanimousPicks.slice(0, 6).map((c) => `<span class="tag-pill" style="font-size:11.5px;">${esc(c.name)}</span>`).join('')
              : `<span style="font-size:12px; color:var(--text-subtle);">No unanimous picks — pure debate!</span>`}
          </div>
        </div>
        <div class="compare-trait-row">
          <div class="kicker" style="color:var(--nah);">Divided Debates (${clashRounds.length})</div>
          <div class="pill-list" style="margin-top:4px;">
            ${clashRounds.length > 0
              ? clashRounds.slice(0, 4).map(([a, b]) => `<span class="tag-pill" style="font-size:11.5px;">${esc(a.name)} vs ${esc(b.name)}</span>`).join('')
              : `<span style="font-size:12px; color:var(--text-subtle);">Zero disagreements — mind meld!</span>`}
          </div>
        </div>`;

      // 5. Player Inspector Tabs
      document.getElementById('mp-pers-tabs').innerHTML = reports
        .map((entry, idx) => `<button type="button" data-pers-idx="${idx}" class="seg-btn ${idx === state.viewingPlayerIdx ? 'active' : ''}">${esc(entry.playerName)}</button>`)
        .join('');

      compareBox.querySelectorAll('[data-pers-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.viewingPlayerIdx = Number(btn.dataset.persIdx);
          playTone(480);
          renderPersonalityView();
        });
      });
    } else {
      compareBox.classList.add('hidden');
    }

    // Active Individual Report
    const active = reports[state.viewingPlayerIdx] || reports[0];
    const rep = active.report;

    document.getElementById('pers-kicker').textContent =
      state.gameMode === 'personality40'
        ? `40-Round Personality · ${state.activeDeck.title}`
        : `Picky Chooser · ${rep.roundCount} Rounds · ${state.activeDeck.title}`;
    document.getElementById('pers-title').textContent = isMulti ? `${active.playerName} — ${rep.title}` : rep.title;
    document.getElementById('pers-subtitle').textContent = rep.subtitle;
    document.getElementById('pers-emoji').textContent = rep.emoji;
    document.getElementById('pers-narrative').textContent = rep.narrative;

    const traits = [
      { label: 'Crowd Sync', val: rep.crowdSync, desc: rep.crowdSync >= 65 ? 'Aligned with consensus' : 'Independent thinker' },
      { label: 'Boldness & Upsets', val: rep.boldness, desc: rep.boldness >= 50 ? 'Loves giant-killers' : 'Steady & measured' },
      { label: 'Rare Taste', val: rep.rareTaste, desc: rep.rareTaste >= 55 ? 'Deep-cut appreciator' : 'Icon heavyweight fan' },
      { label: 'Vibe Focus', val: rep.focusRatio, desc: rep.focusRatio >= 55 ? 'Distinct signature lane' : 'Eclectic & wide-ranging' },
    ];
    document.getElementById('pers-traits-grid').innerHTML = traits
      .map(
        (t) => `
        <div class="trait-card">
          <div class="trait-head"><span>${t.label}</span><span class="tabular">${t.val}/100</span></div>
          <div class="trait-bar"><div class="trait-fill" style="width:${Math.max(6, t.val)}%;"></div></div>
          <div class="trait-desc">${t.desc}</div>
        </div>`
      )
      .join('');

    document.getElementById('pers-themes-list').innerHTML = rep.topThemes.length
      ? rep.topThemes.map(([tok, cnt]) => `<span class="tag-pill">${esc(tok)} <span>×${cnt}</span></span>`).join('')
      : `<span style="font-size:12.5px; color:var(--text-subtle);">Eclectic mix across themes</span>`;

    const uBox = document.getElementById('pers-upset-box');
    if (rep.biggestUpset) {
      uBox.innerHTML = `
        <div style="display:flex; align-items:center; gap:10px;">
          ${buildThumbHtml(rep.biggestUpset.winner, 'thumb-md')}
          <div style="min-width:0;">
            <div style="font-size:14px; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(rep.biggestUpset.winner.name)}</div>
            <div style="font-size:11.5px; color:var(--text-muted);">beat ${esc(rep.biggestUpset.loser.name)}</div>
          </div>
        </div>`;
      hydrateArtworkForChoice(rep.biggestUpset.winner);
    } else {
      uBox.innerHTML = `<div style="font-size:12.5px; color:var(--text-subtle);">Zero upsets — pure favorite sweep.</div>`;
    }

    const fBox = document.getElementById('pers-fav-box');
    if (rep.topRatedWin) {
      fBox.innerHTML = `
        <div style="display:flex; align-items:center; gap:10px;">
          ${buildThumbHtml(rep.topRatedWin, 'thumb-md')}
          <div style="min-width:0;">
            <div style="font-size:14px; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(rep.topRatedWin.name)}</div>
            <div style="font-size:11.5px; color:var(--text-muted);">${esc(rep.topRatedWin.tag || state.activeDeck.title)}</div>
          </div>
        </div>`;
      hydrateArtworkForChoice(rep.topRatedWin);
    }

    const visibleWinners = state.winnersExpanded ? rep.winners : rep.winners.slice(0, 10);
    document.getElementById('pers-winners-heading').textContent = `Winning Choices (${rep.winners.length})`;
    const toggleBtn = document.getElementById('btn-toggle-winners');
    toggleBtn.classList.toggle('hidden', rep.winners.length <= 10);
    toggleBtn.textContent = state.winnersExpanded ? 'Show Less' : `Show All ${rep.winners.length}`;

    document.getElementById('pers-winners-grid').innerHTML = visibleWinners
      .map(
        (w, i) => `
        <div class="winner-mini">
          <span class="tabular" style="font-size:11px; color:var(--text-subtle); width:22px;">#${i + 1}</span>
          ${buildThumbHtml(w, 'thumb-sm')}
          <div style="min-width:0;">
            <div style="font-size:13px; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(w.name)}</div>
            <div style="font-size:11px; color:var(--text-subtle); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(w.tag || '')}</div>
          </div>
        </div>`
      )
      .join('');
    observeArtworkSlots(document.getElementById('view-personality'));
  }

  // =========================================================================
  // 17. LIVE STANDINGS VIEW & RESET LIVE STANDINGS BUTTON
  // =========================================================================
  function renderLiveStandings() {
    const deck = state.activeDeck || BUILTIN_CATEGORIES[0];
    const pool = getFilteredPool(deck, state.activeSubFilter, 'all');
    const q = (state.standingsSearch || '').trim().toLowerCase();
    const fullBoard = computeLeaderboard(deck, pool, state.standingsSort);
    const filtered = q ? fullBoard.filter((i) => i.name.toLowerCase().includes(q) || (i.tag && i.tag.toLowerCase().includes(q))) : fullBoard;
    const visible = filtered.slice(0, state.standingsLimit);

    document.getElementById('standings-title').textContent = `${deck.emoji || '🏆'} ${deck.title}`;
    document.getElementById('standings-votes-meta').textContent = `${formatCount(getDeckTotalVotes(deck))} total votes`;
    document.getElementById('standings-search').placeholder = `Search ${pool.length} ${deck.title.toLowerCase()}...`;
    document.getElementById('btn-standings-clear').classList.toggle('hidden', !q);

    // Category chips inside Standings
    const catBar = document.getElementById('standings-cat-bar');
    catBar.innerHTML = BUILTIN_CATEGORIES.map(
      (cat) => `
      <button type="button" data-st-cat="${esc(cat.id)}" class="chip ${cat.id === deck.id ? 'active' : ''}">
        <span>${cat.emoji}</span>
        <span>${esc(cat.title)}</span>
        <span class="chip-count">${cat.choices.length}</span>
      </button>`
    ).join('');
    catBar.querySelectorAll('[data-st-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = BUILTIN_CATEGORIES.find((c) => c.id === btn.dataset.stCat);
        if (!target) return;
        state.activeDeck = target;
        state.activeSubFilter = 'all';
        state.standingsSearch = '';
        state.standingsLimit = 50;
        disarmResetStandings();
        document.getElementById('standings-search').value = '';
        updateTopbarContext();
        renderLiveStandings();
      });
    });

    // Subfilter chips inside Standings
    const subBar = document.getElementById('standings-sub-bar');
    if (deck.subFilters && deck.subFilters.length > 0 && !deck.isCustom) {
      subBar.classList.remove('hidden');
      subBar.innerHTML = deck.subFilters
        .map((sf) => {
          const cnt = getFilteredPool(deck, sf.id, 'all').length;
          return `<button type="button" data-st-sub="${esc(sf.id)}" class="chip ${state.activeSubFilter === sf.id ? 'active' : ''}" style="padding:5px 11px; font-size:11.5px;">${esc(sf.label.replace(/\s*\(\d+\)$/, ''))} <span class="chip-count">${cnt}</span></button>`;
        })
        .join('');
      subBar.querySelectorAll('[data-st-sub]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.activeSubFilter = btn.dataset.stSub;
          state.standingsLimit = 50;
          updateTopbarContext();
          renderLiveStandings();
        });
      });
    } else {
      subBar.classList.add('hidden');
    }

    document.querySelectorAll('.standings-sort-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.sortBy === state.standingsSort);
    });

    const top = fullBoard[0];
    const leaderCard = document.getElementById('standings-leader-card');
    if (top && top.liveScore > 0) {
      leaderCard.classList.remove('hidden');
      leaderCard.innerHTML = `
        <div style="display:flex; align-items:center; gap:14px; min-width:0;">
          ${buildThumbHtml(top, 'thumb-lg')}
          <div style="min-width:0;">
            <div class="kicker kicker-accent">#1 Live Leader</div>
            <div style="font-size:19px; font-weight:700; margin-top:2px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(top.name)}</div>
            <div style="font-size:12px; color:var(--text-muted); margin-top:2px;">${top.winRate}% win · ${top.crowns} crowns · ${top.livePoints} pts</div>
          </div>
        </div>
        <div style="text-align:right; flex-shrink:0;">
          <div class="tabular" style="font-size:24px; font-weight:700; color:var(--accent); line-height:1;">${top.liveScore.toFixed(1)}</div>
          <div class="kicker" style="margin-top:4px; font-size:9.5px;">Score</div>
        </div>`;
      hydrateArtworkForChoice(top);
    } else {
      leaderCard.classList.add('hidden');
    }

    document.getElementById('standings-count-label').textContent = `Showing ${visible.length} of ${filtered.length}`;
    document.getElementById('standings-list').innerHTML =
      visible.length === 0
        ? `<div class="surface" style="padding:32px; text-align:center; color:var(--text-muted); font-size:13px;">No matches found.</div>`
        : visible
            .map((item) => {
              const rankCls = item.rank === 1 ? 'r1' : item.rank === 2 ? 'r2' : item.rank === 3 ? 'r3' : '';
              return `
                <div class="lb-row">
                  <div class="lb-row-fill" style="width:${item.barWidthPct}%;"></div>
                  <div class="lb-row-inner">
                    <div style="display:flex; align-items:center; gap:10px; min-width:0;">
                      <span class="lb-rank tabular ${rankCls}">#${item.rank}</span>
                      ${buildThumbHtml(item, 'thumb-md')}
                      <div style="min-width:0;">
                        <div style="font-size:14px; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(item.name)}</div>
                        <div style="font-size:11.5px; color:var(--text-subtle); margin-top:2px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(item.tag || '')}${item.tag ? ' · ' : ''}${item.winRate}% win · ${item.crowns} crowns · ${item.livePoints} pts</div>
                      </div>
                    </div>
                    <div style="text-align:right; flex-shrink:0;">
                      <div class="tabular" style="font-size:15px; font-weight:700;">${item.liveScore.toFixed(1)}</div>
                    </div>
                  </div>
                </div>`;
            })
            .join('');

    observeArtworkSlots(document.getElementById('view-standings'));

    const rem = filtered.length - visible.length;
    document.getElementById('standings-more-wrap').classList.toggle('hidden', rem <= 0);
    if (rem > 0) {
      document.getElementById('btn-standings-more').textContent = `Load ${Math.min(50, rem)} More`;
      document.getElementById('btn-standings-all').textContent = `Show All (${filtered.length})`;
    }
  }

  function disarmResetStandings() {
    state.resetStandingsArmed = false;
    if (state.resetStandingsTimer) clearTimeout(state.resetStandingsTimer);
    const btn = document.getElementById('btn-reset-standings');
    if (btn) {
      btn.textContent = 'Reset Live Standings';
      btn.classList.remove('armed');
    }
  }

  // =========================================================================
  // 18. GAME SETUP SHEET (MINIMALIST DRAWER FOR CATEGORIES, MODES & OPTIONS)
  // =========================================================================
  function openSetupModal() {
    const deck = state.activeDeck?.isCustom ? BUILTIN_CATEGORIES[0] : (state.activeDeck || BUILTIN_CATEGORIES[0]);
    state.draft = {
      catId: deck.id,
      subFilter: state.activeSubFilter || 'all',
      poolScope: state.poolScope || 'all',
      gameMode: state.gameMode,
      multiChoiceCount: state.multiChoiceCount,
      choiceCount: state.choiceCount,
      repeatPrevious: state.repeatPrevious,
      pickyPlayStyle: state.pickyPlayStyle,
      pickyPlayerCount: state.pickyPlayerCount,
      pickySecretHandoff: state.pickySecretHandoff,
      ymnPlayerCount: state.ymnPlayerCount,
      bracketSize: state.bracketSize,
      bracketPlayerCount: state.bracketPlayerCount,
      blindSize: state.blindSize,
      quadRounds: state.quadRounds,
      quadPlayerCount: state.quadPlayerCount,
      vetoPoolSize: state.vetoPoolSize,
      vetoPlayerCount: state.vetoPlayerCount,
      blitzRounds: state.blitzRounds,
      friendRounds: state.friendRounds,
      friendPlayerCount: state.friendPlayerCount,
      friendHotSeatIdx: state.friendHotSeatIdx,
      tierCount: state.tierCount,
      tierViewMode: state.tierViewMode,
      tierExtras: { ...state.tierExtras },
      tierPreset: state.tierPreset,
      tierCustomLabels: { ...state.tierCustomLabels },
    };
    renderSetupModal();
    document.getElementById('modal-setup').classList.remove('hidden');
  }

  function closeSetupModal() {
    document.getElementById('modal-setup').classList.add('hidden');
  }

  function renderSetupModal() {
    const d = state.draft;
    const cat = BUILTIN_CATEGORIES.find((c) => c.id === d.catId) || BUILTIN_CATEGORIES[0];

    // 1. Categories (exact order)
    const catGrid = document.getElementById('setup-cat-grid');
    catGrid.innerHTML = BUILTIN_CATEGORIES.map(
      (c) => `
      <button type="button" data-draft-cat="${esc(c.id)}" class="chip ${c.id === d.catId ? 'active' : ''}">
        <span>${c.emoji}</span>
        <span>${esc(c.title)}</span>
        <span class="chip-count">${c.choices.length}</span>
      </button>`
    ).join('');
    catGrid.querySelectorAll('[data-draft-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        d.catId = btn.dataset.draftCat;
        d.subFilter = 'all';
        playTone(460);
        renderSetupModal();
      });
    });

    // 2. Subfilters
    const subWrap = document.getElementById('setup-sub-wrap');
    const subGrid = document.getElementById('setup-sub-grid');
    if (cat.subFilters && cat.subFilters.length > 0) {
      subWrap.classList.remove('hidden');
      subGrid.innerHTML = cat.subFilters
        .map((sf) => {
          const cnt = getFilteredPool(cat, sf.id, 'all').length;
          return `<button type="button" data-draft-sub="${esc(sf.id)}" class="chip ${d.subFilter === sf.id ? 'active' : ''}" style="padding:5px 11px; font-size:11.5px;">${esc(sf.label.replace(/\s*\(\d+\)$/, ''))} <span class="chip-count">${cnt}</span></button>`;
        })
        .join('');
      subGrid.querySelectorAll('[data-draft-sub]').forEach((btn) => {
        btn.addEventListener('click', () => {
          d.subFilter = btn.dataset.draftSub;
          playTone(480);
          renderSetupModal();
        });
      });
    } else {
      subWrap.classList.add('hidden');
    }

    // 2B. All vs Only Popular Pool Selection
    const scopeSeg = document.getElementById('setup-scope-seg');
    const scopeHint = document.getElementById('setup-scope-hint');
    if (scopeSeg) {
      scopeSeg.innerHTML = `
        <button type="button" data-draft-scope="all" class="seg-btn ${d.poolScope === 'all' ? 'active' : ''}">All</button>
        <button type="button" data-draft-scope="popular" class="seg-btn ${d.poolScope === 'popular' ? 'active' : ''}">Only Popular</button>`;
      scopeSeg.querySelectorAll('[data-draft-scope]').forEach((btn) => {
        btn.addEventListener('click', () => {
          d.poolScope = btn.dataset.draftScope;
          playTone(480);
          renderSetupModal();
        });
      });
    }
    if (scopeHint) {
      scopeHint.textContent = getPopularScopeDescription(cat, d.subFilter, d.poolScope);
    }

    // 3. All 12 Game Modes
    const modeGrid = document.getElementById('setup-mode-grid');
    modeGrid.innerHTML = GAME_MODES.map(
      (m) => `
      <button type="button" data-draft-mode="${m.id}" class="mode-option ${d.gameMode === m.id ? 'active' : ''}">
        <div class="mode-option-title"><span>${esc(m.label)}</span></div>
        <div class="mode-option-desc">${esc(m.desc)}</div>
      </button>`
    ).join('');
    modeGrid.querySelectorAll('[data-draft-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        d.gameMode = btn.dataset.draftMode;
        playTone(500);
        renderSetupModal();
      });
    });

    // 4. Contextual Options Box
    const cfgBox = document.getElementById('setup-config-box');
    const needsConfig = d.gameMode !== 'personality40';
    if (!needsConfig) {
      cfgBox.classList.add('hidden');
      cfgBox.innerHTML = '';
    } else {
      cfgBox.classList.remove('hidden');
      const parts = [];

      // Count selector per mode
      let countLabel = 'Number of Choices';
      let countHint = 'Head-to-head rounds';
      let countOptions = [10, 20, 30, 40];
      let activeCount = d.choiceCount;

      if (d.gameMode === 'multi') {
        countOptions = [10, 20, 30, 40, 50];
        activeCount = d.multiChoiceCount;
        countHint = 'Choices in your solo bracket';
      } else if (d.gameMode === 'ymn') {
        countHint = 'Trios per session';
      } else if (d.gameMode === 'majority') {
        countHint = 'Contenders in 3P knockout';
      } else if (d.gameMode === 'bracket') {
        countLabel = 'Bracket Size';
        countHint = 'Single-elimination tournament contenders';
        countOptions = [8, 16, 32];
        activeCount = d.bracketSize;
      } else if (d.gameMode === 'blind') {
        countLabel = 'Rank Slots';
        countHint = 'Lock each mystery poster into #1–#5 or #1–#10';
        countOptions = [5, 10];
        activeCount = d.blindSize;
      } else if (d.gameMode === 'quad') {
        countLabel = 'Showdown Rounds';
        countHint = '4 posters per round — keep 1, cut 3';
        countOptions = [5, 10, 15, 20];
        activeCount = d.quadRounds;
      } else if (d.gameMode === 'veto') {
        countLabel = 'Starting Pool';
        countHint = 'Veto posters until 1 unanimous pick survives';
        countOptions = [8, 12, 16];
        activeCount = d.vetoPoolSize;
      } else if (d.gameMode === 'blitz') {
        countLabel = 'Blitz Rounds';
        countHint = '3 seconds per pick — pure gut instinct';
        countOptions = [10, 20, 30];
        activeCount = d.blitzRounds;
      } else if (d.gameMode === 'friend') {
        countLabel = 'Prediction Rounds';
        countHint = 'Friends guess the Hot Seat player\'s favorite';
        countOptions = [5, 10, 15];
        activeCount = d.friendRounds;
      } else if (d.gameMode === 'tier') {
        countLabel = 'Choices to Rank';
        countHint = 'How many posters to rank on your Tier Board';
        countOptions = [10, 20, 30, 40, 50];
        activeCount = d.tierCount;
      }

      parts.push(`
        <div class="config-row">
          <div>
            <div class="config-label">${countLabel}</div>
            <div class="config-hint">${countHint}</div>
          </div>
          <div class="segmented">
            ${countOptions.map((n) => `<button type="button" data-draft-count="${n}" class="seg-btn ${activeCount === n ? 'active' : ''}">${n}</button>`).join('')}
          </div>
        </div>`);

      // Tier List specific options (View Style, Extra Tiers SSS/SS/E/F, Tier Names Preset & Custom Labels)
      if (d.gameMode === 'tier') {
        const activeTiers = getActiveTierDefs(d.tierExtras, d.tierPreset, d.tierCustomLabels);
        parts.push(`
          <div class="divider-line"></div>
          <div class="config-row">
            <div>
              <div class="config-label">View Style</div>
              <div class="config-hint">Switchable live mid-game too</div>
            </div>
            <div class="segmented">
              <button type="button" data-draft-tview="single" class="seg-btn ${d.tierViewMode === 'single' ? 'active' : ''}">One by One</button>
              <button type="button" data-draft-tview="all" class="seg-btn ${d.tierViewMode === 'all' ? 'active' : ''}">View All</button>
            </div>
          </div>
          <div class="config-row">
            <div>
              <div class="config-label">Extra Tiers</div>
              <div class="config-hint">S, A, B, C, D included · Toggle extra tiers</div>
            </div>
            <div class="tier-extra-chips">
              ${['SSS', 'SS', 'E', 'F']
                .map((code) => {
                  const on = Boolean(d.tierExtras?.[code]);
                  const col = TIER_COLORS[code];
                  return `<button type="button" data-draft-textra="${code}" class="chip ${on ? 'active' : ''}" style="padding:5px 11px; font-size:11.5px; ${on ? `background:${col}; border-color:${col}; color:#090a0d;` : ''}">${on ? '✓ ' : '+ '}${code}</button>`;
                })
                .join('')}
            </div>
          </div>
          <div class="config-row">
            <div>
              <div class="config-label">Tier Names</div>
              <div class="config-hint">Pick a label style or write your own</div>
            </div>
            <div class="segmented">
              <button type="button" data-draft-tpreset="classic" class="seg-btn ${d.tierPreset === 'classic' ? 'active' : ''}">S · A · B</button>
              <button type="button" data-draft-tpreset="vibe" class="seg-btn ${d.tierPreset === 'vibe' ? 'active' : ''}">Best · Mid · Bad</button>
              <button type="button" data-draft-tpreset="cinema" class="seg-btn ${d.tierPreset === 'cinema' ? 'active' : ''}">Peak · Skip</button>
              <button type="button" data-draft-tpreset="custom" class="seg-btn ${d.tierPreset === 'custom' ? 'active' : ''}">Custom</button>
            </div>
          </div>
          <div class="tier-custom-names-grid">
            ${activeTiers
              .map(
                (t) => `
                <div class="tier-custom-name-pill" style="border-color:${t.color}55;">
                  <span class="player-dot" style="background:${t.color};"></span>
                  <input type="text" maxlength="14" data-draft-tlabel="${esc(t.code)}" value="${esc(t.label)}" aria-label="Label for tier ${esc(t.code)}" />
                </div>`
              )
              .join('')}
          </div>`);
      }

      // Repeat previous choices toggle
      parts.push(`
        <div class="divider-line"></div>
        <div class="config-row">
          <div>
            <div class="config-label">Repeat Previous Choices</div>
            <div class="config-hint">Allow previously played items or replay the last set</div>
          </div>
          <button type="button" id="btn-draft-repeat" class="toggle-switch ${d.repeatPrevious ? 'on' : ''}" aria-label="Repeat previous choices"></button>
        </div>`);

      // Picky Chooser: Solo / Quick-Tap / Send Link + 2-4 Players + Optional Secret Handoff
      if (d.gameMode === 'picky') {
        parts.push(`
          <div class="divider-line"></div>
          <div class="config-row">
            <div>
              <div class="config-label">Play Style</div>
              <div class="config-hint">Tap a poster and choose a player name — zero handoff friction</div>
            </div>
            <div class="segmented">
              <button type="button" data-draft-pstyle="solo" class="seg-btn ${d.pickyPlayStyle === 'solo' ? 'active' : ''}">1 Player</button>
              <button type="button" data-draft-pstyle="pass" class="seg-btn ${d.pickyPlayStyle === 'pass' ? 'active' : ''}">Pass &amp; Play</button>
              <button type="button" data-draft-pstyle="link" class="seg-btn ${d.pickyPlayStyle === 'link' ? 'active' : ''}">Send Link</button>
            </div>
          </div>`);

        if (d.pickyPlayStyle !== 'solo') {
          parts.push(`
            <div class="config-row">
              <div class="config-label">Players</div>
              <div class="segmented">
                ${[2, 3, 4].map((p) => `<button type="button" data-draft-pcount="${p}" class="seg-btn ${d.pickyPlayerCount === p ? 'active' : ''}">${p} Players</button>`).join('')}
              </div>
            </div>`);
        }

        if (d.pickyPlayStyle === 'pass') {
          parts.push(`
            <div class="config-row">
              <div>
                <div class="config-label">Secret Handoff Curtain</div>
                <div class="config-hint">Off = click poster &amp; pick name; On = hide picks between turns</div>
              </div>
              <button type="button" id="btn-draft-secret" class="toggle-switch ${d.pickySecretHandoff ? 'on' : ''}" aria-label="Secret handoff curtain"></button>
            </div>
            <div class="config-label" style="margin-top:2px;">Edit Player Names</div>
            ${buildPlayerNamesGridHtml(d.pickyPlayerCount)}`);
        } else if (d.pickyPlayStyle === 'link') {
          parts.push(`
            <div class="player-name-field">
              <span class="player-dot" style="background:${PLAYER_COLORS[0].hex};"></span>
              <input type="text" maxlength="16" data-name-idx="0" value="${esc(getPlayerName(0))}" placeholder="Your name..." />
            </div>`);
        }
      }

      // Majority Wins: 3 Players names (Click poster -> pick 1 of 3 names)
      if (d.gameMode === 'majority') {
        parts.push(`
          <div class="divider-line"></div>
          <div class="config-label">Edit 3 Player Names (Tap Poster → Pick Name)</div>
          ${buildPlayerNamesGridHtml(3)}`);
      }

      // Yeah · Meh · Nah: 1-4 players
      if (d.gameMode === 'ymn') {
        parts.push(`
          <div class="divider-line"></div>
          <div class="config-row">
            <div class="config-label">Players</div>
            <div class="segmented">
              ${[1, 2, 3, 4].map((p) => `<button type="button" data-draft-ymnp="${p}" class="seg-btn ${d.ymnPlayerCount === p ? 'active' : ''}">${p}P</button>`).join('')}
            </div>
          </div>`);
        if (d.ymnPlayerCount > 1) parts.push(`<div class="config-label">Edit Player Names</div>${buildPlayerNamesGridHtml(d.ymnPlayerCount)}`);
      }

      // Knockout Bracket: 1P Solo or 3P Quick Name-Tap
      if (d.gameMode === 'bracket') {
        parts.push(`
          <div class="divider-line"></div>
          <div class="config-row">
            <div>
              <div class="config-label">Players</div>
              <div class="config-hint">Solo or 3-player Quick Name-Tap majority</div>
            </div>
            <div class="segmented">
              <button type="button" data-draft-brkp="1" class="seg-btn ${d.bracketPlayerCount === 1 ? 'active' : ''}">1P Solo</button>
              <button type="button" data-draft-brkp="3" class="seg-btn ${d.bracketPlayerCount === 3 ? 'active' : ''}">3P Quick-Tap</button>
            </div>
          </div>`);
        if (d.bracketPlayerCount === 3) parts.push(`<div class="config-label">Edit 3 Player Names</div>${buildPlayerNamesGridHtml(3)}`);
      }

      // Keep 1, Cut 3: 1P Solo or 3P Quick Name-Tap
      if (d.gameMode === 'quad') {
        parts.push(`
          <div class="divider-line"></div>
          <div class="config-row">
            <div>
              <div class="config-label">Players</div>
              <div class="config-hint">Solo or 3-player Quick Name-Tap voting</div>
            </div>
            <div class="segmented">
              <button type="button" data-draft-quadp="1" class="seg-btn ${d.quadPlayerCount === 1 ? 'active' : ''}">1P Solo</button>
              <button type="button" data-draft-quadp="3" class="seg-btn ${d.quadPlayerCount === 3 ? 'active' : ''}">3P Quick-Tap</button>
            </div>
          </div>`);
        if (d.quadPlayerCount === 3) parts.push(`<div class="config-label">Edit 3 Player Names</div>${buildPlayerNamesGridHtml(3)}`);
      }

      // Movie-Night Veto: 2-4 Players + Names
      if (d.gameMode === 'veto') {
        parts.push(`
          <div class="divider-line"></div>
          <div class="config-row">
            <div class="config-label">Players</div>
            <div class="segmented">
              ${[2, 3, 4].map((p) => `<button type="button" data-draft-vetop="${p}" class="seg-btn ${d.vetoPlayerCount === p ? 'active' : ''}">${p}P</button>`).join('')}
            </div>
          </div>
          <div class="config-label">Edit Player Names</div>
          ${buildPlayerNamesGridHtml(d.vetoPlayerCount)}`);
      }

      // Know Your Friend: 2-4 Players + Hot Seat + Names
      if (d.gameMode === 'friend') {
        parts.push(`
          <div class="divider-line"></div>
          <div class="config-row">
            <div class="config-label">Players</div>
            <div class="segmented">
              ${[2, 3, 4].map((p) => `<button type="button" data-draft-frp="${p}" class="seg-btn ${d.friendPlayerCount === p ? 'active' : ''}">${p}P</button>`).join('')}
            </div>
          </div>
          <div class="config-row">
            <div>
              <div class="config-label">Hot Seat Player</div>
              <div class="config-hint">Whose taste is everyone predicting?</div>
            </div>
            <div class="segmented">
              <button type="button" data-draft-hs="-1" class="seg-btn ${d.friendHotSeatIdx === -1 ? 'active' : ''}">Rotate</button>
              ${Array.from({ length: d.friendPlayerCount }, (_, i) => `<button type="button" data-draft-hs="${i}" class="seg-btn ${d.friendHotSeatIdx === i ? 'active' : ''}">P${i + 1}</button>`).join('')}
            </div>
          </div>
          <div class="config-label">Edit Player Names</div>
          ${buildPlayerNamesGridHtml(d.friendPlayerCount)}`);
      }

      cfgBox.innerHTML = parts.join('');

      cfgBox.querySelectorAll('[data-draft-count]').forEach((b) =>
        b.addEventListener('click', () => {
          const val = Number(b.dataset.draftCount);
          if (d.gameMode === 'multi') d.multiChoiceCount = val;
          else if (d.gameMode === 'bracket') d.bracketSize = val;
          else if (d.gameMode === 'blind') d.blindSize = val;
          else if (d.gameMode === 'quad') d.quadRounds = val;
          else if (d.gameMode === 'veto') d.vetoPoolSize = val;
          else if (d.gameMode === 'blitz') d.blitzRounds = val;
          else if (d.gameMode === 'friend') d.friendRounds = val;
          else if (d.gameMode === 'tier') d.tierCount = val;
          else d.choiceCount = val;
          playTone(480);
          renderSetupModal();
        })
      );
      cfgBox.querySelectorAll('[data-draft-tview]').forEach((b) =>
        b.addEventListener('click', () => { d.tierViewMode = b.dataset.draftTview; playTone(480); renderSetupModal(); })
      );
      cfgBox.querySelectorAll('[data-draft-textra]').forEach((b) =>
        b.addEventListener('click', () => {
          const code = b.dataset.draftTextra;
          d.tierExtras[code] = !d.tierExtras[code];
          playTone(d.tierExtras[code] ? 520 : 410);
          renderSetupModal();
        })
      );
      cfgBox.querySelectorAll('[data-draft-tpreset]').forEach((b) =>
        b.addEventListener('click', () => {
          const pr = b.dataset.draftTpreset;
          d.tierPreset = pr;
          if (pr !== 'custom' && TIER_PRESETS[pr]) {
            d.tierCustomLabels = { ...TIER_PRESETS[pr] };
          }
          playTone(490);
          renderSetupModal();
        })
      );
      cfgBox.querySelectorAll('[data-draft-tlabel]').forEach((inp) => {
        inp.addEventListener('input', (e) => {
          const code = inp.dataset.draftTlabel;
          if (d.tierPreset !== 'custom') {
            const base = TIER_PRESETS[d.tierPreset] || TIER_PRESETS.classic;
            d.tierCustomLabels = { ...base, ...d.tierCustomLabels };
            d.tierPreset = 'custom';
            cfgBox.querySelectorAll('[data-draft-tpreset]').forEach((btn) => {
              btn.classList.toggle('active', btn.dataset.draftTpreset === 'custom');
            });
          }
          d.tierCustomLabels[code] = e.target.value;
        });
      });
      cfgBox.querySelector('#btn-draft-repeat')?.addEventListener('click', () => {
        d.repeatPrevious = !d.repeatPrevious;
        playTone(d.repeatPrevious ? 520 : 400);
        renderSetupModal();
      });
      cfgBox.querySelector('#btn-draft-secret')?.addEventListener('click', () => {
        d.pickySecretHandoff = !d.pickySecretHandoff;
        playTone(d.pickySecretHandoff ? 520 : 400);
        renderSetupModal();
      });
      cfgBox.querySelectorAll('[data-draft-pstyle]').forEach((b) =>
        b.addEventListener('click', () => { d.pickyPlayStyle = b.dataset.draftPstyle; playTone(480); renderSetupModal(); })
      );
      cfgBox.querySelectorAll('[data-draft-pcount]').forEach((b) =>
        b.addEventListener('click', () => { d.pickyPlayerCount = Number(b.dataset.draftPcount); playTone(480); renderSetupModal(); })
      );
      cfgBox.querySelectorAll('[data-draft-ymnp]').forEach((b) =>
        b.addEventListener('click', () => { d.ymnPlayerCount = Number(b.dataset.draftYmnp); playTone(480); renderSetupModal(); })
      );
      cfgBox.querySelectorAll('[data-draft-brkp]').forEach((b) =>
        b.addEventListener('click', () => { d.bracketPlayerCount = Number(b.dataset.draftBrkp); playTone(480); renderSetupModal(); })
      );
      cfgBox.querySelectorAll('[data-draft-quadp]').forEach((b) =>
        b.addEventListener('click', () => { d.quadPlayerCount = Number(b.dataset.draftQuadp); playTone(480); renderSetupModal(); })
      );
      cfgBox.querySelectorAll('[data-draft-vetop]').forEach((b) =>
        b.addEventListener('click', () => { d.vetoPlayerCount = Number(b.dataset.draftVetop); playTone(480); renderSetupModal(); })
      );
      cfgBox.querySelectorAll('[data-draft-frp]').forEach((b) =>
        b.addEventListener('click', () => {
          d.friendPlayerCount = Number(b.dataset.draftFrp);
          if (d.friendHotSeatIdx >= d.friendPlayerCount) d.friendHotSeatIdx = 0;
          playTone(480);
          renderSetupModal();
        })
      );
      cfgBox.querySelectorAll('[data-draft-hs]').forEach((b) =>
        b.addEventListener('click', () => { d.friendHotSeatIdx = Number(b.dataset.draftHs); playTone(480); renderSetupModal(); })
      );
      cfgBox.querySelectorAll('[data-name-idx]').forEach((inp) => {
        inp.addEventListener('input', (e) => {
          state.playerNames[Number(inp.dataset.nameIdx)] = e.target.value;
          saveLocalState();
        });
      });
    }

    const poolLen = getFilteredPool(cat, d.subFilter, d.poolScope).length;
    document.getElementById('setup-pool-summary').textContent = `${poolLen.toLocaleString()} choices available`;
  }

  function buildPlayerNamesGridHtml(count) {
    return `
      <div class="player-names-grid">
        ${Array.from({ length: count }, (_, idx) => `
          <div class="player-name-field">
            <span class="player-dot" style="background:${PLAYER_COLORS[idx % 4].hex};"></span>
            <input type="text" maxlength="16" data-name-idx="${idx}" value="${esc(getPlayerName(idx))}" aria-label="Player ${idx + 1} name" />
          </div>`).join('')}
      </div>`;
  }

  function applySetupAndStart() {
    const d = state.draft;
    if (!d) return;
    const cat = BUILTIN_CATEGORIES.find((c) => c.id === d.catId) || BUILTIN_CATEGORIES[0];
    state.activeDeck = cat;
    state.activeSubFilter = d.subFilter;
    state.poolScope = d.poolScope || 'all';
    state.gameMode = d.gameMode;
    state.multiChoiceCount = d.multiChoiceCount;
    state.choiceCount = d.choiceCount;
    state.repeatPrevious = d.repeatPrevious;
    state.pickyPlayStyle = d.pickyPlayStyle;
    state.pickyPlayerCount = d.pickyPlayerCount;
    state.pickySecretHandoff = d.pickySecretHandoff;
    state.ymnPlayerCount = d.ymnPlayerCount;
    state.bracketSize = d.bracketSize;
    state.bracketPlayerCount = d.bracketPlayerCount;
    state.blindSize = d.blindSize;
    state.quadRounds = d.quadRounds;
    state.quadPlayerCount = d.quadPlayerCount;
    state.vetoPoolSize = d.vetoPoolSize;
    state.vetoPlayerCount = d.vetoPlayerCount;
    state.blitzRounds = d.blitzRounds;
    state.friendRounds = d.friendRounds;
    state.friendPlayerCount = d.friendPlayerCount;
    state.friendHotSeatIdx = d.friendHotSeatIdx;
    state.tierCount = d.tierCount;
    state.tierViewMode = d.tierViewMode;
    state.tierExtras = { ...d.tierExtras };
    state.tierPreset = d.tierPreset;
    state.tierCustomLabels = { ...d.tierCustomLabels };
    saveLocalState();
    closeSetupModal();
    playTone(540);
    startCurrentGame({ deck: cat, subFilter: d.subFilter });
  }

  // =========================================================================
  // 19. SETTINGS, SHARED & CREATOR
  // =========================================================================
  function renderSettingsPlayerNames() {
    const host = document.getElementById('settings-player-names');
    if (!host) return;
    host.innerHTML = Array.from({ length: 4 }, (_, idx) => `
      <div class="player-name-field">
        <span class="player-dot" style="background:${PLAYER_COLORS[idx % 4].hex};"></span>
        <input type="text" maxlength="16" data-settings-name="${idx}" value="${esc(getPlayerName(idx))}" placeholder="Player ${idx + 1}" aria-label="Player ${idx + 1} name" />
      </div>`).join('');

    host.querySelectorAll('[data-settings-name]').forEach((inp) => {
      inp.addEventListener('input', (e) => {
        state.playerNames[Number(inp.dataset.settingsName)] = e.target.value;
        saveLocalState();
        // Live-update any active multiplayer view immediately
        if (state.view === 'arena') renderArena(false, false);
        else if (state.view === 'quad') renderQuadView();
        else if (state.view === 'veto') renderVetoView();
      });
    });
  }

  function renderSettingsUI() {
    renderThemeMenus();
    renderSettingsPlayerNames();
    document.querySelectorAll('[data-layout-opt]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.layoutOpt === state.layoutMode);
    });
    document.getElementById('btn-setting-sound').classList.toggle('on', soundEnabled);
    document.getElementById('btn-setting-names').classList.toggle('on', state.hideNames);
  }

  function openSettingsModal() {
    state.resetAllArmed = false;
    const btn = document.getElementById('btn-reset-all-local');
    btn.textContent = 'Reset All Data';
    btn.classList.remove('armed');
    renderSettingsUI();
    document.getElementById('modal-settings').classList.remove('hidden');
  }

  function openSharedModal() {
    document.getElementById('input-load-share').value = '';
    const listEl = document.getElementById('custom-decks-list');
    const decks = Object.values(customDecksCache)
      .filter((d) => d && Array.isArray(d.choices) && d.choices.length === 10)
      .sort((a, b) => (b.updatedAt || b.createdAt || 0) - (a.updatedAt || a.createdAt || 0));

    if (!decks.length) {
      listEl.innerHTML = `<div style="padding:20px; text-align:center; color:var(--text-subtle); font-size:12.5px;">No saved custom decks yet.</div>`;
    } else {
      listEl.innerHTML = decks
        .map(
          (deck) => `
          <div class="winner-mini" style="justify-content:space-between;">
            <div style="min-width:0;">
              <div style="font-size:13.5px; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(deck.title)}</div>
              <div style="font-size:11px; color:var(--text-subtle);">10 choices · Custom</div>
            </div>
            <div style="display:flex; gap:6px;">
              <button type="button" data-copy-deck="${esc(deck.id)}" class="btn btn-secondary btn-sm">Copy</button>
              <button type="button" data-play-deck="${esc(deck.id)}" class="btn btn-primary btn-sm">Play</button>
            </div>
          </div>`
        )
        .join('');
      listEl.querySelectorAll('[data-play-deck]').forEach((b) =>
        b.addEventListener('click', () => {
          const deckId = b.dataset.playDeck;
          const target = Object.hasOwn(customDecksCache, deckId) ? customDecksCache[deckId] : null;
          if (!target) return;
          document.getElementById('modal-shared').classList.add('hidden');
          state.gameMode = 'multi';
          startMultiChoice({ ...target, isCustom: true });
        })
      );
      listEl.querySelectorAll('[data-copy-deck]').forEach((b) =>
        b.addEventListener('click', () => {
          const deckId = b.dataset.copyDeck;
          const target = Object.hasOwn(customDecksCache, deckId) ? customDecksCache[deckId] : null;
          if (target) copyToClipboard(buildShareUrl({ ...target, isCustom: true }), 'Deck link copied!');
        })
      );
    }
    document.getElementById('modal-shared').classList.remove('hidden');
  }

  function initCreatorSlots() {
    const emojis = ['🎬', '⛩️', '🎭', '📺', '🍛', '⚡', '👑', '🔥', '💎', '🏆'];
    state.creatorSlots = Array.from({ length: 10 }, (_, idx) => ({
      name: '',
      tag: '',
      emoji: emojis[idx],
      paletteIdx: idx % PALETTES.length,
      img: '',
      showExtra: false,
    }));
  }

  function openCreator() {
    if (state.creatorSlots.length !== 10) initCreatorSlots();
    document.getElementById('creator-share-ready').classList.add('hidden');
    document.getElementById('creator-form-wrap').classList.remove('hidden');
    showView('creator');
    renderCreatorSlots();
  }

  function renderCreatorSlots() {
    const container = document.getElementById('creator-slots');
    container.innerHTML = state.creatorSlots
      .map((slot, idx) => {
        const [c1, c2] = PALETTES[slot.paletteIdx % PALETTES.length];
        return `
          <div class="slot-row">
            <div class="slot-main">
              <span class="tabular" style="width:18px; font-size:11.5px; color:var(--text-subtle); text-align:center;">${idx + 1}</span>
              <button type="button" data-emoji-slot="${idx}" style="width:36px; height:36px; border-radius:10px; border:1px solid var(--border); background:linear-gradient(135deg, ${c1}, ${c2}); font-size:17px; flex-shrink:0;">${esc(slot.emoji)}</button>
              <input type="text" maxlength="52" data-name-slot="${idx}" value="${esc(slot.name)}" placeholder="Choice ${idx + 1}..." class="input-field" style="flex:1; min-width:0;" />
              <button type="button" data-extra-slot="${idx}" class="btn btn-secondary btn-sm" style="padding:6px 10px; flex-shrink:0;">+</button>
            </div>
            ${slot.showExtra ? `
              <div class="slot-extra-grid">
                <input type="text" maxlength="32" data-tag-slot="${idx}" value="${esc(slot.tag)}" placeholder="Year / note" class="input-field" style="font-size:12px;" />
                <input type="url" data-img-slot="${idx}" value="${esc(slot.img)}" placeholder="Image URL" class="input-field" style="font-size:12px;" />
              </div>` : ''}
          </div>`;
      })
      .join('');

    container.querySelectorAll('[data-name-slot]').forEach((i) => i.addEventListener('input', (e) => { state.creatorSlots[Number(i.dataset.nameSlot)].name = e.target.value; }));
    container.querySelectorAll('[data-tag-slot]').forEach((i) => i.addEventListener('input', (e) => { state.creatorSlots[Number(i.dataset.tagSlot)].tag = e.target.value; }));
    container.querySelectorAll('[data-img-slot]').forEach((i) => i.addEventListener('input', (e) => { state.creatorSlots[Number(i.dataset.imgSlot)].img = e.target.value.trim(); }));
    container.querySelectorAll('[data-extra-slot]').forEach((b) => b.addEventListener('click', () => {
      const idx = Number(b.dataset.extraSlot);
      state.creatorSlots[idx].showExtra = !state.creatorSlots[idx].showExtra;
      renderCreatorSlots();
    }));
    container.querySelectorAll('[data-emoji-slot]').forEach((b) => b.addEventListener('click', (e) => {
      e.stopPropagation();
      state.activeEmojiSlotIdx = Number(b.dataset.emojiSlot);
      const pop = document.getElementById('emoji-popover');
      const rect = b.getBoundingClientRect();
      const popW = Math.min(268, window.innerWidth - 24);
      pop.style.top = `${Math.max(12, Math.min(window.innerHeight - 230, rect.bottom + 8))}px`;
      pop.style.left = `${Math.max(12, Math.min(window.innerWidth - popW - 12, rect.left))}px`;
      pop.classList.remove('hidden');
    }));
  }

  function handleSaveCustomDeck() {
    const title = sanitizeText(document.getElementById('creator-title').value, 60);
    const categoryLabel = sanitizeText(document.getElementById('creator-category').value, 32) || 'Custom';
    const subtitle = sanitizeText(document.getElementById('creator-subtitle').value, 90);
    if (!title) { showToast('Enter a deck title first', 'warn'); return; }
    const emptyIdx = state.creatorSlots.findIndex((s) => !sanitizeText(s.name, 52));
    if (emptyIdx !== -1) { showToast(`Fill in Choice #${emptyIdx + 1}`, 'warn'); return; }

    const deck = {
      id: generateCustomDeckId(),
      title,
      categoryLabel,
      subtitle,
      isCustom: true,
      createdAt: Date.now(),
      totalPlays: 0,
      totalDuels: 0,
      items: {},
      clearedSeeds: true,
      choices: state.creatorSlots.map((s, idx) => ({
        id: `c${idx + 1}`,
        name: sanitizeText(s.name, 52),
        tag: sanitizeText(s.tag, 32),
        emoji: sanitizeText(s.emoji, 8) || '✨',
        paletteIdx: s.paletteIdx % PALETTES.length,
        gradient: PALETTES[s.paletteIdx % PALETTES.length],
        img: sanitizeHttpsImageUrl(s.img),
        wikiSlug: '',
        mediaType:
          categoryLabel === 'Movies' ? 'tmdb-movie' :
          categoryLabel === 'Actors' ? 'tmdb-person' :
          (categoryLabel === 'TV Series' || categoryLabel === 'Anime') ? 'tmdb-tv' :
          categoryLabel === 'Pokemon' ? 'pokemon' : 'wiki',
        seedVotes: 0,
      })),
    };
    customDecksCache[deck.id] = deck;
    saveLocalState();
    state.lastCreatedDeck = deck;
    document.getElementById('creator-share-url').value = buildShareUrl(deck);
    document.getElementById('creator-form-wrap').classList.add('hidden');
    document.getElementById('creator-share-ready').classList.remove('hidden');
    showToast('Custom deck saved!', 'success');
  }

  // =========================================================================
  // 20. EVENT LISTENERS & BOOT
  // =========================================================================
  function setupEventListeners() {
    // Topbar
    document.getElementById('btn-brand').addEventListener('click', () => {
      playTone(460);
      if (state.view === 'standings' || state.view === 'creator' || state.view === 'picky-link') {
        startCurrentGame();
      }
    });
    document.getElementById('btn-open-setup').addEventListener('click', () => { playTone(480); openSetupModal(); });
    document.getElementById('btn-nav-standings').addEventListener('click', () => {
      playTone(500);
      if (!state.activeDeck) state.activeDeck = BUILTIN_CATEGORIES[0];
      state.standingsLimit = 50;
      disarmResetStandings();
      showView('standings');
      renderLiveStandings();
    });
    document.getElementById('btn-nav-create').addEventListener('click', () => { playTone(480); openCreator(); });
    document.getElementById('btn-open-theme').addEventListener('click', (e) => {
      e.stopPropagation();
      playTone(480);
      openThemePopover(e.currentTarget);
    });
    document.getElementById('btn-open-settings').addEventListener('click', () => { playTone(460); closeThemePopover(); openSettingsModal(); });

    // Setup Sheet
    document.getElementById('btn-close-setup').addEventListener('click', closeSetupModal);
    document.getElementById('modal-setup').addEventListener('click', (e) => { if (e.target.id === 'modal-setup') closeSetupModal(); });
    document.getElementById('btn-setup-start').addEventListener('click', applySetupAndStart);

    // Arena (ignore clicks inside inline quick-vote name picker overlay)
    const bindArenaCardTrigger = (el, side) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('.quick-vote-overlay')) return;
        handleArenaPick(side);
      });
      el.addEventListener('keydown', (e) => {
        if (e.target.closest('.quick-vote-overlay')) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleArenaPick(side);
        }
      });
    };
    bindArenaCardTrigger(document.getElementById('card-top'), 'top');
    bindArenaCardTrigger(document.getElementById('card-bottom'), 'bottom');
    document.getElementById('btn-arena-blind').addEventListener('click', () => {
      state.hideNames = !state.hideNames;
      saveLocalState();
      renderArena(false, false);
      renderSettingsUI();
    });
    document.getElementById('btn-arena-reshuffle').addEventListener('click', () => {
      playTone(480);
      startCurrentGame({ forceFresh: true });
    });
    document.getElementById('btn-privacy-ready').addEventListener('click', dismissArenaPrivacyCurtain);
    document.getElementById('btn-verdict-next').addEventListener('click', () => {
      playTone(500);
      if (state.pendingVerdictAction) state.pendingVerdictAction();
    });

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (!document.getElementById('modal-setup').classList.contains('hidden')) {
        if (e.key === 'Escape') closeSetupModal();
        return;
      }
      if (!document.getElementById('modal-settings').classList.contains('hidden')) {
        if (e.key === 'Escape') document.getElementById('modal-settings').classList.add('hidden');
        return;
      }
      if (!document.getElementById('modal-shared').classList.contains('hidden')) {
        if (e.key === 'Escape') document.getElementById('modal-shared').classList.add('hidden');
        return;
      }
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'Escape' && state.openPickerTarget !== null) {
        state.openPickerTarget = null;
        if (state.view === 'arena') renderArena(false, false);
        else if (state.view === 'quad') renderQuadView();
        else if (state.view === 'veto') renderVetoView();
        return;
      }

      if (state.view === 'arena') {
        if (state.privacyVisible && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          dismissArenaPrivacyCurtain();
          return;
        }
        if (state.verdictVisible && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          if (state.pendingVerdictAction) state.pendingVerdictAction();
          return;
        }
        if (e.key === '1' || e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); handleArenaPick('top'); }
        else if (e.key === '2' || e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); handleArenaPick('bottom'); }
      } else if (state.view === 'quad' && state.activePlayerCount === 1) {
        if (['1', '2', '3', '4'].includes(e.key)) {
          e.preventDefault();
          finalizeQuadRound(Number(e.key) - 1);
        }
      } else if (state.view === 'blind') {
        const k = e.key === '0' ? 9 : Number(e.key) - 1;
        if (Number.isInteger(k) && k >= 0 && k < state.blindSlots.length) {
          e.preventDefault();
          placeBlindRankSlot(k);
        }
      } else if (state.view === 'tier') {
        if ((e.key === 'z' || e.key === 'Z' || e.key === 'Backspace') && state.tierUndoStack.length > 0) {
          e.preventDefault();
          undoTierPlacement();
          return;
        }
        if (state.tierViewMode === 'single' && state.tierUnrankedIds.length > 0) {
          const tiers = getActiveTierDefs();
          const idx = Number(e.key) - 1;
          if (Number.isInteger(idx) && idx >= 0 && idx < tiers.length) {
            e.preventDefault();
            placeTierItem(state.tierUnrankedIds[0], tiers[idx].code, true);
          }
        }
      }
    });

    // Tier List Toolbar Controls
    document.getElementById('btn-tier-mode-single')?.addEventListener('click', () => {
      if (state.tierViewMode === 'single') return;
      state.tierViewMode = 'single';
      state.tierSelectedId = null;
      playTone(480);
      renderTierView();
    });
    document.getElementById('btn-tier-mode-all')?.addEventListener('click', () => {
      if (state.tierViewMode === 'all') return;
      state.tierViewMode = 'all';
      state.tierSelectedId = null;
      playTone(480);
      renderTierView();
    });
    document.getElementById('btn-tier-undo')?.addEventListener('click', () => {
      undoTierPlacement();
    });
    document.getElementById('btn-tier-finish')?.addEventListener('click', () => {
      finishTierList();
    });

    // Yeah · Meh · Nah
    document.getElementById('btn-ymn-clear').addEventListener('click', () => {
      state.ymnAssign = { yeah: null, meh: null, nah: null };
      playTone(380);
      renderYmnView();
    });
    document.getElementById('btn-ymn-submit').addEventListener('click', submitYmnRound);
    document.getElementById('btn-ymn-skip').addEventListener('click', () => {
      playTone(430);
      const fresh = buildTrios(state.activeDeck, state.activeSubFilter, 1, state.repeatPrevious)[0];
      if (fresh) state.ymnTrios[state.ymnRoundIdx] = fresh;
      state.ymnAssign = { yeah: null, meh: null, nah: null };
      state.currentPlayerIdx = 0;
      state.ymnCurrentRoundPicks = [];
      renderYmnView();
    });
    document.getElementById('btn-ymn-privacy-ready').addEventListener('click', () => {
      document.getElementById('ymn-privacy-curtain').classList.add('hidden');
      playTone(500);
    });
    document.getElementById('btn-ymn-play-again').addEventListener('click', () => startYeahMehNah(state.activeDeck, { forceFresh: true }));
    document.getElementById('btn-ymn-repeat-same').addEventListener('click', () => startYeahMehNah(state.activeDeck, { explicitTrios: state.ymnTrios }));
    document.getElementById('btn-ymn-standings').addEventListener('click', () => { showView('standings'); renderLiveStandings(); });

    // Results (10-Round & Majority Wins)
    document.getElementById('btn-toggle-taste').addEventListener('click', () => { state.tasteExpanded = !state.tasteExpanded; updateTasteAccordion(); });
    document.getElementById('tab-this-post').addEventListener('click', () => { state.tasteTab = 'post'; updateTasteAccordion(); });
    document.getElementById('tab-your-persona').addEventListener('click', () => { state.tasteTab = 'persona'; renderPersonaPanel(); updateTasteAccordion(); });
    document.getElementById('btn-lb-round').addEventListener('click', () => { state.lbMode = 'round'; renderResultsLeaderboard(); });
    document.getElementById('btn-lb-all').addEventListener('click', () => { state.lbMode = 'all'; renderResultsLeaderboard(); });
    document.getElementById('btn-results-standings').addEventListener('click', () => { showView('standings'); renderLiveStandings(); });
    document.getElementById('btn-play-next-pool').addEventListener('click', () => { playTone(500); startCurrentGame({ forceFresh: true }); });
    document.getElementById('btn-rematch-same').addEventListener('click', () => {
      playTone(460);
      startCurrentGame({ explicitChoices: state.roundChoices });
    });
    document.getElementById('btn-share-current').addEventListener('click', () => copyToClipboard(buildShareUrl(state.activeDeck), 'Deck link copied!'));

    // Personality Report
    document.getElementById('btn-toggle-winners').addEventListener('click', () => {
      state.winnersExpanded = !state.winnersExpanded;
      renderPersonalityView();
    });
    document.getElementById('btn-pers-again').addEventListener('click', () => {
      playTone(500);
      state.activeLinkChallenge = null;
      startCurrentGame({ forceFresh: true });
    });
    document.getElementById('btn-pers-repeat').addEventListener('click', () => {
      playTone(460);
      state.activeLinkChallenge = null;
      startCurrentGame({ explicitPairs: state.pairs });
    });
    document.getElementById('btn-pers-copy').addEventListener('click', () => {
      if (state.mpReports.length > 1) {
        const lines = state.mpReports.map((e) => `${e.playerName}: ${e.report.emoji} ${e.report.title} (Sync ${e.report.crowdSync}%, Bold ${e.report.boldness}%, Rare ${e.report.rareTaste}%)`);
        copyToClipboard(`PickOff ${state.activeDeck.title} (${state.pairs.length} rounds):\n${lines.join('\n')}`, 'Squad comparison copied!');
      } else if (state.mpReports[0]) {
        const r = state.mpReports[0].report;
        copyToClipboard(`My PickOff Personality (${state.activeDeck.title}, ${r.roundCount} rounds): ${r.emoji} ${r.title} — ${r.subtitle}. Sync ${r.crowdSync}/100 · Bold ${r.boldness}/100 · Rare ${r.rareTaste}/100.`, 'Personality summary copied!');
      }
    });

    // Standings & RESET LIVE STANDINGS BUTTON
    document.getElementById('btn-standings-play').addEventListener('click', () => startCurrentGame());
    document.getElementById('btn-reset-standings').addEventListener('click', () => {
      const btn = document.getElementById('btn-reset-standings');
      if (!state.resetStandingsArmed) {
        state.resetStandingsArmed = true;
        btn.textContent = 'Confirm Reset?';
        btn.classList.add('armed');
        playTone(360);
        state.resetStandingsTimer = setTimeout(disarmResetStandings, 3500);
        return;
      }
      resetCategoryStandings(state.activeDeck);
      disarmResetStandings();
      playTone(520);
      renderLiveStandings();
      showToast(`${state.activeDeck.title} standings reset to zero`, 'success');
    });

    document.getElementById('standings-search').addEventListener('input', (e) => {
      state.standingsSearch = e.target.value;
      state.standingsLimit = 50;
      renderLiveStandings();
    });
    document.getElementById('btn-standings-clear').addEventListener('click', () => {
      state.standingsSearch = '';
      document.getElementById('standings-search').value = '';
      renderLiveStandings();
    });
    document.querySelectorAll('.standings-sort-btn').forEach((btn) =>
      btn.addEventListener('click', () => {
        state.standingsSort = btn.dataset.sortBy;
        renderLiveStandings();
      })
    );
    document.getElementById('btn-standings-more').addEventListener('click', () => { state.standingsLimit += 50; renderLiveStandings(); });
    document.getElementById('btn-standings-all').addEventListener('click', () => { state.standingsLimit = 2000; renderLiveStandings(); });

    // Settings Modal
    document.getElementById('btn-close-settings').addEventListener('click', () => document.getElementById('modal-settings').classList.add('hidden'));
    document.getElementById('modal-settings').addEventListener('click', (e) => { if (e.target.id === 'modal-settings') document.getElementById('modal-settings').classList.add('hidden'); });
    document.querySelectorAll('[data-layout-opt]').forEach((btn) =>
      btn.addEventListener('click', () => {
        state.layoutMode = btn.dataset.layoutOpt;
        saveLocalState();
        applyLayoutMode();
        playTone(480);
      })
    );
    document.getElementById('btn-setting-sound').addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      saveLocalState();
      renderSettingsUI();
      if (soundEnabled) playTone(520);
    });
    document.getElementById('btn-setting-names').addEventListener('click', () => {
      state.hideNames = !state.hideNames;
      saveLocalState();
      renderSettingsUI();
      if (state.view === 'arena') renderArena(false, false);
    });
    document.getElementById('btn-settings-shared').addEventListener('click', () => {
      document.getElementById('modal-settings').classList.add('hidden');
      openSharedModal();
    });
    document.getElementById('btn-reset-all-local').addEventListener('click', () => {
      const btn = document.getElementById('btn-reset-all-local');
      if (!state.resetAllArmed) {
        state.resetAllArmed = true;
        btn.textContent = 'Tap Again to Reset All';
        btn.classList.add('armed');
        return;
      }
      try { localStorage.removeItem(LOCAL_STORAGE_KEY); } catch (_) {}
      BUILTIN_CATEGORIES.forEach((cat) => {
        categoryScoresCache[cat.id] = { totalPlays: 0, totalDuels: 0, items: {}, clearedSeeds: true, updatedAt: Date.now() };
      });
      Object.keys(customDecksCache).forEach((k) => delete customDecksCache[k]);
      userRoundHistory = [];
      saveLocalState();
      state.resetAllArmed = false;
      document.getElementById('modal-settings').classList.add('hidden');
      showToast('All local standings & stats reset', 'success');
      if (state.view === 'standings') renderLiveStandings();
    });

    // Shared Modal
    document.getElementById('btn-open-shared').addEventListener('click', openSharedModal);
    document.getElementById('btn-close-shared').addEventListener('click', () => document.getElementById('modal-shared').classList.add('hidden'));
    document.getElementById('modal-shared').addEventListener('click', (e) => { if (e.target.id === 'modal-shared') document.getElementById('modal-shared').classList.add('hidden'); });
    document.getElementById('btn-load-share').addEventListener('click', () => {
      const raw = document.getElementById('input-load-share').value;
      const picky = parsePickyChallengeFromUrl(raw);
      if (picky) {
        document.getElementById('modal-shared').classList.add('hidden');
        openIncomingPickyChallenge(picky);
        return;
      }
      const parsed = parseCustomOrCatUrl(raw);
      if (!parsed) { showToast('Invalid link', 'warn'); return; }
      document.getElementById('modal-shared').classList.add('hidden');
      if (parsed.catIdOnly) {
        const cat = BUILTIN_CATEGORIES.find((c) => c.id === parsed.catIdOnly);
        if (cat) startCurrentGame({ deck: cat, subFilter: parsed.subFilter || 'all' });
      } else {
        customDecksCache[parsed.id] = parsed;
        saveLocalState();
        state.gameMode = 'multi';
        startMultiChoice(parsed);
      }
    });

    // Creator
    document.getElementById('btn-creator-back').addEventListener('click', () => startCurrentGame());
    document.getElementById('btn-toggle-paste').addEventListener('click', () => document.getElementById('quick-paste-box').classList.toggle('hidden'));
    document.getElementById('btn-apply-paste').addEventListener('click', () => {
      const lines = document.getElementById('quick-paste-input').value.split(/\r?\n/).map((l) => l.trim()).filter(Boolean).slice(0, 10);
      if (!lines.length) { showToast('Paste at least one line', 'warn'); return; }
      lines.forEach((line, idx) => {
        const [n, t] = line.split('|').map((s) => s.trim());
        state.creatorSlots[idx].name = (n || '').slice(0, 52);
        if (t) state.creatorSlots[idx].tag = t.slice(0, 32);
      });
      document.getElementById('quick-paste-box').classList.add('hidden');
      renderCreatorSlots();
    });
    document.getElementById('btn-clear-form').addEventListener('click', () => {
      document.getElementById('creator-title').value = '';
      document.getElementById('creator-subtitle').value = '';
      initCreatorSlots();
      renderCreatorSlots();
    });
    document.getElementById('btn-save-deck').addEventListener('click', handleSaveCustomDeck);
    document.getElementById('btn-creator-copy').addEventListener('click', () => copyToClipboard(document.getElementById('creator-share-url').value, 'Deck link copied!'));
    document.getElementById('btn-creator-play-now').addEventListener('click', () => {
      if (state.lastCreatedDeck) {
        state.gameMode = 'multi';
        startMultiChoice(state.lastCreatedDeck);
      }
    });
    document.getElementById('btn-creator-make-another').addEventListener('click', () => {
      document.getElementById('creator-title').value = '';
      initCreatorSlots();
      openCreator();
    });

    // Emoji & Theme Popover Outside-Click Dismiss
    const emojiGrid = document.getElementById('emoji-grid');
    emojiGrid.innerHTML = CREATOR_EMOJIS.map((em) => `<button type="button" class="emoji-pick">${em}</button>`).join('');
    emojiGrid.querySelectorAll('.emoji-pick').forEach((btn) =>
      btn.addEventListener('click', () => {
        if (state.activeEmojiSlotIdx !== null) {
          state.creatorSlots[state.activeEmojiSlotIdx].emoji = btn.textContent;
          renderCreatorSlots();
        }
        document.getElementById('emoji-popover').classList.add('hidden');
      })
    );
    document.getElementById('btn-close-emoji').addEventListener('click', () => document.getElementById('emoji-popover').classList.add('hidden'));
    document.addEventListener('click', (e) => {
      const pop = document.getElementById('emoji-popover');
      if (!pop.classList.contains('hidden') && !pop.contains(e.target) && !e.target.closest('[data-emoji-slot]')) {
        pop.classList.add('hidden');
      }
      const themePop = document.getElementById('theme-popover');
      if (!themePop.classList.contains('hidden') && !themePop.contains(e.target) && !e.target.closest('#btn-open-theme')) {
        closeThemePopover();
      }
    });
  }

  function initMobileKeyboardStability() {
    const root = document.documentElement;
    const isEditable = (el) => {
      if (!el || el.nodeType !== 1) return false;
      if (el.isContentEditable) return true;
      const tag = el.tagName;
      if (tag === 'TEXTAREA' || tag === 'SELECT') return true;
      if (tag === 'INPUT') {
        const t = (el.type || 'text').toLowerCase();
        return !['checkbox', 'radio', 'range', 'button', 'submit', 'reset', 'file', 'color'].includes(t);
      }
      return false;
    };
    const isTouchViewport = () =>
      window.innerWidth <= 768 || (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    const isLockedViewportState = () => {
      const view = document.body?.dataset?.view || '';
      if (view === 'arena' || view === 'quad' || view === 'blind') return true;
      return Boolean(document.querySelector('.modal-backdrop:not(.hidden)'));
    };

    let lastWidth = window.innerWidth;
    const syncStableVh = (force = false) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (!h) return;
      if (!force && w === lastWidth) {
        if (isEditable(document.activeElement) || isTouchViewport()) return;
      }
      lastWidth = w;
      root.style.setProperty('--stable-vh', `${h * 0.01}px`);
    };
    syncStableVh(true);

    window.addEventListener('resize', () => syncStableVh(false), { passive: true });
    window.addEventListener('orientationchange', () => {
      setTimeout(() => syncStableVh(true), 120);
    }, { passive: true });

    let editingActive = false;
    let savedScrollY = 0;
    let userScrolledWhileEditing = false;
    let focusOutTimer = null;

    const markUserScroll = () => {
      if (editingActive && !isLockedViewportState()) {
        userScrolledWhileEditing = true;
      }
    };
    window.addEventListener('touchmove', markUserScroll, { passive: true });
    window.addEventListener('wheel', markUserScroll, { passive: true });

    const pinLockedScroll = () => {
      if (isLockedViewportState() && (window.scrollY !== 0 || window.scrollX !== 0)) {
        window.scrollTo(0, 0);
      }
    };

    document.addEventListener('focusin', (e) => {
      if (!isEditable(e.target)) return;
      if (focusOutTimer) {
        clearTimeout(focusOutTimer);
        focusOutTimer = null;
      }
      if (!editingActive) {
        savedScrollY = window.scrollY || window.pageYOffset || 0;
        userScrolledWhileEditing = false;
      }
      editingActive = true;
      if (isLockedViewportState()) {
        requestAnimationFrame(pinLockedScroll);
        setTimeout(pinLockedScroll, 60);
        setTimeout(pinLockedScroll, 220);
      }
    });

    document.addEventListener('focusout', (e) => {
      if (!isEditable(e.target)) return;
      if (focusOutTimer) clearTimeout(focusOutTimer);
      focusOutTimer = setTimeout(() => {
        focusOutTimer = null;
        if (isEditable(document.activeElement)) return;
        editingActive = false;
        if (isLockedViewportState()) {
          window.scrollTo(0, 0);
          setTimeout(pinLockedScroll, 180);
          return;
        }
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        if (!userScrolledWhileEditing) {
          const targetY = Math.max(0, Math.min(savedScrollY, maxScroll));
          if (Math.abs((window.scrollY || 0) - targetY) > 4) {
            window.scrollTo(0, targetY);
          }
        } else if ((window.scrollY || 0) > maxScroll) {
          window.scrollTo(0, maxScroll);
        }
      }, 140);
    });

    if (window.visualViewport) {
      window.visualViewport.addEventListener('scroll', () => {
        if (editingActive && isLockedViewportState()) pinLockedScroll();
      }, { passive: true });
    }
  }

  async function boot() {
    initMobileKeyboardStability();
    loadLocalState();
    applyTheme(state.theme, false);
    setupEventListeners();
    initCreatorSlots();
    applyLayoutMode();

    await loadExternalCatalog();

    // Check incoming URL for Picky Chooser Challenge Link (#picky=...)
    const pickyIncoming = parsePickyChallengeFromUrl(window.location.href);
    if (pickyIncoming) {
      openIncomingPickyChallenge(pickyIncoming);
      return;
    }

    // Check incoming URL for Custom Deck or Category link
    const parsedUrl = parseCustomOrCatUrl(window.location.href);
    if (parsedUrl) {
      if (parsedUrl.catIdOnly) {
        const cat = BUILTIN_CATEGORIES.find((c) => c.id === parsedUrl.catIdOnly);
        if (cat) {
          startCurrentGame({ deck: cat, subFilter: parsedUrl.subFilter || 'all' });
          return;
        }
      } else if (parsedUrl.isCustom) {
        customDecksCache[parsedUrl.id] = parsedUrl;
        saveLocalState();
        state.gameMode = 'multi';
        startMultiChoice(parsedUrl);
        return;
      }
    }

    startCurrentGame({ deck: BUILTIN_CATEGORIES[0], subFilter: 'all' });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
