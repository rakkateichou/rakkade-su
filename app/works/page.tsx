import type { Metadata } from "next";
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

const github = "https://github.com/rakkateichou";

const recent: Array<Project> = [
  {
    name: "Qore Systems",
    description:
      "My company. AI, automation and custom software for small and medium-sized businesses.",
    tags: ["Founder", "AI"],
    art: "qore",
    link: "https://qoresystems.com.au",
  },
  {
    name: "JellyWatchParty",
    description:
      "Watch parties for Jellyfin. My fork adds account-free invites, docked chat and shared cursors.",
    tags: ["Fork", "JavaScript", "C#", "Rust"],
    art: "party",
    link: `${github}/JellyWatchParty`,
  },
  {
    name: "subsonicbot",
    description:
      "A Telegram bot that shares what you're playing on a Subsonic or Navidrome server.",
    tags: ["Python", "Docker"],
    art: "note",
    link: `${github}/subsonicbot`,
  },
  {
    name: "GameNative",
    description:
      "PC gaming on Android. I fixed typing in Cyrillic, CJK and accented letters.",
    tags: ["Contributor", "Kotlin"],
    art: "gamepad",
    link: "https://github.com/utkarshdalal/GameNative",
  },
  {
    name: "Glance",
    description:
      "A self-hosted dashboard. My fork keeps its widgets in sync across devices in real time.",
    tags: ["Fork", "Go", "JavaScript"],
    art: "dashboard",
    link: `${github}/glance`,
  },
  {
    name: "Gowo.io+",
    description:
      "A userscript for Gowo.io watch rooms with saved chat, emotes and shared cursors.",
    tags: ["JavaScript"],
    art: "chat",
    link: `${github}/gowo.io-plus`,
  },
];

const earlier: Array<Project> = [
  {
    name: "Daily Planner",
    description:
      "Manage your daily little to-dos with a fancy indicator and notifications.",
    tags: ["Flutter"],
    art: "calendar",
    link: `${github}/daily-planner`,
  },
  {
    name: "The Guardian Reader",
    description: "The most recent news from The Guardian in an Android app.",
    tags: ["Android", "Kotlin"],
    art: "newspaper",
    link: `${github}/TheGuardianReader`,
  },
  {
    name: "MuEmitter",
    description: "Listen to music with your friends.",
    tags: ["Android", "Kotlin"],
    art: "headphones",
    link: `${github}/MuEmitter`,
  },
  {
    name: "Music Matcher",
    description: "A music app interface inspired by Tinder's swipeable cards.",
    tags: ["Flutter"],
    art: "cards",
    link: `${github}/music-matcher`,
  },
  {
    name: "Jenkins CI/CD",
    description: "A working CI/CD pipeline powered by Jenkins and AWS.",
    tags: ["DevOps"],
    art: "pipeline",
    link: `${github}/devops-hello-world`,
  },
  {
    name: "This website",
    description: "One and the only.",
    tags: ["Next.js", "Three.js"],
    art: "sakura",
    link: `${github}/rakkade-su`,
  },
];

function Card({ project }: { project: Project }) {
  return (
    <a
      href={project.link}
      className="group hover:border-sakura-3 focus-visible:border-sakura-3 flex flex-col border-2 border-white/10 transition-colors focus-visible:outline-none"
    >
      <div className="bg-sakura-1 group-hover:bg-sakura-2 flex h-32 items-center justify-center transition-colors">
        <PixelArt name={project.art} />
      </div>
      <div className="flex flex-grow flex-col gap-2 p-4">
        <h3 className="text-xl font-bold">{project.name}</h3>
        <p className="leading-snug text-white/75">{project.description}</p>
        <ul className="text-sakura-2 mt-auto flex flex-wrap gap-x-3 pt-1 text-sm">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
    </a>
  );
}

function Section({
  title,
  projects,
}: {
  title: string;
  projects: Array<Project>;
}) {
  return (
    <section>
      <h2 className="mb-4 text-2xl font-bold">{title}</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Card project={project} key={project.name} />
        ))}
      </div>
    </section>
  );
}

export default function Works() {
  return (
    <main className="fade-in m-auto flex max-w-5xl flex-col gap-10 px-4 pt-8 pb-12 sm:px-6">
      <Section title="Recent" projects={recent} />
      <Section title="Earlier" projects={earlier} />
    </main>
  );
}
