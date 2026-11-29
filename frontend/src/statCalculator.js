import hero01 from "./assets/stats/heroes/hero-01.png";
import hero02 from "./assets/stats/heroes/hero-02.png";
import hero03 from "./assets/stats/heroes/hero-03.png";
import hero04 from "./assets/stats/heroes/hero-04.png";
import hero05 from "./assets/stats/heroes/hero-05.png";
import hero06 from "./assets/stats/heroes/hero-06.png";
import hero07 from "./assets/stats/heroes/hero-07.png";
import hero08 from "./assets/stats/heroes/hero-08.png";
import hero09 from "./assets/stats/heroes/hero-09.png";
import hero10 from "./assets/stats/heroes/hero-10.png";
import hero11 from "./assets/stats/heroes/hero-11.png";
import hero12 from "./assets/stats/heroes/hero-12.png";
import hero13 from "./assets/stats/heroes/hero-13.png";
import hero14 from "./assets/stats/heroes/hero-14.png";
import hero15 from "./assets/stats/heroes/hero-15.png";
import hero16 from "./assets/stats/heroes/hero-16.png";
import hero17 from "./assets/stats/heroes/hero-17.png";
import hero18 from "./assets/stats/heroes/hero-18.png";
import hero19 from "./assets/stats/heroes/hero-19.png";
import hero20 from "./assets/stats/heroes/hero-20.png";
import hero21 from "./assets/stats/heroes/hero-21.png";
import hero22 from "./assets/stats/heroes/hero-22.png";
import hero23 from "./assets/stats/heroes/hero-23.png";
import hero24 from "./assets/stats/heroes/hero-24.png";
import hero25 from "./assets/stats/heroes/hero-25.png";
import hero26 from "./assets/stats/heroes/hero-26.png";
import hero27 from "./assets/stats/heroes/hero-27.png";
import hero28 from "./assets/stats/heroes/hero-28.png";
import hero29 from "./assets/stats/heroes/hero-29.png";
import hero30 from "./assets/stats/heroes/hero-30.png";
import hero31 from "./assets/stats/heroes/hero-31.png";
import hero32 from "./assets/stats/heroes/hero-32.png";
import hero33 from "./assets/stats/heroes/hero-33.png";
import hero34 from "./assets/stats/heroes/hero-34.png";
import hero35 from "./assets/stats/heroes/hero-35.png";
import hero36 from "./assets/stats/heroes/hero-36.png";
import hero37 from "./assets/stats/heroes/hero-37.png";
import enable01 from "./assets/stats/enables/enable-01.png";
import enable02 from "./assets/stats/enables/enable-02.png";
import enable03 from "./assets/stats/enables/enable-03.png";
import enable04 from "./assets/stats/enables/enable-04.png";
import enable05 from "./assets/stats/enables/enable-05.png";
import enable06 from "./assets/stats/enables/enable-06.png";
import enable07 from "./assets/stats/enables/enable-07.png";
import enable08 from "./assets/stats/enables/enable-08.png";
import enable09 from "./assets/stats/enables/enable-09.png";
import enable10 from "./assets/stats/enables/enable-10.png";
import enable11 from "./assets/stats/enables/enable-11.png";
import enable12 from "./assets/stats/enables/enable-12.png";
import enable13 from "./assets/stats/enables/enable-13.png";
import enable14 from "./assets/stats/enables/enable-14.png";
import enable15 from "./assets/stats/enables/enable-15.png";
import enable16 from "./assets/stats/enables/enable-16.png";
import imprint01 from "./assets/stats/imprints/imprint-01.png";
import imprint02 from "./assets/stats/imprints/imprint-02.png";
import imprint03 from "./assets/stats/imprints/imprint-03.png";
import imprint04 from "./assets/stats/imprints/imprint-04.png";
import imprint05 from "./assets/stats/imprints/imprint-05.png";
import imprint06 from "./assets/stats/imprints/imprint-06.png";
import imprint07 from "./assets/stats/imprints/imprint-07.png";
import imprint08 from "./assets/stats/imprints/imprint-08.png";
import imprint09 from "./assets/stats/imprints/imprint-09.png";
import imprint10 from "./assets/stats/imprints/imprint-10.png";

export const SLOT_COUNT = 6;
export const GEAR_COUNT = 6;
export const ENABLE_COUNT = 5;
export const IMPRINT_COUNT = 3;

