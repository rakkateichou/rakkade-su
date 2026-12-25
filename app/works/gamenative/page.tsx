import type { Metadata } from "next";
import Article, { Figure, Notes } from "../_components/article";
import TypingDemo from "./typing";

export const metadata: Metadata = {
  title: "GameNative | Ruslan Veselov",
  description:
    "Fixing Cyrillic, Chinese and accented typing in an app that runs PC games on Android.",
};

export default function GameNative() {
  return (
    <Article
      title="GameNative"
      lede="GameNative runs PC games on Android. Its on-screen keyboard could type only plain English letters into a game, so Russian, Chinese or accented text went missing. I fixed that, and the fix was merged into the project in December 2026."
      made="Kotlin and Java. Contribution, 2026."
      links={[
        {
          label: "Pull request",
          href: "https://github.com/utkarshdalal/GameNative/pull/2547",
        },
        {
          label: "My fork",
          href: "https://github.com/rakkateichou/GameNative",
        },
        { label: "GameNative", href: "https://gamenative.app" },
      ]}
      stats={[
        { value: "512", label: "lines added, most of them tests" },
        { value: "148", label: "spare keys to lend, up from 22" },
        { value: "#2547", label: "the merged pull request" },
      ]}
    >
      <Figure
        title="What reached the game"
        note="Type something in any language, or pick an example."
      >
        <TypingDemo />
      </Figure>
      <Notes title="How it works">
        <p>
          A game gets key presses, not letters, and the keyboard it knows has no
          key for я or 好. So the fix takes a key that nothing uses, gives it
          the letter and presses it.
        </p>
        <p>
          Every new letter gets its own spare key. Wine, which runs the Windows
          side, reads the new layout a little late, so with one shared key a
          whole word would come out as its last letter.
        </p>
        <p>
          Older games that don&apos;t support Unicode still show question marks.
        </p>
      </Notes>
      <Notes title="My own build">
        <p>
          I also keep a fork called GameNative r. Among other things, it syncs
          Steam saves, playtime and achievements for games that run outside
          GameNative.
        </p>
      </Notes>
    </Article>
  );
}
