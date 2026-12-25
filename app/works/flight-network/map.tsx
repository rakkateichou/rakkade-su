"use client";

import { useState } from "react";
import { nearest } from "../_components/scatter";
import { beijing, land, lastStops, perth } from "../_data/flights";

const stops = lastStops.map(([name, x, y, via, straight, examples]) => ({
  name,
  x,
  y,
  via,
  straight,
  examples,
  total: via + straight,
}));
const most = stops[0].total;

type Spot = { x: number; y: number };

/** The land is an 80 by 48 grid, so percentages become grid squares. */
function curve(from: Spot, to: Spot) {
  const [x1, y1] = [from.x * 0.8, from.y * 0.48];
  const [x2, y2] = [to.x * 0.8, to.y * 0.48];
  const bend = x1 < x2 ? 0.18 : -0.18;
  const cx = (x1 + x2) / 2 - (y1 - y2) * bend;
  const cy = (y1 + y2) / 2 - Math.abs(x1 - x2) * 0.18;

  return `M${x1.toFixed(1)} ${y1.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

function describe({ name, via, straight, examples }: (typeof stops)[number]) {
  const places = new Intl.ListFormat("en-GB", { type: "disjunction" }).format(
    examples,
  );
  const first = `${via} ${via === 1 ? "route stops" : "routes stop"} somewhere else first, ${via > examples.length ? `such as ${places}` : `in ${places}`}.`;

  return straight
    ? `${first} One more flies from Beijing straight to ${name}.`
    : `${first} Beijing has no direct flight to ${name}.`;
}

export default function FlightMap() {
  const [selected, setSelected] = useState(0);
  const stop = stops[selected];

  return (
    <div className="flex flex-col gap-4">
      <div
        className="relative -mx-2 aspect-[80/48] cursor-pointer overflow-hidden select-none sm:mx-0"
        onPointerDown={(event) => setSelected(nearest(event, stops))}
        onPointerMove={(event) =>
          event.pointerType === "mouse" && setSelected(nearest(event, stops))
        }
      >
        <svg
          viewBox="0 0 80 48"
          fill="none"
          className="absolute inset-0 size-full"
          aria-hidden="true"
        >
          <path d={land} fill="#33283f" shapeRendering="crispEdges" />
          {stops.map((other, i) => (
            <path
              key={other.name}
              d={curve(other, perth)}
              className={i === selected ? "stroke-white" : "stroke-sakura-3"}
              strokeOpacity={i === selected ? 1 : 0.55}
              strokeWidth={1 + (other.total / most) * 4}
              vectorEffect="non-scaling-stroke"
            />
          ))}
          <path
            d={curve(beijing, stop)}
            stroke="#fff"
            strokeWidth="2"
            strokeDasharray="2 5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        {stops.map((other, i) => (
          <span
            key={other.name}
            style={{ left: `${other.x}%`, top: `${other.y}%` }}
            className={`ring-ink absolute -translate-1/2 ring-2 ${i === selected ? "z-10 size-3 bg-white" : "bg-sakura-2 size-1.5 sm:size-2"}`}
          />
        ))}
        {[
          { name: "Beijing", ...beijing, side: "left-3 -translate-y-1/2" },
          { name: "Perth", ...perth, side: "top-2 right-0" },
        ].map(({ name, x, y, side }) => (
          <span
            key={name}
            style={{ left: `${x}%`, top: `${y}%` }}
            className="absolute z-10"
          >
            <span className="bg-sakura-4 ring-ink absolute size-3 -translate-1/2 ring-2" />
            <span
              className={`font-pixel absolute text-xl leading-none sm:text-3xl ${side}`}
            >
              {name}
            </span>
          </span>
        ))}
      </div>
      <p className="min-h-16 text-sm leading-snug sm:min-h-11 sm:text-base sm:leading-snug">
        <strong className="font-semibold">
          {stop.name}, {stop.total} of 650.
        </strong>{" "}
        <span className="text-white/75">{describe(stop)}</span>
      </p>
      <ul className="grid grid-cols-2 gap-x-4 sm:grid-cols-4">
        {stops.map((other, i) => (
          <li key={other.name}>
            <button
              type="button"
              aria-pressed={i === selected}
              onClick={() => setSelected(i)}
              onFocus={() => setSelected(i)}
              className="w-full cursor-pointer py-1.5 text-left text-sm"
            >
              <span className="flex justify-between gap-2">
                <span className={i === selected ? "" : "text-white/75"}>
                  {other.name}
                </span>
                <span className="tabular-nums">{other.total}</span>
              </span>
              <span
                style={{ width: `${(other.total / most) * 100}%` }}
                className={`mt-1 block h-1 min-w-0.5 ${i === selected ? "bg-white" : "bg-sakura-3"}`}
              />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