export const SLOT_TITLES = [
  "Front 1",
  "Front 2",
  "Back 3",
  "Back 4",
  "Back 5",
  "Back 6",
];

/** Flat kit / origin helpers (unit % unless noted). */
const kitSpd = (n) => ({ speed: n });
const pct = (stat, value) => ({ stat, value, unit: "%" });
const sub1 = (stat, value) => ({
  optionalId: "subActive",
  ...pct(stat, value),
});
const sub2 = (stat, value) => ({
  optionalId: "subP1",
  ...pct(stat, value),
});

/**
 * Transcendence heroes: kit = base Speed only for now.
 * originSubs unlock with T2 (subActive) and T3 (subP1) skill subs.
 */
export const STAT_HEROES = [
  {
    id: "hero-01",
    name: "Sword Flash - Xia",
    faction: "Transcendence",
    heroClass: "Assassin",
    icon: hero01,
    ...kitSpd(1286),
    originSubs: [sub1("Crit", 10), sub2("Precision", 40)],
  },
  {
    id: "hero-02",
    name: "Scarlet Queen - Halora",
    faction: "Transcendence",
    heroClass: "Ranger",
    icon: hero02,
    ...kitSpd(1292),
    originSubs: [sub1("All Damage Dealt", 12), sub2("Precision", 40)],
  },
  {
    id: "hero-03",
    name: "Asmodel the Dauntless",
    faction: "Transcendence",
    heroClass: "Warrior",
    icon: hero03,
    ...kitSpd(1280),
    originSubs: [sub1("Precision", 40), sub2("All Damage Dealt", 12)],
  },
  {
    id: "hero-04",
    name: "Star Wing - Jahra",
    faction: "Transcendence",
    heroClass: "Mage",
    icon: hero04,
    ...kitSpd(1289),
    originSubs: [sub1("Control Precision", 15), sub2("Precision", 40)],
  },
  {
    id: "hero-05",
    name: "Fairy Queen - Vesa",
    faction: "Transcendence",
    heroClass: "Priest",
    icon: hero05,
    ...kitSpd(1280),
    originSubs: [sub1("Skill Damage", 270), sub2("Precision", 40)],
  },
  {
    id: "hero-06",
    name: "Lord of Fear - Aspen",
    faction: "Transcendence",
    heroClass: "Warrior",
    icon: hero06,
    ...kitSpd(1280),
    originSubs: [sub1("Crit", 10), sub2("Precision", 40)],
  },
  {
    id: "hero-07",
    name: "The Sun Devourer - Eos",
    faction: "Transcendence",
    heroClass: "Mage",
    icon: hero07,
    ...kitSpd(1289),
    originSubs: [sub1("All Damage Dealt", 12), sub2("All Damage Dealt", 12)],
  },
  {
    id: "hero-08",
    name: "Star Alchemist - Holmes Young",
    faction: "Transcendence",
    heroClass: "Mage",
    icon: hero08,
    ...kitSpd(1289),
    originSubs: [sub1("Skill Damage", 210), sub2("Precision", 40)],
  },
  {
    id: "hero-09",
    name: "Mystic Fairy - Freya",
    faction: "Transcendence",
    heroClass: "Ranger",
    icon: hero09,
    ...kitSpd(1292),
    originSubs: [sub1("Skill Damage", 240), sub2("Precision", 40)],
  },
  {
    id: "hero-10",
    name: "Star Swordsman - Mockman",
    faction: "Transcendence",
    heroClass: "Warrior",
    icon: hero10,
    ...kitSpd(1283),
    originSubs: [sub1("Crit", 10), sub2("All Damage Dealt", 12)],
  },
  {
    id: "hero-11",
    name: "Lord of Death - Azrael",
    faction: "Transcendence",
    heroClass: "Assassin",
    icon: hero11,
    ...kitSpd(1288),
    originSubs: [sub1("All Damage Dealt", 12), sub2("Crit", 10)],
  },
  {
    id: "hero-12",
    name: "Bloodtide Queen - Aranea",
    faction: "Transcendence",
    heroClass: "Priest",
    icon: hero12,
    ...kitSpd(1280),
    originSubs: [sub1("All Damage Dealt", 12), sub2("Precision", 40)],
  },
  {
    id: "hero-13",
    name: "Doom Terminator - Vulkan",
    faction: "Transcendence",
    heroClass: "Warrior",
    icon: hero13,
    ...kitSpd(1280),
    originSubs: [sub1("All Damage Dealt", 12), sub2("Precision", 40)],
  },
  {
    id: "hero-14",
    name: "Phantom Defier - Elena",
    faction: "Transcendence",
    heroClass: "Priest",
    icon: hero14,
    ...kitSpd(1281),
    originSubs: [sub1("Precision", 40)],
  },
  {
    id: "hero-15",
    name: "Hyperspace Hunter - Aylamak",
    faction: "Transcendence",
    heroClass: "Warrior",
    icon: hero15,
    ...kitSpd(1280),
    originSubs: [sub1("All Damage Dealt", 12), sub2("Precision", 35)],
  },
  {
    id: "hero-16",
    name: "Mutated Fungus - Geester",
    faction: "Transcendence",
    heroClass: "Assassin",
    icon: hero16,
    ...kitSpd(1288),
    originSubs: [sub1("Crit", 10), sub2("Precision", 10)],
  },
  {
    id: "hero-17",
    name: "Doppelganger - Natalia",
    faction: "Transcendence",
    heroClass: "Ranger",
    icon: hero17,
    ...kitSpd(1292),
    originSubs: [sub1("Precision", 18), sub2("Holy Damage", 10)],
  },
  {
    id: "hero-18",
    name: "Therapist of Blood - Betty",
    faction: "Transcendence",
    heroClass: "Mage",
    icon: hero18,
    ...kitSpd(1289),
    originSubs: [sub1("Precision", 18)],
  },
  {
    id: "hero-19",
    name: "Chaosbound Spirit - Gaggie",
    faction: "Transcendence",
    heroClass: "Warrior",
    icon: hero19,
    ...kitSpd(1280),
    originSubs: [sub1("All Damage Dealt", 12), sub2("Precision", 20)],
  },
  {
    id: "hero-20",
    name: "Lord of Sparkles - Yorhm Tum",
    faction: "Transcendence",
    heroClass: "Assassin",
    icon: hero20,
    ...kitSpd(1289),
    originSubs: [sub1("All Damage Dealt", 12), sub2("Skill Damage", 80)],
  },
  {
    id: "hero-21",
    name: "Interstellar Hunteress - Patricia",
    faction: "Transcendence",
    heroClass: "Ranger",
    icon: hero21,
    ...kitSpd(1292),
    originSubs: [sub1("Skill Damage", 80), sub2("All Damage Dealt", 12)],
  },
  {
    id: "hero-22",
    name: "Infinite Era - Alikita",
    faction: "Transcendence",
    heroClass: "Mage",
    icon: hero22,
    ...kitSpd(1289),
    originSubs: [sub1("All Damage Dealt", 12), sub2("All Damage Dealt", 12)],
  },
  {
    id: "hero-23",
    name: "Lady of Blossom Realm - Melissa",
    faction: "Transcendence",
    heroClass: "Priest",
    icon: hero23,
    ...kitSpd(1281),
    originSubs: [sub1("Skill Damage", 500), sub2("Precision", 40)],
  },
  {
    id: "hero-24",
    name: "Roseheart Fanatic - Williams",
    faction: "Transcendence",
    heroClass: "Ranger",
    icon: hero24,
    ...kitSpd(1292),
    originSubs: [sub1("All Damage Dealt", 14), sub2("Precision", 20)],
  },
  {
    id: "hero-25",
    name: "King of Abysmal Sea - Norton Haig",
    faction: "Transcendence",
    heroClass: "Warrior",
    icon: hero25,
    ...kitSpd(1284),
    originSubs: [sub1("Precision", 40), sub2("All Damage Dealt", 12)],
  },
  {
    id: "hero-26",
    name: "Great Sage - Sun Wukong",
    faction: "Transcendence",
    heroClass: "Warrior",
    icon: hero26,
    ...kitSpd(1280),
    originSubs: [sub1("All Damage Dealt", 12), sub2("Precision", 40)],
  },
  {
    id: "hero-27",
    name: "Count of Nightmare - Finn",
    faction: "Transcendence",
    heroClass: "Assassin",
    icon: hero27,
    ...kitSpd(1292),
    originSubs: [sub1("All Damage Dealt", 12), sub2("Precision", 40)],
  },
  {
    id: "hero-28",
    name: "Cosmic Speedster - Sylvie",
    faction: "Transcendence",
    heroClass: "Warrior",
    icon: hero28,
    ...kitSpd(1284),
    originSubs: [sub1("Precision", 40), sub2("All Damage Dealt", 12)],
  },
  {
    id: "hero-29",
    name: "Stygian Twilight - Vespera",
    faction: "Transcendence",
    heroClass: "Priest",
    icon: hero29,
    ...kitSpd(1289),
    originSubs: [sub1("All Damage Dealt", 12), sub2("Precision", 40)],
  },
  {
    id: "hero-30",
    name: "Weaver of Life - Ignacia",
    faction: "Transcendence",
    heroClass: "Mage",
    icon: hero30,
    ...kitSpd(1291),
    originSubs: [sub1("Crit", 10), sub2("Precision", 40)],
  },
  {
    id: "hero-31",
    name: "Ironcore Mecha - Basilisk",
    faction: "Transcendence",
    heroClass: "Ranger",
    icon: hero31,
    ...kitSpd(1296),
    originSubs: [sub1("All Damage Dealt", 12), sub2("Precision", 20)],
  },
  {
    id: "hero-32",
    name: "Star-devouring Bloom - Madeleine",
    faction: "Transcendence",
    heroClass: "Priest",
    icon: hero32,
    ...kitSpd(1284),
    originSubs: [sub1("All Damage Dealt", 12), sub2("Precision", 20)],
  },
  {
    id: "hero-33",
    name: "Equipoise Arbiter - Oscar",
    faction: "Transcendence",
    heroClass: "Mage",
    icon: hero33,
    ...kitSpd(1280),
    originSubs: [sub1("All Damage Dealt", 12), sub2("Precision", 20)],
  },
  {
    id: "hero-34",
    name: "Purifying Tide - Mareia",
    faction: "Transcendence",
    heroClass: "Mage",
    icon: hero34,
    ...kitSpd(1294),
    originSubs: [sub1("All Damage Dealt", 12), sub2("Precision", 20)],
  },
  {
    id: "hero-35",
    name: "Void Executor - Umbrion",
    faction: "Transcendence",
    heroClass: "Assassin",
    icon: hero35,
    ...kitSpd(1292),
    originSubs: [sub1("All Damage Dealt", 12), sub2("Precision", 20)],
  },
  {
    id: "hero-36",
    name: "The Darkstar Aberrant - Erskor",
    faction: "Transcendence",
    heroClass: "Warrior",
    icon: hero36,
    ...kitSpd(1284),
    originSubs: [sub1("All Damage Dealt", 12), sub2("Precision", 20)],
  },
  {
    id: "hero-37",
    name: "Priestess of the Beyond - Lethia",
    faction: "Transcendence",
    heroClass: "Priest",
    icon: hero37,
    ...kitSpd(1280),
    originSubs: [sub1("All Damage Dealt", 12), sub2("Precision", 20)],
  },
];

