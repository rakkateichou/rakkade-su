import type { Metadata } from "next";
import Article, { Figure, Notes } from "../_components/article";
import Screens from "../_components/screens";

export const metadata: Metadata = {
  title: "Music Matcher | Ruslan Veselov",
  description: "A prototype of a music app where you swipe through songs.",
};

const recording = { width: 540, height: 880, video: true };

export default function MusicMatcher() {
  return (
    <Article
      title="Music Matcher"
      lede="A prototype of a music app where you find songs by swiping through cards, like in Tinder."
      made="Flutter. 2023."
      links={[
        {
          label: "Source on GitHub",
          href: "https://github.com/rakkateichou/music-matcher",
        },
      ]}
    >
      <Figure
        title="In use"
        note="Recordings of the prototype. Click one to pause it."
      >
        <Screens
          screens={[
            {
              ...recording,
              name: "matcher-swipe",
              caption: "Swiping through songs",
            },
            {
              ...recording,
              name: "matcher-profile",
              caption: "Opening the profile",
            },
          ]}
        />
      </Figure>
      <Notes title="How it works">
        <p>
          The album covers lie in a stack, and you drag the top one away or use
          the buttons to skip a song, like it or leave it for later. The state
          of the stack is handled with the BLoC pattern.
        </p>
        <p>
          It is only the interface, with a few songs built in. There is no music
          service behind it.
        </p>
      </Notes>
    </Article>
  );
}
