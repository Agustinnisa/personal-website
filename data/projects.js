import { assignments, others, flows } from "./content";

const by = (name) => others.find((p) => p.name === name);
const extra = (name, slug, sections, stack) => {
  const p = by(name);
  return { slug, title: name, type: "Earlier learning project", img: p.img, summary: p.text, sections, stack, link: [p.url, "Open live demo"] };
};

export const projects = [
  {
    slug: "aira", title: "AIRA", type: "Team project, backend and applied AI", img: "aira.jpg", full: "aira-full.jpg",
    summary: "Smart water resilience for every woman.",
    stack: ["JavaScript", "Node.js", "Supabase", "PostgreSQL", "Gemini API", "RAG", "Git", "GitHub", "Vercel"],
    link: ["https://aira-for-every-woman.vercel.app", "Visit AIRA"],
    sections: [
      ["Overview", "AIRA (Access, Intelligence, Resilience, Action) is an Indonesian-language web platform for women and families in drought-prone areas. It turns water and sanitation information into practical action before a crisis arrives."],
      ["Water resilience calculator", "Estimates how many days a family’s water reserve will last and suggests next steps. It is free and needs no login. Results are estimates, not a guarantee of water availability or safety."],
      ["Water navigation", "Helps people find the nearest water points, with verification status, availability, and last update time."],
      ["AIRA Assistant", "Answers questions about saving water, menstrual hygiene, and sanitation in plain language, supported by retrieval-augmented generation over reference documents."],
      ["For registered users", ["Personal dashboard.", "Household water condition monitoring.", "Water-point contributions.", "Account settings."]],
      ["My role", "Team Lead, Backend and AI Developer in Team Rasuna Said, working with a database and backend developer and two frontend developers and UI designers."],
      ["My contributions", ["Backend for the calculator, water navigation, user contributions, and monitoring features.", "Integrated the Gemini-powered assistant and RAG pipeline.", "Database integration with Supabase and PostgreSQL.", "Used AI-assisted development tools for coding and troubleshooting, with integration, testing, and refinement.", "Coordinated team activities."]],
      ["Outcome", "Top 3 team, Perempuan Inovasi GENerasiAI 2026, on the theme of water, sanitation, and climate resilience."],
    ],
  },
  {
    slug: "worksheet-generator", title: "AI Worksheet Generator for Tutors", type: "Individual final project, Link Women Batch 2", flow: flows.worksheet,
    summary: "Tutor input becomes a personalized worksheet, delivered by email.",
    stack: ["Zapier", "Code by Zapier", "Gemini", "Google AI Studio", "JavaScript", "Google Forms", "Google Sheets", "Google Docs", "Gmail"],
    sections: [
      ["Overview", "An end-to-end automation that helps tutors prepare personalized learning materials without writing each worksheet by hand."],
      ["How it works", ["The tutor submits student and topic information through Google Forms.", "JavaScript in Code by Zapier preprocesses the data.", "Gemini generates the learning content.", "The content is organized into a Google Doc.", "Gmail sends the finished document."]],
      ["What it generates", ["Learning objectives and a lesson summary.", "Practice questions and an answer key.", "Visual content prompts for Canva."]],
      ["My role", "I designed, connected, tested, and documented the whole workflow, and identified technical challenges and improvements."],
      ["Outcome", "Preparation went from tens of minutes to a few minutes."],
    ],
  },
  extra("Company Profile & AI Experiments", "company-profile", [
    ["Overview", "A company profile website for RasunaSaid, a concept studio offering web development, UI development, and consulting. I built it to practice Next.js, Supabase, and AI integration from technical training."],
    ["Company pages", ["Home: hero section, three service areas, and a contact call to action.", "About: company values including innovation, quality, and user-centered design.", "Services: web development, UI development, and consulting, with shortcuts to the experiments.", "Profile: team cards loaded from the JSONPlaceholder demo API.", "Contact: a form for name, email, and message."]],
    ["Application pages", ["Login with Supabase authentication.", "Messages: an inbox page backed by Supabase.", "Favorites: saved items managed with React Context.", "User directory and user detail pages using JSONPlaceholder demo data."]],
    ["AI and interaction experiments", ["AI chat assistant using the Gemini API, with a data-processing consent step.", "Waste detector: image upload and object detection with YOLO models on a FastAPI backend.", "Recommender: a page that requests results from a separate recommendation API.", "Counter tool built with React Hooks and browser storage."]],
    ["Interface", "Responsive layout with a light and dark theme."],
  ], ["Next.js", "React", "Tailwind CSS", "shadcn/ui", "Supabase", "Gemini API", "FastAPI", "YOLO"]),
  extra("Stepwise", "stepwise", [
    ["Overview", "An Indonesian-language landing page for a platform concept that helps young women discover their potential and plan study and career paths."],
    ["The problem it addresses", "Gender stereotypes and limited access to information can make it harder for women to choose a direction in education and careers."],
    ["On the page", ["Mission section on a safe space and AI-based recommendations.", "A four-step journey: Discover, Grow, Connect, Move Forward.", "An AI assistant with quick prompts on scholarships, choosing a major, and time management.", "A member sign-up form."]],
  ]),
  extra("Daymark", "daymark", [
    ["Overview", "A daily task manager with an Indonesian interface."],
    ["Features", ["Tasks with a title, note, and due date.", "Daily repeat until the due date.", "All, pending, and done filters.", "Edit tasks and clear completed ones.", "Seven-day history."]],
    ["Accounts and data", "Sign up and sign in with Supabase, without an email confirmation step."],
  ], ["Supabase"]),
  extra("Wellframe", "wellframe", [
    ["Overview", "A body mass index calculator for adults aged 20 and over, with an Indonesian interface."],
    ["Features", ["Weight and height input, with calculate and reset.", "Results based on WHO categories."]],
    ["Responsible wording", "The page explains that BMI is a screening tool and not a diagnosis, is less accurate for pregnant women and muscular athletes, and that health risk for Asian people can start rising from a BMI of 23."],
  ]),
];