export const STAT_HERO_BY_ID = Object.fromEntries(
  STAT_HEROES.map((hero) => [hero.id, hero])
);

import {
  GEAR_BY_ID,
  GEAR_OPTIONS,
  GEAR_SLOTS,
  SOUL_STONE_CATEGORIES,
  SOUL_STONE_OPTIONS,
  formatGearStats,
  formatStoneStat,
  gearIdsForSameLevel,
  gearOf,
  gearOptionsForSlot,
  gearSlotDef,
  gearStageLabel,
  stoneStatTone,
} from "./gearCatalog";

export {
  GEAR_BY_ID,
  GEAR_OPTIONS,
  GEAR_SLOTS,
  SOUL_STONE_CATEGORIES,
  SOUL_STONE_OPTIONS,
  formatGearStats,
  formatStoneStat,
  gearIdsForSameLevel,
  gearOf,
  gearOptionsForSlot,
  gearSlotDef,
  gearStageLabel,
  stoneStatTone,
};

/**
 * Enable icons in attachment order after the imprint list.
 * Enable 4 uses the same choices as Enable 1.
 * Enable 5 · D unlocks at infusion 13+.
 */
export const ENABLE_OPTIONS = [
  { id: "en-1a", label: "Enable 1/4 · A", icon: enable01 },
  { id: "en-1b", label: "Enable 1/4 · B", icon: enable02 },
  { id: "en-1c", label: "Enable 1/4 · C", icon: enable03 },
  { id: "en-2a", label: "Enable 2 · A", icon: enable04 },
  { id: "en-2b", label: "Enable 2 · B", icon: enable06 },
  { id: "en-2c", label: "Enable 2 · C", icon: enable05 },
  { id: "en-3a", label: "Enable 3 · A", icon: enable07 },
  { id: "en-3b", label: "Enable 3 · B", icon: enable08 },
  { id: "en-3c", label: "Enable 3 · C", icon: enable09 },
  { id: "en-3d", label: "Enable 3 · D", icon: enable10 },
  { id: "en-3e", label: "Enable 3 · E", icon: enable11 },
  { id: "en-3f", label: "Enable 3 · F", icon: enable12 },
  { id: "en-5a", label: "Enable 5 · A", icon: enable13 },
  { id: "en-5b", label: "Enable 5 · B", icon: enable14 },
  { id: "en-5c", label: "Enable 5 · C", icon: enable15 },
  { id: "en-5d", label: "Enable 5 · D", icon: enable16 },
];

