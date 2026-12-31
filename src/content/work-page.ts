import { caseStudies } from "./case-studies";

type Screen = { src: string; width: number; height: number; alt: string };

/**
 * The four projects shown large. To add a real screen, put the picture in public/media/work/
 * and set `screen`, for example:
 *   screen: { src: "/media/work/wisemelon.png", width: 1600, height: 1000, alt: "WiseMelon photo review screen" }
 * Use sample data only in screenshots: no student, resident or customer details.
 */
const featured: readonly { name: string; problem: string; built: string; screen?: Screen }[] = [
  {
    name: "WiseMelon",
    problem: "School ID card production involves collecting data, preparing photos and exporting batches again and again.",
    built: "Online data collection, AI assisted photo preparation, review and batch export.",
  },
  {
    name: "ReManage Society",
    problem: "Committees, residents and guards need one way to handle maintenance, notices and visitors.",
    built: "Resident and guard apps with shared society workflows.",
  },
  {
    name: "Samavet",
    problem: "Trusts, temples and mandals need clear contribution receipts and event records.",
    built: "A bilingual public site, digital receipts that are easy to share and tools to run the community.",
  },
  {
    name: "NativeBerry",
    problem: "A strawberry business has to keep orders, deliveries, payments, leads and expenses together every day.",
    built: "Connected records for orders, deliveries, payments, leads and expenses.",
  },
];

export const workPage = {
  headline: "Work we have built.",
  problemHeading: "The problem",
  builtHeading: "What we built",
  moreHeading: "More work",
  featured: featured.map((project) => ({
    ...project,
    category: caseStudies.find((study) => study.name === project.name)!.category,
  })),
  more: caseStudies.filter((study) => !featured.some((project) => project.name === study.name)),
};
