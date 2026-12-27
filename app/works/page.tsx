import type { Metadata } from "next";
import Link from "next/link";
import PixelArt, { type ArtName } from "../_components/pixel-art";

type Project = {
  name: string;
  description: string;
  tags: Array<string>;
  art: ArtName;
  link: string;
};

export const metadata: Metadata = {
  title: "Works | Ruslan Veselov",
  description: "Projects by Ruslan Veselov.",
};

const recent: Array<Project> = [
  {
    name: "Qore Systems",
    description:
      "AI, automation and custom software for small and medium-sized businesses.",
    tags: ["Co-founder", "AI"],
    art: "qore",
    link: "/works/qore-systems",
  },
  {
    name: "Balatro brain",
    description:
      "A tiny neural network that taught itself to play Balatro, and a mod that shows its best move in the game.",
    tags: ["C++", "Reinforcement learning"],
    art: "pair",
    link: "/works/balatro-brain",
  },
  {
    name: "Server setup",
    description:
      "A small network of my own servers that blocks adverts and picks a way out for every connection.",
    tags: ["Networking", "Linux", "Docker"],
    art: "servers",
    link: "/works/servers",
  },
  {
    name: "JellyWatchParty",
    description:
      "Watch parties for Jellyfin. My fork adds account-free invites, docked chat and shared cursors.",
    tags: ["Fork", "JavaScript", "C#", "Rust"],
    art: "party",
    link: "/works/jellywatchparty",
  },
  {
    name: "subsonicbot",
    description:
      "A Telegram bot that shares what you're playing on a Subsonic or Navidrome server.",
    tags: ["Python", "Docker"],
    art: "note",
    link: "/works/subsonicbot",
  },
  {
    name: "GameNative",
    description:
      "PC gaming on Android. I fixed typing in Cyrillic, CJK and accented letters.",
    tags: ["Contributor", "Kotlin"],
    art: "gamepad",
    link: "/works/gamenative",
  },
  {
    name: "Glance",
    description:
      "A self-hosted dashboard. My fork keeps its widgets in sync across devices in real time.",
    tags: ["Fork", "Go", "JavaScript"],
    art: "dashboard",
    link: "/works/glance",
  },
  {
    name: "Gowo.io+",
    description:
      "A userscript for Gowo.io watch rooms with saved chat, emotes and shared cursors.",
    tags: ["JavaScript"],
    art: "chat",
    link: "/works/gowo",
  },
];

const dataScience: Array<Project> = [
  {
    name: "Beijing to Perth",
    description:
      "650 ways to fly there without a direct flight, found with a graph database.",
    tags: ["Python", "Neo4j"],
    art: "plane",
    link: "/works/flight-network",
  },
  {
    name: "Dirty air",
    description:
      "Does air pollution cost lives? Separating it from weather, age and poverty.",
    tags: ["R", "Regression"],
    art: "factory",
    link: "/works/air-pollution",
  },
  {
    name: "Running records",
    description: "54 countries sorted into sprinters and distance runners.",
    tags: ["R", "PCA"],
    art: "medal",
    link: "/works/running-records",
  },
  {
    name: "Heart attack trials",
    description:
      "22 trials of the same drug, combined into one answer with a Bayesian model.",
    tags: ["R", "JAGS", "Bayesian"],
    art: "heart",
    link: "/works/heart-attack-trials",
  },
];

const earlier: Array<Project> = [
  {
    name: "Daily Planner",
    description:
      "Manage your daily little to-dos with a fancy indicator and notifications.",
    tags: ["Flutter"],
    art: "calendar",
    link: "/works/daily-planner",
  },
  {
    name: "The Guardian Reader",
    description: "The most recent news from The Guardian in an Android app.",
    tags: ["Android", "Kotlin"],
    art: "newspaper",
    link: "/works/guardian-reader",
  },
  {
    name: "MuEmitter",
    description: "Listen to music with your friends.",
    tags: ["Android", "Kotlin"],
    art: "headphones",
    link: "/works/muemitter",
  },
  {
    name: "Music Matcher",
    description: "A music app interface inspired by Tinder's swipeable cards.",
    tags: ["Flutter"],
    art: "cards",
    link: "/works/music-matcher",
  },
  {
    name: "Jenkins CI/CD",
    description: "A working CI/CD pipeline powered by Jenkins and AWS.",
    tags: ["DevOps"],
    art: "pipeline",
    link: "/works/jenkins",
  },
  {
    name: "This website",
    description: "One and the only.",
    tags: ["Next.js", "Three.js"],
    art: "sakura",
    link: "/works/this-website",
  },
];

function Card({ project }: { project: Project }) {
  return (
    <Link
      href={project.link}
      className="group hover:border-sakura-3 focus-visible:border-sakura-3 bg-ink flex border-2 border-white/10 transition-colors focus-visible:outline-none sm:flex-col"
    >
      <div className="bg-sakura-1 group-hover:bg-sakura-2 flex w-20 shrink-0 items-center justify-center transition-colors sm:h-28 sm:w-auto">
        <PixelArt name={project.art} className="h-12 sm:h-16" />
      </div>
      <div className="flex flex-grow flex-col gap-1 p-3 sm:gap-2 sm:p-4">
        <h3 className="font-pixel text-2xl leading-none sm:text-3xl sm:leading-none">
          {project.name}
        </h3>
        <p className="text-sm leading-snug text-white/75 sm:text-base sm:leading-snug">
          {project.description}
        </p>
        <ul className="text-sakura-2 mt-auto flex flex-wrap gap-x-3 pt-1 text-xs sm:text-sm">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
    </Link>
  );
}

function Section({
  title,
  projects,
  columns = "lg:grid-cols-3",
}: {
  title: string;
  projects: Array<Project>;
  columns?: string;
}) {
  return (
    <section>
      <h2 className="font-pixel text-sakura-1 mb-3 text-4xl leading-none sm:mb-4 sm:text-5xl sm:leading-none">
        {title}
      </h2>
      <div className={`grid gap-3 sm:grid-cols-2 sm:gap-4 ${columns}`}>
        {projects.map((project) => (
          <Card project={project} key={project.name} />
        ))}
      </div>
    </section>
  );
}

export default function Works() {
  return (
    <main className="fade-in mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 pt-5 pb-10 sm:gap-10 sm:pt-8 sm:pb-12">
      <Section title="Recent" projects={recent} columns="lg:grid-cols-4" />
      <Section
        title="Data science"
        projects={dataScience}
        columns="lg:grid-cols-4"
      />
      <Section title="Earlier" projects={earlier} />
    </main>
  );
}
