type Member = { name: string; role: string; photo: { src: string; width: number; height: number } };

/**
 * People shown at the top of About. The block stays hidden while this list is empty.
 * Put each photo in public/media/team/ and add a line, for example:
 *   { name: "Asha Patil", role: "Design", photo: { src: "/media/team/asha.jpg", width: 1200, height: 1000 } },
 */
const team: readonly Member[] = [];

export const aboutPage = {
  headline: "The people behind the systems.",
  story:
    "BracketDex makes custom software, CRM, ERP and AI automation in Pune. We started with one goal: good technology within reach of growing businesses.",
  team,
  workHeading: "How we work",
  principles: [
    { title: "We write it down.", line: "What we discuss and agree with you is written, so nothing gets lost." },
    { title: "No single point of failure.", line: "Your project is shared across the team, so one absence does not stop it." },
    { title: "We know the why.", line: "We understand why you need something before we build it." },
    { title: "We own the gaps.", line: "When something is missing, we raise it and fix it." },
  ],
  aside: "Outside client work we run GreenPune, a citizen-led tree planting effort in our city.",
  close: { heading: "Come talk to us in Hinjawadi, Pune.", action: "Start a project" },
};
