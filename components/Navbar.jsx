"use client";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  ["home", "Home"],
  ["about", "About"],
  ["projects", "Projects"],
  ["experience", "Experience"],
  ["contact", "Contact"],
];
const MENU_FOR = {};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setWide(window.scrollY > 24);
      if (window.location.pathname.startsWith("/projects")) return setActive("projects");
      if (window.location.pathname === "/cv") return setActive("cv");
      const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = [...document.querySelectorAll("main section[id]")].filter(
        (s) => s.getBoundingClientRect().top <= 140
      );
      const id = bottom && passed.length ? "contact" : passed.at(-1)?.id || "home";
      setActive(MENU_FOR[id] || id);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fixed agar saat di hero hanya pill-nya yang terang dan kiri-kanan tetap tembus ke hero
  return (
    <header
      className={`pointer-events-none fixed inset-x-0 top-0 z-20 transition-all duration-300 ${
        wide ? "px-0 pt-0" : "px-4 pt-2.5"
      }`}
    >
      <nav
        className={`pointer-events-auto mx-auto border-line bg-card/95 text-ink backdrop-blur-md transition-all duration-300 ${
          wide
            ? "w-full rounded-none border-b shadow-sm shadow-espresso/5"
            : "max-w-220 rounded-[18px] border shadow-lg shadow-espresso/15"
        }`}
        aria-label="Main"
      >
        <div
          className={`mx-auto flex min-h-13 flex-wrap items-center justify-between transition-all duration-300 ${
            wide ? "max-w-6xl px-6" : "px-5"
          }`}
        >
          <a href="/#home" className="text-[17px] font-bold text-ink">
            Tria<span className="text-brown">Agusti</span>
          </a>

          <div
            className={`${
              open ? "flex" : "hidden"
            } order-last w-full flex-col items-start gap-1 pb-3 text-[14px] font-medium md:order-0 md:flex md:w-auto md:flex-row md:items-center md:gap-1 md:pb-0`}
          >
            {LINKS.map(([id, label]) => (
              <a
                key={id}
                href={`/#${id}`}
                onClick={() => setOpen(false)}
                aria-current={active === id ? "true" : undefined}
                className="relative px-3.5 py-1.5 font-semibold text-espresso/80 transition hover:font-bold hover:text-brown-dark aria-[current]:font-bold aria-[current]:text-brown-dark aria-[current]:after:pointer-events-none aria-[current]:after:absolute aria-[current]:after:inset-x-2.5 aria-[current]:after:bottom-0 aria-[current]:after:h-0.75 aria-[current]:after:rounded-full aria-[current]:after:bg-brown-dark"
              >
                {label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/cv"
              className="rounded-full bg-primary px-4 py-1.5 text-[13px] font-semibold text-on-primary transition hover:opacity-90"
            >
              CV
            </a>
            <button
              type="button"
              className="md:hidden"
              aria-expanded={open}
              aria-label="Menu"
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}