import type { Metadata } from "next";
import Article, { Figure, Notes } from "../_components/article";
import { trials } from "../_data/trials";
import TrialsChart from "./chart";

export const metadata: Metadata = {
  title: "Heart attack trials | Ruslan Veselov",
  description:
    "Combining 22 trials of beta blockers with a Bayesian hierarchical model.",
};

const groups = [
  { label: "Without the drug", deaths: 11 },
  { label: "With beta blockers", deaths: 9 },
];

/** A hundred little people, ten to a row. */
function People({ deaths }: { deaths: number }) {
  const person = (i: number) => {
    const x = (i % 10) * 7;
    const y = Math.floor(i / 10) * 9;

    return `M${x + 1} ${y}h3v3h-3zM${x + 1} ${y + 4}h3v1h1v2h-5v-2h1z`;
  };
  const crowd = Array.from({ length: 100 }, (_, i) => person(i));

  return (
    <svg
      viewBox="0 0 68 88"
      shapeRendering="crispEdges"
      className="w-full max-w-64"
      aria-hidden="true"
    >
      <path d={crowd.slice(0, deaths).join("")} className="fill-sakura-3" />
      <path d={crowd.slice(deaths).join("")} fill="#fff" fillOpacity="0.2" />
    </svg>
  );
}

const range = (values: Array<number>) =>
  `${values[0].toFixed(2)} (${values[1].toFixed(2)} to ${values[2].toFixed(2)})`;

export default function HeartAttackTrials() {
  return (
    <Article
      title="22 trials, one answer"
      lede="Do beta blockers help people survive after a heart attack? 22 trials tested it, and most were too small to say. I used a Bayesian model that lets the trials learn from each other."
      made="R and JAGS. University project, 2025."
      stats={[
        { value: "20,290", label: "patients in total" },
        { value: "4 of 22", label: "trials had a clear answer alone" },
        { value: "−22%", label: "odds of death with the drug" },
      ]}
    >
      <Figure
        title="Alone and together"
        note="Each row is a trial, largest first. Left of the dashed line means fewer deaths with beta blockers. Odds of 0.78 mean the odds of dying were 22% lower."
        table={{
          head: [
            "Deaths without",
            "Deaths with",
            "Odds ratio alone",
            "Odds ratio together",
          ],
          rows: trials.map(([control, treated, alone, together]) => [
            control.join(" of "),
            treated.join(" of "),
            range(alone),
            range(together),
          ]),
        }}
      >
        <TrialsChart />
      </Figure>
      <Figure
        title="Out of 100 patients"
        note="What the model expects in a new trial, on average. Real trials vary a lot, because some hospitals see much sicker patients than others."
        table={{
          head: ["Group", "Expected deaths per 100"],
          rows: [
            ["Without the drug", "11.0"],
            ["With beta blockers", "8.9"],
          ],
        }}
      >
        <div className="grid grid-cols-2 gap-6 sm:gap-10">
          {groups.map(({ label, deaths }) => (
            <div key={label}>
              <People deaths={deaths} />
              <p className="mt-3 text-sm leading-snug sm:text-base sm:leading-snug">
                {label}
                <strong className="block font-semibold">{deaths} deaths</strong>
              </p>
            </div>
          ))}
        </div>
      </Figure>
      <Notes title="How it works">
        <p>
          A hierarchical model sits between two bad options. Treating every
          trial separately wastes what the others know, and pouring them all
          into one pile ignores how different they are. Here each trial gets its
          own effect, and all the effects come from one shared distribution,
          which is estimated at the same time.
        </p>
        <p>
          The overall odds of death are 22% lower, with a 95% interval from 12%
          to 31%. The trials were collected by Yusuf and colleagues in 1985.
          This is a statistics exercise and not medical advice.
        </p>
      </Notes>
    </Article>
  );
}
