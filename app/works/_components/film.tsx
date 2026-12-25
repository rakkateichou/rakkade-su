import type { ReactNode } from "react";
import hills from "../../_assets/hills.svg";
import stars from "../../_assets/stars.svg";

/** A little cinema screen with this site's sky on it, used by the demos. */
export default function Film({
  label,
  status,
  className = "aspect-video",
  children,
}: {
  label: string;
  status?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0">
      <div
        style={{
          backgroundImage: `url("${hills.src}"), url("${stars.src}"), linear-gradient(#1c1826, #442c4b)`,
          backgroundPosition: "bottom left, top left, center",
          backgroundRepeat: "repeat-x, repeat-x, no-repeat",
          backgroundSize: "480px 44px, 440px 108px, cover",
        }}
        className={`relative overflow-hidden border-2 border-white/10 ${className}`}
      >
        {children}
      </div>
      <p className="mt-2 flex justify-between gap-2 text-sm">
        <span>{label}</span>
        {status && <span className="text-white/75 tabular-nums">{status}</span>}
      </p>
    </div>
  );
}
