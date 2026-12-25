"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Film from "../_components/film";

type Point = { x: number; y: number; at: number; start: boolean };

const fade = 1500;
/** The friend sees everything a moment later. */
const screens = [
  { label: "Your screen", delay: 0 },
  { label: "A friend's screen", delay: 120 },
];

function draw(canvas: HTMLCanvasElement, points: Array<Point>, now: number) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const scale = devicePixelRatio;
  const { clientWidth: width, clientHeight: height } = canvas;
  if (canvas.width !== Math.round(width * scale)) {
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
  }
  context.setTransform(scale, 0, 0, scale, 0, 0);
  context.clearRect(0, 0, width, height);

  const seen = points.filter(({ at }) => at <= now && now - at < fade);
  context.strokeStyle = "#ffa7a6";
  context.lineWidth = 4;
  context.lineCap = "round";
  seen.forEach((point, i) => {
    if (i === 0 || point.start) return;
    context.globalAlpha = 1 - (now - point.at) / fade;
    context.beginPath();
    context.moveTo(seen[i - 1].x * width, seen[i - 1].y * height);
    context.lineTo(point.x * width, point.y * height);
    context.stroke();
  });

  const last = seen.at(-1);
  if (!last) return;
  context.globalAlpha = Math.min(1, 2 - (2 * (now - last.at)) / fade);
  context.fillStyle = "#fff";
  context.fillRect(last.x * width - 5, last.y * height - 5, 10, 10);
}

export default function DrawingDemo() {
  const canvases = useRef<Array<HTMLCanvasElement | null>>([]);
  const points = useRef<Array<Point>>([]);
  const frame = useRef(0);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  // Runs only while there is something left to fade.
  const tick = () => {
    const now = performance.now();
    points.current = points.current.filter(({ at }) => now - at < fade * 1.2);
    canvases.current.forEach((canvas, i) => {
      if (canvas) draw(canvas, points.current, now - screens[i].delay);
    });
    frame.current = points.current.length ? requestAnimationFrame(tick) : 0;
  };

  const add = (event: PointerEvent<HTMLCanvasElement>, start: boolean) => {
    const box = event.currentTarget.getBoundingClientRect();
    setDrawn(true);
    points.current.push({
      x: (event.clientX - box.left) / box.width,
      y: (event.clientY - box.top) / box.height,
      at: performance.now(),
      start,
    });
    if (!frame.current) frame.current = requestAnimationFrame(tick);
  };

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {screens.map(({ label }, i) => (
        <Film key={label} label={label}>
          {!drawn && i === 0 && (
            <span className="absolute inset-0 flex items-center justify-center text-sm text-white/75">
              Draw here
            </span>
          )}
          <canvas
            ref={(canvas) => {
              canvases.current[i] = canvas;
            }}
            onPointerEnter={(event) => add(event, true)}
            onPointerDown={(event) => add(event, true)}
            onPointerMove={(event) => add(event, false)}
            aria-label={`${label}. Move over it to draw a line that fades.`}
            role="img"
            className="absolute inset-0 size-full cursor-none touch-pan-y"
          />
        </Film>
      ))}
    </div>
  );
}
