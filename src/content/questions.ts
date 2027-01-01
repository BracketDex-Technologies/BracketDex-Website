/** Short questions on Home. Check every answer stays true before changing the site live. */
export const questions = {
  headline: "Before you call us.",
  items: [
    {
      question: "We run on paper and WhatsApp. Is this for us?",
      answer: "Yes. That is where many projects start. We first write down how you work today.",
    },
    {
      question: "Will my team be able to use it?",
      answer: "We build around the words and steps your team already knows. We can also help them learn it.",
    },
    {
      question: "Can you work with software we already have?",
      answer: "Yes. We can connect, improve or replace existing systems.",
    },
    {
      question: "What happens after launch?",
      answer: "We provide ongoing maintenance, improvements and support.",
    },
    {
      question: "What will it cost, and how long?",
      answer: "It depends on the work. We talk through cost and time with you before we build.",
    },
  ],
} as const;

/** The last screen of Home. */
export const homeClose = {
  words: "Let’s build it.",
  action: "Start a project",
} as const;
