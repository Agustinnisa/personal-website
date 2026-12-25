import "./globals.css";


const title = "Tria Agusti Khoirun Nisa’ | Software Engineer";
const description = "Software Engineer focused on backend development, applied AI, and workflow automation. Explore selected projects, technical experience, and professional background.";

export const metadata = { title, description, openGraph: { title, description, type: "website" } };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" /></head>
      <body>{children}</body>
    </html>
  );
}
