import type { Metadata } from "next";
import Article, { Figure, Notes } from "../_components/article";
import Screens from "../_components/screens";

export const metadata: Metadata = {
  title: "The Guardian Reader | Ruslan Veselov",
  description: "An unofficial Android app for reading The Guardian.",
};

const screen = { width: 540, height: 1140 };

export default function GuardianReader() {
  return (
    <Article
      title="The Guardian Reader"
      lede="An unofficial Android app for reading The Guardian. It shows the latest articles by section, and has a light and a dark theme."
      made="Kotlin. 2022."
      links={[
        {
          label: "Source on GitHub",
          href: "https://github.com/rakkateichou/TheGuardianReader",
        },
      ]}
    >
      <Figure
        title="Screenshots"
        note="Every section has its own colour, in both themes."
      >
        <Screens
          screens={[
            {
              ...screen,
              name: "guardian-light-opinion-section",
              caption: "Opinion, light theme",
            },
            {
              ...screen,
              name: "guardian-light-opinion-article",
              caption: "An article",
            },
            {
              ...screen,
              name: "guardian-dark-sport-section",
              caption: "Sport, dark theme",
            },
            {
              ...screen,
              name: "guardian-dark-sport-article",
              caption: "An article in the dark theme",
            },
          ]}
        />
      </Figure>
      <Notes title="How it works">
        <p>
          The articles come from The Guardian&apos;s public API and load page by
          page as you scroll. The app follows the MVVM pattern and uses
          Retrofit, Paging 3, Dagger 2, Glide and coroutines.
        </p>
        <p>
          I planned search, bookmarks and signing in as well, but didn&apos;t
          finish them.
        </p>
      </Notes>
    </Article>
  );
}
