/**
 * The four service scenes on Home. All records are made up and labelled "Sample".
 * ERP and AI examples follow listed projects (src/content/case-studies.ts); swap the text here to change them.
 */
export const services = {
  href: "/services",
  crm: {
    name: "CRM",
    line: "No enquiry gets forgotten. Each one has an owner and a next date.",
    link: "See CRM in detail",
    picture: "Sample: one interior enquiry moves from new, to quote sent, to won",
    customer: "Mehta clinic",
    about: "Interior enquiry",
    stages: ["New enquiry", "Quote sent", "Won"],
    next: ["Call today, Asha", "Call on Friday, Asha", "Plan site visit, Ravi"],
  },
  erp: {
    name: "ERP",
    line: "Stock, orders, bills and staff stay in step with each other.",
    link: "See ERP in detail",
    picture: "Sample: one order is packed, delivered and paid, and the books update",
    order: "Order 77",
    about: "Strawberries, 2 kg",
    steps: ["Order received", "Packed", "Out for delivery", "Delivered and paid"],
    result: "Payment added to the books",
    resultNote: "No second entry needed",
  },
  ai: {
    name: "AI automation",
    line: "Work you repeat every day gets done for you.",
    link: "See AI automation in detail",
    picture: "Sample: a schedule PDF is read and turned into a finished poster",
    source: "Schedule PDF",
    heading: "Weekend shows",
    fields: [
      ["Venue", "City Hall"],
      ["Day", "Saturday"],
      ["Time", "6:30 pm"],
    ],
    reading: "Text read and checked",
    poster: "Ready to print",
  },
  custom: {
    name: ["Custom", "software"],
    line: "Websites, portals and apps made for the way you work.",
    link: "See what we build",
    picture: "Sample: a customer confirms a site visit and the team phone updates at once",
    customer: { title: "Customer", job: "Kitchen, L shape", when: ["Site visit", "Saturday"], action: "Confirm visit", done: "Confirmed" },
    team: { title: "Your team", waiting: "Waiting for customer", done: "Visit confirmed", who: ["Who goes", "Ravi"], when: ["Saturday", "11 am"] },
  },
} as const;
