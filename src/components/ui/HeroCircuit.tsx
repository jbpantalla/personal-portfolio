import type { CSSProperties } from "react";
import { heroPhrases } from "@/content/site";

type Point = [number, number];
type Chip = { x: number; y: number; lines: [string, string]; pins: number[] };
type Trace = { at: Point[]; /** Seconds before it draws in. */ delay?: number; /** Carries a repeating pulse. */ live?: boolean; /** Left out on phones. */ fan?: boolean };
/** A trace from chip `from` to the next chip: its pulse lands as that chip lights up. */
type Hop = { from: number; at: Point[] };
type Scene = {
  viewBox: [number, number, number, number];
  chip: { w: number; h: number; font: number };
  chips: Chip[];
  hops: Hop[];
  traces: Trace[];
  vias: Point[];
  parts?: { x: number; y: number; name: string }[];
};

const [embedded, software, iot, edge] = heroPhrases;
const split = (phrase: string, firstLine: string): [string, string] => [firstLine, phrase.slice(firstLine.length + 1)];
const chipLines = [split(embedded, "Embedded"), split(software, "Software"), split(iot, "Internet"), split(edge, "Edge AI &")];

const chips = (at: Point[], pins: number[]): Chip[] => at.map(([x, y], i) => ({ x, y, lines: chipLines[i], pins }));

// Both scenes are drawn 1:1 around x = 0, the centre of the page, and cropped by the hero's edges,
// so nothing scales. The text column stays left of x = 90 on the wide board.
const wide: Scene = {
  viewBox: [-960, 0, 1920, 1200],
  chip: { w: 140, h: 104, font: 15 },
  chips: chips([[140, 96], [348, 150], [140, 300], [348, 354]], [20, 42, 64, 86]),
  hops: [
    { from: 0, at: [[288, 116], [322, 116], [328, 122], [328, 164], [334, 170], [340, 170]] },
    { from: 0, at: [[288, 138], [310, 138], [316, 144], [316, 186], [322, 192], [340, 192]] },
    { from: 0, at: [[288, 160], [298, 160], [304, 166], [304, 208], [310, 214], [340, 214]] },
    { from: 1, at: [[370, 254], [370, 272], [322, 320], [288, 320]] },
    { from: 1, at: [[390, 254], [390, 274], [322, 342], [288, 342]] },
    { from: 1, at: [[410, 254], [410, 276], [322, 364], [288, 364]] },
    { from: 2, at: [[288, 386], [306, 386], [316, 396], [340, 396]] },
    { from: 2, at: [[230, 404], [230, 412], [236, 418], [340, 418]] },
    { from: 2, at: [[200, 404], [200, 424], [216, 440], [340, 440]] },
  ],
  traces: [
    // Inputs from the board edge, over the text and down into U1.
    { at: [[-960, 28], [74, 28], [112, 66], [112, 106], [122, 116], [132, 116]], live: true },
    { at: [[-960, 40], [62, 40], [100, 78], [100, 126], [112, 138], [132, 138]], delay: 0.1 },
    { at: [[-960, 52], [50, 52], [88, 90], [88, 128], [120, 160], [132, 160]], delay: 0.2, live: true },
    { at: [[190, 0], [190, 96]], delay: 0.3 },
    { at: [[210, 0], [210, 96]], delay: 0.35 },
    { at: [[400, 0], [400, 150]], delay: 0.4 },
    { at: [[420, 0], [420, 150]], delay: 0.45, live: true },
    // Outputs to the right edge.
    { at: [[496, 170], [530, 170], [570, 130], [960, 130]], delay: 0.6, live: true },
    { at: [[496, 192], [539, 192], [579, 152], [960, 152]], delay: 0.7 },
    { at: [[496, 214], [600, 214], [640, 254], [640, 300]], delay: 0.8 },
    { at: [[496, 236], [560, 236], [596, 272], [596, 300]], delay: 0.85 },
    { at: [[496, 374], [520, 374], [548, 346], [960, 346]], delay: 0.8, live: true },
    { at: [[496, 396], [529, 396], [557, 368], [960, 368]], delay: 0.9 },
    { at: [[496, 418], [560, 418], [600, 458], [960, 458]], delay: 1, live: true },
    { at: [[496, 440], [520, 440], [540, 460], [540, 1200]], delay: 1.1 },
    // Down to the title block.
    { at: [[390, 458], [390, 1200]], delay: 1, live: true },
    { at: [[410, 458], [410, 1200]], delay: 1.05 },
    { at: [[430, 458], [430, 540], [470, 580], [470, 1200]], delay: 1.1 },
    { at: [[132, 342], [124, 342], [112, 354], [112, 1200]], delay: 0.7, live: true },
    { at: [[132, 364], [128, 364], [124, 368], [124, 1200]], delay: 0.8 },
    // Left margin, outside the text column.
    { at: [[-960, 210], [-720, 210], [-660, 270], [-660, 540]], delay: 0.4, live: true },
    { at: [[-960, 226], [-729, 226], [-676, 279], [-676, 524]], delay: 0.5 },
    { at: [[-960, 420], [-800, 420], [-740, 480], [-740, 520]], delay: 0.6 },
  ],
  vias: [[640, 300], [596, 300], [-660, 540], [-676, 524], [-740, 520]],
  parts: [
    { x: 640, y: 172, name: "R1" },
    { x: 640, y: 200, name: "R2" },
    { x: 640, y: 540, name: "C1" },
    { x: -860, y: 300, name: "C2" },
  ],
};