export const ENABLE_BY_ID = Object.fromEntries(
  ENABLE_OPTIONS.map((row) => [row.id, row])
);

/** Per enable circle (1–5): which choices appear in the popup. */
export const ENABLE_SLOT_OPTION_IDS = [
  ["en-1a", "en-1b", "en-1c"],
  ["en-2a", "en-2b", "en-2c"],
  ["en-3a", "en-3b", "en-3c", "en-3d", "en-3e", "en-3f"],
  ["en-1a", "en-1b", "en-1c"],
  ["en-5a", "en-5b", "en-5c", "en-5d"],
];

/** Enable 5 · D only appears once infusion reaches this level. */
export const ENABLE_5D_UNLOCK_INFUSION = 13;

const enableFlat = (stat, value) => ({ stat, value, unit: "" });
const enablePct = (stat, value) => ({ stat, value, unit: "%" });

/**
 * Resolve enable option stats for a slot at the hero's infusion level.
 * Enable 1 upgrades at infusion 1 / 2 / 4; Enable 4 mirrors at 10 / 11.
 */
export function resolveEnableStats(optionId, enableSlotIndex, infusionLevel) {
  const infusion = Math.max(0, Math.round(Number(infusionLevel)) || 0);
  const slot = Number(enableSlotIndex);
  const rows = [];

  if (optionId === "en-2c") {
    rows.push(enablePct("Effect of Being Healed", 15));
    return rows;
  }

  const isEnable1 = slot === 0;
  const isEnable4 = slot === 3;
  if (!isEnable1 && !isEnable4) return rows;

  const speedTier = isEnable1
    ? [
        { at: 2, speed: 80 },
        { at: 1, speed: 30 },
        { at: 0, speed: 20 },
      ]
    : [
        { at: 11, speed: 80 },
        { at: 10, speed: 30 },
        { at: 0, speed: 20 },
      ];
  const optBoostAt = isEnable1 ? 2 : 11;

  if (optionId === "en-1a") {
    if (infusion >= optBoostAt) {
      rows.push(enablePct("All Damage Reduction", 20));
    }
    return rows;
  }
  if (optionId === "en-1b") {
    if (infusion >= optBoostAt) rows.push(enablePct("Precision", 20));
    return rows;
  }
  if (optionId === "en-1c") {
    const tier = speedTier.find((row) => infusion >= row.at) || speedTier.at(-1);
    rows.push(enableFlat("Speed", tier.speed));
    if (isEnable1 && infusion >= 4) {
      rows.push(enablePct("Effect of Being Healed", 22));
    }
    return rows;
  }

  return rows;
}

