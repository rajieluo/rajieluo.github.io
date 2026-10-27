// JR East style station signs, drawn as SVG so they scale cleanly and can sit inside the map.
//
// StationNumber: a rounded square framed in the line colour, the line code over the stop number
// (or the line code alone, as JR's line symbol). HubSign: a major station's three-letter code
// on a black plate, with its station number set into the plate below it.
// Both work as standalone HTML elements and, given x and y, nested inside another SVG.

import { lineCode, type Line } from "@/app/content";

type Place = { x?: number; y?: number; size?: number; className?: string };

function Square({ line, number }: { line: Line; number?: string }) {
  return (
    <>
      <rect className="sn-frame" x={5.5} y={5.5} width={89} height={89} rx={14} />
      {number ? (
        <>
          <text className="sn-code" x={50} y={40}>
            {lineCode[line]}
          </text>
          <text className="sn-num" x={50} y={78}>
            {number}
          </text>
        </>
      ) : (
        <text className="sn-code sn-solo" x={50} y={64}>
          {lineCode[line]}
        </text>
      )}
    </>
  );
}

export function StationNumber({ line, number, x, y, size, className }: { line: Line; number?: string } & Place) {
  return (
    <svg
      className={`sn l-${line}${className ? ` ${className}` : ""}`}
      viewBox="0 0 100 100"
      x={x}
      y={y}
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
    >
      <Square line={line} number={number} />
    </svg>
  );
}

/** Height of a hub sign relative to its width. */
export const HUB_RATIO = 142 / 112;
/** Where the station number's centre sits, as a share of the hub sign's width, from its top. */
export const HUB_CENTRE = 86 / 112;

export function HubSign({ code, line, number, x, y, size, className }: { code: string; line: Line; number?: string } & Place) {
  return (
    <svg
      className={`hub${className ? ` ${className}` : ""}`}
      viewBox="0 0 112 142"
      x={x}
      y={y}
      width={size}
      height={size ? size * HUB_RATIO : undefined}
      aria-hidden="true"
      focusable="false"
    >
      <rect className="hub-plate" width={112} height={142} rx={16} />
      <text className="hub-code" x={56} y={28}>
        {code}
      </text>
      <svg className={`l-${line}`} x={6} y={36} width={100} height={100} viewBox="0 0 100 100">
        <Square line={line} number={number} />
      </svg>
    </svg>
  );
}
