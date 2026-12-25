"use client";

import { useState } from "react";

const samples = ["Привет, мир", "你好, 世界", "Ça va très bien"];

export default function TypingDemo() {
  const [text, setText] = useState(samples[0]);
  const results = [
    // The old code had no key for anything outside plain ASCII.
    { label: "Before the fix", value: text.replace(/[^\x20-\x7e]/g, "") },
    { label: "After the fix", value: text },
  ];

  return (
    <div className="flex flex-col gap-4">
      <label className="flex max-w-md flex-col gap-1.5 text-sm">
        On the phone&apos;s keyboard
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          maxLength={40}
          className="focus-visible:border-sakura-2 border-2 border-white/20 bg-transparent px-3 py-2 text-base outline-none"
        />
      </label>
      <div className="flex flex-wrap gap-1">
        {samples.map((sample) => (
          <button
            key={sample}
            type="button"
            onClick={() => setText(sample)}
            className="cursor-pointer bg-white/10 px-3 py-1.5 text-sm transition-colors hover:bg-white/20"
          >
            {sample}
          </button>
        ))}
      </div>
      <dl className="grid gap-4 sm:grid-cols-2">
        {results.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-sm text-white/75">{label}</dt>
            <dd className="mt-1.5 min-h-16 border-2 border-white/10 bg-[#2b2137] p-4 text-lg break-words whitespace-pre-wrap">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
