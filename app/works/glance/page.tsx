import type { Metadata } from "next";
import Article, { Figure, Notes } from "../_components/article";
import TodoDemo from "./todo";

export const metadata: Metadata = {
  title: "Glance | Ruslan Veselov",
  description:
    "A fork of the Glance dashboard that keeps its widgets in sync across devices.",
};

export default function Glance() {
  return (
    <Article
      title="Glance"
      lede="Glance is a dashboard you host yourself, handy as a new tab page. My fork keeps its widgets in sync across devices, improves the search box and opens faster."
      made="Go and JavaScript. Fork, 2026."
      links={[
        {
          label: "Source on GitHub",
          href: "https://github.com/rakkateichou/glance",
        },
        {
          label: "Original project",
          href: "https://github.com/glanceapp/glance",
        },
      ]}
    >
      <Figure
        title="One list, two devices"
        note="A change on one device shows up on the others right away, without a reload. Tick, add or remove a task on either side."
      >
        <TodoDemo />
      </Figure>
      <Notes title="What I added">
        <ul className="flex list-disc flex-col gap-1.5 pl-5">
          <li>Live sync for the to-do list</li>
          <li>A new widget with counters, for example for lectures</li>
          <li>
            A search box that opens addresses directly, suggests searches and
            shares its history between devices
          </li>
          <li>Hiding chosen disks in the stats of remote servers</li>
        </ul>
      </Notes>
      <Notes title="How it works">
        <p>
          Every open page keeps one WebSocket connection to the server. When
          something changes, the server saves it and tells the other pages, and
          they update only the item that changed.
        </p>
        <p>
          The server now sends the page with its content already in place, and a
          service worker keeps the styles and scripts on the device. That way a
          new tab doesn&apos;t start out empty.
        </p>
      </Notes>
    </Article>
  );
}
