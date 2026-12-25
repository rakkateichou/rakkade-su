import BlockName from "../_components/block-name";
import PixelArt, { type ArtName } from "../_components/pixel-art";
import Tree from "../_components/tree";

const areas: Array<{ name: string; art: ArtName }> = [
  { name: "Frontend", art: "window" },
  { name: "Data science", art: "chart" },
  { name: "Mobile dev", art: "phone" },
];

const contacts: Array<{ name: string; art: ArtName; href: string }> = [
  { name: "rv@rkde.su", art: "mail", href: "mailto:rv@rkde.su" },
  {
    name: "@rakkateichou",
    art: "github",
    href: "https://github.com/rakkateichou",
  },
  { name: "@rakkatei", art: "telegram", href: "https://t.me/rakkatei" },
  {
    name: "@ruslan-veselov",
    art: "linkedin",
    href: "https://linkedin.com/in/ruslan-veselov",
  },
];

/**
 * One screen: the text, the tree and the contacts share the visible height.
 * On phones the tree is a faded backdrop that stands behind the hills.
 */
export default function Home() {
  return (
    <main className="relative isolate flex flex-grow flex-col overflow-hidden">
      <div className="mx-auto grid w-full max-w-7xl flex-grow grid-rows-[1fr_auto] px-6 md:grid-cols-2 md:grid-rows-[1fr_auto_auto_1fr]">
        <div className="relative z-10 pt-[calc(0.5rem+2.5svh)] md:row-start-2 md:pt-0">
          <BlockName
            words={["Ruslan", "Veselov"]}
            className="text-[min(14vw,9svh)] md:text-[min(7.6vw,13svh,6.5rem)]"
          />
          <div className="mt-5 max-w-md text-[clamp(0.85rem,(100vw_-_3rem)/23.8,1rem)] leading-snug md:mt-6 md:text-lg xl:max-w-lg xl:text-xl">
            <p>
              Hello, this is my personal website with projects I am working on
              and some other stuff.
            </p>
            <p className="mt-2 text-balance">
              Computer Science &{" "}
              <span className="whitespace-nowrap">Data Science</span> graduate,
              UWA
            </p>
          </div>
        </div>
        <div className="max-md:contents md:relative md:col-start-2 md:row-span-4 md:row-start-1">
          <div className="tree-backdrop absolute md:top-0 md:-right-6 md:-bottom-22 md:-left-20 md:my-auto md:max-h-[88vw]">
            <Tree />
          </div>
        </div>
        <section className="relative z-10 pb-4 md:row-start-3 md:pt-6 md:pb-6">
          <h2 className="font-pixel text-sakura-1 text-2xl leading-none">
            Areas of interest
          </h2>
          <ul className="mt-2 flex flex-wrap justify-between gap-x-2 gap-y-2 text-[min(0.875rem,3.6vw)] sm:justify-start sm:gap-x-5 sm:text-base">
            {areas.map(({ name, art }) => (
              <li
                key={name}
                className="group flex items-center gap-1.5 sm:gap-2"
              >
                <PixelArt name={art} className="h-5" />
                {name}
              </li>
            ))}
          </ul>
        </section>
      </div>
      <footer className="bg-ink relative">
        <div className="hills absolute inset-x-0 bottom-full -z-10" />
        <section className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-1 pb-3 md:pb-4">
          <h2 className="font-pixel text-sakura-1 text-2xl leading-none">
            Contact me
          </h2>
          <ul className="mt-2 grid grid-cols-[auto_auto] justify-between gap-x-3 gap-y-2 text-sm sm:text-base md:flex md:justify-start md:gap-x-8">
            {contacts.map(({ name, art, href }) => (
              <li key={name}>
                <a
                  href={href}
                  className="group hover:text-sakura-2 flex items-center gap-2 transition-colors"
                >
                  <span className="bg-sakura-1 group-hover:bg-sakura-2 flex h-9 w-9 items-center justify-center transition-colors">
                    <PixelArt name={art} className="h-5" />
                  </span>
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </footer>
    </main>
  );
}
