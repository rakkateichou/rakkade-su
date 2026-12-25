import type { Metadata } from "next";
import Article, { Figure, Notes } from "../_components/article";
import DrawingDemo from "./drawing";

export const metadata: Metadata = {
  title: "Gowo.io+ | Ruslan Veselov",
  description:
    "A userscript for Gowo.io watch rooms with saved chat, emotes and shared cursors.",
};

export default function Gowo() {
  return (
    <Article
      title="Gowo.io+"
      lede="A userscript for Gowo.io, a site where people watch shows together in a room. It tidies up the room and adds things the site doesn't have, like saved chat, emotes and drawing on the video."
      made="JavaScript. 2026."
      links={[
        {
          label: "Source on GitHub",
          href: "https://github.com/rakkateichou/gowo.io-plus",
        },
      ]}
      stats={[
        { value: "178", label: "emotes in the picker" },
        { value: "2,000", label: "messages kept for each room" },
        { value: "4 s", label: "until the room pauses if someone drops out" },
      ]}
    >
      <Figure
        title="Drawing on the video"
        note="In a room you hold Ctrl and move over the video, and everyone sees your cursor and its trail. Here you can just move over either screen, or drag sideways on a phone."
      >
        <DrawingDemo />
      </Figure>
      <Notes title="What it adds">
        <ul className="flex list-disc flex-col gap-1.5 pl-5">
          <li>
            Chat history that survives a reload and fills in what you missed
          </li>
          <li>Editing your own messages</li>
          <li>Animated emotes, with suggestions as you type</li>
          <li>Pausing and seeking for everyone, not only the room owner</li>
          <li>A pause when someone loses connection, with the reason shown</li>
        </ul>
      </Notes>
      <Notes title="How it works">
        <p>
          The script runs in the browser on top of the site. What Gowo.io
          can&apos;t pass on itself goes through a small relay server that I
          run: cursors, edits and the shared history. The relay never gets
          anyone&apos;s Gowo.io login.
        </p>
        <p>
          On Gowo.io only the owner and admins can pause for the whole room. So
          when a viewer presses pause, the relay tells the owner&apos;s browser,
          which pauses as if the owner had done it.
        </p>
      </Notes>
    </Article>
  );
}
