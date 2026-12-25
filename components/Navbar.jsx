"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const LINKS = [["home", "Home"], ["about", "About"], ["projects", "Projects"], ["experience", "Experience"], ["contact", "Contact"]];
const MENU_FOR = {};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [wide, setWide] = useState(false);
  // Strip cokelat di belakang navbar hanya untuk beranda, yang hero-nya gelap
  const isHome = usePathname() === "/";

  useEffect(() => {
    const onScroll = () => {
      setWide(window.scrollY > 24);
      if (window.location.pathname.startsWith("/projects")) return setActive("projects");
      if (window.location.pathname === "/cv") return setActive("cv");
      const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = [...document.querySelectorAll("main section[id]")].filter((s) => s.getBoundingClientRect().top <= 140);
      const id = bottom && passed.length ? "contact" : passed.at(-1)?.id || "home";
      setActive(MENU_FOR[id] || id);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Tinggi header dibuat tetap supaya halaman tidak melompat saat navbar melebar
  return (
    <header className={`pointer-events-none sticky top-0 z-20 h-[72px] ${wide ? "" : `px-4 pt-[10px] ${isHome ? "bg-espresso bg-[radial-gradient(#a4725140_1.5px,transparent_1.5px)] bg-[length:26px_26px]" : "bg-paper"}`}`}>
      <nav className={`pointer-events-auto mx-auto transition-all duration-300 ${wide ? "max-w-[100%] bg-espresso text-sand shadow-md" : "max-w-[880px] rounded-[18px] border border-apricot/25 bg-[#3A2A1F] text-sand shadow-[0_10px_30px_rgba(0,0,0,0.45)]"}`} aria-label="Main">
        <div className={`mx-auto flex min-h-[52px] flex-wrap items-center justify-between ${wide ? "max-w-6xl px-6" : "px-5"}`}>
          <a href="/#home" className="text-[17px] font-bold">Tria<span className={"text-apricot"}>Agusti</span></a>
          <div className={`${open ? "flex" : "hidden"} order-last w-full flex-col items-start gap-1 pb-3 text-[14px] font-medium md:order-none md:flex md:w-auto md:flex-row md:pb-0`}>
            {LINKS.map(([id, label]) => (
              <a key={id} href={`/#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? "true" : undefined}
                className="rounded-full border border-transparent px-3.5 py-1.5 transition-colors hover:border-apricot/20 hover:bg-white/10 hover:text-apricot aria-[current]:border-apricot/20 aria-[current]:bg-white/10 aria-[current]:text-apricot">{label}</a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <a href="/cv" className="rounded-full bg-apricot px-4 py-1.5 text-[13px] font-semibold text-espresso transition hover:bg-sand">CV</a>
            <button type="button" className="md:hidden" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
          </div>
        </div>
      </nav>
    </header>
  );
}
