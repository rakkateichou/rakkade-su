"use client";

import { useEffect, useState } from "react";
import Choice from "../_components/choice";
import Film from "../_components/film";

/** How long a message takes to arrive, in milliseconds. Larger than in life. */
const viewers = [
  { name: "You", delay: 50 },
  { name: "A friend", delay: 400 },
  { name: "A friend far away", delay: 900 },
];
const lead = 1000;
const length = 8000;

export default function SyncDemo() {
  const [wait, setWait] = useState(1);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (startedAt === null) return;
    let frame = requestAnimationFrame(function tick(now) {
      const passed = now - startedAt;
      setElapsed(Math.max(passed, 0));
      if (passed < length + lead) frame = requestAnimationFrame(tick);
      else setStartedAt(null);
    });

    return () => cancelAnimationFrame(frame);
  }, [startedAt]);

  const stop = () => {
    setStartedAt(null);
    setElapsed(0);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-x-6 gap-y-2">
        <button
          type="button"
          onClick={() =>
            startedAt === null ? setStartedAt(performance.now()) : stop()
          }
          className="bg-sakura-4 hover:bg-sakura-3 w-20 cursor-pointer py-1.5 text-sm transition-colors"
        >
          {startedAt === null ? "Play" : "Stop"}
        </button>
        <Choice
          label="When to start"
          options={["Start at once", "Agree on a moment"]}
          value={wait}
          onChange={(value) => {
            setWait(value);
            stop();
          }}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {viewers.map(({ name, delay }) => {
          const time = Math.min(
            Math.max(elapsed - (wait ? lead : delay), 0),
            length,
          );

          return (
            <Film
              key={name}
              label={name}
              className="aspect-[3/1] sm:aspect-video"
              status={
                startedAt !== null && time === 0
                  ? "Waiting"
                  : `${(time / 1000).toFixed(1)} s`
              }
            >
              <span
                style={{ left: `${(time / length) * 84}%` }}
                className="bg-sakura-1 absolute top-[18%] ml-[3%] aspect-square w-[6%] sm:w-[10%]"
              />
              <span
                style={{ width: `${(time / length) * 100}%` }}
                className="bg-sakura-3 absolute bottom-0 left-0 h-1"
              />
            </Film>
          );
        })}
      </div>
    </div>
  );
}
