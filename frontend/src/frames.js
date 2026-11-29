import frameProg01 from "./assets/stats/frames/frame-prog-01.png";
import frameProg02 from "./assets/stats/frames/frame-prog-02.png";
import frameProg03 from "./assets/stats/frames/frame-prog-03.png";
import frameProg04 from "./assets/stats/frames/frame-prog-04.png";
import frameProg05 from "./assets/stats/frames/frame-prog-05.png";
import frameProg06 from "./assets/stats/frames/frame-prog-06.png";
import frameProg07 from "./assets/stats/frames/frame-prog-07.png";
import frameProg08 from "./assets/stats/frames/frame-prog-08.png";
import frameCi06 from "./assets/stats/frames/frame-ci-06.png";
import frameCi05 from "./assets/stats/frames/frame-ci-05.png";
import frameCi04 from "./assets/stats/frames/frame-ci-04.png";
import frameCi03 from "./assets/stats/frames/frame-ci-03.png";
import frameCi07a from "./assets/stats/frames/frame-ci-07-a.png";
import frameCi07b from "./assets/stats/frames/frame-ci-07-b.png";
import frameCi07c from "./assets/stats/frames/frame-ci-07-c.png";
import frameAdr1 from "./assets/stats/frames/frame-adr-08-1.png";
import frameAdr2 from "./assets/stats/frames/frame-adr-08-2.png";
import frameAdr3 from "./assets/stats/frames/frame-adr-08-3.png";
import frameAdr4 from "./assets/stats/frames/frame-adr-08-4.png";
import frameAdr5 from "./assets/stats/frames/frame-adr-08-5.png";
import frameAdr6 from "./assets/stats/frames/frame-adr-08-6.png";
import frameAdr7 from "./assets/stats/frames/frame-adr-08-7.png";

/** Full progressive frame pool (image 3 order). */
export const FRAME_PROG_STATS = [
  { stat: "Attack", value: 8, unit: "%" },
  { stat: "HP", value: 14, unit: "%" },
  { stat: "Crit", value: 9, unit: "%" },
  { stat: "Control Immunity", value: 9, unit: "%" },
  { stat: "All Damage Reduction", value: 6, unit: "%" },
  { stat: "All Damage Dealt", value: 6, unit: "%" },
  { stat: "Speed", value: 30, unit: "" },
  { stat: "Dodge", value: 10, unit: "%" },
  { stat: "Control Immunity Offset", value: 10, unit: "%" },
  { stat: "Dodge Offset", value: 10, unit: "%" },
];

function pct(stat, value) {
  return { stat, value, unit: "%" };
}

function progStats(count) {
  return FRAME_PROG_STATS.slice(0, count).map((row) => ({ ...row }));
}

/**
 * Avatar frames. Progressive set unlocks stats 3→10 from FRAME_PROG_STATS;
 * other sets are CI-only or ADR-only.
 */