const compact: Scene = {
  viewBox: [-512, 0, 1024, 224],
  chip: { w: 118, h: 60, font: 13 },
  chips: chips([[-136, 28], [18, 28], [-136, 124], [18, 124]], [14, 30, 46]),
  hops: [
    { from: 0, at: [[-12, 42], [12, 42]] },
    { from: 0, at: [[-12, 58], [12, 58]] },
    { from: 1, at: [[50, 88], [50, 98], [42, 106], [-42, 106], [-50, 114], [-50, 124]] },
    { from: 2, at: [[-12, 154], [12, 154]] },
    { from: 2, at: [[-12, 170], [12, 170]] },
  ],
  traces: [
    { at: [[-100, 0], [-100, 28]] },
    { at: [[-84, 0], [-84, 28]], live: true },
    { at: [[84, 0], [84, 28]], delay: 0.2 },
    { at: [[-100, 88], [-100, 124]], delay: 0.5 },
    { at: [[104, 88], [104, 124]], delay: 0.6 },
    { at: [[-100, 184], [-100, 208]], delay: 0.8 },
    { at: [[84, 184], [84, 208]], delay: 0.9 },
    { at: [[104, 184], [104, 194], [118, 208], [512, 208]], delay: 1, live: true },
    // Fan-out beyond the chips, only drawn from 640 px up.
    { at: [[-142, 42], [-164, 42], [-184, 22], [-512, 22]], delay: 0.2, fan: true },
    { at: [[-142, 58], [-170, 58], [-192, 36], [-512, 36]], delay: 0.3, live: true, fan: true },
    { at: [[-142, 154], [-176, 154], [-206, 184], [-512, 184]], delay: 0.6, fan: true },
    { at: [[-142, 170], [-178, 170], [-206, 198], [-512, 198]], delay: 0.7, live: true, fan: true },
    { at: [[142, 42], [164, 42], [184, 22], [512, 22]], delay: 0.4, live: true, fan: true },
    { at: [[142, 58], [170, 58], [200, 88], [512, 88]], delay: 0.5, fan: true },
    { at: [[142, 154], [170, 154], [200, 124], [512, 124]], delay: 0.8, live: true, fan: true },
    { at: [[142, 170], [178, 170], [198, 150], [260, 150]], delay: 0.9, fan: true },
  ],
  vias: [[-100, 208], [84, 208], [260, 150]],
};

const d = (at: Point[]) => "M" + at.map((p) => p.join(" ")).join("L");
const lengthOf = (at: Point[]) =>
  Math.ceil(at.slice(1).reduce((sum, [x, y], i) => sum + Math.hypot(x - at[i][0], y - at[i][1]), 0));
const vars = (v: Record<`--${string}`, string | number>) => v as CSSProperties;

function Board({ scene, className }: { scene: Scene; className: string }) {
  const { viewBox, chip, hops, traces, vias, parts = [] } = scene;
  const { w, h, font } = chip;
  return (
    <svg
      viewBox={viewBox.join(" ")}
      width={viewBox[2]}
      height={viewBox[3]}
      fill="none"
      className={`circuit absolute top-0 left-1/2 max-w-none -translate-x-1/2 ${className}`}
    >
      {[...traces, ...hops].map((t, i) => {
        const delay = "from" in t ? 0.3 + t.from * 0.3 : (t.delay ?? 0);
        const fan = "fan" in t && t.fan ? "max-sm:hidden" : "";
        return <path key={i} d={d(t.at)} className={`trace ${fan}`} style={vars({ "--l": lengthOf(t.at), "--d": `${delay}s` })} />;
      })}
      {traces.filter((t) => t.live).map((t, i) => {
        const l = lengthOf(t.at);
        return <path key={i} d={d(t.at)} className={`pulse ${t.fan ? "max-sm:hidden" : ""}`} style={vars({ "--l": l, "--t": `${Math.max(2.4, l / 200).toFixed(1)}s`, "--d": `${1.6 + (i % 4) * 0.7}s` })} />;
      })}
      {hops.map((t, i) => (
        <path key={i} d={d(t.at)} className="pulse hop" style={vars({ "--l": lengthOf(t.at), "--i": t.from })} />
      ))}
      {vias.map(([x, y]) => (
        <circle key={`${x} ${y}`} cx={x} cy={y} r="4" className="via" />
      ))}
      {parts.map((p) => (
        <g key={p.name} transform={`translate(${p.x} ${p.y})`}>
          <path d="M0 0h8v12h-8zM26 0h8v12h-8z" className="pad" />
          <path d="M11 -3h12M11 15h12" className="silk" />
          <text x="42" y="10" className="refdes">{p.name}</text>
        </g>
      ))}
      {scene.chips.map(({ x, y, lines, pins }, i) => {
        const label = lines.map((line, n) => (
          <text key={n} x="12" y={h / 2 + (n ? font + 1 : -2)} fontSize={font}>{line}</text>
        ));
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <path d={pins.map((p) => `M-8 ${p}h8M${w} ${p}h8`).join("")} className="pin" />
            <rect width={w} height={h} rx="3" className="chip" />
            <g className="chip-label">{label}</g>
            <g className="chip-lit" style={vars({ "--i": i })}>
              <rect x="-3" y="-3" width={w + 6} height={h + 6} rx="6" className="chip-halo" />
              <rect width={w} height={h} rx="3" className="chip-on" />
              {label}
            </g>
            <circle cx="10" cy="10" r="2.5" className="pin-one" />
            <text x={w - 10} y="15" textAnchor="end" className="refdes">{`U${i + 1}`}</text>
          </g>
        );
      })}
    </svg>
  );
}

/** The hero's decorative circuit. Static unless globals.css turns the animation on. */
export function HeroCircuit() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="bg-vias absolute inset-0" />
      {/* `invisible`, not `hidden`: both boards keep running, so chips and headline stay in step across a resize. */}
      <Board scene={compact} className="circuit-compact lg:invisible" />
      <Board scene={wide} className="circuit-wide invisible lg:visible" />
    </div>
  );
}
