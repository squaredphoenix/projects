// @ts-nocheck
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Search, Plus, Trash2, Edit3, Swords, Share2, Copy, Check, 
  X, Sparkles, Shuffle, Download, Layers, Flame, Target, ChevronRight, Zap
} from 'lucide-react';

// ==========================================
// GAME DEFINITIONS (All 18 Mainline Games)
// ==========================================
const MAINLINE_GAMES = [
  { id: 'rby',  name: 'Red / Blue / Yellow',              gen: 1, maxDex: 151,  theme: 'from-red-600 to-blue-600',      border: 'border-red-500/40',    badge: 'bg-red-500/20 text-red-300' },
  { id: 'gsc',  name: 'Gold / Silver / Crystal',           gen: 2, maxDex: 251,  theme: 'from-amber-500 to-slate-400',   border: 'border-amber-500/40',  badge: 'bg-amber-500/20 text-amber-300' },
  { id: 'rse',  name: 'Ruby / Sapphire / Emerald',         gen: 3, maxDex: 386,  theme: 'from-emerald-600 to-cyan-600',  border: 'border-emerald-500/40',badge: 'bg-emerald-500/20 text-emerald-300' },
  { id: 'frlg', name: 'FireRed / LeafGreen',               gen: 3, maxDex: 386,  theme: 'from-orange-600 to-green-600',  border: 'border-orange-500/40', badge: 'bg-orange-500/20 text-orange-300' },
  { id: 'dpt',  name: 'Diamond / Pearl / Platinum',        gen: 4, maxDex: 493,  theme: 'from-cyan-600 to-pink-600',     border: 'border-cyan-500/40',   badge: 'bg-cyan-500/20 text-cyan-300' },
  { id: 'hgss', name: 'HeartGold / SoulSilver',            gen: 4, maxDex: 493,  theme: 'from-amber-600 to-slate-500',   border: 'border-amber-500/40',  badge: 'bg-amber-500/20 text-amber-300' },
  { id: 'bw',   name: 'Black / White',                     gen: 5, maxDex: 649,  theme: 'from-slate-700 to-slate-900',   border: 'border-slate-500/40',  badge: 'bg-slate-400/20 text-slate-300' },
  { id: 'bw2',  name: 'Black 2 / White 2',                 gen: 5, maxDex: 649,  theme: 'from-slate-800 to-blue-900',    border: 'border-blue-500/40',   badge: 'bg-blue-500/20 text-blue-300' },
  { id: 'xy',   name: 'X / Y',                             gen: 6, maxDex: 721,  theme: 'from-blue-600 to-red-600',      border: 'border-blue-500/40',   badge: 'bg-blue-500/20 text-blue-300' },
  { id: 'oras', name: 'Omega Ruby / Alpha Sapphire',       gen: 6, maxDex: 721,  theme: 'from-red-600 to-blue-700',      border: 'border-red-500/40',    badge: 'bg-red-500/20 text-red-300' },
  { id: 'sm',   name: 'Sun / Moon',                        gen: 7, maxDex: 802,  theme: 'from-amber-500 to-purple-600',  border: 'border-amber-500/40',  badge: 'bg-amber-500/20 text-amber-300' },
  { id: 'usum', name: 'Ultra Sun / Ultra Moon',            gen: 7, maxDex: 807,  theme: 'from-yellow-500 to-purple-700', border: 'border-yellow-500/40', badge: 'bg-yellow-500/20 text-yellow-300' },
  { id: 'lgpe', name: "Let's Go Pikachu / Eevee",          gen: 7, maxDex: 153,  theme: 'from-yellow-400 to-amber-600',  border: 'border-yellow-400/40', badge: 'bg-yellow-400/20 text-yellow-300' },
  { id: 'swsh', name: 'Sword / Shield',                    gen: 8, maxDex: 898,  theme: 'from-cyan-500 to-slate-700',    border: 'border-cyan-500/40',   badge: 'bg-cyan-500/20 text-cyan-300' },
  { id: 'bdsp', name: 'Brilliant Diamond / Shining Pearl', gen: 8, maxDex: 493,  theme: 'from-sky-500 to-pink-500',      border: 'border-sky-500/40',    badge: 'bg-sky-500/20 text-sky-300' },
  { id: 'pla',  name: 'Legends: Arceus',                   gen: 8, maxDex: 898,  pokedexSlug: 'hisui',        theme: 'from-stone-600 to-red-900',     border: 'border-stone-500/40',  badge: 'bg-stone-500/20 text-stone-300' },
  { id: 'sv',   name: 'Scarlet / Violet',                  gen: 9, maxDex: 1025, theme: 'from-red-700 to-purple-800',    border: 'border-violet-500/40', badge: 'bg-violet-500/20 text-violet-300' },
  { id: 'lza',  name: 'Legends: Z-A',                      gen: 9, maxDex: 1025, pokedexSlug: 'lumiose-city', theme: 'from-slate-600 to-yellow-700',  border: 'border-yellow-600/40', badge: 'bg-yellow-600/20 text-yellow-300' },
];

