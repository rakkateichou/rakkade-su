import type { Metadata } from "next";
import Article, { Figure, Notes } from "../_components/article";

export const metadata: Metadata = {
  title: "Jenkins CI/CD | Ruslan Veselov",
  description: "A CI/CD pipeline with Jenkins, Docker and AWS.",
};

const steps = [
  {
    name: "Push",
    text: "A push to GitHub calls Jenkins through a webhook.",
  },
  {
    name: "Build",
    text: "Jenkins builds the Java web app with Maven.",
  },
  {
    name: "Package",
    text: "The result goes into a Docker image with Tomcat, a web server.",
  },
  {
    name: "Run",
    text: "Kubernetes runs two copies and replaces them one at a time.",
  },
];

export default function Jenkins() {
  return (
    <Article
      title="Jenkins CI/CD"
      lede="A pipeline that takes a small Java web app from a push on GitHub to a running server without any manual steps. I made it to learn DevOps, with the help of a course."
      made="Jenkins, Docker and AWS. Course project, 2024."
      links={[
        {
          label: "Source on GitHub",
          href: "https://github.com/rakkateichou/devops-hello-world",
        },
        {
          label: "The course",
          href: "https://www.udemy.com/course/valaxy-devops/",
        },
      ]}
    >
      <Figure
        title="From push to server"
        note="Each step starts when the one before it succeeds."
      >
        <ol className="grid gap-2 sm:grid-cols-4">
          {steps.map(({ name, text }, i) => (
            <li
              key={name}
              className="flex gap-4 border-2 border-white/10 bg-[#2b2137] p-3 sm:flex-col sm:gap-2 sm:p-4"
            >
              <span className="font-pixel text-sakura-2 w-5 text-4xl leading-none">
                {i + 1}
              </span>
              <span>
                <span className="font-pixel block text-2xl leading-none">
                  {name}
                </span>
                <span className="mt-1 block text-sm leading-snug text-white/75">
                  {text}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </Figure>
      <Notes title="About the app">
        <p>
          The app itself is the course&apos;s sample, a sign-up form. The point
          was the pipeline around it.
        </p>
      </Notes>
    </Article>
  );
}
