"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV, type SectionId } from "@/data/nav";
import { profile } from "@/data/content";
import { HomeSection, About, Experience, Projects, Skills, Education, Contact } from "@/components/Sections";

export default function Page() {
  const [active, setActive] = useState<SectionId>("inicio");
  const [nonce, setNonce] = useState(0); // reinicia la sección (p. ej. sale del detalle de un proyecto)
  const [open, setOpen] = useState(false);

  const go = (id: SectionId) => {
    setActive(id);
    setNonce((n) => n + 1);
    setOpen(false);
    window.scrollTo({ top: 0 });
  };

  const menu = (
    <nav aria-label="Secciones" className="flex flex-col gap-1">
      {NAV.map(({ id, label, Icon }) => {
        const on = active === id;
        return (
          <button
            key={id}
            onClick={() => go(id)}
            aria-current={on ? "page" : undefined}
            className={`flex items-center gap-3 px-3 py-2.5 text-left transition-colors border-l-4 ${
              on ? "border-luminol bg-ink2 text-luminol" : "border-transparent hover:bg-ink2 hover:text-white"
            }`}
          >
            <Icon size={18} aria-hidden /> {label}
          </button>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen md:grid md:grid-cols-[260px_1fr]">
      {/* Escritorio: carpeta lateral fija */}
      <aside className="hidden md:flex md:flex-col md:sticky md:top-0 md:h-screen border-r border-ink2 p-5 gap-6">
        <button onClick={() => go("inicio")} className="text-left" aria-label="Volver al inicio">
          <p className="font-type text-xs text-graphite">Expediente profesional</p>
          <p className="font-title text-xl leading-tight mt-1">Kevin Rivera</p>
          <p className="text-sm text-paper2">{profile.career}</p>
        </button>
        {menu}
        <p className="mt-auto font-type text-xs text-graphite">Documento de uso académico</p>
      </aside>

      {/* Celular: barra compacta con menú desplegable */}
      <header className="md:hidden sticky top-0 z-30 bg-ink border-b border-ink2">
        <div className="flex items-center justify-between px-4 py-3">
          <button onClick={() => go("inicio")} className="font-title text-lg">Kevin Rivera</button>
          <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Cerrar menú" : "Abrir menú"} className="p-2 border border-ink2">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {open && <div className="px-2 pb-3">{menu}</div>}
      </header>

      <main key={active + nonce} className="p-4 md:p-10 max-w-5xl w-full">
        {active === "inicio" && <HomeSection go={go} />}
        {active === "sobre" && <About />}
        {active === "experiencia" && <Experience />}
        {active === "proyectos" && <Projects />}
        {active === "habilidades" && <Skills />}
        {active === "formacion" && <Education />}
        {active === "contacto" && <Contact />}
      </main>
    </div>
  );
}
