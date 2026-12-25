import type { Metadata } from "next";
import Article, { Figure, Notes } from "../_components/article";
import ChatDemo from "./chat";

export const metadata: Metadata = {
  title: "subsonicbot | Ruslan Veselov",
  description:
    "A Telegram bot that shares what you're playing on a Subsonic or Navidrome server.",
};

export default function SubsonicBot() {
  return (
    <Article
      title="subsonicbot"
      lede="A Telegram bot that shares what you're listening to on your own Subsonic or Navidrome music server. It works like the Spotify “now playing” bots, but the music comes from your own library."
      made="Python and Docker. 2026."
      links={[
        {
          label: "Source on GitHub",
          href: "https://github.com/rakkateichou/subsonicbot",
        },
      ]}
    >
      <Figure
        title="In a chat"
        note="Type the bot's name in any chat and it lists what you are playing now and what you played recently. This is a sketch of it, so pick a track to send."
      >
        <ChatDemo />
      </Figure>
      <Notes title="How it works">
        <p>
          If you type something after the bot&apos;s name, it searches your
          whole library instead. Telegram wants the audio right away, so the bot
          first sends a silent file and swaps in the real track once it has
          uploaded. It remembers what it has sent, so the next time a track
          arrives at once.
        </p>
        <p>
          It is written in Python with Flask and pyTelegramBotAPI, and runs in
          Docker. It answers only people on its list, and keeps passwords and
          tokens out of its logs.
        </p>
      </Notes>
    </Article>
  );
}
