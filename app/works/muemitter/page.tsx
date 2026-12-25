import type { Metadata } from "next";
import Article, { Figure, Notes } from "../_components/article";
import Screens from "../_components/screens";

export const metadata: Metadata = {
  title: "MuEmitter | Ruslan Veselov",
  description:
    "An Android app for listening to music with friends, in sync and with a chat.",
};

const screen = { width: 540, height: 1140 };

export default function MuEmitter() {
  return (
    <Article
      title="MuEmitter"
      lede="An Android app for listening to music with friends. Everyone hears the same song at the same time and can talk about it in the chat."
      made="Kotlin and Firebase. 2022."
      links={[
        {
          label: "Source on GitHub",
          href: "https://github.com/rakkateichou/MuEmitter",
        },
      ]}
    >
      <Figure
        title="Screenshots"
        note="The whole app is drawn with thin lines and a pixel font, in a colour you choose."
      >
        <Screens
          screens={[
            { ...screen, name: "muemitter-chat", caption: "Player and chat" },
            {
              ...screen,
              name: "muemitter-new-theme",
              caption: "Choosing a colour",
            },
            {
              ...screen,
              name: "muemitter-new-theme-main",
              caption: "The same chat in green",
            },
            { ...screen, name: "muemitter-equalizer", caption: "Equalizer" },
          ]}
        />
      </Figure>
      <Notes title="How it works">
        <p>
          Anyone can add a song to the shared playlist. Firebase stores the
          songs and messages and keeps the phones in sync, and ExoPlayer plays
          the music.
        </p>
        <p>
          I wrote my own versions of the text, button and slider views, so a new
          colour applies to all of them at once.
        </p>
      </Notes>
    </Article>
  );
}
