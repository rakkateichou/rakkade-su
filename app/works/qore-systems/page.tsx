import type { Metadata } from "next";
import Article, { Figure, Notes } from "../_components/article";

export const metadata: Metadata = {
  title: "Qore Systems | Ruslan Veselov",
  description:
    "AI, automation and custom software for small and medium-sized businesses.",
};

export default function QoreSystems() {
  return (
    <Article
      title="Qore Systems"
      lede="A software company in Perth that I co-founded. We build AI, automation and custom software for small and medium-sized businesses."
      made="Co-founder. Perth, Western Australia."
      links={[
        { label: "qoresystems.com.au", href: "https://qoresystems.com.au" },
      ]}
    >
      <Figure title="The website" note="The homepage of Qore Systems.">
        <a href="https://qoresystems.com.au" className="block">
          <img
            src="/works/qore-systems.webp"
            width={1600}
            height={1000}
            alt="The Qore Systems homepage, with the words “AI & Software, built around your business”"
            className="h-auto w-full"
          />
        </a>
      </Figure>
      <Notes title="What we do">
        <p>
          We start with one process that takes too much time, build something
          small that the team can try, and improve it from there. People stay in
          control: we agree on what may run by itself and what someone has to
          approve.
        </p>
        <p>
          Our main product is FieldOS. It brings market signals, competitors,
          reports and posts into one workspace, and its AI prepares the work for
          a person to approve.
        </p>
        <p>
          We also fine-tune open AI models on a company&apos;s own documents.
          They can run in the cloud or on the company&apos;s own machines.
        </p>
      </Notes>
    </Article>
  );
}
