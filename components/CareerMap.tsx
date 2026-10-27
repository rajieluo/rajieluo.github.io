// The career drawn as a transit line: education blue, work green, product orange.
// Desktop gets the drawn map; phones get the same route as a vertical list.

const BLUE = "#5b8cff";
const GREEN = "#22b573";
const ORANGE = "#ff7a3d";

type Seg = { d: string; color: string; delay: number };
const segments: Seg[] = [
  { d: "M70 180 H400 L440 120", color: BLUE, delay: 0 },
  { d: "M440 120 H640 L680 180", color: GREEN, delay: 0.25 },
  { d: "M680 180 H790 L830 120", color: BLUE, delay: 0.5 },
  { d: "M748 180 V232", color: GREEN, delay: 0.62 },
  { d: "M830 120 H1188", color: GREEN, delay: 0.75 },
  { d: "M1090 120 L1130 64 H1188", color: ORANGE, delay: 1.05 },
];

type Stop = {
  href: string;
  name: string;
  detail: string;
  x: number;
  y: number;
  color: string;
  label: { x: number; nameY: number; detailY: number; end?: boolean; big?: boolean };
  delay: number;
  small?: boolean;
  interchange?: boolean;
};

const stops: Stop[] = [
  { href: "#education", name: "Penn", detail: "BSE, 2014 to 2018", x: 70, y: 180, color: BLUE, label: { x: 70, nameY: 222, detailY: 245 }, delay: 0.1 },
  { href: "#sbb", name: "SBB Research Group", detail: "2018 to 2021", x: 440, y: 120, color: GREEN, label: { x: 440, nameY: 84, detailY: 62 }, delay: 0.35 },
  { href: "#education", name: "Carnegie Mellon", detail: "MISM, 2021 to 2022", x: 680, y: 180, color: BLUE, label: { x: 664, nameY: 222, detailY: 245, end: true }, delay: 0.6 },
  { href: "#amazon", name: "Amazon", detail: "Intern, 2022", x: 748, y: 236, color: GREEN, label: { x: 768, nameY: 242, detailY: 263 }, delay: 0.72, small: true },
  { href: "#jpmorgan", name: "JPMorgan Chase", detail: "2023 to now", x: 831, y: 120, color: GREEN, label: { x: 815, nameY: 84, detailY: 62, big: true }, delay: 0.85, interchange: true },
  { href: "#cardcata", name: "CardCata", detail: "Branch, 2026", x: 1188, y: 64, color: ORANGE, label: { x: 1166, nameY: 30, detailY: 50, end: true }, delay: 1.25 },
];

const listStops = [
  { href: "#jpmorgan", name: "JPMorgan Chase", detail: "2023 to now", line: "work" },
  { href: "#cardcata", name: "CardCata", detail: "Founder, 2026 to now", line: "prod" },
  { href: "#education", name: "Carnegie Mellon", detail: "MISM, 2021 to 2022, with an Amazon internship", line: "edu" },
  { href: "#sbb", name: "SBB Research Group", detail: "2018 to 2021", line: "work" },
  { href: "#education", name: "Penn", detail: "BSE, 2014 to 2018", line: "edu" },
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
            <path key={s.d} d={s.d} pathLength={1} style={{ stroke: s.color, animationDelay: `${s.delay}s` }} />
          ))}
        </g>
        <rect className="terminus" x={1182} y={102} width={12} height={36} rx={3} style={{ fill: GREEN, animationDelay: "1.15s" }} />
        {stops.map((s) => (
          <a key={s.name} href={s.href} className="stop-link" style={{ animationDelay: `${s.delay}s` }}>
            {s.interchange ? (
              <rect className="ring" x={s.x - 16} y={s.y - 16} width={32} height={32} rx={16} style={{ stroke: s.color, strokeWidth: 8 }} />
            ) : (
              <circle className="ring" cx={s.x} cy={s.y} r={s.small ? 9 : 11} style={{ stroke: s.color }} />
            )}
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
          <li key={s.name} className={`ml-${s.line}`}>
            <a href={s.href}>{s.name}</a>
            <span>{s.detail}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
