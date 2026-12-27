export type Place =
  | "pc"
  | "router"
  | "phone"
  | "wireguard"
  | "pihole"
  | "iptables"
  | "singbox"
  | "eth0"
  | "singapore"
  | "usa"
  | "russia"
  | "internet";

/** One leg of a journey. The rule is what decides it, addresses left out. */
export type Step = {
  path: Array<Place>;
  text: string;
  rule: string;
  lost?: boolean;
};

export type Scene = {
  name: string;
  label: string;
  options: Array<{ name: string; steps: Array<Step> }>;
};

const upTheTunnel: Step = {
  path: ["pc", "router", "wireguard"],
  text: "The router at home sends everything through a WireGuard tunnel to a server in Australia.",
  rule: "default dev wgclient1",
};

const intoSingBox: Array<Step> = [
  upTheTunnel,
  {
    path: ["wireguard", "iptables"],
    text: "Traffic from home has its own routing table, and the only way out in it is sing-box.",
    rule: "ip rule: from home lookup 100",
  },
  {
    path: ["iptables", "singbox"],
    text: "sing-box reads the name of the site from the first packets and looks for it in my lists.",
    rule: "action: sniff",
  },
];

function through(
  place: "singapore" | "usa" | "russia",
  name: string,
): Array<Step> {
  return [
    ...intoSingBox,
    {
      path: ["singbox", place],
      text: `It's on the list for ${name}, so it goes into a second tunnel.`,
      rule: `domain_suffix → ${name}`,
    },
    {
      path: [place, "internet"],
      text: "The server there passes it on under its own address, and the answer comes back the same way.",
      rule: "POSTROUTING -j MASQUERADE",
    },
  ];
}

const fromOutside: Array<Step> = [
  {
    path: ["internet", "eth0"],
    text: "The PC at home has no public address, so a game stream from outside connects to the server.",
    rule: "PREROUTING -i eth0",
  },
];

const downTheTunnel: Step = {
  path: ["iptables", "wireguard", "router", "pc"],
  text: "The destination changes to the PC, and the packet goes down the tunnel to it.",
  rule: "-j DNAT --to-destination pc",
};

export const scenes: Array<Scene> = [
  {
    name: "Open a site",
    label: "Which way out",
    options: [
      {
        name: "Most sites",
        steps: [
          ...intoSingBox,
          {
            path: ["singbox", "eth0", "internet"],
            text: "It isn't on any list, so it leaves straight from Australia.",
            rule: "final → Direct",
          },
        ],
      },
      { name: "Through Singapore", steps: through("singapore", "Singapore") },
      { name: "Through the USA", steps: through("usa", "the USA") },
      { name: "Through Russia", steps: through("russia", "Russia") },
    ],
  },
  {
    name: "Look up a name",
    label: "Which name",
    options: [
      {
        name: "A site",
        steps: [
          {
            ...upTheTunnel,
            path: ["pc", "router", "wireguard", "pihole"],
            text: "Before anything opens, its name needs an address. Pi-hole gets the question first.",
            rule: "nameserver pi-hole",
          },
          {
            path: ["pihole", "singbox", "eth0", "internet"],
            text: "It isn't on a blocklist, so Pi-hole passes it to sing-box, which asks a public server.",
            rule: "inbound: dns-in → hijack-dns",
          },
          {
            path: [
              "internet",
              "eth0",
              "singbox",
              "pihole",
              "wireguard",
              "router",
              "pc",
            ],
            text: "The address comes back. If the site leaves through a tunnel without IPv6, the IPv6 address is held back.",
            rule: "query_type: AAAA → NOERROR",
          },
        ],
      },
      {
        name: "An advert",
        steps: [
          {
            path: ["phone", "wireguard", "pihole"],
            text: "The phone has a tunnel of its own, so this works away from home too.",
            rule: "DNS = pi-hole",
          },
          {
            path: ["pihole", "wireguard", "phone"],
            text: "The name is on a blocklist. The answer is an empty address, and the advert never loads.",
            rule: "blocked → 0.0.0.0",
          },
        ],
      },
      {
        name: "Something of mine",
        steps: [
          {
            ...upTheTunnel,
            path: ["pc", "router", "wireguard", "pihole"],
            text: "My own services have short names that only work on this network.",
            rule: "nameserver pi-hole",
          },
          {
            path: ["pihole", "wireguard", "router", "pc"],
            text: "Pi-hole knows them by heart, so the question never leaves the server.",
            rule: "local DNS record",
          },
        ],
      },
    ],
  },
  {
    name: "Come in from outside",
    label: "The mark",
    options: [
      {
        name: "With the mark",
        steps: [
          ...fromOutside,
          {
            path: ["eth0", "iptables"],
            text: "The connection gets a mark, and Linux remembers it for as long as the connection lasts.",
            rule: "-j MARK --set-mark 0x99, then CONNMARK --save-mark",
          },
          downTheTunnel,
          {
            path: ["pc", "router", "wireguard", "iptables"],
            text: "The PC answers. Linux recognises the connection and puts the mark back on.",
            rule: "-j CONNMARK --restore-mark",
          },
          {
            path: ["iptables", "eth0", "internet"],
            text: "The rule for the mark comes first, so the answer leaves through the door it came in.",
            rule: "ip rule: fwmark 0x99 lookup main",
          },
        ],
      },
      {
        name: "Without it",
        steps: [
          ...fromOutside,
          { ...downTheTunnel, path: ["eth0", ...downTheTunnel.path] },
          {
            path: ["pc", "router", "wireguard", "iptables"],
            text: "The PC answers. Now it looks like any other traffic from home.",
            rule: "ip rule: from home lookup 100",
          },
          {
            path: ["iptables", "singbox"],
            text: "So it goes to sing-box, which never saw the connection start. The answer gets lost.",
            rule: "default dev sb-tun",
            lost: true,
          },
        ],
      },
    ],
  },
];

