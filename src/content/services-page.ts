/** The Services page. Check each list against what you really offer; cross out anything you do not. */
export const servicesPage = {
  headline: "What we build, and when you need it.",
  needHeading: "You need it when",
  buildHeading: "We build",
  services: [
    {
      id: "crm",
      name: "CRM",
      need: ["Enquiries sit in calls and chats.", "Follow ups depend on memory.", "Nobody knows which quote is still open."],
      build: ["Enquiry and lead records", "Quotes and follow up reminders", "An owner and next date for each one", "Simple reports for the owner"],
    },
    {
      id: "erp",
      name: "ERP",
      need: ["The same order is typed in many places.", "Stock, bills and payments do not match.", "You ask people to know the day’s numbers."],
      build: ["Orders and deliveries", "Stock and purchases", "Billing and payments", "Expenses and staff"],
    },
    {
      id: "ai",
      name: "AI automation",
      need: ["Someone copies data from PDFs and photos.", "The same reply is written again and again.", "Work waits for one person to check it."],
      build: ["Reading documents and photos", "Drafting replies and documents", "Assistants and chatbots", "Steps a person approves"],
    },
    {
      id: "custom",
      name: "Custom software",
      need: ["No ready product fits how you work.", "Customers need to see or book online.", "Your tools do not talk to each other."],
      build: ["Websites", "Customer and staff portals", "Mobile apps", "Connections between your tools"],
    },
  ],
  also: {
    heading: "We also do",
    items: [
      { name: "Cloud and DevOps", line: "Reliable servers and safe releases." },
      { name: "Digital growth", line: "Advertising, analytics and better conversion." },
    ],
  },
  close: { heading: "Not sure which one you need?", action: "Start a project" },
} as const;
