import type { Metadata } from "next";
import Article, { Figure, Notes } from "../_components/article";
import IconsDemo from "./icons";

export const metadata: Metadata = {
  title: "This website | Ruslan Veselov",
  description: "How rkde.su is made.",
};

export default function ThisWebsite() {
  return (
    <Article
      title="This website"
      lede="My personal site, with a 3D cherry tree on the home page and the things I've worked on."
      made="Next.js, React and Three.js. Since 2024."
      links={[
        {
          label: "Source on GitHub",
          href: "https://github.com/rakkateichou/rakkade-su",
        },
      ]}
    >
      <Figure
        title="How the icons are drawn"
        note="The project icons are typed out in the code, with one letter for each pixel. The letter says which colour it gets."
      >
        <IconsDemo />
      </Figure>
      <Notes title="How it works">
        <p>
          The tree on the home page is a 3D model shown with Three.js. A still
          picture of it comes first, so the page doesn&apos;t have to wait for
          the model. On phones it stays a picture.
        </p>
        <p>
          The charts and demos on the project pages are written by hand, without
          a chart library. The site runs on Cloudflare Workers.
        </p>
      </Notes>
    </Article>
  );
}
