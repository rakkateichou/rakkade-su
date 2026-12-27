"use client";

import { useEffect, useRef, useState } from "react";
import Choice from "../_components/choice";
import {
  along,
  connects,
  scenes,
  tallLayout,
  wideLayout,
  type Layout,
  type Place,
  type Step,
} from "./routes";

const names: Record<Place, [name: string, about?: string]> = {
  pc: ["PC", "at home"],
  router: ["Router", "at home"],
  phone: ["Phone", "away"],
  wireguard: ["WireGuard", "tunnels to me"],
  pihole: ["Pi-hole", "DNS"],
  iptables: ["iptables", "marks, tables"],
  singbox: ["sing-box", "picks a way out"],
  eth0: ["eth0", "public side"],
  singapore: ["Singapore", "tunnel"],
  usa: ["USA", "tunnel"],
  russia: ["Russia", "tunnel"],
  internet: ["Internet"],
};

/** Time to cross one line, and to read a step before the next one starts. */
const crossing = 550;
const reading = 1300;

const moving = (step: Step) => (step.path.length - 1) * crossing;
const startOf = (steps: Array<Step>, index: number) =>
  steps.slice(0, index).reduce((sum, step) => sum + moving(step) + reading, 0);

const stroke = { fill: "none", strokeWidth: 2 };

/** Many lines share a stretch. As one shape, it isn't painted twice there. */
const draw = (lines: Layout["lines"]) =>
  lines.map(({ points }) => `M${points.join("L")}`).join("");

function Map({
  layout,
  steps,
  current,
  share,
  className,
}: {
  layout: Layout;
  steps: Array<Step>;
  current: number;
  share: number;
  className: string;
}) {
  const step = steps[current];
  const spot = along(layout, step.path, share);
  const reached = step.path[Math.round(share * (step.path.length - 1))];
  const { server } = layout;
  const on = (part: Array<Step>) =>
    layout.lines.filter((line) =>
      part.some(({ path }) => connects(path, line)),
    );
  const now = on([step]);
  const done = on(steps.slice(0, current)).filter(
    (line) => !now.includes(line),
  );
  const ahead = on(steps.slice(current + 1)).filter(
    (line) => !now.includes(line) && !done.includes(line),
  );

  return (
    <svg
      viewBox={`0 0 ${layout.width} ${layout.height}`}
      className={className}
      aria-hidden="true"
    >
      <rect
        x={server.x - server.w / 2}
        y={server.y - server.h / 2}
        width={server.w}
        height={server.h}
        className="fill-white/5"
      />
      <text
        x={server.x - server.w / 2 + 12}
        y={server.y - server.h / 2 + 23}
        className="font-pixel fill-sakura-1 text-[20px]"
      >
        Server in Australia
      </text>
      <path d={draw(layout.lines)} className="stroke-white/15" {...stroke} />
      <path
        d={draw(ahead)}
        strokeDasharray="4 4"
        className="stroke-sakura-2"
        {...stroke}
      />
      <path d={draw(done)} className="stroke-sakura-3" {...stroke} />
      <path
        d={draw(now)}
        className="stroke-sakura-3"
        {...stroke}
        strokeWidth="4"
      />
      <rect
        x={spot.x - 6}
        y={spot.y - 6}
        width="12"
        height="12"
        className="fill-white"
      />
      {(Object.keys(names) as Array<Place>).map((place) => {
        const { x, y, w, h } = layout.boxes[place];
        const [name, about] = names[place];
        const lost = step.lost && share === 1 && place === reached;
        const here = place === reached && !lost;
        const used = steps.some(({ path }) => path.includes(place));

        return (
          <g key={place} textAnchor="middle">
            <rect
              x={x - w / 2}
              y={y - h / 2}
              width={w}
              height={h}
              strokeWidth="2"
              className={
                lost
                  ? "fill-sakura-4 stroke-sakura-4"
                  : here
                    ? "fill-sakura-2 stroke-sakura-2"
                    : used
                      ? "stroke-sakura-3 fill-[#2b2137]"
                      : "fill-[#1f1a29] stroke-[#3a3346]"
              }
            />
            <text
              x={x}
              y={about ? y + 1 : y + 6}
              className={`font-pixel text-[21px] ${here ? "fill-ink" : used ? "fill-white" : "fill-white/60"}`}
            >
              {name}
            </text>
            {about && (
              <text
                x={x}
                y={y + 16}
                className={`text-[11.5px] ${here ? "fill-ink" : used ? "fill-white/75" : "fill-white/50"}`}
              >
                {about}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export default function NetworkDemo() {
  const root = useRef<HTMLDivElement>(null);
  const [scene, setScene] = useState(0);
  const [option, setOption] = useState(0);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);

  const { options, label } = scenes[scene];
  const { steps } = options[option];
  const end = startOf(steps, steps.length) - reading;
  const current = steps.findLastIndex((_, i) => elapsed >= startOf(steps, i));
  const share = Math.min(
    (elapsed - startOf(steps, current)) / moving(steps[current]),
    1,
  );

  /** Plays from a step on, or just shows it to people who avoid motion. */
  const play = (from: number, of = steps) => {
    const start = startOf(of, from);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStartedAt(null);
      setElapsed(start + moving(of[from]));
    } else {
      setElapsed(start);
      setStartedAt(performance.now() - start);
    }
  };

  useEffect(() => {
    if (startedAt === null) return;
    let frame = requestAnimationFrame(function tick(now) {
      const passed = Math.max(now - startedAt, 0);
      setElapsed(Math.min(passed, end));
      if (passed < end) frame = requestAnimationFrame(tick);
      else setStartedAt(null);
    });

    return () => cancelAnimationFrame(frame);
  }, [startedAt, end]);

  // The first journey starts once the map is on the screen.
  useEffect(() => {
    if (!root.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
          setStartedAt(performance.now());
      },
      { threshold: 0.4 },
    );
    observer.observe(root.current);

    return () => observer.disconnect();
  }, []);

  const pick = (nextScene: number, nextOption: number) => {
    setScene(nextScene);
    setOption(nextOption);
    play(0, scenes[nextScene].options[nextOption].steps);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Choice
          label="What to follow"
          options={scenes.map(({ name }) => name)}
          value={scene}
          onChange={(value) => pick(value, 0)}
        />
        <Choice
          label={label}
          options={options.map(({ name }) => name)}
          value={option}
          onChange={(value) => pick(scene, value)}
        />
      </div>
      <div ref={root}>
        <Map
          layout={wideLayout}
          steps={steps}
          current={current}
          share={share}
          className="hidden w-full md:block"
        />
        <Map
          layout={tallLayout}
          steps={steps}
          current={current}
          share={share}
          className="mx-auto w-full max-w-sm md:hidden"
        />
      </div>
      <ol className="flex flex-col md:min-h-72">
        {steps.map(({ text, rule }, i) => (
          <li key={i}>
            <button
              type="button"
              aria-current={i === current ? "step" : undefined}
              onClick={() => play(i)}
              className={`flex w-full cursor-pointer flex-col gap-1 border-l-4 py-2 pl-3 text-left text-sm leading-snug transition-colors sm:text-base sm:leading-snug ${i === current ? "border-sakura-3 bg-white/5" : i < current ? "border-sakura-3/50 text-white/75 hover:text-white" : "border-white/10 text-white/60 hover:text-white"}`}
            >
              <span>{text}</span>
              <code className="text-sakura-2 font-mono text-xs break-words sm:text-sm">
                {rule}
              </code>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
