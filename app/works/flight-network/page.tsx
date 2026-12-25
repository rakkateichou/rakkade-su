import type { Metadata } from "next";
import Article, { Figure, Notes } from "../_components/article";
import { lastStops, reach } from "../_data/flights";
import FlightMap from "./map";

export const metadata: Metadata = {
  title: "Flight network | Ruslan Veselov",
  description:
    "Finding every way to fly from Beijing to Perth with a graph database.",
};

export default function FlightNetwork() {
  return (
    <Article
      title="Beijing to Perth"
      lede="There is no direct flight from Beijing to Perth in this dataset. So how many ways are there to get there with one or two stops? I turned a big table of airline routes into a graph and asked it."
      made="Python and Neo4j. University project, 2026."
      stats={[
        { value: "650", label: "ways to get there" },
        { value: "11", label: "of them with only one stop" },
        { value: "2,795", label: "airports in the graph" },
      ]}
    >
      <Figure
        title="The last stop before Perth"
        note="Thicker lines carry more of the 650 routes. Pick a city to see how you would get there."
        table={{
          head: ["Last stop", "One stop", "Two stops", "Total"],
          rows: lastStops.map(([name, , , via, straight]) => [
            name,
            straight,
            via,
            via + straight,
          ]),
        }}
      >
        <FlightMap />
      </Figure>
      <Figure
        title="How far two flights take you"
        note="Airports you can reach from each city with at most two flights. From Perth it is 35 with one flight, 555 with two and 2,155 with three."
        table={{ head: ["City", "Airports"], rows: reach }}
      >
        <ul className="flex flex-col gap-2 text-sm sm:text-base">
          {reach.map(([city, airports]) => (
            <li key={city} className="flex items-center gap-3">
              <span className="w-20 shrink-0">{city}</span>
              <span className="flex flex-grow items-center gap-2">
                <span
                  style={{ width: `${(airports / reach[0][1]) * 85}%` }}
                  className={`h-5 ${city === "Perth" ? "bg-sakura-3" : "bg-white/25"}`}
                />
                <span className="tabular-nums">
                  {airports.toLocaleString("en")}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </Figure>
      <Notes title="How it works">
        <p>
          In a normal database, every extra stop means joining the whole route
          table to itself again. In a graph, airports are points and routes are
          the lines between them, so I can ask for every path of up to three
          flights in one short query. I cleaned the data with Python, loaded it
          into Neo4j and wrote the questions in its query language, Cypher.
        </p>
        <p>
          The routes are an older snapshot, from before 2020, so don&apos;t plan
          a trip with this. The source also mixes up airline names and puts 41
          airports in two countries, so everything here relies only on which
          airports are connected.
        </p>
      </Notes>
    </Article>
  );
}
