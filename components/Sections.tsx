"use client";
import { useEffect, useState } from "react";
import { ArrowLeft, ExternalLink, Github, Mail, Send, Loader2, CheckCircle2, AlertTriangle, Clock } from "lucide-react";
import { profile, experience, skills, education } from "@/data/content";
import { projects, type Project, type Img } from "@/data/projects";
import { NAV, type SectionId } from "@/data/nav";

function Sheet({ folio, title, children }: { folio: string; title: string; children: React.ReactNode }) {
  return (
    <section className="sheet sheet-in">
      <p className="field-label">{folio}</p>
      <h2 className="font-title text-3xl md:text-4xl mb-6 mt-1">{title}</h2>
      {children}
    </section>
  );
}
const H = ({ children }: { children: React.ReactNode }) => <h3 className="font-title text-xl mt-8 mb-2 first:mt-0">{children}</h3>;
const Chips = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-2">
    {items.map((i) => <li key={i} className="border border-graphite px-2.5 py-1 text-sm">{i}</li>)}
  </ul>
);
const Bullets = ({ items }: { items: string[] }) => (
  <ul className="list-disc pl-5 space-y-1 max-w-prose">{items.map((i) => <li key={i}>{i}</li>)}</ul>
);

export function HomeSection({ go }: { go: (id: SectionId) => void }) {
  return (
    <section className="sheet sheet-in grid gap-8 md:grid-cols-[240px_1fr]">
      <div className="relative w-56 md:w-full mx-auto md:mx-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/kevin.jpg" alt="Avatar ilustrado de Kevin Rivera" className="w-full aspect-square object-cover border-4 border-white shadow-md grayscale-[25%]" />
        <span className="stamp absolute -bottom-3 -right-3 bg-paper text-sm">CASO ABIERTO</span>
      </div>
      <div>
        <p className="field-label">Expediente de {profile.university}</p>
        <h1 className="font-title text-4xl md:text-5xl leading-[1.05] mt-1">{profile.name}</h1>
        <p className="mt-2 text-lg text-graphite">{profile.career}</p>
        <p className="mt-5 max-w-prose font-title text-xl italic">{profile.phrase}</p>
        <div className="rule my-6" />
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {NAV.filter((n) => n.id !== "inicio").map(({ id, label, Icon }) => (
            <button key={id} onClick={() => go(id)} className="btn btn-ghost justify-start"><Icon size={16} aria-hidden />{label}</button>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-4 text-sm">
          <a className="inline-flex items-center gap-1.5 underline" href={profile.github} target="_blank" rel="noreferrer"><Github size={16} />GitHub</a>
          <a className="inline-flex items-center gap-1.5 underline" href={`mailto:${profile.email}`}><Mail size={16} />{profile.email}</a>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <Sheet folio="Folio 01 · Perfil" title="Sobre mí">
      <p className="max-w-prose leading-relaxed">{profile.about}</p>
      <H>¿Qué estudio?</H>
      <p className="max-w-prose">{profile.career} en la {profile.university}. {profile.status}</p>
      <H>Intereses</H><Bullets items={profile.interests} />
      <H>Fortalezas</H><Chips items={profile.strengths} />
      <H>Objetivos</H><p className="max-w-prose leading-relaxed">{profile.goals}</p>
    </Sheet>
  );
}

export function Experience() {
  return (
    <Sheet folio="Folio 02 · Trayectoria" title="Experiencia">
      <H>Experiencia laboral</H><p className="max-w-prose">{experience.work}</p>
      <H>Liderazgo y responsabilidades</H><Bullets items={experience.leadership} />
      <H>Actividades extracurriculares</H><Bullets items={experience.extra} />
      <H>Voluntariado</H><p className="max-w-prose">{experience.volunteer}</p>
      <H>Logros</H><Bullets items={experience.achievements} />
    </Sheet>
  );
}

export function Skills() {
  return (
    <Sheet folio="Folio 04 · Capacidades" title="Habilidades">
      <div className="grid gap-6 md:grid-cols-2">
        {skills.map((s) => (
          <div key={s.title}><H>{s.title}</H><Chips items={s.items} /></div>
        ))}
      </div>
    </Sheet>
  );
}

export function Education() {
  return (
    <Sheet folio="Folio 05 · Formación" title="Formación académica">
      <ol className="space-y-4 border-l-2 border-graphite pl-5">
        {education.schools.map((s) => (
          <li key={s.name}>
            <p className="font-title text-xl">{s.name}</p>
            <p>{s.study} · {s.period}</p>
            <p className="field-label">{s.state}</p>
          </li>
        ))}
      </ol>
      <H>Cursos y formación complementaria</H><Bullets items={education.courses} />
      <H>Certificaciones</H>
      <p className="field-label mb-2">Realizadas en ¡Supérate! Fundación Frech.</p>
      <ul className="space-y-1">{education.certs.map((c) => <li key={c.name}>{c.name} <span className="field-label">({c.year})</span></li>)}</ul>
      <p className="field-label mt-2">Puntajes: pendientes de agregar.</p>
      <H>Reconocimientos</H><Bullets items={education.awards} />
    </Sheet>
  );
}

function Pending({ children }: { children?: React.ReactNode }) {
  return <p className="inline-flex items-center gap-2 text-graphite italic"><Clock size={14} aria-hidden />{children ?? "Pendiente de completar."}</p>;
}

function Lightbox({ img, onClose }: { img: Img; onClose: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div role="dialog" aria-modal="true" aria-label={img.caption} className="fixed inset-0 z-50 bg-black/85 flex flex-col items-center justify-center p-4" onClick={onClose}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img.src} alt={img.caption} className="max-h-[80vh] max-w-full object-contain" />
      <p className="mt-3 text-sm">{img.caption} <span className="text-graphite">(clic o Esc para cerrar)</span></p>
    </div>
  );
}

function ProjectDetail({ p, back }: { p: Project; back: () => void }) {
  const [zoom, setZoom] = useState<Img | null>(null);
  return (
    <section className="sheet sheet-in">
      <button onClick={back} className="btn btn-ghost mb-4"><ArrowLeft size={16} />Volver a proyectos</button>
      <p className="field-label">{p.kind}</p>
      <h2 className="font-title text-3xl md:text-4xl mt-1">{p.name}</h2>
      <H>Descripción</H>{p.description ? <p className="max-w-prose leading-relaxed">{p.description}</p> : <Pending />}
      <H>Problema que aborda</H>{p.problem ? <p className="max-w-prose">{p.problem}</p> : <Pending />}
      <H>Objetivo</H>{p.goal ? <p className="max-w-prose">{p.goal}</p> : <Pending />}
      <H>Mi rol</H>{p.role ? <p className="max-w-prose">{p.role}</p> : <Pending />}
      <H>Proceso de desarrollo</H>{p.process.length ? <Bullets items={p.process} /> : <Pending />}
      <H>Tecnologías</H>{p.tools.length ? <Chips items={p.tools} /> : <Pending />}
      <H>Código y archivos</H>
      {p.files.length ? (
        <ul className="space-y-1">{p.files.map((f) => <li key={f.href}><a className="inline-flex items-center gap-1.5 underline" href={f.href} target="_blank" rel="noreferrer"><ExternalLink size={14} />{f.label}</a></li>)}</ul>
      ) : <Pending>Pendiente: enlace al repositorio o archivos.</Pending>}
      <H>Fotografías y capturas</H>
      {p.images.length ? (
        <div className="flex flex-wrap gap-4">
          {p.images.map((im) => (
            <button key={im.src} onClick={() => setZoom(im)} className="text-left max-w-[260px]" aria-label={`Ampliar: ${im.caption}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={im.src} alt={im.caption} className="border-4 border-white shadow max-h-64 w-auto" />
              <span className="field-label block mt-1">{im.caption}</span>
            </button>
          ))}
        </div>
      ) : <Pending>Pendiente: capturas o evidencias.</Pending>}
      <H>Resultados</H>{p.results ? <p className="max-w-prose">{p.results}</p> : <Pending />}
      <H>Aprendizajes</H>{p.learnings ? <p className="max-w-prose">{p.learnings}</p> : <Pending />}
      {p.pending.length > 0 && (
        <aside className="mt-8 border border-dashed border-stamp p-4">
          <p className="font-type text-stamp">Evidencia pendiente de cargar</p>
          <ul className="list-disc pl-5 text-sm mt-1">{p.pending.map((x) => <li key={x}>{x}</li>)}</ul>
        </aside>
      )}
      {zoom && <Lightbox img={zoom} onClose={() => setZoom(null)} />}
    </section>
  );
}

export function Projects() {
  const [sel, setSel] = useState<string | null>(null);
  const current = projects.find((p) => p.id === sel);
  if (current) return <ProjectDetail p={current} back={() => setSel(null)} />;
  const groups: Project["kind"][] = ["Personal", "Actividad del curso", "Aplicación web"];
  return (
    <Sheet folio="Folio 03 · Evidencias" title="Proyectos">
      {groups.map((g) => (
        <div key={g} className="mb-8 last:mb-0">
          <H>{g === "Personal" ? "Proyectos personales" : g === "Actividad del curso" ? "Actividades del curso" : "Aplicación web y backend"}</H>
          <ul className="grid gap-3 md:grid-cols-2">
            {projects.filter((p) => p.kind === g).map((p) => (
              <li key={p.id}>
                <button onClick={() => setSel(p.id)} className="w-full h-full text-left border border-graphite p-4 hover:bg-ink hover:text-paper transition-colors">
                  <span className="font-title text-xl block">{p.name}</span>
                  <span className="text-sm block mt-1">{p.short}</span>
                  {p.pending.length > 0 && p.kind === "Actividad del curso" && <span className="field-label block mt-2">Evidencia pendiente</span>}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </Sheet>
  );
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
type Errs = { name?: string; email?: string; message?: string };

function ContactForm() {
  const [f, setF] = useState({ name: "", email: "", message: "", website: "" });
  const [errs, setErrs] = useState<Errs>({});
  const [state, setState] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [msg, setMsg] = useState("");

  const validate = (): Errs => {
    const e: Errs = {};
    if (f.name.trim().length < 2) e.name = "Escribe tu nombre (mínimo 2 caracteres).";
    if (!EMAIL_RE.test(f.email.trim())) e.email = "Escribe un correo válido, por ejemplo nombre@correo.com.";
    if (f.message.trim().length < 10) e.message = "El mensaje debe tener al menos 10 caracteres.";
    return e;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrs(e);
    if (Object.keys(e).length) return;
    setState("loading");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
      const data = await res.json();
      if (res.ok && data.ok) {
        setState("ok"); setMsg(data.message); setF({ name: "", email: "", message: "", website: "" });
      } else {
        setErrs(data.errors ?? {}); setState("error"); setMsg(data.error ?? "No se pudo enviar el mensaje.");
      }
    } catch {
      setState("error"); setMsg("No hay conexión con el servidor. Inténtalo de nuevo.");
    }
  };

  const input = "w-full border border-graphite bg-white/60 px-3 py-2 focus:bg-white";
  const Err = ({ k }: { k: keyof Errs }) => errs[k] ? <p role="alert" className="text-stamp text-sm mt-1">{errs[k]}</p> : null;

  return (
    <form onSubmit={submit} noValidate className="space-y-4 max-w-xl">
      <div><label className="field-label" htmlFor="name">Nombre</label>
        <input id="name" className={input} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" /><Err k="name" /></div>
      <div><label className="field-label" htmlFor="email">Correo electrónico</label>
        <input id="email" type="email" className={input} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} autoComplete="email" /><Err k="email" /></div>
      <div><label className="field-label" htmlFor="message">Mensaje</label>
        <textarea id="message" rows={5} className={input} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} /><Err k="message" /></div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" value={f.website} onChange={(e) => setF({ ...f, website: e.target.value })} />
      <button type="submit" disabled={state === "loading"} className="btn disabled:opacity-60">
        {state === "loading" ? <><Loader2 size={16} className="animate-spin" />Enviando…</> : <><Send size={16} />Enviar mensaje</>}
      </button>
      <div aria-live="polite">
        {state === "ok" && <p className="inline-flex items-center gap-2 text-green-800"><CheckCircle2 size={18} />{msg}</p>}
        {state === "error" && <p className="inline-flex items-center gap-2 text-stamp"><AlertTriangle size={18} />{msg}</p>}
      </div>
    </form>
  );
}

export function Contact() {
  return (
    <Sheet folio="Folio 06 · Comunicación" title="Contacto">
      <ul className="space-y-2 mb-8">
        <li><a className="inline-flex items-center gap-2 underline" href={`mailto:${profile.email}`}><Mail size={16} />{profile.email}</a></li>
        <li><a className="inline-flex items-center gap-2 underline" href={profile.github} target="_blank" rel="noreferrer"><Github size={16} />github.com/Kv7Rv7</a></li>
        <li className="text-graphite">LinkedIn: aún no tengo perfil.</li>
      </ul>
      <ContactForm />
    </Sheet>
  );
}
