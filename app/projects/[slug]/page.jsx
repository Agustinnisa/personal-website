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
      {/* pt-28 agar tidak tertutup fixed navbar */}
      <main className="wrap pt-28 pb-16 md:pt-32 md:pb-20">
        <Link href="/#projects" className="link text-sm">
          ← Back to all projects
        </Link>

        <p className="meta mt-8">{p.type}</p>
        <h1 className="mt-1">{p.title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-ink/85">{p.summary}</p>

        {p.link && (
          <a
            className="btn mt-4"
            href={p.link[0]}
            target="_blank"
            rel="noopener"
          >
            {p.link[1]}
          </a>
        )}

        <div className="my-10 rounded-2xl border border-line bg-brown p-5 shadow-md md:p-10">
          {p.full ? (
            <div className="browser">
              <div className="bar">
                <i />
                <i />
                <i />
                <span>{p.link ? p.link[0].replace(/^https?:\/\//, "") : p.title}</span>
              </div>
              <div
                className="scroll"
                tabIndex={0}
                role="region"
                aria-label="Full page preview, scrollable"
              >
                <img src={`/${p.full}`} alt={`${p.title} full page`} />
              </div>
            </div>
          ) : p.img ? (
            <div className="space-y-6">
              {[p.img, p.more].filter(Boolean).map((src) => (
                <img
                  key={src}
                  src={`/${src}`}
                  alt={`${p.title} screen`}
                  className="w-full rounded-xl shadow-2xl"
                />
              ))}
            </div>
          ) : (
            <Flow steps={p.flow} vertical />
          )}
        </div>

        <div className="max-w-3xl">
          {p.sections.map(([title, body]) => (
            <section key={title} className="border-t border-line py-6">
              <h4 className="mb-2 text-brown-deep">{title}</h4>
              {Array.isArray(body) ? (
                <ul>
                  {body.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              ) : (
                <p className="mb-0">{body}</p>
              )}
            </section>
          ))}

          {p.stack && (
            <section className="border-t border-line py-6">
              <h4 className="mb-3 text-brown-deep">Tech stack & tools</h4>
              <ul className="chips">
                {p.stack.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <div className="mt-12 border-t border-line pt-6">
          <p className="mb-0 text-sm text-ink/70">Next project</p>
          <Link href={`/projects/${next.slug}`} className="link text-lg">
            {next.title} →
          </Link>
        </div>
      </main>
      <footer className="bg-espresso py-6 text-center text-sm text-sand/80">
        © 2026 Tria Agusti Khoirun Nisa’
      </footer>
    </>
  );
}