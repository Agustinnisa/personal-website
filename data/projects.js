import { assignments, others, flows } from "./content";

const by = (name) => others.find((p) => p.name === name);
const extra = (name, slug, type, sections) => {
  const p = by(name);
  return { slug, title: name, type, img: p.img, summary: p.text, sections, link: [p.url, "Open live demo"] };
};

export const projects = [
  {
    slug: "aira", title: "AIRA", type: "Team project, backend and applied AI", img: "aira.jpg", full: "aira-full.jpg",
    summary: "Smart water resilience for every woman.",
    stack: ["JavaScript", "Node.js", "Supabase", "PostgreSQL", "Gemini API", "RAG", "Git", "Vercel"],
    link: ["https://aira-for-every-woman.vercel.app", "Visit AIRA"],
    sections: [
      ["Problem", "Women and families in areas with limited or vulnerable water supplies need a clearer view of their household water resilience."],
      ["Solution", "A platform with a resilience calculator, water-management recommendations, an AI assistant, and water-point navigation."],
      ["My role", "Team Lead, Backend and AI Development, in a collaborative team for Perempuan Inovasi GENerasiAI 2026."],
      ["My contributions", ["Backend for household assessments, resilience calculations, and rule-based recommendations.", "Database integration and data flows with Supabase and PostgreSQL.", "Gemini-powered AIRA Assistant using retrieval-augmented generation.", "Water-point navigation, contributions, and admin verification.", "Functional testing and debugging."]],
      ["Outcome", "Top 3 / Award Winner, Perempuan Inovasi GENerasiAI 2026."],
    ],
  },
  {
    slug: "worksheet-generator", title: "AI Worksheet Generator for Tutors", type: "Individual final project, Link Women Batch 2", flow: flows.worksheet,
    summary: "Tutor input becomes a personalized worksheet, delivered by email.",
    stack: ["Zapier", "Gemini", "JavaScript", "Google Forms", "Google Sheets", "Google Docs", "Gmail"],
    sections: [
      ["Problem", "Preparing learning materials by hand is repetitive and takes tutors tens of minutes."],
      ["What it generates", ["Learning objectives and a lesson summary.", "Practice questions and an answer key.", "Visual design prompts for Canva."]],
      ["My contributions", ["Designed the end-to-end workflow in Zapier.", "Integrated Gemini through Google AI Studio.", "Wrote JavaScript to preprocess data and split output by predefined markers.", "Connected Google Docs and Gmail, then tested formatting and reliability."]],
      ["Outcome", "Preparation went from tens of minutes to a few minutes."],
    ],
  },
  extra("Company Profile & AI Experiments", "company-profile", "Earlier learning project", [["What I explored", ["Company profile website.", "AI chatbot.", "Computer vision experiment.", "Recommendation system.", "Interactive counter with React Hooks."]]]),
  extra("Stepwise", "stepwise", "Earlier learning project", [["Features", ["Landing page.", "Chatbot connected to an external AI API."]]]),
  extra("Daymark", "daymark", "Earlier learning project", [["Features", ["Tasks with notes and deadlines.", "Daily repeating tasks.", "Search and status filters.", "Seven-day history."]]]),
  extra("Wellframe", "wellframe", "Earlier learning project", [["Features", ["Weight and height input.", "BMI calculation with WHO categories for adults."]]]),
];

const meta = [
  ["daily-meal", ["Google Forms", "Google Sheets", "Gemini", "Gmail"]],
  ["drive-monitoring", ["Google Drive", "Code by Zapier", "Gemini", "Gmail"]],
  ["workflow-evaluation", ["Technical documentation", "Workflow evaluation"]],
];

projects[2].more = "company-dark.jpg";

export const tasks = assignments.map(([key, title, summary], i) => ({
  slug: meta[i][0], title, summary, type: `Link Women weekly assignment ${i + 1}`, flow: flows[key], stack: meta[i][1], sections: [["Overview", summary]],
}));
