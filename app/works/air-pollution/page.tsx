import type { Metadata } from "next";
import Article, { Figure, Notes } from "../_components/article";
import { cities } from "../_data/pollution";
import PollutionChart from "./chart";

export const metadata: Metadata = {
  title: "Air pollution | Ruslan Veselov",
  description:
    "Separating the effect of air pollution on mortality from weather, age and poverty in 60 US cities.",
};

const parts = [
  {
    share: 55,
    label: "Age, density, poverty and weather",
    color: "bg-sakura-2 text-ink",
  },
  { share: 17, label: "Air pollution", color: "bg-sakura-4" },
  { share: 28, label: "Not explained", color: "bg-white/15" },
];

export default function AirPollution() {
  return (
    <Article
      title="Does dirty air cost lives?"
      lede="Cities with dirtier air also differ in weather, age and income, and all of that affects how long people live. I used regression on 60 US cities around 1960 to see what is left for pollution once the rest is accounted for."
      made="R. University project, 2025."
      stats={[
        { value: "60", label: "US cities" },
        { value: "72%", label: "of the differences in mortality explained" },
        { value: "17%", label: "added by the three pollutants" },
      ]}
    >
      <Figure
        title="Pollution and deaths"
        note="Each square is a city. As measured, the link is weak. Switch to Adjusted to compare each city with what its age, density, poverty, rain and temperature would predict."
        table={{
          head: [
            "City",
            "Deaths per 100,000",
            "Nitrogen oxides",
            "Hydrocarbons",
            "Sulphur dioxide",
            "Deaths, adjusted",
          ],
          rows: cities.map(([name, deaths, pollution, adjusted]) => [
            name,
            deaths,
            ...pollution,
            adjusted,
          ]),
        }}
      >
        <PollutionChart />
      </Figure>
      <Figure
        title="What explains the differences"
        note="Age, density, poverty, rain and temperature explain just over half of the differences between cities. Adding pollution explains a good part of the rest."
        table={{
          head: ["Part", "Share"],
          rows: parts.map(({ share, label }) => [label, `${share}%`]),
        }}
      >
        <div>
          <div className="flex gap-0.5">
            {parts.map(({ share, label, color }) => (
              <div
                key={label}
                style={{ width: `${share}%` }}
                className={`flex h-7 items-center px-2 text-sm font-medium ${color}`}
              >
                {share}%
              </div>
            ))}
          </div>
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-white/75">
            {parts.map(({ label, color }) => (
              <li key={label} className="flex items-center gap-2">
                <span className={`size-2.5 ${color}`} />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </Figure>
      <Notes title="How it works">
        <p>
          I compared every combination of climate and social factors and kept
          the best model, then added the three pollutants on a log scale. If
          pollution didn&apos;t matter, an improvement this big would come up by
          chance about twice in 100,000 tries.
        </p>
        <p>
          This shows a link, not a cause. I also left out the share of non-white
          residents, because in 1960 it mostly stood in for unequal schooling,
          housing and income. With it added back the link is weaker but still
          there (p = 0.003).
        </p>
      </Notes>
    </Article>
  );
}