export function enableOptionsForSlot(slotIndex, infusionLevel = 0) {
  const ids = ENABLE_SLOT_OPTION_IDS[slotIndex] || [];
  const infusion = Math.max(0, Math.round(Number(infusionLevel)) || 0);
  return ids
    .filter((id) => {
      if (id === "en-5d" && infusion < ENABLE_5D_UNLOCK_INFUSION) return false;
      return true;
    })
    .map((id) => {
      const base = ENABLE_BY_ID[id];
      if (!base) return null;
      return {
        ...base,
        stats: resolveEnableStats(id, slotIndex, infusion),
      };
    })
    .filter(Boolean);
}

export function enableOf(id) {
  return ENABLE_BY_ID[id] || null;
}

/** Imprints: choose 3 of these 10; no duplicates on one hero. */
export const IMPRINT_OPTIONS = [
  { id: "armor", name: "Armor", percent: 80, icon: imprint01 },
  { id: "armor-break", name: "Armor Break", percent: 60, icon: imprint02 },
  { id: "precision", name: "Precision", percent: 60, icon: imprint03 },
  { id: "block", name: "Block", percent: 70, icon: imprint04 },
  { id: "control-immunity", name: "Control Immunity", percent: 35, icon: imprint05 },
  { id: "damage-reduction", name: "Damage Reduction", percent: 35, icon: imprint06 },
  { id: "crit", name: "Crit", percent: 35, icon: imprint07 },
  { id: "crit-damage", name: "Crit Damage", percent: 60, icon: imprint08 },
  { id: "holy-damage", name: "Holy Damage", percent: 30, icon: imprint09 },
  { id: "skill-damage", name: "Skill Damage", percent: 100, icon: imprint10 },
];

