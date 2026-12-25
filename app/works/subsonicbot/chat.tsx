"use client";

import { useEffect, useRef, useState } from "react";

const tracks = [
  { name: "Clair de lune", artist: "Debussy", when: "Now playing" },
  { name: "Gymnopédie No. 1", artist: "Satie", when: "Played recently" },
  { name: "The Swan", artist: "Saint-Saëns", when: "Played recently" },
];

type Message = { id: number; track: number; ready: boolean };

export default function ChatDemo() {
  const [messages, setMessages] = useState<Array<Message>>([
    { id: 0, track: 1, ready: true },
  ]);
  const timers = useRef<Array<ReturnType<typeof setTimeout>>>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const send = (track: number) => {
    const id = messages[messages.length - 1].id + 1;
    // A track that was sent before is already on Telegram, so it's instant.
    const known = messages.some((message) => message.track === track);
    setMessages([...messages, { id, track, ready: known }].slice(-3));
    if (known) return;
    timers.current.push(
      setTimeout(
        () =>
          setMessages((all) =>
            all.map((message) =>
              message.id === id ? { ...message, ready: true } : message,
            ),
          ),
        1200,
      ),
    );
  };

  return (
    <div className="mx-auto flex w-full max-w-md flex-col border-2 border-white/10">
      <ul
        aria-live="polite"
        className="flex h-60 flex-col items-end justify-end gap-2 overflow-hidden bg-[#2b2137] p-3"
      >
        {messages.map(({ id, track, ready }) => (
          <li
            key={id}
            className="fade-in bg-sakura-1 text-ink flex w-60 items-center gap-3 p-2"
          >
            <span className="bg-sakura-4 flex size-10 shrink-0 items-center justify-center">
              <svg
                viewBox="0 0 6 9"
                shapeRendering="crispEdges"
                className={`h-4 fill-white ${ready ? "" : "animate-pulse"}`}
                aria-hidden="true"
              >
                <path d="M0 0h2v1h1v1h1v1h1v1h1v1h-1v1h-1v1h-1v1h-1v1h-2z" />
              </svg>
            </span>
            <span className="min-w-0 text-sm leading-tight">
              <span className="block truncate font-medium">
                {tracks[track].name}
              </span>
              <span className="block truncate text-black/70">
                {ready ? tracks[track].artist : "Loading"}
              </span>
            </span>
          </li>
        ))}
      </ul>
      <ul className="divide-y divide-white/10 border-t-2 border-white/10">
        {tracks.map(({ name, artist, when }, i) => (
          <li key={name}>
            <button
              type="button"
              onClick={() => send(i)}
              className="flex w-full cursor-pointer items-center justify-between gap-3 px-3 py-2 text-left text-sm transition-colors hover:bg-white/10"
            >
              <span className="min-w-0 truncate">
                {name} <span className="text-white/75">{artist}</span>
              </span>
              <span className="shrink-0 text-xs text-white/60">{when}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="border-t-2 border-white/10 px-3 py-2 text-sm text-white/75">
        @submusbot
      </p>
    </div>
  );
}
