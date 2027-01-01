/**
 * "How a project runs" on Home. The sample records are made up and labelled "Sample".
 * Check the "You get" lines against what you really hand over before changing them.
 */
export const howItRuns = {
  headline: "From first call to daily use.",
  youGet: "You get",
  weNeed: "We need from you",
  steps: [
    {
      name: "Understand",
      line: "We learn how you work today: calls, registers, Excel, WhatsApp.",
      get: "Your process written on one page.",
      need: "A few real examples from your day.",
      picture: "Sample: how one order moves today, across a register, a sheet, WhatsApp, phone calls and memory",
    },
    {
      name: "Design",
      line: "We draw the screens before writing code.",
      get: "Screens you can look at and correct.",
      need: "Your comments, in your own words.",
      picture: "Sample: a draft orders screen with a comment asking for the site visit date",
    },
    {
      name: "Build",
      line: "We build in parts and show you each one.",
      get: "Working software to try, part by part.",
      need: "A check from the people who will use it.",
      picture: "Sample: the working orders screen, with the site visit date added",
    },
    {
      name: "Support",
      line: "After launch we fix, improve and help your team.",
      get: "Maintenance and improvements.",
      need: "Tell us what still slows you down.",
      picture: "Sample: the orders screen in daily use, with a new request added",
    },
  ],
  today: {
    title: "How an order moves today",
    note: "written together",
    rows: [
      ["Enquiry", "Register"],
      ["Quote", "Excel sheet"],
      ["Advance", "WhatsApp"],
      ["Material", "Phone call"],
      ["Follow up", "Memory"],
    ],
  },
  orders: {
    title: "Orders",
    states: ["draft screen", "working", "in daily use"],
    columns: ["Customer", "Stage", "Site visit", "Next step"],
    rows: [
      ["Patil kitchen", "Advance paid", "Sat, 11 am", "Order plywood"],
      ["Mehta clinic", "Quote sent", "Mon, 4 pm", "Call on Friday"],
      ["Kulkarni flat", "New", "Not fixed", "Call today"],
    ],
    comment: "Add the site visit date here",
    done: "You asked for a site visit date. Added.",
    request: "Your request: GST on bills",
    requestState: "Added",
  },
} as const;