export const IMPRINT_BY_ID = Object.fromEntries(
  IMPRINT_OPTIONS.map((row) => [row.id, row])
);

export function imprintOf(id) {
  return IMPRINT_BY_ID[id] || null;
}

export function defaultEnables() {
  return ENABLE_SLOT_OPTION_IDS.map((ids) => ids[0] || null);
}

export function defaultImprints() {
  return Array(IMPRINT_COUNT).fill(null);
}

import {
  MONSTER_OPTIONS,
  monsterOf,
  normalizeMonster,
  defaultMonsterSetup,
} from "./monsterCatalog";
import {
  defaultHeroProgress,
  normalizeHeroProgress,
} from "./heroProgress";
import {
  defaultCloudIsland,
  defaultTenants,
  normalizeCloudIsland,
  normalizeTenants,
} from "./tenantsCloud";
import { defaultSkin, normalizeSkin } from "./skins";
import { defaultFrame, normalizeFrame } from "./frames";
import { normalizeCombatRound, normalizeGameModeId } from "./gameModes";
import { defaultGuildTech, normalizeGuildTech } from "./guildTech";
import { defaultStarspawns, normalizeStarspawns } from "./starspawns";
import { defaultSigils, normalizeSigils } from "./sigils";
import { defaultTrain, normalizeTrain } from "./trainStats";

export {
  MONSTER_OPTIONS,
  monsterOf,
  normalizeMonster,
  defaultMonsterSetup,
};

export const STORAGE_KEY = "ih-stat-calculator";
export const BACKUP_STORAGE_KEY = "ih-stat-calculator-backup";

export function emptySlot() {
  return {
    heroId: null,
    gear: Array(GEAR_COUNT).fill(null),
    enables: Array(ENABLE_COUNT).fill(null),
    imprints: Array(IMPRINT_COUNT).fill(null),
    tenants: defaultTenants(),
    skin: defaultSkin(),
    progress: defaultHeroProgress(),
  };
}

export function emptyBoard() {
  return {
    monster: null,
    frame: defaultFrame(),
    cloudIsland: defaultCloudIsland(),
    gameModeId: null,
    combatRound: "start",
    guildTech: defaultGuildTech(),
    starspawns: defaultStarspawns(),
    sigils: defaultSigils(),
    train: defaultTrain(),
    slots: Array.from({ length: SLOT_COUNT }, emptySlot),
  };
}

