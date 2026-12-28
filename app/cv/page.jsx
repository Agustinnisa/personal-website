import Navbar from "@/components/Navbar";

export const metadata = { title: "CV | Tria Agusti" };

// Ganti ID ini kalau file CV di Google Drive diganti dengan file baru
const ID = "1DVNOgIUBQooYPcABeeZdRqroGBL0Ru84";

export default function CvPage() {
  return (
    <>
      <Navbar />
      <main className="wrap py-12 text-center">
        <h1>Curriculum Vitae</h1>
        <p className="mx-auto my-5">Junior Backend Developer, AI applications and workflow automation.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <a className="btn" href={`https://drive.google.com/uc?export=download&id=${ID}`}>Download CV</a>
          <a className="link self-center" href={`https://drive.google.com/file/d/${ID}/view?usp=sharing`} target="_blank" rel="noopener">Open in Google Drive</a>
        </div>
        <iframe src={`https://drive.google.com/file/d/${ID}/preview`} title="CV of Tria Agusti Khoirun Nisa’" className="mx-auto mt-8 h-[85vh] w-full max-w-3xl rounded-xl border border-line bg-white shadow-lg" />
      </main>
      <footer className="bg-espresso py-6 text-center text-sm text-sand/80">© 2026 Tria Agusti Khoirun Nisa’</footer>
    </>
  );
}
