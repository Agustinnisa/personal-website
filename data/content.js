const drive = (id) => `https://drive.google.com/file/d/${id}/view?usp=sharing`;

export const assignments = [
  ["a1.jpg", "Daily meal recommendations", "Meal schedules based on preferences, allergies, and budget, using Google Forms, Sheets, Gemini, and Gmail. 27 June to 4 July 2026."],
  ["a2.jpg", "Drive deletion monitoring", "Code by Zapier formats file metadata, Gemini analyzes it, and Gmail alerts the recipient and CC."],
  ["a3.jpg", "Workflow documentation and evaluation", "Documented the monitoring workflow’s architecture, limitations, efficiency improvements, and roadmap."],
];

export const others = [
  { name: "Daymark", img: "daymark.jpg", url: "https://daymark-for-daily.vercel.app/", text: "A task manager for daily work, with deadlines, repeating tasks, search, and a seven-day history." },
  { name: "Wellframe", img: "wellframe.jpg", url: "https://wellframe-calculator.vercel.app/", text: "A BMI calculator for adults, with a simple form and clear results." },
  { name: "Stepwise", img: "stepwise.jpg", url: "https://stepwise-landingpage.vercel.app/", text: "A landing page with a chatbot powered by an external AI API." },
  { name: "Company Profile & AI Experiments", img: "company.jpg", url: "https://companyprofile-smoky-iota.vercel.app/", text: "Separate pages exploring a company profile, chatbot, computer vision, recommendations, and a React counter." },
];

export const skills = [
  ["Languages", "JavaScript, Python, HTML, CSS"],
  ["Backend and database", "Node.js, API integration, Supabase, PostgreSQL"],
  ["Applied AI", "Gemini API, generative AI integration, prompt engineering, RAG"],
  ["Automation", "Zapier, Code by Zapier, Google Workspace automation"],
  ["Frontend and tools", "React, Next.js, Git, GitHub, Vercel"],
  ["Content and office", "Canva, Microsoft Word, Excel, PowerPoint"],
];

export const work = [
  ["Academic Tutor", "Mitra Pelajar Islamic, Mojokerto", "Aug 2024 – Mar 2026", "", ["Designed worksheets, learning modules, and visual teaching materials with Canva.", "Gave personalized guidance to students with diverse learning needs.", "Created structured practice exercises and assessments."]],
  ["Administrative Support", "Cemerlang Statistika Indonesia (Stats Me!), Mojokerto", "Jun 2022 – Sep 2022", "", ["Managed and verified data for accuracy and completeness.", "Helped prepare operational reports and documentation."]],
  ["Administration & Sales Staff", "Sinar Makmur Store, Mojokerto", "Aug 2019 – Mar 2020", "", ["Managed daily sales records and administrative reports.", "Assisted customers and processed transactions.", "Organized stock and inventory records."]],
];

export const awards = [
  ["Top 3", "Perempuan Inovasi GENerasiAI 2026", "Award Winner. As Team Lead of Team Rasuna Said, I led the development of AIRA.", ""],
  ["Top 20", "Link Women Batch 2 – Exclusive Mentoring", "Markoding x UN Women, 2026. Workflow automation and AI integration.", drive("1lX6vq1P3wric397onsDSY2ityK4Oy6nc")],
];

export const certificates = [
  ["2026", "Canva Design Business Preparation Program", "Creative Muslim Designs", drive("10YZLziVXwZ3QzwB3sbeX8PBB_mUvON4i")],
  ["2024", "Digital Content & Website Fundamentals", "Prakerja", drive("1bP4ZpbKUO1i9bxF_9HAcT2Ff_uF6j8a1")],
  ["2024", "Microsoft Excel & PowerPoint for Office", "Prakerja", drive("1FpHO-Q6-3dBuGPNxWUP0qtaqDyo6TJGo")],
  ["2023", "Python & Cybersecurity Training", "Digitalent Scholarship", drive("1Xbw1BnDOZJKa0U4IbymWpOJFZGUzmNme")],
  ["2022", "Machine Learning Developer", "Digitalent Scholarship", drive("1KpuN3XLQTkoG0sKQAF66Vxh1cqUqxnr-")],
  ["2022", "Google IT Support", "Coursera", drive("1GfXKrm5_3RS9xGPxo_3bBzqpA0s9Jf6Q")],
];

export const flows = {
  worksheet: [["form", "Google Forms", "Tutor input"], ["ai", "Gemini", "Generate content"], ["code", "JavaScript", "Format sections"], ["doc", "Google Docs", "Build worksheet"], ["mail", "Gmail", "Send to tutor"]],
  "a1.jpg": [["form", "Forms"], ["sheet", "Sheets"], ["ai", "Gemini"], ["mail", "Gmail"]],
  "a2.jpg": [["drive", "Drive"], ["code", "JavaScript"], ["ai", "Gemini"], ["mail", "Gmail"]],
  "a3.jpg": [["doc", "Architecture"], ["check", "Limitations"], ["up", "Roadmap"]],
};
