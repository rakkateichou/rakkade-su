"use client";

import { useState } from "react";
import PixelArt, { art, type ArtName } from "../../_components/pixel-art";
import Choice from "../_components/choice";

const icons: Array<{ label: string; name: ArtName }> = [
  { label: "Tree", name: "sakura" },
  { label: "Gamepad", name: "gamepad" },
  { label: "Plane", name: "plane" },
  { label: "Heart", name: "heart" },
  { label: "Headphones", name: "headphones" },
];

export default function IconsDemo() {
  const [selected, setSelected] = useState(0);
  const { name } = icons[selected];

  return (
    <div className="flex flex-col gap-4">
      <Choice
        label="Icon"
        options={icons.map(({ label }) => label)}
        value={selected}
        onChange={setSelected}
      />
      <div className="grid grid-cols-2 border-2 border-white/10">
        <pre
          aria-hidden="true"
          className="flex h-52 items-center justify-center overflow-hidden bg-[#2b2137] font-mono text-xs leading-none tracking-[0.3em] sm:h-72 sm:text-base sm:leading-none"
        >
          {art[name].trim()}
        </pre>
        <div className="bg-sakura-1 flex items-center justify-center">
          <PixelArt name={name} className="h-28 sm:h-44" />
        </div>
      </div>
    </div>
  );
}
