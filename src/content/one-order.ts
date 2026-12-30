/** The scene after the hero: one sample order, first in five places, then in one. */
export const oneOrder = {
  before: ["One order.", "Five places."],
  after: ["One order.", "One place."],
  customer: "Patil kitchen",
  steps: [
    { title: "Enquiry", note: "Call saved with the customer", state: "Done" },
    { title: "Quote", note: "Sent from the same record", state: "Done" },
    { title: "Advance and bill", note: "Balance worked out for you", state: "Done" },
    { title: "Material", note: "Low plywood flagged to buyer", state: "Automatic" },
    { title: "Follow up", note: "Reminder goes on Friday", state: "Next" },
  ],
} as const;
