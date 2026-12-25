"use client";

import { useState } from "react";
import Choice from "../_components/choice";
import Scatter from "../_components/scatter";
import { cities } from "../_data/pollution";

const pollutants = ["Nitrogen oxides", "Hydrocarbons", "Sulphur dioxide"];

/** Extra deaths per 100,000 for twice the pollution, from the adjusted fit. */
const perDoubling = [19, 18, 12];

const scales = [
  { x: [-0.1, 2.95], y: [770, 1130], ticksY: [800, 900, 1000, 1100] },
  { x: [-1.1, 1.1], y: [-125, 125], ticksY: [-100, 0, 100] },
];

/** An ordinary least squares line through the points. */
function fit(points: Array<[number, number]>) {
  const mean = (k: 0 | 1) =>
    points.reduce((sum, point) => sum + point[k], 0) / points.length;
  const [mx, my] = [mean(0), mean(1)];
  const slope =
    points.reduce((sum, [x, y]) => sum + (x - mx) * (y - my), 0) /
    points.reduce((sum, [x]) => sum + (x - mx) ** 2, 0);

  return (x: number) => my + slope * (x - mx);
}

const signed = (value: number) =>
  value === 0
    ? "as many"
    : `${Math.abs(value)} ${value > 0 ? "more" : "fewer"}`;

export default function PollutionChart() {
  const [pollutant, setPollutant] = useState(0);
  const [adjusted, setAdjusted] = useState(0);
  const [selected, setSelected] = useState(
    cities.findIndex(([name]) => name.startsWith("Baltimore")),
  );

  const scale = scales[adjusted];
  // Rounded, so the server and the browser agree on the last digit.
  const toX = (x: number) =>
    Number((((x - scale.x[0]) / (scale.x[1] - scale.x[0])) * 100).toFixed(2));
  const toY = (y: number) =>
    Number((((scale.y[1] - y) / (scale.y[1] - scale.y[0])) * 100).toFixed(2));

  const points = cities.map(
    ([, deaths, pollution, adjustedDeaths, adjustedPollution]) =>
      (adjusted
        ? [adjustedPollution[pollutant], adjustedDeaths]
        : [Math.log10(pollution[pollutant]), deaths]) as [number, number],
  );
  const line = fit(points);
  const xs = points.map(([x]) => x);
  const ends = [Math.min(...xs), Math.max(...xs)];

  const [name, deaths, , adjustedDeaths] = cities[selected];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-x-6 gap-y-2">
        <Choice
          label="Adjustment"
          options={["As measured", "Adjusted"]}
          value={adjusted}
          onChange={setAdjusted}
        />
        <Choice
          label="Pollutant"
          options={pollutants}
          value={pollutant}
          onChange={setPollutant}
        />
      </div>
      <div>
        <p className="mb-2 text-xs text-white/60">
          {adjusted
            ? "Deaths per 100,000 people, compared with what we would expect"
            : "Deaths per 100,000 people"}
        </p>
        <Scatter
          label={`Deaths against ${pollutants[pollutant].toLowerCase()} in 60 US cities.`}
          dots={points.map(([x, y], i) => ({
            name: cities[i][0],
            x: toX(x),
            y: toY(y),
          }))}
          selected={selected}
          onSelect={setSelected}
        >
          {scale.ticksY.map((tick) => (
            <div
              key={tick}
              style={{ top: `${toY(tick)}%` }}
              className="absolute inset-x-0 border-t border-white/10"
            >
              <span className="absolute bottom-0.5 left-0 text-xs text-white/60 tabular-nums">
                {adjusted && tick > 0 ? `+${tick}` : tick.toLocaleString("en")}
              </span>
            </div>
          ))}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 size-full"
            aria-hidden="true"
          >
            <path
              d={`M${toX(ends[0])} ${toY(line(ends[0]))}L${toX(ends[1])} ${toY(line(ends[1]))}`}
              style={{
                d: `path("M${toX(ends[0])} ${toY(line(ends[0]))}L${toX(ends[1])} ${toY(line(ends[1]))}")`,
              }}
              className="stroke-sakura-1 motion-safe:transition-[d] motion-safe:duration-700"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </Scatter>
        <p className="mt-1 flex justify-between text-xs text-white/60">
          <span>{adjusted ? "Cleaner than expected" : "Cleaner air"}</span>
          <span>{adjusted ? "Dirtier than expected" : "Dirtier air"}</span>
        </p>
      </div>
      <p className="min-h-16 text-sm leading-snug sm:min-h-11 sm:text-base sm:leading-snug">
        <strong className="font-semibold">{name}.</strong>{" "}
        <span className="text-white/75">
          {deaths.toLocaleString("en")} deaths per 100,000 people,{" "}
          {signed(adjustedDeaths)} {adjustedDeaths ? "than" : "as"} its age,
          density, poverty and weather predict.
          {adjusted
            ? ` Across all 60 cities, twice the ${pollutants[pollutant].toLowerCase()} goes with about ${perDoubling[pollutant]} more.`
            : ""}
        </span>
      </p>
    </div>
  );
}
