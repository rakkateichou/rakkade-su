"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import small from "../_assets/sakura-960.avif";
import medium from "../_assets/sakura-1200.avif";
import large from "../_assets/sakura-1720.avif";

const TreeScene = dynamic(() => import("./tree-scene"), { ssr: false });

/** Shows a still of the tree at once, then swaps in the 3D one when it's ready. */
export default function Tree() {
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);
  const handleReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    // On phones the tree is only a backdrop, so the still is enough.
    const query = matchMedia(
      "(min-width: 48rem) and (prefers-reduced-motion: no-preference)",
    );
    const start = () => {
      if (query.matches) setLoad(true);
    };
    query.addEventListener("change", start);

    let cancel: () => void;
    if ("requestIdleCallback" in window) {
      const id = requestIdleCallback(start, { timeout: 1500 });
      cancel = () => cancelIdleCallback(id);
    } else {
      const id = setTimeout(start, 200);
      cancel = () => clearTimeout(id);
    }

    return () => {
      cancel();
      query.removeEventListener("change", start);
    };
  }, []);

  return (
    // The fade starts with the text, so a picture that arrives late eases in.
    <div className="relative h-full w-full animate-[fade-in_0.4s_ease-in-out] overflow-hidden">
      {/* Stays put until the 3D tree has faded in on top of it. The widths are
          spelled out because Next.js reports every AVIF as 100px wide. */}
      <img
        src={medium.src}
        srcSet={`${small.src} 960w, ${medium.src} 1200w, ${large.src} 1720w`}
        sizes="(min-width: 48rem) min(100vh - 4rem, 88vw), 40vh"
        width={1200}
        height={1200}
        alt="A blocky cherry blossom tree on a floating island"
        fetchPriority="high"
        decoding="sync"
        className={`absolute left-1/2 h-full w-auto max-w-none -translate-x-1/2 ${ready ? "opacity-0 transition-opacity delay-500 duration-0" : ""}`}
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
