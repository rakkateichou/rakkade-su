import Link from "next/link";
import type { ReactNode } from "react";

/** The frame shared by all the project pages. */
export default function Article({
  title,
  lede,
  made,
  links = [],
  stats = [],
  children,
}: {
  title: string;
  lede: string;
  made: string;
  links?: Array<{ label: string; href: string }>;
  stats?: Array<{ value: string; label: string }>;
  children: ReactNode;
}) {
  return (
    <main className="fade-in mx-auto flex w-full max-w-4xl flex-col gap-6 px-6 pt-5 pb-10 sm:gap-8 sm:pt-8 sm:pb-12">
      <header>
        <Link
          href="/works"
          className="text-sakura-2 text-sm underline decoration-dashed underline-offset-4 transition-colors hover:text-white"
        >
          All works
        </Link>
        <h1 className="font-pixel mt-3 text-5xl leading-none text-balance sm:text-7xl sm:leading-none">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl leading-relaxed text-pretty sm:text-lg sm:leading-relaxed">
          {lede}
        </p>
        <p className="mt-2 text-sm text-white/70">{made}</p>
        {links.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2 text-sm">
            {links.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="block bg-white/10 px-3 py-1.5 transition-colors hover:bg-white/20"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>
      {stats.length > 0 && (
        <dl className="grid grid-cols-3 gap-4 sm:gap-8">
          {stats.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse justify-end">
              <dt className="text-xs leading-snug text-white/80 sm:text-sm">
                {label}
              </dt>
              <dd className="font-pixel text-sakura-2 text-4xl leading-none sm:text-6xl sm:leading-none">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      )}
      {children}
    </main>
  );
}

type Table = { head: Array<string>; rows: Array<Array<string | number>> };

/** A picture, demo or chart in a panel. Charts add their numbers as a table. */
export function Figure({
  title,
  note,
  table,
  children,
}: {
  title: string;
  note: string;
  table?: Table;
  children: ReactNode;
}) {
  return (
    <figure className="bg-ink flex min-w-0 flex-col gap-4 border-2 border-white/10 p-4 sm:p-6">
      <figcaption>
        <h2 className="font-pixel text-sakura-1 text-3xl leading-none sm:text-4xl sm:leading-none">
          {title}
        </h2>
        <p className="mt-1.5 max-w-2xl text-sm leading-snug text-pretty text-white/75 sm:text-base sm:leading-snug">
          {note}
        </p>
      </figcaption>
      {children}
      {table && (
        <details className="text-sm">
          <summary className="w-fit cursor-pointer py-1 text-white/60 transition-colors hover:text-white">
            Show the numbers
          </summary>
          <div className="mt-2 max-h-80 overflow-auto">
            <table className="w-full text-left tabular-nums">
              <thead className="bg-ink sticky top-0">
                <tr>
                  {table.head.map((cell) => (
                    <th key={cell} className="py-1 pr-4 font-medium">
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-white/75">
                {table.rows.map((row, i) => (
                  <tr key={i} className="border-t border-white/10">
                    {row.map((cell, k) => (
                      <td key={k} className="py-1 pr-4 whitespace-nowrap">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      )}
    </figure>
  );
}

export function Notes({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="max-w-2xl">
      <h2 className="font-pixel text-sakura-1 text-3xl leading-none sm:text-4xl sm:leading-none">
        {title}
      </h2>
      <div className="mt-2 flex flex-col gap-3 leading-relaxed text-pretty">
        {children}
      </div>
    </section>
  );
}
