"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const routes = [
  { name: "home", path: "/", aliases: ["/", "/home"] },
  { name: "works", path: "/works", aliases: ["/works"] },
];

export default function Menu() {
  const pathname = usePathname();

  return (
    <nav className="px-6">
      <div className="border-sakura-1 m-auto flex max-w-96 justify-around border-b px-6 sm:max-w-[30rem]">
        {routes.map(({ name, path, aliases }) => {
          const active = aliases.includes(pathname);

          return (
            <Link
              key={name}
              href={path}
              aria-current={active ? "page" : undefined}
              className={`after:bg-sakura-1 relative py-1 text-2xl after:absolute after:inset-x-0 after:bottom-0 after:h-1 after:transition-transform ${active ? "" : "after:scale-x-0 hover:after:scale-x-50"}`}
            >
              {name}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
