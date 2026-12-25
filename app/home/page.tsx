import Link from "next/link";
import Tree from "../_components/tree";
import Image from "next/image";

const areas = [
  {
    name: "Frontend",
    icon: "react",
    className: "transition-transform hover:rotate-180",
  },
  { name: "Data science", icon: "data-science" },
  { name: "Mobile dev", icon: "mobile" },
];

const contacts = [
  { name: "rv@rkde.su", icon: "mail", href: "mailto:rv@rkde.su" },
  { name: "@rakkatei", icon: "telegram", href: "https://t.me/rakkatei" },
  {
    name: "@ruslan-veselov",
    icon: "linkedin",
    href: "https://linkedin.com/in/ruslan-veselov",
  },
];

/**
 * On phones the sections share out any spare height, so the page fills the
 * screen without scrolling. From `sm` up the tree gets a column of its own.
 */
export default function Home() {
  return (
    <main className="mx-auto grid w-full flex-grow grid-cols-[1fr_auto] content-between gap-y-4 px-6 pt-3 pb-4 max-sm:max-h-[44rem] sm:mt-10 sm:grid-cols-[320px_minmax(0,30rem)] sm:justify-center sm:gap-y-10 sm:pt-0 sm:pb-8">
      <div className="slide-in-left col-span-2 sm:col-span-1">
        <h1 className="text-[min(2.625rem,11vw)] leading-tight font-bold whitespace-nowrap sm:leading-normal">
          Ruslan Veselov
        </h1>
        <div className="group flex items-center gap-2 sm:mt-1">
          <Image
            src="/images/github.svg"
            width={20}
            height={20}
            className="opacity-60 transition-opacity group-hover:opacity-100"
            alt="github"
          />
          <Link
            href="https://github.com/rakkateichou"
            className="text-lg underline decoration-dashed sm:text-xl"
          >
            @rakkateichou
          </Link>
        </div>
        <article className="mt-3 leading-snug max-sm:text-balance sm:mt-5 sm:text-justify sm:text-xl sm:leading-normal">
          <p className="mb-2 sm:mb-[1.5em]">Hello,</p>
          <p>
            This is my personal website with projects I am working on and some
            other stuff.
          </p>
          <p className="mt-2 text-left sm:mt-0">
            Computer Science & Data Science graduate, UWA
          </p>
        </article>
      </div>
      <section className="slide-in-left flex flex-col self-center sm:self-auto">
        <h2 className="text-xl font-bold sm:self-center">Areas of interest</h2>
        <ul className="mt-2 flex flex-col justify-between gap-2 sm:mt-6 sm:flex-row sm:gap-0">
          {areas.map(({ name, icon, className = "" }) => (
            <li
              key={name}
              className="flex flex-row items-center gap-2 sm:flex-col"
            >
              <Image
                src={`/images/${icon}.svg`}
                width={48}
                height={48}
                className={`h-9 w-9 sm:h-12 sm:w-12 ${className}`}
                alt=""
              />
              <span className="sm:text-lg">{name}</span>
            </li>
          ))}
        </ul>
      </section>
      <div className="flex aspect-[10/13] w-[min(10rem,100vw_-_13.5rem)] justify-center self-center max-sm:-my-7 sm:col-start-2 sm:row-span-3 sm:row-start-1 sm:max-h-[30rem] sm:w-full">
        <Tree />
      </div>
      <section className="slide-in-left col-span-2 sm:col-span-1">
        <h2 className="text-xl font-bold">Contact me</h2>
        <ul className="mt-1 flex flex-col sm:mt-4 sm:gap-1">
          {contacts.map(({ name, icon, href }) => (
            <li key={name}>
              <a
                href={href}
                className="hover:text-sakura-3 flex w-fit items-center gap-3 py-1 transition-colors sm:text-xl"
              >
                <Image
                  src={`/images/${icon}.svg`}
                  width={32}
                  height={32}
                  className="h-7 w-7 sm:h-8 sm:w-8"
                  alt=""
                />
                {name}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
