"use client";
import { useEffect, useState } from "react";

const LINKS = [["home", "Home"], ["about", "About"], ["projects", "Projects"], ["skills", "Skills"], ["experience", "Experience"], ["education", "Education"], ["contact", "Contact"]];
// Bagian penghargaan ikut menandai menu Projects
const MENU_FOR = { awards: "projects" };

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      if (window.location.pathname.startsWith("/projects")) return setActive("projects");
      if (window.location.pathname === "/cv") return setActive("cv");
      const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = [...document.querySelectorAll("main section[id], footer[id]")].filter((s) => s.getBoundingClientRect().top <= 140);
      const id = bottom ? "contact" : passed.at(-1)?.id || "home";
      setActive(MENU_FOR[id] || id);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-20 bg-espresso text-sand">
      <nav className="wrap flex min-h-16 flex-wrap items-center justify-between" aria-label="Main">
        <a href="/#home" className="text-lg font-bold">Tria Agusti</a>
        <button className="md:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
        <div className={`${open ? "flex" : "hidden"} w-full flex-col items-start gap-1 pb-4 text-sm font-medium md:flex md:w-auto md:flex-row md:gap-7 md:pb-0`}>
          {LINKS.map(([id, label]) => (
            <a key={id} href={`/#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? "true" : undefined}
              className="border-b-2 border-transparent py-2 hover:text-apricot aria-[current]:border-apricot aria-[current]:text-apricot">{label}</a>
          ))}
          <a href="/cv" aria-current={active === "cv" ? "true" : undefined} className="border-b-2 border-transparent py-2 hover:text-apricot aria-[current]:border-apricot aria-[current]:text-apricot">CV</a>
        </div>
      </nav>
    </header>
  );
}
