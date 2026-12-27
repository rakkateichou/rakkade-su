import type { Metadata } from "next";
import Article, { Figure, Notes } from "../_components/article";
import NetworkDemo from "./network";
import RulesDemo from "./rules";

export const metadata: Metadata = {
  title: "Server setup | Ruslan Veselov",
  description:
    "How WireGuard, Pi-hole, iptables and sing-box decide where every connection from my devices goes.",
};

export default function Servers() {
  return (
    <Article
      title="Server setup"
      lede="Almost everything my devices do online goes through a server of mine first. It blocks adverts, sends some sites out through other countries, and lets connections from outside reach my PC at home."
      made="WireGuard, Pi-hole, sing-box, iptables and Docker. 2026."
      stats={[
        { value: "4", label: "countries a connection can leave from" },
        { value: "17%", label: "of name lookups in a month were blocked" },
        { value: "15 s", label: "between checks that the routing still holds" },
      ]}
    >
      <Figure
        title="Follow a connection"
        note="Pick what happens and watch the way it takes. Under each step is the rule that decides it, with names in place of the real addresses. Press a step to go back to it."
      >
        <NetworkDemo />
      </Figure>
      <Figure
        title="First match wins"
        note="Linux goes through its routing rules from the lowest number up and stops at the first one that fits. Pick a packet to see where it stops."
      >
        <RulesDemo />
      </Figure>
      <Notes title="Why there's a mark">
        <p>
          Whatever comes up the tunnel from home, the server hands to sing-box.
          That&apos;s right for connections the PC starts. But when someone
          connects from outside, the answers would go to sing-box as well, and
          it knows nothing about them.
        </p>
        <p>
          So a connection from outside gets a number, 0x99, the moment it
          arrives. Linux keeps it with the connection and puts it back on every
          answer, and the first rule sends those out the way they came in.
        </p>
        <p>
          The router at home does the same with marks of its own. One stands for
          the tunnel, the other for the exceptions that skip it.
        </p>
      </Notes>
      <Notes title="Keeping it running">
        <ul className="flex list-disc flex-col gap-1.5 pl-5">
          <li>
            Everything runs in Docker. Pi-hole shares its network with
            WireGuard, so it answers right at the end of the tunnel.
          </li>
          <li>
            A small script watches the network for changes. If a restart drops a
            rule or a route, the script puts it back.
          </li>
          <li>
            I edit the lists on a page I added to MetaCubeXD, a dashboard for
            sing-box. It can also switch a whole country off.
          </li>
          <li>
            If the tunnel from home goes down, the router stops the traffic
            instead of letting it out another way. Only the exceptions carry on.
          </li>
          <li>
            The tunnels to other countries accept only my own servers, and lead
            only to the public internet.
          </li>
        </ul>
      </Notes>
    </Article>
  );
}