type Point = [number, number];
type Box = { x: number; y: number; w: number; h: number };

/** Where everything stands. Lines are drawn once and walked both ways. */
export type Layout = {
  width: number;
  height: number;
  server: Box;
  boxes: Record<Place, Box>;
  lines: Array<{ from: Place; to: Place; points: Array<Point> }>;
};

const wide = (x: number, y: number, w = 96, h = 48): Box => ({ x, y, w, h });
const tall = (x: number, y: number, w = 100, h = 46): Box => ({ x, y, w, h });

export const wideLayout: Layout = {
  width: 796,
  height: 340,
  server: { x: 404, y: 178, w: 360, h: 304 },
  boxes: {
    pc: wide(40, 190, 76),
    router: wide(150, 190, 76),
    phone: wide(40, 290, 76),
    wireguard: wide(286, 190),
    pihole: wide(286, 100),
    iptables: wide(404, 190),
    singbox: wide(522, 100),
    eth0: wide(522, 280),
    singapore: wide(660, 50, 86),
    usa: wide(660, 120, 86),
    russia: wide(660, 190, 86),
    internet: wide(757, 165, 74, 278),
  },
  lines: [
    {
      from: "pc",
      to: "router",
      points: [
        [40, 190],
        [150, 190],
      ],
    },
    {
      from: "router",
      to: "wireguard",
      points: [
        [150, 190],
        [286, 190],
      ],
    },
    {
      from: "phone",
      to: "wireguard",
      points: [
        [40, 290],
        [286, 290],
        [286, 190],
      ],
    },
    {
      from: "wireguard",
      to: "pihole",
      points: [
        [286, 190],
        [286, 100],
      ],
    },
    {
      from: "wireguard",
      to: "iptables",
      points: [
        [286, 190],
        [404, 190],
      ],
    },
    {
      from: "pihole",
      to: "singbox",
      points: [
        [286, 100],
        [522, 100],
      ],
    },
    {
      from: "iptables",
      to: "singbox",
      points: [
        [404, 190],
        [504, 190],
        [504, 100],
      ],
    },
    {
      from: "iptables",
      to: "eth0",
      points: [
        [404, 190],
        [504, 190],
        [504, 280],
      ],
    },
    {
      from: "singbox",
      to: "eth0",
      points: [
        [540, 100],
        [540, 280],
      ],
    },
    {
      from: "singbox",
      to: "singapore",
      points: [
        [522, 100],
        [602, 100],
        [602, 50],
        [660, 50],
      ],
    },
    {
      from: "singbox",
      to: "usa",
      points: [
        [522, 100],
        [602, 100],
        [602, 120],
        [660, 120],
      ],
    },
    {
      from: "singbox",
      to: "russia",
      points: [
        [522, 100],
        [602, 100],
        [602, 190],
        [660, 190],
      ],
    },
    {
      from: "singapore",
      to: "internet",
      points: [
        [660, 50],
        [757, 50],
      ],
    },
    {
      from: "usa",
      to: "internet",
      points: [
        [660, 120],
        [757, 120],
      ],
    },
    {
      from: "russia",
      to: "internet",
      points: [
        [660, 190],
        [757, 190],
      ],
    },
    {
      from: "eth0",
      to: "internet",
      points: [
        [522, 280],
        [757, 280],
      ],
    },
  ],
};

