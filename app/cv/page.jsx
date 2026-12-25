import { existsSync } from "fs";
import Navbar from "@/components/Navbar";

export const metadata = { title: "CV | Tria Agusti" };

export default function CvPage() {
  // Dicek saat build: begitu public/cv.pdf ada, tombol unduh muncul otomatis
  const ready = existsSync("public/cv.pdf");
  return (
    <>
      <Navbar />
      <main className="wrap min-h-[70vh] py-20 text-center">
        <h1>Curriculum Vitae</h1>
        <p className="mx-auto my-6">{ready ? "Download my latest CV below." : "My updated CV is coming soon. In the meantime, feel free to email me."}</p>
        {ready ? <a className="btn" href="/cv.pdf" download>Download CV</a> : <a className="btn" href="mailto:nisaagustin6@gmail.com">Email me</a>}
      </main>
      <footer className="bg-espresso py-6 text-center text-sm text-sand/80">© 2026 Tria Agusti Khoirun Nisa’</footer>
    </>
  );
}
