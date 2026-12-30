/** Home hero copy. The headline is locked by the owner. */
export const hero = {
  lead: "The systems behind",
  loud: ["growing", "businesses"],
  line: "Custom software, CRM, ERP and AI automation, built around how your company works.",
  primary: { label: "Start a project", href: "/contact" },
  secondary: { label: "See our work", href: "/projects" },
  // The school figure belongs to WiseMelon (docs/case-study-sources.md), so it stays named.
  trust: "20+ projects delivered. WiseMelon, one of them, works with 50+ schools.",
} as const;

/** Made-up records for the hero screen. The screen is labelled "Sample" on the page. */
export const samplePipeline = [
  { stage: "New enquiry", cards: [["Modular kitchen", "Call today"], ["School ID cards", "Photos pending"], ["Society billing", "Wakad"], ["Salon bookings", "Call back"]] },
  { stage: "Site visit", cards: [["Kitchen remodel", "Fri, 11 am"], ["Gym software", "Demo booked"], ["Clinic records", "Mon"], ["Warehouse stock", "Thu"]] },
  { stage: "Quote sent", cards: [["CA office CRM", "Follow up Mon"], ["Order tracker", "Waiting reply"], ["Stock app", "Sent"], ["Invoice tool", "Reminder due"]] },
  { stage: "Won", cards: [["Receipt system", "Onboarding"], ["Trip planner", "Live"], ["Gate passes", "Live"], ["Member records", "Live"]] },
] as const;

export const sampleToday = [
  ["Call the kitchen enquiry", "Sales", "11:00"],
  ["Send quote for stock app", "Accounts", "12:30"],
  ["Check new school photos", "Operations", "15:00"],
  ["Renewal reminders go out", "Automatic", "18:00"],
  ["Daily summary to the owner", "Automatic", "20:00"],
] as const;
