"use client";

import { useState } from "react";
import Choice from "../_components/choice";
import { trials } from "../_data/trials";

const ticks = [0.25, 0.5, 1, 2, 4];
const overall = [0.78, 0.69, 0.88] as const;

/**
 * Odds ratios go on a log scale, so halving and doubling look the same. The
 * rounding keeps the server and the browser in agreement.
 */
const along = (odds: number) =>
  Number(((100 * Math.log(odds / 0.14)) / Math.log(6.6 / 0.14)).toFixed(2));

function Row({
  name,
  estimate: [middle, low, high],
  size,
  total = false,
}: {
  name: string;
  estimate: readonly [number, number, number];
  size: number;
  total?: boolean;
}) {
  return (
    <li
      className={`flex items-center gap-3 ${total ? "mt-1 border-t border-white/20 pt-1 font-medium" : ""}`}
    >
      <span
        className={`w-14 shrink-0 text-right tabular-nums ${total ? "" : "text-white/75"}`}
      >
        {name}
      </span>
      <span className="relative h-4.5 flex-grow">
        <span
          style={{ left: `${along(low)}%`, right: `${100 - along(high)}%` }}
          className={`absolute top-2 h-0.5 motion-safe:transition-[left,right] motion-safe:duration-700 ${total ? "bg-white" : "bg-sakura-3/60"}`}
        />
        <span
          style={{ left: `${along(middle)}%`, width: size, height: size }}
          className={`ring-ink absolute top-1/2 -translate-1/2 ring-2 motion-safe:transition-[left] motion-safe:duration-700 ${total ? "bg-white" : "bg-sakura-3"}`}
        />
      </span>
      <span className="w-8 shrink-0 text-right tabular-nums">
        {middle.toFixed(2)}
      </span>
    </li>
  );
}

export default function TrialsChart() {
  const [together, setTogether] = useState(0);

  return (
    <div className="flex flex-col gap-4">
      <Choice
        label="How to read the trials"
        options={["Each trial alone", "Learning from each other"]}
        value={together}
        onChange={setTogether}
      />
      <div className="text-xs sm:text-sm">
        <div className="flex gap-3 text-white/60">
          <span className="w-14 shrink-0 self-end text-right">Patients</span>
          <span className="flex flex-grow justify-between">
            <span>Fewer deaths</span>
            <span>More deaths</span>
          </span>
          <span className="w-8 shrink-0 self-end text-right">Odds</span>
        </div>
        <div className="relative py-1">
          <div className="absolute inset-y-0 right-11 left-17">
            {ticks.map((tick) => (
              <div
                key={tick}
                style={{ left: `${along(tick)}%` }}
                className={`absolute inset-y-0 border-l ${tick === 1 ? "border-dashed border-white/60" : "border-white/10"}`}
              />
            ))}
          </div>
          <ul className="relative">
            {trials.map(([control, treated, alone, pooled], i) => {
              const patients = control[1] + treated[1];

              return (
                <Row
                  key={i}
                  name={patients.toLocaleString("en")}
                  estimate={together ? pooled : alone}
                  size={6 + Math.sqrt(patients) / 8}
                />
              );
            })}
            <Row name="Overall" estimate={overall} size={10} total />
          </ul>
        </div>
        <div className="relative mr-11 ml-17 h-5 text-white/60 tabular-nums">
          {ticks.map((tick) => (
            <span
              key={tick}
              style={{ left: `${along(tick)}%` }}
              className="absolute -translate-x-1/2"
            >
              {tick}
            </span>
          ))}
        </div>
      </div>
      <p className="min-h-16 text-sm leading-snug text-white/75 sm:min-h-11 sm:text-base sm:leading-snug">
        {together
          ? "The small trials move towards the rest, because on their own they say little. Their intervals shrink, and all 22 now point the same way."
          : "Squares are the estimates and lines are the 95% intervals. Most cross the dashed line, so on their own they can't tell help from harm."}
      </p>
    </div>
  );
}
