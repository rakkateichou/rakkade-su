import type { Metadata } from "next";
import Article, { Figure, Notes } from "../_components/article";
import Screens from "../_components/screens";

export const metadata: Metadata = {
  title: "Daily Planner | Ruslan Veselov",
  description:
    "A to-do app made with Flutter, with a sun that shows how far the day has come.",
};

export default function DailyPlanner() {
  return (
    <Article
      title="Daily Planner"
      lede="An app for small daily to-dos. A sun moves along an arc as the day goes by, and your tasks are dots on its way."
      made="Flutter. 2023, last updated in 2025."
      links={[
        {
          label: "Source on GitHub",
          href: "https://github.com/rakkateichou/daily-planner",
        },
      ]}
    >
      <Figure
        title="In use"
        note="Recordings of the app. Click one to pause it."
      >
        <Screens
          screens={[
            {
              name: "planner-add",
              width: 354,
              height: 768,
              caption: "Adding a task",
              video: true,
            },
            {
              name: "planner-edit",
              width: 338,
              height: 732,
              caption: "Deleting and editing",
              video: true,
            },
            {
              name: "planner-sun",
              width: 338,
              height: 732,
              caption: "Dragging the sun around",
              video: true,
            },
          ]}
        />
      </Figure>
      <Notes title="What it does">
        <p>
          You give each task a time, and the app sends a reminder when it comes.
          The colours change through the day, from a light morning to a dark
          night. A calendar page keeps past and future tasks, with search.
        </p>
        <p>
          It works in English and Russian, and the tasks stay on the device.
        </p>
      </Notes>
    </Article>
  );
}