// ==========================================
// REGIONAL FORMS
// games: which game IDs can legally use this form
// region: display label for the badge
// ==========================================
const REGIONAL_FORMS = [
  // --- ALOLAN FORMS (Sun / Moon / USUM / LGPE; select forms return in Legends: Z-A DLC) ---
  { id: 10100, name: 'raichu-alola',     label: 'Raichu',     region: 'Alolan', games: ['sm','usum','lgpe','lza'] },
  { id: 10101, name: 'sandshrew-alola',  label: 'Sandshrew',  region: 'Alolan', games: ['sm','usum'] },
  { id: 10102, name: 'sandslash-alola',  label: 'Sandslash',  region: 'Alolan', games: ['sm','usum'] },
  { id: 10103, name: 'vulpix-alola',     label: 'Vulpix',     region: 'Alolan', games: ['sm','usum','lgpe'] },
  { id: 10104, name: 'ninetales-alola',  label: 'Ninetales',  region: 'Alolan', games: ['sm','usum','lgpe'] },
  { id: 10105, name: 'diglett-alola',    label: 'Diglett',    region: 'Alolan', games: ['sm','usum'] },
  { id: 10106, name: 'dugtrio-alola',    label: 'Dugtrio',    region: 'Alolan', games: ['sm','usum'] },
  { id: 10107, name: 'meowth-alola',     label: 'Meowth',     region: 'Alolan', games: ['sm','usum','lza'] },
  { id: 10108, name: 'persian-alola',    label: 'Persian',    region: 'Alolan', games: ['sm','usum','lza'] },
  { id: 10109, name: 'geodude-alola',    label: 'Geodude',    region: 'Alolan', games: ['sm','usum'] },
  { id: 10110, name: 'graveler-alola',   label: 'Graveler',   region: 'Alolan', games: ['sm','usum'] },
  { id: 10111, name: 'golem-alola',      label: 'Golem',      region: 'Alolan', games: ['sm','usum'] },
  { id: 10112, name: 'grimer-alola',     label: 'Grimer',     region: 'Alolan', games: ['sm','usum'] },
  { id: 10113, name: 'muk-alola',        label: 'Muk',        region: 'Alolan', games: ['sm','usum'] },
  { id: 10114, name: 'exeggutor-alola',  label: 'Exeggutor',  region: 'Alolan', games: ['sm','usum','lgpe'] },
  { id: 10115, name: 'marowak-alola',    label: 'Marowak',    region: 'Alolan', games: ['sm','usum','lgpe','lza'] },
  { id: 10091, name: 'rattata-alola',    label: 'Rattata',    region: 'Alolan', games: ['sm','usum'] },
  { id: 10092, name: 'raticate-alola',   label: 'Raticate',   region: 'Alolan', games: ['sm','usum'] },

  // --- GALARIAN FORMS (Sword / Shield; select forms return in Legends: Z-A DLC) ---
  { id: 10161, name: 'meowth-galar',       label: 'Meowth',      region: 'Galarian', games: ['swsh','lza'] },
  { id: 10162, name: 'ponyta-galar',       label: 'Ponyta',      region: 'Galarian', games: ['swsh'] },
  { id: 10163, name: 'rapidash-galar',     label: 'Rapidash',    region: 'Galarian', games: ['swsh'] },
  { id: 10164, name: 'slowpoke-galar',     label: 'Slowpoke',    region: 'Galarian', games: ['swsh','lza'] },
  { id: 10165, name: 'slowbro-galar',      label: 'Slowbro',     region: 'Galarian', games: ['swsh','lza'] },
  { id: 10172, name: 'slowking-galar',     label: 'Slowking',    region: 'Galarian', games: ['swsh','lza'] },
  { id: 10166, name: 'farfetchd-galar',    label: "Farfetch'd",  region: 'Galarian', games: ['swsh','lza'] },
  { id: 10167, name: 'weezing-galar',      label: 'Weezing',     region: 'Galarian', games: ['swsh'] },
  { id: 10168, name: 'mr-mime-galar',      label: 'Mr. Mime',    region: 'Galarian', games: ['swsh','lza'] },
  { id: 10169, name: 'articuno-galar',     label: 'Articuno',    region: 'Galarian', games: ['swsh'] },
  { id: 10170, name: 'zapdos-galar',       label: 'Zapdos',      region: 'Galarian', games: ['swsh'] },
  { id: 10171, name: 'moltres-galar',      label: 'Moltres',     region: 'Galarian', games: ['swsh'] },
  { id: 10173, name: 'corsola-galar',      label: 'Corsola',     region: 'Galarian', games: ['swsh'] },
  { id: 10174, name: 'zigzagoon-galar',    label: 'Zigzagoon',   region: 'Galarian', games: ['swsh'] },
  { id: 10175, name: 'linoone-galar',      label: 'Linoone',     region: 'Galarian', games: ['swsh'] },
  { id: 10176, name: 'darumaka-galar',     label: 'Darumaka',    region: 'Galarian', games: ['swsh'] },
  { id: 10177, name: 'darmanitan-galar-standard', label: 'Darmanitan', region: 'Galarian', games: ['swsh'] },
  { id: 10179, name: 'yamask-galar',       label: 'Yamask',      region: 'Galarian', games: ['swsh','lza'] },
  { id: 10180, name: 'stunfisk-galar',     label: 'Stunfisk',    region: 'Galarian', games: ['swsh','lza'] },

  // --- HISUIAN FORMS (native to Legends: Arceus; available in SV via transfer; select forms in Legends: Z-A DLC) ---
  { id: 10229, name: 'growlithe-hisui',   label: 'Growlithe',  region: 'Hisuian', games: ['pla','bdsp','sv'] },
  { id: 10230, name: 'arcanine-hisui',    label: 'Arcanine',   region: 'Hisuian', games: ['pla','bdsp','sv'] },
  { id: 10231, name: 'voltorb-hisui',     label: 'Voltorb',    region: 'Hisuian', games: ['pla','bdsp','sv'] },
  { id: 10232, name: 'electrode-hisui',   label: 'Electrode',  region: 'Hisuian', games: ['pla','bdsp','sv'] },
  { id: 10233, name: 'typhlosion-hisui',  label: 'Typhlosion', region: 'Hisuian', games: ['pla','sv'] },
  { id: 10234, name: 'qwilfish-hisui',    label: 'Qwilfish',   region: 'Hisuian', games: ['pla','sv','lza'] },
  { id: 10235, name: 'sneasel-hisui',     label: 'Sneasel',    region: 'Hisuian', games: ['pla','sv'] },
  { id: 10236, name: 'samurott-hisui',    label: 'Samurott',   region: 'Hisuian', games: ['pla','sv'] },
  { id: 10237, name: 'lilligant-hisui',   label: 'Lilligant',  region: 'Hisuian', games: ['pla','sv'] },
  { id: 10238, name: 'zorua-hisui',       label: 'Zorua',      region: 'Hisuian', games: ['pla','sv'] },
  { id: 10239, name: 'zoroark-hisui',     label: 'Zoroark',    region: 'Hisuian', games: ['pla','sv'] },
  { id: 10240, name: 'braviary-hisui',    label: 'Braviary',   region: 'Hisuian', games: ['pla','sv'] },
  { id: 10241, name: 'sliggoo-hisui',     label: 'Sliggoo',    region: 'Hisuian', games: ['pla','sv','lza'] },
  { id: 10242, name: 'goodra-hisui',      label: 'Goodra',     region: 'Hisuian', games: ['pla','sv','lza'] },
  { id: 10243, name: 'avalugg-hisui',     label: 'Avalugg',    region: 'Hisuian', games: ['pla','sv','lza'] },
  { id: 10244, name: 'decidueye-hisui',   label: 'Decidueye',  region: 'Hisuian', games: ['pla','sv'] },

  // --- PALDEAN FORMS (Scarlet / Violet) ---
  { id: 10253, name: 'wooper-paldea',               label: 'Wooper',   region: 'Paldean', games: ['sv'] },
  { id: 10250, name: 'tauros-paldea-combat-breed',  label: 'Tauros',   region: 'Paldean', games: ['sv'] },
  { id: 10251, name: 'tauros-paldea-blaze-breed',   label: 'Tauros',   region: 'Paldean', games: ['sv'] },
  { id: 10252, name: 'tauros-paldea-aqua-breed',    label: 'Tauros',   region: 'Paldean', games: ['sv'] },
];

