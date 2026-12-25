"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const routes = [
  { name: "home", path: "/", aliases: ["/", "/home"] },
  { name: "works", path: "/works", aliases: ["/works"] },
];

export default function Menu() {
  const pathname = usePathname();
  const home = routes[0].aliases.includes(pathname);

  return (
    <header
      className={`font-pixel z-50 ${home ? "relative" : "bg-ink sticky top-0"}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-2xl sm:py-3 sm:text-3xl sm:leading-8">
        <Link href="/" className="hover:text-sakura-2 transition-colors">
          rkde.su
        </Link>
        <nav className="flex gap-6">
          {routes.map(({ name, path, aliases }) => {
            const active =
              aliases.includes(pathname) || pathname.startsWith(`${path}/`);

            return (
              <Link
                key={name}
                href={path}
                aria-current={active ? "page" : undefined}
                className={`after:bg-sakura-2 relative py-1 after:absolute after:inset-x-0 after:bottom-0 after:h-1 after:transition-transform ${active ? "" : "after:scale-x-0 hover:after:scale-x-50"}`}
              >
                {name}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
