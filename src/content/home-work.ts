import { workPage } from "./work-page";

/** Three projects on Home. Screens come from work-page.ts, so one picture serves both pages. */
const projects = [
  { name: "WiseMelon", line: "School ID cards, from data and photos to print ready batches. Works with 50+ schools." },
  { name: "ReManage Society", line: "One place for a society's maintenance, notices and visitors." },
  { name: "Samavet", line: "Contribution receipts and event records for mandals and trusts." },
];

export const homeWork = {
  headline: "Some of what we built.",
  all: { label: "See all work", href: "/projects" },
  projects: projects.map((project) => {
    const { category, screen } = workPage.featured.find((item) => item.name === project.name)!;
    return { ...project, category, screen };
  }),
};
