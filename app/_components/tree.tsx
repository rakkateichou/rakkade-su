"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import poster from "../_assets/sakura-poster.webp";

const TreeScene = dynamic(() => import("./tree-scene"), { ssr: false });

/** Shows a still of the tree at once, then swaps in the 3D one when it's ready. */
export default function Tree() {
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);
  const handleReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if ("requestIdleCallback" in window) {
      const id = requestIdleCallback(() => setLoad(true), { timeout: 1500 });
      return () => cancelIdleCallback(id);
    }
    const id = setTimeout(() => setLoad(true), 200);
    return () => clearTimeout(id);
  }, []);

  return (
    <div className="relative max-w-[10rem] flex-grow sm:max-w-[35rem]">
      <Image
        src={poster}
        alt="A blocky cherry blossom tree on a floating island"
        fill
        priority
        unoptimized
        className={`object-cover transition-opacity duration-500 ${ready ? "opacity-0" : ""}`}
      />
      {load && (
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${ready ? "" : "opacity-0"}`}
        >
          <TreeScene onReady={handleReady} />
        </div>
      )}
    </div>
  );
}
