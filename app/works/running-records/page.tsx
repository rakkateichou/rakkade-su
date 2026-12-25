import type { Metadata } from "next";
import Article, { Figure, Notes } from "../_components/article";
import { countries, events } from "../_data/records";
import RecordsChart from "./chart";

export const metadata: Metadata = {
  title: "Running records | Ruslan Veselov",
  description:
    "Using principal component analysis to compare the running records of 54 countries.",
};

export default function RunningRecords() {
  return (
    <Article
      title="Sprinters or distance runners?"
      lede="I took the national women's records of 54 countries in seven running events, from the 100 metres to the marathon, and boiled them down to two numbers: how fast a country is overall, and whether it is better at sprints or at distance."
      made="R. University project, 2025."
      stats={[
        { value: "54", label: "countries" },
        { value: "83%", label: "of the differences are overall speed" },
        { value: "9%", label: "are sprints against distance" },
      ]}
    >
      <Figure
        title="Countries compared"
        note="Each square is a country. Pick one to see its records below, where every thin line is another country."
        table={{
          head: ["Country", ...events],
          rows: countries.map(([name, , , records]) => [name, ...records]),
        }}
      >
        <RecordsChart />
      </Figure>
      <Notes title="How it works">
        <p>
          The method is called principal component analysis. A country that is
          fast in one event is usually fast in the others, so seven records
          mostly repeat each other. The analysis finds the few directions in
          which countries really differ. Here two of them cover 92% of it.
        </p>
        <p>
          The United States, Germany, Russia, China and France come out fastest
          overall. North Korea and Kenya lean most towards distance, and Samoa
          towards sprints. The records are from about 2005, so some have been
          broken since.
        </p>
      </Notes>
    </Article>
  );
}