const meta = [
  ["daily-meal", ["Google Forms", "Google Sheets", "Gemini", "Gmail"]],
  ["drive-monitoring", ["Google Drive", "Code by Zapier", "Gemini", "Gmail"]],
  ["workflow-evaluation", ["Technical documentation", "Workflow evaluation"]],
];

projects[2].more = "company-dark.jpg";

const steps = [
  ["Google Forms collects preferences, allergies, and budget.", "Google Sheets stores each response.", "Gemini creates the meal schedule.", "Gmail sends it to the user."],
  ["Google Drive activity triggers the workflow.", "JavaScript processes and formats the file metadata.", "Gemini analyzes the structured information.", "Gmail notifies the main recipient and CC."],
  ["Described the workflow architecture.", "Recorded challenges and technical limitations.", "Evaluated process efficiency.", "Outlined a development roadmap."],
];
const practiced = [
  "Data collection, prompt engineering, AI integration, and Google Workspace automation.",
  "JavaScript data processing, metadata handling, AI integration, and email automation.",
  "Technical documentation, workflow evaluation, and problem solving.",
];

export const tasks = assignments.map(([key, title, summary], i) => ({
  slug: meta[i][0], title, summary, type: `Link Women weekly assignment ${i + 1}`, flow: flows[key], stack: meta[i][1], sections: [["Overview", summary], ["How it works", steps[i]], ["What I practiced", practiced[i]]],
}));

const drive = (id) => `https://drive.google.com/file/d/${id}/view?usp=sharing`;
projects[1].doc = drive("15woLTHtve_olh9w9RXBSN8H5ub-Pu-O9");
["1GtKWngE8JoFGiumnQxyxucR-Qw-nwn5G", "1KGNB3iojgDsG6bOKVaNAm_eKwzMK-OJj", "1qeEy1PCU4g85yorKVUx1yoxS0wd7ONSN"].forEach((id, i) => (tasks[i].doc = drive(id)));