export function newLineupId() {
  return typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `lineup-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function cloneBoard(board) {
  const src = board && typeof board === "object" ? board : emptyBoard();
  // Legacy: tenants used to be board-wide — copy onto slots that lack their own.
  const legacyTenants = Array.isArray(src.tenants) ? src.tenants : null;
  return {
    monster: normalizeMonster(src.monster, src.monsterId),
    frame: normalizeFrame(src.frame),
    cloudIsland: normalizeCloudIsland(src.cloudIsland),
    gameModeId: normalizeGameModeId(src.gameModeId),
    combatRound: normalizeCombatRound(src.combatRound),
    guildTech: normalizeGuildTech(src.guildTech),
    starspawns: normalizeStarspawns(src.starspawns),
    sigils: normalizeSigils(src.sigils),
    train: normalizeTrain(src.train),
    slots: Array.from({ length: SLOT_COUNT }, (_, index) => {
      const slot = src.slots?.[index] || emptySlot();
      const slotTenants =
        slot.tenants != null ? slot.tenants : legacyTenants;
      return {
        heroId: STAT_HERO_BY_ID[slot.heroId] ? slot.heroId : null,
        gear: Array.from({ length: GEAR_COUNT }, (_, i) => {
          const id = slot.gear?.[i] || null;
          return gearOf(id) ? id : null;
        }),
        enables: Array.from({ length: ENABLE_COUNT }, (_, i) => {
          const id = slot.enables?.[i] || null;
          if (!enableOf(id)) return null;
          const infusion = normalizeHeroProgress(slot.progress).infusion;
          if (
            id === "en-5d" &&
            (i !== 4 || infusion < ENABLE_5D_UNLOCK_INFUSION)
          ) {
            return null;
          }
          return id;
        }),
        imprints: Array.from({ length: IMPRINT_COUNT }, (_, i) => {
          const id = slot.imprints?.[i] || null;
          return imprintOf(id) ? id : null;
        }),
        tenants: normalizeTenants(slotTenants),
        skin: normalizeSkin(slot.skin),
        progress: normalizeHeroProgress(slot.progress),
      };
    }),
  };
}

export function normalizeStatCalculator(raw) {
  const src = raw && typeof raw === "object" ? raw : {};
  const board = cloneBoard(src.board);
  const lineups = Array.isArray(src.lineups)
    ? src.lineups
        .map((row) => {
          if (!row || typeof row !== "object") return null;
          const name = String(row.name || "").trim();
          if (!name) return null;
          return {
            id: String(row.id || newLineupId()),
            name,
            board: cloneBoard(row.board),
          };
        })
        .filter(Boolean)
    : [];
  return {
    board,
    lineups,
    activeLineupId:
      lineups.some((row) => row.id === src.activeLineupId)
        ? src.activeLineupId
        : null,
  };
}

export function defaultStatCalculator() {
  return normalizeStatCalculator({});
}

export function hasStatCalculatorProgress(raw) {
  const state = normalizeStatCalculator(raw);
  if (state.lineups.length) return true;
  if (state.board.monster) return true;
  return state.board.slots.some((slot) => Boolean(slot.heroId));
}

export function readStatCalculator() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return normalizeStatCalculator(raw ? JSON.parse(raw) : {});
  } catch {
    return defaultStatCalculator();
  }
}

export function writeStatCalculator(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(normalizeStatCalculator(state)));
  } catch {
    /* ignore */
  }
}

/** Keep a recoverable copy before Clear board / server overwrite. */
export function backupStatCalculator(state) {
  try {
    if (!hasStatCalculatorProgress(state)) return;
    localStorage.setItem(
      BACKUP_STORAGE_KEY,
      JSON.stringify({
        savedAt: Date.now(),
        state: normalizeStatCalculator(state),
      })
    );
  } catch {
    /* ignore */
  }
}

export function readStatCalculatorBackup() {
  try {
    const raw = localStorage.getItem(BACKUP_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const state = normalizeStatCalculator(parsed?.state || parsed || {});
    if (!hasStatCalculatorProgress(state)) return null;
    return { savedAt: Number(parsed?.savedAt) || null, state };
  } catch {
    return null;
  }
}

export function heroOf(heroId) {
  return STAT_HERO_BY_ID[heroId] || null;
}

export function optionById(list, id) {
  return list.find((row) => row.id === id) || null;
}

export function slotTitle(index) {
  return SLOT_TITLES[index] || `Slot ${index + 1}`;
}

export function patchSlot(board, slotIndex, partial) {
  const next = cloneBoard(board);
  next.slots[slotIndex] = {
    ...next.slots[slotIndex],
    ...partial,
  };
  return next;
}

export function clearSlot(board, slotIndex) {
  return patchSlot(board, slotIndex, emptySlot());
}

export function setSlotListValue(board, slotIndex, key, listIndex, value) {
  const next = cloneBoard(board);
  const list = [...next.slots[slotIndex][key]];
  list[listIndex] = value;
  next.slots[slotIndex] = {
    ...next.slots[slotIndex],
    [key]: list,
  };
  return next;
}
