"use client";

import { useState } from "react";
import Choice from "../_components/choice";

const rules = [
  {
    priority: 80,
    rule: "fwmark 0x99 lookup main",
    about: "Answers to connections from outside",
  },
  {
    priority: 90,
    rule: "to home lookup main",
    about: "Anything on its way home",
  },
  {
    priority: 100,
    rule: "from home lookup 100",
    about: "Anything my devices send, straight to sing-box",
  },
  {
    priority: 32766,
    rule: "from all lookup main",
    about: "The rest, as on any Linux machine",
  },
];

/** Each packet with the first rule that fits it. */
const packets = [
  { name: "The PC opens a site", match: 2 },
  { name: "A site answers", match: 1 },
  { name: "The PC answers a game stream", match: 0 },
  { name: "The server updates itself", match: 3 },
];

export default function RulesDemo() {
  const [selected, setSelected] = useState(0);
  const { match } = packets[selected];

  return (
    <div className="flex flex-col gap-4">
      <Choice
        label="Packet"
        options={packets.map(({ name }) => name)}
        value={selected}
        onChange={setSelected}
      />
      <ol key={selected} className="flex flex-col gap-1">
        {rules.map(({ priority, rule, about }, i) => (
          <li
            key={priority}
            aria-current={i === match || undefined}
            style={{ animationDelay: `${Math.min(i, match) * 0.18}s` }}
            className={`grid grid-cols-[3.5rem_1fr] items-baseline gap-x-3 px-3 py-2 sm:grid-cols-[4.5rem_1fr_1fr] ${
              i === match
                ? "bg-sakura-2 text-ink animate-[fade-in_0.2s_both]"
                : i < match
                  ? "bg-white/5 text-white/75"
                  : "bg-white/5 text-white/40"
            }`}
          >
            <span className="font-pixel text-2xl leading-none tabular-nums">
              {priority}
            </span>
            <code className="font-mono text-xs sm:text-sm">{rule}</code>
            <span className="col-start-2 text-sm leading-snug sm:col-start-3">
              {about}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