const REGION_BADGE_COLORS = {
  Alolan:   'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
  Galarian: 'bg-violet-500/20 text-violet-300 border-violet-500/30',
  Hisuian:  'bg-red-500/20 text-red-300 border-red-500/30',
  Paldean:  'bg-orange-500/20 text-orange-300 border-orange-500/30',
};

const POKEMON_TYPES = [
  'normal', 'fire', 'water', 'grass', 'electric', 'ice', 
  'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug', 
  'rock', 'ghost', 'dragon', 'steel', 'dark', 'fairy'
];

// Returns only the types that existed in a given generation:
//   Gen 1 (RBY)  : 15 types — no dark, steel, fairy
//   Gen 2+ (GSC+): 17 types — no fairy
//   Gen 6+       : 18 types — all types
const getTypesForGen = (gen) =>
  POKEMON_TYPES.filter(t => {
    if (t === 'fairy') return gen >= 6;
    if (t === 'dark' || t === 'steel') return gen >= 2;
    return true;
  });

const TYPE_COLORS = {
  normal: 'bg-stone-500 text-stone-100',
  fire: 'bg-orange-600 text-orange-100',
  water: 'bg-blue-600 text-blue-100',
  grass: 'bg-green-600 text-green-100',
  electric: 'bg-yellow-500 text-yellow-950',
  ice: 'bg-cyan-400 text-cyan-950',
  fighting: 'bg-red-700 text-red-100',
  poison: 'bg-purple-600 text-purple-100',
  ground: 'bg-amber-700 text-amber-100',
  flying: 'bg-indigo-400 text-indigo-950',
  psychic: 'bg-pink-600 text-pink-100',
  bug: 'bg-lime-600 text-lime-100',
  rock: 'bg-yellow-700 text-yellow-100',
  ghost: 'bg-purple-800 text-purple-100',
  dragon: 'bg-indigo-700 text-indigo-100',
  steel: 'bg-slate-400 text-slate-950',
  dark: 'bg-neutral-800 text-neutral-100',
  fairy: 'bg-pink-400 text-pink-950'
};

// Type Chart Multipliers for Offensive Calculation [Attacker][Defender]
const TYPE_CHART = {
  normal: { rock: 0.5, ghost: 0, steel: 0.5 },
  fire: { fire: 0.5, water: 0.5, grass: 2, ice: 2, bug: 2, rock: 0.5, dragon: 0.5, steel: 2 },
  water: { fire: 2, water: 0.5, grass: 0.5, ground: 2, rock: 2, dragon: 0.5 },
  grass: { fire: 0.5, water: 2, grass: 0.5, poison: 0.5, ground: 2, flying: 0.5, bug: 0.5, rock: 2, dragon: 0.5, steel: 0.5 },
  electric: { water: 2, grass: 0.5, electric: 0.5, ground: 0, flying: 2, dragon: 0.5 },
  ice: { fire: 0.5, water: 0.5, grass: 2, ice: 0.5, ground: 2, flying: 2, dragon: 2, steel: 0.5 },
  fighting: { normal: 2, ice: 2, poison: 0.5, flying: 0.5, psychic: 0.5, bug: 0.5, rock: 2, ghost: 0, dark: 2, steel: 2, fairy: 0.5 },
  poison: { grass: 2, poison: 0.5, ground: 0.5, rock: 0.5, ghost: 0.5, steel: 0, fairy: 2 },
  ground: { fire: 2, grass: 0.5, electric: 2, poison: 2, flying: 0, bug: 0.5, rock: 2, steel: 2 },
  flying: { grass: 2, electric: 0.5, fighting: 2, bug: 2, rock: 0.5, steel: 0.5 },
  psychic: { fighting: 2, poison: 2, psychic: 0.5, dark: 0, steel: 0.5 },
  bug: { fire: 0.5, grass: 2, fighting: 0.5, poison: 0.5, flying: 0.5, psychic: 2, ghost: 0.5, dark: 2, steel: 0.5, fairy: 0.5 },
  rock: { fire: 2, ice: 2, fighting: 0.5, ground: 0.5, flying: 2, bug: 2, steel: 0.5 },
  ghost: { normal: 0, psychic: 2, ghost: 2, dark: 0.5 },
  dragon: { dragon: 2, steel: 0.5, fairy: 0 },
  steel: { fire: 0.5, water: 0.5, electric: 0.5, ice: 2, rock: 2, steel: 0.5, fairy: 2 },
  dark: { fighting: 0.5, psychic: 2, ghost: 2, dark: 0.5, fairy: 0.5 },
  fairy: { fire: 0.5, fighting: 2, poison: 0.5, dragon: 2, dark: 2, steel: 0.5 }
};

