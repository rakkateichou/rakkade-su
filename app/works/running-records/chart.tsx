"use client";

import { useState } from "react";
import Scatter, { type Dot } from "../_components/scatter";
import { countries, events } from "../_data/records";

const toX = (speed: number) => ((speed + 8.9) / 12.9) * 100;
const toY = (distance: number) => ((2.8 - distance) / 5.2) * 100;

const labels: Record<string, Dot["label"]> = {
  "United States": "below",
  "Cook Islands": "right",
  "Papua New Guinea": "right",
  "North Korea": "left",
  Kenya: "right",
  Samoa: "right",
};

const dots = countries.map(([name, speed, distance]) => ({
  name,
  x: toX(speed),
  y: toY(distance),
  label: labels[name],
}));

const all = countries.flatMap((country) => country[4]);
const slowest = Math.min(...all);
const fastest = Math.max(...all);
const along = (value: number) =>
  2 + ((value - slowest) / (fastest - slowest)) * 96;

export default function RecordsChart() {
  const [selected, setSelected] = useState(
    countries.findIndex(([name]) => name === "Australia"),
  );
  const [name, speed, distance, records, versusAverage] = countries[selected];
  const rank = countries.filter((country) => country[1] > speed).length + 1;
  const lean =
    Math.abs(distance) < 0.5
      ? "with no strong lean either way"
      : `leaning towards ${distance > 0 ? "distance" : "sprints"}`;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="mb-2 text-xs text-white/60">Better at distance</p>
        <Scatter
          label="54 countries by overall speed and by sprint or distance strength."
          dots={dots}
          selected={selected}
          onSelect={setSelected}
        >
          <div
            style={{ top: `${toY(0)}%` }}
            className="absolute inset-x-0 border-t border-white/10"
          />
          <div
            style={{ left: `${toX(0)}%` }}
            className="absolute inset-y-0 border-l border-white/10"
          />
        </Scatter>
        <p className="mt-1 flex justify-between text-xs text-white/60">
          <span>Better at sprints</span>
          <span>Faster overall</span>
        </p>
      </div>
      <div>
        <p className="min-h-10 text-sm leading-snug sm:min-h-0 sm:text-base sm:leading-snug">
          <strong className="font-semibold">{name}.</strong>{" "}
          <span className="text-white/75">
            Number {rank} of {countries.length} overall, {lean}.
          </span>
        </p>
        <ul className="mt-3 flex flex-col gap-1 text-sm">
          {events.map((event, i) => (
            <li key={event} className="flex items-center gap-3">
              <span className="w-16 shrink-0 text-white/75">{event}</span>
              <span className="relative h-6 flex-grow">
                {countries.map((country) => (
                  <span
                    key={country[0]}
                    style={{ left: `${along(country[4][i])}%` }}
                    className="absolute top-1 h-4 w-px bg-white/25"
                  />
                ))}
                <span
                  style={{ left: `${along(versusAverage[i])}%` }}
                  className="ring-ink bg-sakura-3 absolute top-1/2 size-3 -translate-1/2 ring-2 motion-safe:transition-[left] motion-safe:duration-300"
                />
              </span>
              <span className="w-14 shrink-0 text-right tabular-nums">
                {records[i]}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-1 flex justify-between pr-17 pl-19 text-xs text-white/60">
          <span>Slower</span>
          <span>Faster</span>
        </p>
      </div>
    </div>
  );
}
