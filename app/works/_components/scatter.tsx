import type { KeyboardEvent, PointerEvent, ReactNode } from "react";

/** Positions are percentages from the top left corner. */
type Spot = { x: number; y: number };
export type Dot = Spot & { name: string; label?: "left" | "right" | "below" };

/** Finds the dot closest to the pointer, so nobody has to hit a tiny square. */
export function nearest(event: PointerEvent<HTMLElement>, dots: Array<Spot>) {
  const box = event.currentTarget.getBoundingClientRect();
  const x = event.clientX - box.left;
  const y = event.clientY - box.top;
  const away = dots.map((dot) =>
    Math.hypot((dot.x / 100) * box.width - x, (dot.y / 100) * box.height - y),
  );

  return away.indexOf(Math.min(...away));
}

function side({ x, label }: Dot) {
  if (label === "below") return "top-2 -right-5";

  return `-translate-y-1/2 ${label === "left" || x > 80 ? "right-2.5" : "left-2.5"}`;
}

export default function Scatter({
  label,
  dots,
  selected,
  onSelect,
  children,
}: {
  label: string;
  dots: Array<Dot>;
  selected: number;
  onSelect: (index: number) => void;
  /** Grid lines and axis text, drawn behind the dots. */
  children: ReactNode;
}) {
  const pick = (event: PointerEvent<HTMLElement>) =>
    onSelect(nearest(event, dots));

  const step = (event: KeyboardEvent) => {
    const by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[
      event.key
    ];
    if (!by) return;
    event.preventDefault();
    const order = dots.map((_, i) => i).sort((a, b) => dots[a].x - dots[b].x);
    const next = order.indexOf(selected) + by;
    onSelect(order[Math.min(Math.max(next, 0), order.length - 1)]);
  };

  return (
    <div
      role="group"
      tabIndex={0}
      aria-label={`${label} Use the arrow keys to move between points.`}
      onKeyDown={step}
      onPointerDown={pick}
      onPointerMove={(event) => event.pointerType === "mouse" && pick(event)}
      className="focus-visible:outline-sakura-2 relative h-80 cursor-crosshair outline-offset-4 select-none focus-visible:outline-2 sm:h-[26rem]"
    >
      {children}
      {dots.map((dot, i) => {
        const on = i === selected;

        return (
          <div
            key={dot.name}
            style={{ left: `${dot.x}%`, top: `${dot.y}%` }}
            className={`motion-safe:transition-[left,top] motion-safe:duration-700 ${on ? "z-10" : ""} absolute`}
          >
            <span
              className={`ring-ink absolute -translate-1/2 ring-2 ${on ? "size-3.5 bg-white" : "bg-sakura-3 size-2"}`}
            />
            {(on || dot.label) && (
              <span
                className={`absolute text-xs whitespace-nowrap ${side(dot)} ${on ? "bg-ink px-1 font-medium" : "text-white/70"}`}
              >
                {dot.name}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
