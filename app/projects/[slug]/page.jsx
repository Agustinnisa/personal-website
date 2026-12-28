import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Flow from "@/components/Flow";
import { projects, tasks } from "@/data/projects";

const ALL = [...projects, ...tasks];
export const dynamicParams = false;
export const generateStaticParams = () => ALL.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = ALL.find((x) => x.slug === slug);
  return { title: `${p?.title} | Tria Agusti`, description: p?.summary };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const i = ALL.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = ALL[i];
  const next = ALL[(i + 1) % ALL.length];
  return (
    <>
      <Navbar />
      <main className="wrap py-12 md:py-16">
        <Link href="/#projects" className="link">Back to all projects</Link>
        <p className="meta mt-8">{p.type}</p>
        <h1>{p.title}</h1>
        <p className="mt-4 text-lg">{p.summary}</p>
        {p.link && <a className="btn mt-2" href={p.link[0]} target="_blank" rel="noopener">{p.link[1]}</a>}
        {p.doc && <a className="btn mt-2" href={p.doc} target="_blank" rel="noopener">View documentation slides</a>}

        <div className="my-10 rounded-2xl bg-brown p-5 md:p-10">
          {p.full ? (
            <div className="browser"><div className="scroll" tabIndex={0} role="region" aria-label="Full page preview, scrollable"><img src={`/${p.full}`} alt={`${p.title} full page`} /></div></div>
          ) : p.img ? (
            <div className="space-y-6">{[p.img, p.more].filter(Boolean).map((src) => <img key={src} src={`/${src}`} alt={`${p.title} screen`} className="w-full rounded-xl shadow-2xl" />)}</div>
          ) : (
            <Flow steps={p.flow} vertical />
          )}
        </div>

        <div className="max-w-3xl">
          {p.sections.map(([title, body]) => (
            <section key={title} className="border-t border-line py-6">
              <h4>{title}</h4>
              {Array.isArray(body) ? <ul>{body.map((x) => <li key={x}>{x}</li>)}</ul> : <p>{body}</p>}
            </section>
          ))}
          {p.stack && <ul className="chips">{p.stack.map((x) => <li key={x}>{x}</li>)}</ul>}
        </div>

        <p className="mt-12">Next project: <Link href={`/projects/${next.slug}`} className="link">{next.title}</Link></p>
      </main>
      <footer className="bg-espresso py-6 text-center text-sm text-sand/80">© 2026 Tria Agusti Khoirun Nisa’</footer>
    </>
  );
}