export const FRAMES = [
  {
    id: "prog-01",
    name: "Frame · Attack / HP / Crit",
    group: "progressive",
    icon: frameProg01,
    stats: progStats(3),
  },
  {
    id: "prog-02",
    name: "Frame · + Control Immunity",
    group: "progressive",
    icon: frameProg02,
    stats: progStats(4),
  },
  {
    id: "prog-03",
    name: "Frame · + All Damage Reduction",
    group: "progressive",
    icon: frameProg03,
    stats: progStats(5),
  },
  {
    id: "prog-04",
    name: "Frame · + All Damage Dealt",
    group: "progressive",
    icon: frameProg04,
    stats: progStats(6),
  },
  {
    id: "prog-05",
    name: "Frame · + Speed",
    group: "progressive",
    icon: frameProg05,
    stats: progStats(7),
  },
  {
    id: "prog-06",
    name: "Frame · + Dodge",
    group: "progressive",
    icon: frameProg06,
    stats: progStats(8),
  },
  {
    id: "prog-07",
    name: "Frame · + CI Offset",
    group: "progressive",
    icon: frameProg07,
    stats: progStats(9),
  },
  {
    id: "prog-08",
    name: "Frame · Full set",
    group: "progressive",
    icon: frameProg08,
    stats: progStats(10),
  },

  {
    id: "ci-06",
    name: "Frame · CI 6%",
    group: "ci",
    icon: frameCi06,
    stats: [pct("Control Immunity", 6)],
  },
  {
    id: "ci-05",
    name: "Frame · CI 5%",
    group: "ci",
    icon: frameCi05,
    stats: [pct("Control Immunity", 5)],
  },
  {
    id: "ci-04",
    name: "Frame · CI 4%",
    group: "ci",
    icon: frameCi04,
    stats: [pct("Control Immunity", 4)],
  },
  {
    id: "ci-03",
    name: "Frame · CI 3%",
    group: "ci",
    icon: frameCi03,
    stats: [pct("Control Immunity", 3)],
  },
  {
    id: "ci-07-a",
    name: "Frame · CI 7%",
    group: "ci",
    icon: frameCi07a,
    stats: [pct("Control Immunity", 7)],
  },
  {
    id: "ci-07-b",
    name: "Frame · CI 7%",
    group: "ci",
    icon: frameCi07b,
    stats: [pct("Control Immunity", 7)],
  },
  {
    id: "ci-07-c",
    name: "Frame · CI 7%",
    group: "ci",
    icon: frameCi07c,
    stats: [pct("Control Immunity", 7)],
  },

  {
    id: "adr-08-1",
    name: "Frame · ADR 8%",
    group: "adr",
    icon: frameAdr1,
    stats: [pct("All Damage Reduction", 8)],
  },
  {
    id: "adr-08-2",
    name: "Frame · ADR 8%",
    group: "adr",
    icon: frameAdr2,
    stats: [pct("All Damage Reduction", 8)],
  },
  {
    id: "adr-08-3",
    name: "Frame · ADR 8%",
    group: "adr",
    icon: frameAdr3,
    stats: [pct("All Damage Reduction", 8)],
  },
  {
    id: "adr-08-4",
    name: "Frame · ADR 8%",
    group: "adr",
    icon: frameAdr4,
    stats: [pct("All Damage Reduction", 8)],
  },
  {
    id: "adr-08-5",
    name: "Frame · ADR 8%",
    group: "adr",
    icon: frameAdr5,
    stats: [pct("All Damage Reduction", 8)],
  },
  {
    id: "adr-08-6",
    name: "Frame · ADR 8%",
    group: "adr",
    icon: frameAdr6,
    stats: [pct("All Damage Reduction", 8)],
  },
  {
    id: "adr-08-7",
    name: "Frame · ADR 8%",
    group: "adr",
    icon: frameAdr7,
    stats: [pct("All Damage Reduction", 8)],
  },
];

export const FRAME_BY_ID = Object.fromEntries(FRAMES.map((row) => [row.id, row]));

export const FRAME_GROUPS = [
  { id: "progressive", label: "Progressive (+9)" },
  { id: "ci", label: "Control Immunity" },
  { id: "adr", label: "All Damage Reduction" },
];

export function frameOf(frameId) {
  return FRAME_BY_ID[frameId] || null;
}

export function defaultFrame() {
  return { frameId: null };
}

export function normalizeFrame(raw) {
  const src = raw && typeof raw === "object" ? raw : {};
  const frameId = FRAME_BY_ID[src.frameId] ? src.frameId : null;
  return { frameId };
}

export function formatFrameStat(row) {
  if (!row) return "";
  const n = Number(row.value);
  if (!Number.isFinite(n)) return row.stat;
  return row.unit === "%" ? `+${n}% ${row.stat}` : `+${n} ${row.stat}`;
}

export function collectFrameStatRows(frame) {
  const data = normalizeFrame(frame);
  const def = frameOf(data.frameId);
  if (!def) return [];
  return def.stats.map((row) => ({ ...row }));
}
