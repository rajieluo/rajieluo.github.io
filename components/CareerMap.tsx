// The career drawn as a JR-style line map: education sky blue, work yellow-green, product orange.
// Each station carries its JR-style station number; JPMorgan Chase, where Roger is now, is the
// hub with its three-letter code. Desktop gets the drawn map; phones get the same route as a list.

import type { CSSProperties } from "react";
import type { Line } from "@/app/content";
import { HUB_CENTRE, HubSign, StationNumber } from "@/components/Signs";

const colour: Record<Line, string> = { work: "var(--work)", edu: "var(--edu)", prod: "var(--prod)" };

type Seg = { d: string; line: Line; delay: number };
const segments: Seg[] = [
  { d: "M70 180 H400 L440 120", line: "edu", delay: 0 },
  { d: "M440 120 H640 L680 180", line: "work", delay: 0.25 },
  { d: "M680 180 H790 L830 120", line: "edu", delay: 0.5 },
  { d: "M748 180 V236", line: "work", delay: 0.62 },
  { d: "M830 120 H1180", line: "work", delay: 0.75 },
  { d: "M1080 120 L1120 176 H1172", line: "prod", delay: 1.05 },
];

type Stop = {
  href: string;
  name: string;
  detail: string;
  x: number;
  y: number;
  line: Line;
  number: string;
  /** Square size in map units. */
  size: number;
  label: { x: number; nameY: number; detailY: number; end?: boolean; big?: boolean };
  delay: number;
  hub?: string;
};

const stops: Stop[] = [
  { href: "#education", name: "Penn", detail: "BSE, 2014 to 2018", x: 70, y: 180, line: "edu", number: "01", size: 50, label: { x: 45, nameY: 232, detailY: 254 }, delay: 0.1 },
  { href: "#sbb", name: "SBB Research Group", detail: "2018 to 2021", x: 440, y: 120, line: "work", number: "01", size: 50, label: { x: 415, nameY: 80, detailY: 58 }, delay: 0.35 },
  { href: "#education", name: "Carnegie Mellon", detail: "MISM, 2021 to 2022", x: 680, y: 180, line: "edu", number: "02", size: 50, label: { x: 705, nameY: 232, detailY: 254, end: true }, delay: 0.6 },
  { href: "#amazon", name: "Amazon", detail: "Intern, 2022", x: 748, y: 236, line: "work", number: "02", size: 46, label: { x: 781, nameY: 236, detailY: 257 }, delay: 0.72 },
  { href: "#jpmorgan", name: "JPMorgan Chase", detail: "2023 to now", x: 830, y: 120, line: "work", number: "03", size: 64, label: { x: 798, nameY: 54, detailY: 32, big: true }, delay: 0.85, hub: "JPM" },
  { href: "#cardcata", name: "CardCata", detail: "Project, 2026", x: 1172, y: 176, line: "prod", number: "01", size: 50, label: { x: 1197, nameY: 232, detailY: 254, end: true }, delay: 1.25 },
];

// Newest first. `seg` is the colour of the trunk segment below a stop: the line of the older station
// it leads down to, matching the drawn map. The exception is JPMorgan Chase: as on the map, the green
// work line runs on to the CardCata junction, and the trunk turns blue only below the branch.
const listStops: { href: string; name: string; detail: string; line: Line; number: string; seg?: Line }[] = [
  { href: "#jpmorgan", name: "JPMorgan Chase", detail: "2023 to now", line: "work", number: "03", seg: "work" },
  { href: "#cardcata", name: "CardCata", detail: "Founder, 2026 to now", line: "prod", number: "01", seg: "edu" },
  { href: "#education", name: "Carnegie Mellon", detail: "MISM, 2021 to 2022, with an Amazon internship", line: "edu", number: "02", seg: "work" },
  { href: "#sbb", name: "SBB Research Group", detail: "2018 to 2021", line: "work", number: "01", seg: "edu" },
  { href: "#education", name: "Penn", detail: "BSE, 2014 to 2018", line: "edu", number: "01" },
];

export default function CareerMap() {
  return (
    <div className="map" role="region" aria-labelledby="map-h">
      <h2 id="map-h" className="sr-only">
        Career map
      </h2>
      <svg
        className="map-svg"
        viewBox="0 0 1200 270"
        role="img"
        aria-label="Career map from 2014 to now: University of Pennsylvania, SBB Research Group, Carnegie Mellon with an Amazon internship, JPMorgan Chase, and the CardCata branch from 2026."
      >
        <g className="lines">
          {segments.map((s) => (
            <path key={s.d} d={s.d} pathLength={1} style={{ stroke: colour[s.line], animationDelay: `${s.delay}s` }} />
          ))}
        </g>
        <rect className="terminus" x={1174} y={102} width={12} height={36} rx={3} style={{ fill: colour.work, animationDelay: "1.15s" }} />
        {stops.map((s) => (
          <a key={s.name} href={s.href} className="stop-link" style={{ animationDelay: `${s.delay}s` }}>
            <g className="mark">
              {s.hub ? (
                <HubSign code={s.hub} line={s.line} number={s.number} size={s.size} x={s.x - s.size / 2} y={s.y - s.size * HUB_CENTRE} />
              ) : (
                <StationNumber line={s.line} number={s.number} size={s.size} x={s.x - s.size / 2} y={s.y - s.size / 2} />
              )}
            </g>
            <text className={`n${s.label.end ? " end" : ""}${s.label.big ? " big" : ""}`} x={s.label.x} y={s.label.nameY}>
              {s.name}
            </text>
            <text className={`y${s.label.end ? " end" : ""}`} x={s.label.x} y={s.label.detailY}>
              {s.detail}
            </text>
          </a>
        ))}
      </svg>
      <ol className="map-list" aria-label="Career map">
        {listStops.map((s) => (
          <li key={s.name} className={`ml-${s.line}`} style={s.seg ? ({ "--seg": colour[s.seg] } as CSSProperties) : undefined}>
            <StationNumber line={s.line} number={s.number} className="ml-mark" />
            <a href={s.href}>{s.name}</a>
            <span>{s.detail}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
