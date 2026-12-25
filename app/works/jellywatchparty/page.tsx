import type { Metadata } from "next";
import Article, { Figure, Notes } from "../_components/article";
import SyncDemo from "./sync";

export const metadata: Metadata = {
  title: "JellyWatchParty | Ruslan Veselov",
  description:
    "Watch parties for Jellyfin, with guest links, chat and shared cursors.",
};

export default function JellyWatchParty() {
  return (
    <Article
      title="JellyWatchParty"
      lede="Watch films together on Jellyfin, a media server you run yourself. My fork lets friends join from a link without an account, and adds a docked chat and shared cursors."
      made="JavaScript, Rust and C#. Fork, 2026."
      links={[
        {
          label: "Source on GitHub",
          href: "https://github.com/rakkateichou/JellyWatchParty",
        },
        {
          label: "Documentation",
          href: "https://rakkateichou.github.io/JellyWatchParty/",
        },
      ]}
    >
      <Figure
        title="Starting together"
        note="A message takes longer to reach some people than others. So the server picks a moment one second ahead, and every player waits for it. The delays here are exaggerated."
      >
        <SyncDemo />
      </Figure>
      <Notes title="What I added">
        <ul className="flex list-disc flex-col gap-1.5 pl-5">
          <li>
            Invite links that open straight in the player, with no account
          </li>
          <li>Rooms that last a whole series and follow it between episodes</li>
          <li>
            A chat beside the film, with replies, emotes, themes and colours
          </li>
          <li>Shared cursors, and drawing on the video while holding Ctrl</li>
          <li>
            A direct connection between viewers, with the server as a backup
          </li>
        </ul>
      </Notes>
      <Notes title="How it works">
        <p>
          A Jellyfin plugin in C# adds the interface. A small server in Rust
          keeps track of the rooms and passes messages between viewers over a
          WebSocket. The part that runs in the browser is plain JavaScript.
        </p>
        <p>
          It is based on JellyWatchParty by TIGamingTV, which is a fork of
          OpenWatchParty by mhbxyz.
        </p>
      </Notes>
    </Article>
  );
}