const NATURES = [
  'Adamant', 'Bashful', 'Bold', 'Brave', 'Calm', 'Careful', 'Docile', 
  'Gentle', 'Hardy', 'Hasty', 'Impish', 'Jolly', 'Lax', 'Lonely', 
  'Mild', 'Modest', 'Naive', 'Naughty', 'Quiet', 'Quirky', 'Rash', 
  'Relaxed', 'Sassy', 'Serious', 'Timid'
];

const getPokemonSprite = (id, isShiny = false) => {
  if (!id) return '';
  return isShiny
    ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/${id}.png`
    : `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
};

const capitalize = (str) => {
  if (!str) return '';
  return str.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
};

export default function App() {
  // Main State: Object holding 16 teams keyed by game.id
  const [allTeams, setAllTeams] = useState(() => {
    const saved = localStorage.getItem('pkmn_all_16_teams');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    const initial = {};
    MAINLINE_GAMES.forEach(g => { initial[g.id] = Array(6).fill(null); });
    return initial;
  });

  // Global search to highlight or filter game cards
  const [globalGameQuery, setGlobalGameQuery] = useState('');

  // Selector Modal state
  const [activeModal, setActiveModal] = useState(null); // { gameId, slotIndex }
  const [pokedexCache, setPokedexCache] = useState({});
  const [modalLoading, setModalLoading] = useState(false);
  const [modalSearch, setModalSearch] = useState('');
  const [modalTypeFilter, setModalTypeFilter] = useState('');
  const [showForms, setShowForms] = useState(false);

  // Edit Customization Modal State
  const [editingSlot, setEditingSlot] = useState(null); // { gameId, slotIndex }

  // Global Export Modal State
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [exportText, setExportText] = useState('');
  const [copySuccess, setCopySuccess] = useState(false);

  // Auto-Save to LocalStorage
  useEffect(() => {
    localStorage.setItem('pkmn_all_16_teams', JSON.stringify(allTeams));
  }, [allTeams]);

  // Load Pokédex for specific game when modal opens
  useEffect(() => {
    if (!activeModal) return;
    setShowForms(false);
    setModalSearch('');
    const game = MAINLINE_GAMES.find(g => g.id === activeModal.gameId);
    if (!game) return;

    // Use a cache key unique to this game's dex (slug takes priority over maxDex)
    const cacheKey = game.pokedexSlug || game.maxDex;
    if (!pokedexCache[cacheKey]) {
      setModalLoading(true);
      const fetchPromise = game.pokedexSlug
        // Legends games: fetch the named regional pokedex, map species URL → national dex ID
        ? fetch(`https://pokeapi.co/api/v2/pokedex/${game.pokedexSlug}`)
            .then(res => res.json())
            .then(data =>
              data.pokemon_entries.map(e => ({
                id: parseInt(e.pokemon_species.url.replace(/\/$/, '').split('/').pop(), 10),
                name: e.pokemon_species.name,
              }))
            )
        // Standard games: fetch up to maxDex national-dex entries
        : fetch(`https://pokeapi.co/api/v2/pokemon?limit=${game.maxDex}`)
            .then(res => res.json())
            .then(data => data.results.map((p, idx) => ({ id: idx + 1, name: p.name })));

      fetchPromise
        .then(list => setPokedexCache(prev => ({ ...prev, [cacheKey]: list })))
        .catch(err => console.error('Failed to load dex', err))
        .finally(() => setModalLoading(false));
    }
  }, [activeModal]);

  // Add Pokémon to a specific slot in a specific game
  const selectPokemonForSlot = async (pokemonSummary, gameId, slotIndex) => {
    const game = MAINLINE_GAMES.find(g => g.id === gameId);
    try {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonSummary.id}`);
      const data = await res.json();

      let types = data.types.map(t => t.type.name);
      if (game.gen < 6) {
        types = types.map(t => t === 'fairy' ? 'normal' : t);
      }

      const newMember = {
        id: data.id,
        name: data.name,
        nickname: data.name.toUpperCase(),
        types: types,
        abilities: data.abilities.map(a => a.ability.name),
        selectedAbility: data.abilities[0]?.ability.name || '',
        moves: ['', '', '', ''],
        allMoves: data.moves.map(m => m.move.name),
        item: '',
        nature: 'Hardy',
        level: 100,
        isShiny: false
      };

      setAllTeams(prev => {
        const updatedGameTeam = [...prev[gameId]];
        updatedGameTeam[slotIndex] = newMember;
        return { ...prev, [gameId]: updatedGameTeam };
      });

      setActiveModal(null);
    } catch (err) {
      console.error('Failed to load Pokémon details', err);
    }
  };

  // Remove Pokémon from slot
  const removeMember = (gameId, slotIndex) => {
    setAllTeams(prev => {
      const updatedGameTeam = [...prev[gameId]];
      updatedGameTeam[slotIndex] = null;
      return { ...prev, [gameId]: updatedGameTeam };
    });
  };

  // Randomize Team for a specific Game
  const randomizeGameTeam = async (gameId) => {
    const game = MAINLINE_GAMES.find(g => g.id === gameId);
    const randomSlots = Array(6).fill(null);

    for (let i = 0; i < 6; i++) {
      const randomId = Math.floor(Math.random() * game.maxDex) + 1;
      try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
        const data = await res.json();

        let types = data.types.map(t => t.type.name);
        if (game.gen < 6) types = types.map(t => t === 'fairy' ? 'normal' : t);

        randomSlots[i] = {
          id: data.id,
          name: data.name,
          nickname: data.name.toUpperCase(),
          types: types,
          abilities: data.abilities.map(a => a.ability.name),
          selectedAbility: data.abilities[0]?.ability.name || '',
          moves: ['', '', '', ''],
          allMoves: data.moves.map(m => m.move.name),
          item: '',
          nature: 'Hardy',
          level: 100,
          isShiny: Math.random() < 0.1
        };
      } catch (err) {
        console.error('Randomize error', err);
      }
    }

    setAllTeams(prev => ({ ...prev, [gameId]: randomSlots }));
  };

  // Clear single team
  const clearGameTeam = (gameId) => {
    setAllTeams(prev => ({ ...prev, [gameId]: Array(6).fill(null) }));
  };

  // Clear ALL teams
  const clearAllTeams = () => {
    const reset = {};
    MAINLINE_GAMES.forEach(g => { reset[g.id] = Array(6).fill(null); });
    setAllTeams(reset);
  };

  // Compute OFFENSIVE TYPE COVERAGE for a single Pokémon
  const calculateSingleCoverage = (member, gen) => {
    if (!member) return { superEffectiveTypes: new Set(), count: 0 };
    const availableTypes = getTypesForGen(gen);
    const superEffectiveTypes = new Set();

    member.types.forEach(attackerType => {
      const chartEntry = TYPE_CHART[attackerType];
      if (chartEntry) {
        Object.entries(chartEntry).forEach(([defenderType, multiplier]) => {
          if (multiplier > 1 && availableTypes.includes(defenderType)) {
            superEffectiveTypes.add(defenderType);
          }
        });
      }
    });

    return { superEffectiveTypes, count: superEffectiveTypes.size };
  };

  // Compute OFFENSIVE TYPE COVERAGE for a given team
  const calculateOffensiveCoverage = (teamMembers, gen) => {
    const active = teamMembers.filter(Boolean);
    const availableTypes = getTypesForGen(gen);

    const superEffectiveTypes = new Set();
    const hitMap = {};

    availableTypes.forEach(type => { hitMap[type] = false; });

    active.forEach(member => {
      member.types.forEach(attackerType => {
        const chartEntry = TYPE_CHART[attackerType];
        if (chartEntry) {
          Object.entries(chartEntry).forEach(([defenderType, multiplier]) => {
            if (multiplier > 1 && availableTypes.includes(defenderType)) {
              superEffectiveTypes.add(defenderType);
              hitMap[defenderType] = true;
            }
          });
        }
      });
    });

    const coveredCount = superEffectiveTypes.size;
    const totalTypes = availableTypes.length;
    const missingTypes = availableTypes.filter(t => !hitMap[t]);

    return { coveredCount, totalTypes, superEffectiveTypes, missingTypes, hitMap };
  };

  // Global aggregate stats across all 16 teams
  const globalSummary = useMemo(() => {
    let totalPokemonCount = 0;
    let totalSuperHitsAcrossAll = 0;

    MAINLINE_GAMES.forEach(game => {
      const team = allTeams[game.id] || [];
      const active = team.filter(Boolean);
      totalPokemonCount += active.length;
      const coverage = calculateOffensiveCoverage(team, game.gen);
      totalSuperHitsAcrossAll += coverage.coveredCount;
    });

    return { totalPokemonCount, totalSuperHitsAcrossAll };
  }, [allTeams]);

  // Generate PokéPaste Export for ALL Teams or single Team
  const exportTeams = (singleGameId = null) => {
    let text = `=========================================\n`;
    text += `  POKÉMON MAINLINE TEAM BUILDER EXPORT   \n`;
    text += `=========================================\n\n`;

    const gamesToExport = singleGameId 
      ? MAINLINE_GAMES.filter(g => g.id === singleGameId)
      : MAINLINE_GAMES;

    gamesToExport.forEach(game => {
      const team = allTeams[game.id] || [];
      const active = team.filter(Boolean);
      if (active.length === 0) return;

      text += `=== [${game.name}] ===\n\n`;
      active.forEach(m => {
        text += `${m.nickname !== m.name.toUpperCase() ? `${m.nickname} (${capitalize(m.name)})` : capitalize(m.name)}`;
        if (game.gen >= 2 && m.item) text += ` @ ${m.item}`;
        text += `\n`;
        if (game.gen >= 3 && m.selectedAbility) text += `Ability: ${capitalize(m.selectedAbility)}\n`;
        text += `Level: ${m.level}\n`;
        if (m.isShiny) text += `Shiny: Yes\n`;
        if (game.gen >= 3 && m.nature) text += `${m.nature} Nature\n`;
        
        m.moves.filter(Boolean).forEach(move => {
          text += `- ${capitalize(move)}\n`;
        });
        text += `\n`;
      });
      text += `\n`;
    });

    setExportText(text);
    setExportModalOpen(true);
  };

  // Filter games based on top bar search
  const filteredGames = MAINLINE_GAMES.filter(g => 
    g.name.toLowerCase().includes(globalGameQuery.toLowerCase()) || 
    `gen ${g.gen}`.includes(globalGameQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans pb-16">
      {/* HEADER BAR */}
      <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur sticky top-0 z-30">
        <div className="max-w-[1800px] mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-r from-red-600 via-purple-600 to-blue-600 shadow-lg shadow-purple-900/20">
              <Swords className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-xl tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                All 16 Games Pokémon Team Builder
              </h1>
              <p className="text-xs text-slate-400">Offensive Type Coverage Planner for Every Mainline Entry</p>
            </div>
          </div>

          {/* Search Game Title & Actions */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Jump to game or Gen..."
                value={globalGameQuery}
                onChange={(e) => setGlobalGameQuery(e.target.value)}
                className="bg-slate-950 border border-slate-800 text-xs rounded-xl pl-9 pr-3 py-2 text-slate-200 focus:outline-none focus:border-blue-500 w-48 sm:w-64"
              />
            </div>
            <button
              onClick={() => exportTeams()}
              className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-3 py-2 rounded-xl transition shadow-lg shadow-blue-600/20"
            >
              <Share2 className="w-3.5 h-3.5" /> Export All 16 Teams
            </button>
            <button
              onClick={clearAllTeams}
              className="flex items-center gap-1.5 bg-slate-800 hover:bg-red-950 text-slate-300 hover:text-red-300 border border-slate-700 hover:border-red-800 text-xs font-medium px-3 py-2 rounded-xl transition"
            >
              <Trash2 className="w-3.5 h-3.5" /> Reset All
            </button>
          </div>
        </div>
      </header>

      {/* GLOBAL METRICS SUMMARY BANNER */}
      <div className="bg-slate-900/60 border-b border-slate-800 py-3 px-4">
        <div className="max-w-[1800px] mx-auto flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-blue-400" />
              <span className="text-slate-400">Total Pokémon Added:</span>
              <span className="font-bold text-white text-sm">{globalSummary.totalPokemonCount} / 108</span>
            </div>
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-red-400" />
              <span className="text-slate-400">Offensive Analysis Focus:</span>
              <span className="font-semibold text-emerald-400">STAB Super-Effective Hits</span>
            </div>
          </div>
          <p className="text-[11px] text-slate-500 hidden md:block">
            All 16 mainline titles displayed simultaneously. Build your team, review offensive type coverage, and randomize or export instantly.
          </p>
        </div>
      </div>

      {/* MAIN 16 GAME TEAMS GRID */}
      <main className="max-w-[1800px] mx-auto px-4 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {filteredGames.map((game) => {
            const gameTeam = allTeams[game.id] || Array(6).fill(null);
            const coverage = calculateOffensiveCoverage(gameTeam, game.gen);

            return (
              <div
                key={game.id}
                className={`bg-slate-900/80 rounded-2xl border ${game.border} p-5 backdrop-blur flex flex-col justify-between space-y-5 shadow-xl hover:border-slate-600 transition-all duration-200`}
              >
                {/* GAME HEADER */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-3">
                  <div className="flex items-center gap-3">
                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider ${game.badge}`}>
                      Gen {game.gen}
                    </span>
                    <div>
                      <h2 className="font-bold text-lg text-slate-100">{game.name}</h2>
                      <p className="text-[10px] text-slate-400">
                        {game.pokedexSlug
                          ? `Regional Dex • ${game.id === 'pla' ? '242 Pokémon (Hisui)' : '232 Pokémon (Lumiose)'} • 18 Types (Inc. Fairy)`
                          : `Dex Limit: #${game.maxDex} • ${game.gen >= 6 ? '18 Types (Inc. Fairy)' : game.gen === 1 ? '15 Types (Pre-Dark/Steel)' : '17 Types (Pre-Fairy)'}`
                        }
                      </p>
                    </div>
                  </div>

                  {/* GAME CONTROLS */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => randomizeGameTeam(game.id)}
                      className="flex items-center gap-1 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs px-2.5 py-1.5 rounded-lg border border-slate-700 transition"
                      title="Randomize Pokemon from this Dex"
                    >
                      <Shuffle className="w-3.5 h-3.5 text-amber-400" /> Randomize
                    </button>
                    <button
                      onClick={() => exportTeams(game.id)}
                      className="flex items-center gap-1 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs px-2.5 py-1.5 rounded-lg border border-slate-700 transition"
                      title="Export this Team"
                    >
                      <Share2 className="w-3.5 h-3.5 text-blue-400" />
                    </button>
                    <button
                      onClick={() => clearGameTeam(game.id)}
                      className="p-1.5 bg-slate-800 hover:bg-red-950 text-slate-400 hover:text-red-300 rounded-lg border border-slate-700 transition"
                      title="Clear Team"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* 6 POKEMON SLOTS GRID */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                  {gameTeam.map((member, slotIdx) => (
                    <div
                      key={slotIdx}
                      className={`relative rounded-xl border flex flex-col justify-between overflow-hidden bg-slate-950 transition ${
                        member ? 'border-slate-700 p-2.5' : 'border-dashed border-slate-800 p-3 hover:border-slate-700'
                      } min-h-[160px]`}
                    >
                      {member ? (
                        <div className="flex flex-col justify-between h-full">
                          <div>
                            {/* Top row: Shiny toggle & Delete */}
                            <div className="flex items-center justify-between">
                              <button
                                onClick={() => {
                                  const updated = [...gameTeam];
                                  updated[slotIdx].isShiny = !updated[slotIdx].isShiny;
                                  setAllTeams(prev => ({ ...prev, [game.id]: updated }));
                                }}
                                className={`p-0.5 rounded text-[10px] ${
                                  member.isShiny ? 'text-amber-400' : 'text-slate-600 hover:text-amber-400'
                                }`}
                                title="Shiny Toggle"
                              >
                                <Sparkles className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => removeMember(game.id, slotIdx)}
                                className="text-slate-600 hover:text-red-400"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            {/* Pokemon Visual & Name */}
                            <div className="flex flex-col items-center my-1">
                              <img
                                src={getPokemonSprite(member.id, member.isShiny)}
                                alt={member.name}
                                className="w-16 h-16 object-contain"
                              />
                              <h4 className="font-bold text-xs text-slate-100 text-center truncate max-w-full">
                                {member.nickname || capitalize(member.name)}
                              </h4>
                              {/* Regional form badge */}
                              {(() => {
                                const form = REGIONAL_FORMS.find(f => f.id === member.id);
                                return form ? (
                                  <span className={`text-[7px] font-bold px-1.5 py-px rounded border uppercase mt-0.5 ${REGION_BADGE_COLORS[form.region]}`}>
                                    {form.region}
                                  </span>
                                ) : null;
                              })()}
                              {/* Type Badges */}
                              <div className="flex gap-1 mt-1 flex-wrap justify-center">
                                {member.types.map((t, tidx) => (
                                  <span
                                    key={tidx}
                                    className={`text-[8px] font-bold px-1.5 py-0.2 rounded uppercase ${TYPE_COLORS[t] || 'bg-slate-700'}`}
                                  >
                                    {t}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {/* Per-Pokémon STAB Coverage */}
                            {(() => {
                              const { superEffectiveTypes, count } = calculateSingleCoverage(member, game.gen);
                              const total = getTypesForGen(game.gen).length;
                              return (
                                <div className="mt-2 pt-2 border-t border-slate-800/80">
                                  <div className="flex items-center justify-between mb-1">
                                    <span className="text-[8px] text-slate-500 font-semibold uppercase tracking-wide flex items-center gap-0.5">
                                      <Swords className="w-2.5 h-2.5 text-red-400/70" /> STAB hits
                                    </span>
                                    <span className={`text-[8px] font-bold tabular-nums ${count >= 6 ? 'text-emerald-400' : count >= 3 ? 'text-amber-400' : 'text-slate-500'}`}>
                                      {count}/{total}
                                    </span>
                                  </div>
                                  <div className="flex flex-wrap gap-0.5">
                                    {Array.from(superEffectiveTypes).map(type => (
                                      <span
                                        key={type}
                                        className={`text-[7px] font-bold px-1 py-px rounded uppercase ${TYPE_COLORS[type] || 'bg-slate-700'}`}
                                      >
                                        {type}
                                      </span>
                                    ))}
                                    {count === 0 && (
                                      <span className="text-[8px] text-slate-600 italic">none</span>
                                    )}
                                  </div>
                                </div>
                              );
                            })()}
                          </div>

                          {/* Customize Button */}
                          <button
                            onClick={() => setEditingSlot({ gameId: game.id, slotIndex: slotIdx })}
                            className="mt-2 w-full py-1 bg-slate-900 hover:bg-slate-800 text-slate-300 text-[10px] font-semibold rounded border border-slate-800 flex items-center justify-center gap-1 transition"
                          >
                            <Edit3 className="w-2.5 h-2.5 text-blue-400" /> Edit
                          </button>
                        </div>
                      ) : (
                        /* Empty Slot Button */
                        <button
                          onClick={() => setActiveModal({ gameId: game.id, slotIndex: slotIdx })}
                          className="w-full h-full flex flex-col items-center justify-center text-slate-600 hover:text-slate-300 transition group"
                        >
                          <div className="p-2 rounded-full bg-slate-900 group-hover:scale-110 transition mb-1 border border-slate-800">
                            <Plus className="w-4 h-4" />
                          </div>
                          <span className="text-[10px] font-semibold">Slot #{slotIdx + 1}</span>
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                {/* OFFENSIVE TYPE COVERAGE ANALYSIS PANEL */}
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <div className="flex items-center gap-2">
                      <Swords className="w-4 h-4 text-red-400" />
                      <h3 className="font-bold text-xs text-slate-200 uppercase tracking-wide">
                        Offensive STAB Coverage Score
                      </h3>
                    </div>
                    <span className="text-xs font-bold text-emerald-400">
                      {coverage.coveredCount} / {coverage.totalTypes} Types Super-Effective (2x / 4x)
                    </span>
                  </div>

                  {/* Covered Super Effective Badges */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] text-slate-500 font-semibold block uppercase">
                      Super-Effective Targets Hit:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {Array.from(coverage.superEffectiveTypes).map((type) => (
                        <span
                          key={type}
                          className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase ${TYPE_COLORS[type]}`}
                        >
                          {type}
                        </span>
                      ))}
                      {coverage.superEffectiveTypes.size === 0 && (
                        <span className="text-[11px] text-slate-600 italic">No STAB super-effective coverage active yet.</span>
                      )}
                    </div>
                  </div>

                  {/* Missing Offensive Coverage Warning */}
                  {coverage.missingTypes.length > 0 && gameTeam.filter(Boolean).length > 0 && (
                    <div className="space-y-1 pt-1 border-t border-slate-900">
                      <span className="text-[10px] text-amber-500/80 font-semibold block uppercase">
                        Not Hit Super-Effectively:
                      </span>
                      <div className="flex flex-wrap gap-1 opacity-70">
                        {coverage.missingTypes.map((type) => (
                          <span
                            key={type}
                            className="text-[9px] font-medium px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800 uppercase"
                          >
                            {type}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* POKEMON SEARCH & ASSIGNMENT MODAL */}
      {activeModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-xl max-h-[85vh] flex flex-col justify-between shadow-2xl">
            {/* Header */}
            <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950">
              <div>
                <h3 className="font-bold text-slate-100 text-sm">
                  Select Pokémon for {MAINLINE_GAMES.find(g => g.id === activeModal.gameId)?.name}
                </h3>
                <p className="text-[10px] text-slate-400">
                  {(() => {
                    const g = MAINLINE_GAMES.find(g => g.id === activeModal.gameId);
                    return g?.pokedexSlug
                      ? `Assigning to Slot #${activeModal.slotIndex + 1} • ${g.id === 'pla' ? 'Hisui Pokédex (242)' : 'Lumiose Pokédex (232)'}`
                      : `Assigning to Slot #${activeModal.slotIndex + 1} • Dex Limit #${g?.maxDex}`;
                  })()}
                </p>
              </div>
              <button onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-slate-200">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search + Forms Toggle */}
            <div className="p-4 border-b border-slate-800 bg-slate-900 space-y-2">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search Pokémon name or dex number..."
                  value={modalSearch}
                  onChange={(e) => setModalSearch(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                />
              </div>
              {/* Base / Regional Forms toggle */}
              <div className="flex gap-2">
                <button
                  onClick={() => setShowForms(false)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-semibold border transition ${
                    !showForms
                      ? 'bg-blue-600 border-blue-500 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600'
                  }`}
                >
                  Base Pokédex
                </button>
                {(() => {
                  const gameId = activeModal.gameId;
                  const formsForGame = REGIONAL_FORMS.filter(f => f.games.includes(gameId));
                  return formsForGame.length > 0 ? (
                    <button
                      onClick={() => setShowForms(true)}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-semibold border transition ${
                        showForms
                          ? 'bg-violet-600 border-violet-500 text-white'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600'
                      }`}
                    >
                      Regional Forms
                      <span className="ml-1.5 bg-slate-700 text-slate-300 rounded px-1 py-px text-[9px]">
                        {formsForGame.length}
                      </span>
                    </button>
                  ) : (
                    <button
                      disabled
                      className="flex-1 py-1.5 rounded-lg text-xs font-semibold border bg-slate-950 border-slate-800/50 text-slate-600 cursor-not-allowed"
                      title="No regional forms available for this game"
                    >
                      Regional Forms
                      <span className="ml-1.5 bg-slate-800 text-slate-600 rounded px-1 py-px text-[9px]">0</span>
                    </button>
                  );
                })()}
              </div>
            </div>

            {/* Grid List */}
            <div className="p-4 overflow-y-auto flex-1">
              {modalLoading ? (
                <div className="text-center py-12 text-slate-500 text-xs">Loading Game Pokédex...</div>
              ) : showForms ? (
                /* Regional Forms Grid */
                (() => {
                  const gameId = activeModal.gameId;
                  const formsForGame = REGIONAL_FORMS
                    .filter(f => f.games.includes(gameId))
                    .filter(f =>
                      f.label.toLowerCase().includes(modalSearch.toLowerCase()) ||
                      f.name.toLowerCase().includes(modalSearch.toLowerCase()) ||
                      f.region.toLowerCase().includes(modalSearch.toLowerCase())
                    );
                  return formsForGame.length === 0 ? (
                    <div className="text-center py-12 text-slate-500 text-xs italic">No regional forms match your search.</div>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {formsForGame.map((f) => (
                        <button
                          key={f.id}
                          onClick={() => selectPokemonForSlot({ id: f.id, name: f.name }, activeModal.gameId, activeModal.slotIndex)}
                          className="bg-slate-950 hover:bg-slate-800 border border-slate-800 p-2 rounded-xl flex items-center gap-2.5 transition text-left group"
                        >
                          <img
                            src={getPokemonSprite(f.id)}
                            alt={f.name}
                            className="w-10 h-10 object-contain group-hover:scale-110 transition"
                          />
                          <div className="overflow-hidden">
                            <p className="text-xs font-bold text-slate-200 truncate">{f.label}</p>
                            <span className={`text-[8px] font-bold px-1.5 py-px rounded border uppercase ${REGION_BADGE_COLORS[f.region]}`}>
                              {f.region}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  );
                })()
              ) : (
                /* Base Pokédex Grid */
                (() => {
                  const activeGame = MAINLINE_GAMES.find(g => g.id === activeModal.gameId);
                  const cacheKey = activeGame?.pokedexSlug || activeGame?.maxDex;
                  const dexList = pokedexCache[cacheKey] || [];
                  return (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {dexList
                    .filter(p => p.name.toLowerCase().includes(modalSearch.toLowerCase()) || p.id.toString() === modalSearch)
                    .slice(0, 100)
                    .map((p) => (
                      <button
                        key={p.id}
                        onClick={() => selectPokemonForSlot(p, activeModal.gameId, activeModal.slotIndex)}
                        className="bg-slate-950 hover:bg-slate-800 border border-slate-800 p-2 rounded-xl flex items-center gap-2.5 transition text-left group"
                      >
                        <img
                          src={getPokemonSprite(p.id)}
                          alt={p.name}
                          className="w-10 h-10 object-contain group-hover:scale-110 transition"
                        />
                        <div className="overflow-hidden">
                          <p className="text-xs font-bold text-slate-200 capitalize truncate">{p.name}</p>
                          <p className="text-[10px] text-slate-500">#{p.id}</p>
                        </div>
                      </button>
                    ))}
                </div>
                  );
                })()
              )}
            </div>
          </div>
        </div>
      )}

      {/* MEMBER EDIT CUSTOMIZATION MODAL */}
      {editingSlot && allTeams[editingSlot.gameId] && allTeams[editingSlot.gameId][editingSlot.slotIndex] && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-3">
                <img
                  src={getPokemonSprite(
                    allTeams[editingSlot.gameId][editingSlot.slotIndex].id,
                    allTeams[editingSlot.gameId][editingSlot.slotIndex].isShiny
                  )}
                  alt="Sprite"
                  className="w-12 h-12 object-contain"
                />
                <div>
                  <h3 className="font-bold text-slate-100 text-sm capitalize">
                    {allTeams[editingSlot.gameId][editingSlot.slotIndex].name}
                  </h3>
                  <p className="text-[10px] text-slate-400">
                    {MAINLINE_GAMES.find(g => g.id === editingSlot.gameId)?.name}
                  </p>
                </div>
              </div>
              <button onClick={() => setEditingSlot(null)} className="text-slate-400 hover:text-slate-200">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1 font-semibold">Nickname</label>
                <input
                  type="text"
                  value={allTeams[editingSlot.gameId][editingSlot.slotIndex].nickname}
                  onChange={(e) => {
                    const val = e.target.value;
                    setAllTeams(prev => {
                      const updated = [...prev[editingSlot.gameId]];
                      updated[editingSlot.slotIndex].nickname = val;
                      return { ...prev, [editingSlot.gameId]: updated };
                    });
                  }}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200 focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Moves inputs */}
              <div>
                <label className="text-slate-400 block mb-1 font-semibold">4 Moves</label>
                <div className="space-y-1.5">
                  {[0, 1, 2, 3].map((mIdx) => (
                    <input
                      key={mIdx}
                      type="text"
                      placeholder={`Move ${mIdx + 1}`}
                      value={allTeams[editingSlot.gameId][editingSlot.slotIndex].moves[mIdx] || ''}
                      onChange={(e) => {
                        const val = e.target.value;
                        setAllTeams(prev => {
                          const updated = [...prev[editingSlot.gameId]];
                          const newMoves = [...updated[editingSlot.slotIndex].moves];
                          newMoves[mIdx] = val;
                          updated[editingSlot.slotIndex].moves = newMoves;
                          return { ...prev, [editingSlot.gameId]: updated };
                        });
                      }}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-1.5 text-slate-200 focus:outline-none focus:border-blue-500 capitalize"
                    />
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={() => setEditingSlot(null)}
              className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs rounded-xl transition shadow-lg"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* GLOBAL EXPORT TEXT MODAL */}
      {exportModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-xl p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-slate-100 text-sm">Export Formatted Teams (PokéPaste)</h3>
              <button onClick={() => setExportModalOpen(false)} className="text-slate-400 hover:text-slate-200">
                <X className="w-5 h-5" />
              </button>
            </div>

            <textarea
              readOnly
              value={exportText}
              rows={14}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs font-mono text-slate-300 focus:outline-none"
            />

            <div className="flex justify-between items-center">
              <span className="text-[10px] text-slate-500">Copy text to save or paste into simulators.</span>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(exportText);
                  setCopySuccess(true);
                  setTimeout(() => setCopySuccess(false), 2000);
                }}
                className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs px-4 py-2 rounded-xl transition"
              >
                {copySuccess ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copySuccess ? 'Copied!' : 'Copy All'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}