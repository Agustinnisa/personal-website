import Thumb from "@/components/Thumb";
import { projects, tasks } from "@/data/projects";
import { Mail, Github, Linkedin } from "@/components/Icons";
import Navbar from "@/components/Navbar";
import { skills, work, awards, certificates } from "@/data/content";

const Ext = ({ href, className = "link", children }) => (
  <a className={className} href={href} target="_blank" rel="noopener">{children}</a>
);
const Section = ({ id, title, children }) => (
  <section id={id} className="band">
    <div className="wrap"><h2>{title}</h2>{children}</div>
  </section>
);

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <section id="home" className="hero">
          <div className="wrap grid items-center gap-14 py-16 md:grid-cols-[1.3fr_1fr] md:py-24">
            <div>
                            <h1>Building software that works for people.</h1>
              <p className="my-7 text-lg text-sand/85">I’m Tria, a Software Engineer focused on backend development, applied AI, and workflow automation.</p>
              <div className="flex flex-wrap items-center gap-3">
                <a className="btn light" href="#projects">See my projects</a>
                <a className="btn ghost" href="#contact">Get in touch</a>
                <a className="btn ghost" href="/cv">My CV</a>
              </div>
              <dl className="proof">
                {[["Top 3", "Perempuan Inovasi GENerasiAI 2026"], ["Top 20", "Link Women Batch 2"], ["Team Lead", "AIRA, backend and AI"]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
            </div>
            <div className="portrait">
              <div className="status"><span aria-hidden="true" /><p><strong>Open to opportunities</strong>Full-time, internship, and freelance</p></div>
              <img src="/photo.jpg" alt="Portrait of Tria Agusti Khoirun Nisa’" />
            </div>
          </div>
        </section>

        <Section id="about" title="About">
          <p>I build software that solves practical problems. I have developed backend functionality, integrated databases and external services, and implemented AI features in team and individual projects.</p>
          <p>My Accounting background shaped a structured, analytical way of understanding processes, working with data, and solving problems.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[["Backend development", "Application logic, APIs, and database integration."], ["Applied AI", "Gemini features and retrieval-augmented generation."], ["Workflow automation", "Connecting services so repetitive work runs on its own."]].map(([t, d]) => (
              <div key={t} className="card border-t-4 border-t-brown"><h4>{t}</h4><p>{d}</p></div>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{projects.map((p) => <Thumb key={p.slug} p={p} />)}</div>
          <h3 className="mt-16">Link Women assignments</h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{tasks.map((p) => <Thumb key={p.slug} p={p} />)}</div>
        </Section>

        <Section id="awards" title="Programs and awards">
          <div className="grid gap-6 md:grid-cols-2">
            {awards.map(([rank, name, text, url]) => (
              <div key={name} className="award">
                <p className="rank">{rank}</p><h4>{name}</h4><p>{text}</p>
                {url && <Ext href={url}>View certificate</Ext>}
              </div>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map(([k, v]) => (
              <div key={k} className="card"><h4>{k}</h4><ul className="chips">{v.split(", ").map((x) => <li key={x}>{x}</li>)}</ul></div>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Work experience">
          <ol className="timeline">
            {work.map(([role, place, period, , points]) => (
              <li key={place}>
                <div className="flex flex-wrap items-baseline justify-between gap-2"><h4>{role}</h4><p className="period">{period}</p></div>
                <p className="place">{place}</p>
                <ul>{points.map((x) => <li key={x} className="point">{x}</li>)}</ul>
              </li>
            ))}
          </ol>
        </Section>

        

        <Section id="education" title="Education">
          <div className="degree">
            <div><h3>Bachelor of Accounting</h3><p>Universitas Terbuka, 2020–2024</p><p>An analytical foundation for understanding processes and working with data.</p></div>
            <p className="gpa"><strong>3.78</strong>GPA out of 4.00</p>
          </div>
          <h3 className="mt-14">Certificates</h3>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map(([year, name, by, url]) => (
              <div key={name} className="card flex flex-col"><p className="meta">{year}, {by}</p><h4 className="grow">{name}</h4><Ext href={url}>View certificate</Ext></div>
            ))}
          </div>
        </Section>
        <Section id="contact" title="Contact">
          <p className="mb-8 text-lg">I’m open to opportunities in backend development, applied AI, and workflow automation. Let’s talk about what you’re building.</p>
          <div className="flex gap-8">
            <a className="icon-link" href="mailto:nisaagustin6@gmail.com" aria-label="Email" title="Email"><Mail /></a>
            <Ext href="https://www.linkedin.com/in/triaagusti-khoirunnisa/" className="icon-link"><Linkedin /><span className="sr-only">LinkedIn</span></Ext>
            <Ext href="https://github.com/Agustinnisa" className="icon-link"><Github /><span className="sr-only">GitHub</span></Ext>
          </div>
        </Section>
      </main>

      <footer className="bg-espresso py-6 text-center text-sm text-sand/80">© 2026 Tria Agusti Khoirun Nisa’</footer>
    </>
  );
}