export const tallLayout: Layout = {
  width: 340,
  height: 610,
  server: { x: 170, y: 281, w: 328, h: 266 },
  boxes: {
    pc: tall(170, 27),
    router: tall(170, 106),
    phone: tall(290, 27, 90),
    wireguard: tall(170, 208),
    pihole: tall(62, 208),
    iptables: tall(170, 288),
    singbox: tall(62, 376),
    eth0: tall(278, 376),
    singapore: tall(47, 490, 82),
    usa: tall(133, 490, 82),
    russia: tall(219, 490, 82),
    internet: tall(170, 583, 328),
  },
  lines: [
    {
      from: "pc",
      to: "router",
      points: [
        [170, 27],
        [170, 106],
      ],
    },
    {
      from: "router",
      to: "wireguard",
      points: [
        [170, 106],
        [170, 208],
      ],
    },
    {
      from: "phone",
      to: "wireguard",
      points: [
        [290, 27],
        [290, 208],
        [170, 208],
      ],
    },
    {
      from: "wireguard",
      to: "pihole",
      points: [
        [170, 208],
        [62, 208],
      ],
    },
    {
      from: "wireguard",
      to: "iptables",
      points: [
        [170, 208],
        [170, 288],
      ],
    },
    {
      from: "pihole",
      to: "singbox",
      points: [
        [62, 208],
        [62, 376],
      ],
    },
    {
      from: "iptables",
      to: "singbox",
      points: [
        [170, 288],
        [170, 364],
        [62, 364],
      ],
    },
    {
      from: "iptables",
      to: "eth0",
      points: [
        [170, 288],
        [170, 364],
        [278, 364],
      ],
    },
    {
      from: "singbox",
      to: "eth0",
      points: [
        [62, 388],
        [278, 388],
      ],
    },
    {
      from: "singbox",
      to: "singapore",
      points: [
        [62, 376],
        [62, 440],
        [47, 440],
        [47, 490],
      ],
    },
    {
      from: "singbox",
      to: "usa",
      points: [
        [62, 376],
        [62, 440],
        [133, 440],
        [133, 490],
      ],
    },
    {
      from: "singbox",
      to: "russia",
      points: [
        [62, 376],
        [62, 440],
        [219, 440],
        [219, 490],
      ],
    },
    {
      from: "singapore",
      to: "internet",
      points: [
        [47, 490],
        [47, 583],
      ],
    },
    {
      from: "usa",
      to: "internet",
      points: [
        [133, 490],
        [133, 583],
      ],
    },
    {
      from: "russia",
      to: "internet",
      points: [
        [219, 490],
        [219, 583],
      ],
    },
    {
      from: "eth0",
      to: "internet",
      points: [
        [300, 376],
        [300, 583],
      ],
    },
  ],
};

function line(layout: Layout, from: Place, to: Place) {
  const ahead = layout.lines.find((l) => l.from === from && l.to === to);
  if (ahead) return ahead.points;
  const back = layout.lines.find((l) => l.from === to && l.to === from);
  if (back) return [...back.points].reverse();
  throw new Error(`Nothing connects ${from} to ${to}`);
}

/** The point a given share of the way along a path. */
export function along(layout: Layout, path: Array<Place>, share: number) {
  const points = path.slice(1).flatMap((to, i) => line(layout, path[i], to));
  const lengths = points
    .slice(1)
    .map(
      ([x, y], i) => Math.abs(x - points[i][0]) + Math.abs(y - points[i][1]),
    );
  let left = share * lengths.reduce((sum, length) => sum + length, 0);

  for (const [i, length] of lengths.entries()) {
    if (left <= length && length > 0) {
      const [[x1, y1], [x2, y2]] = [points[i], points[i + 1]];
      return {
        x: x1 + ((x2 - x1) * left) / length,
        y: y1 + ((y2 - y1) * left) / length,
      };
    }
    left -= length;
  }

  const [x, y] = points[points.length - 1];
  return { x, y };
}

export const connects = (
  path: Array<Place>,
  { from, to }: { from: Place; to: Place },
) =>
  path.some(
    (place, i) =>
      (place === from && path[i + 1] === to) ||
      (place === to && path[i + 1] === from),
  );
