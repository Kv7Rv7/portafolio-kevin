export type Img = { src: string; caption: string };
export type Project = {
  id: string;
  kind: "Personal" | "Actividad del curso" | "Aplicación web";
  name: string;
  short: string;
  description: string;
  problem: string;
  goal: string;
  role: string;
  process: string[];
  tools: string[];
  files: { label: string; href: string }[];
  images: Img[];
  results: string;
  learnings: string;
  /** Lo que todavía falta documentar. Si está vacío, no se muestra nada pendiente. */
  pending: string[];
};
// Los campos vacíos ("" o []) se muestran como "Pendiente". No inventes datos.
import { activities } from "./activities";

export const projects: Project[] = [
  {
    id: "parentips", kind: "Personal", name: "ParenTips",
    short: "App de consejos para padres primerizos.",
    description: "Aplicación con una serie de consejos y recomendaciones para padres primerizos. Organiza los consejos por categorías: crianza positiva, actividades, alimentación, hora de sueño, higiene, salud y seguridad.",
    problem: "Los padres primerizos no siempre saben qué hacer cuando se presenta un problema relacionado con su bebé.",
    goal: "Dar ayuda con pequeños consejos a esos padres en apuros.",
    role: "Ayudé a que los botones y las distintas opciones funcionaran.",
    process: [], tools: ["PowerApps"], files: [],
    images: [
      { src: "/img/parentips-inicio.png", caption: "Pantalla de inicio: Registrarse e Iniciar sesión." },
      { src: "/img/parentips-categorias.png", caption: "Pantalla de categorías de consejos." },
    ],
    results: "Una app simple pero funcional.", learnings: "",
    pending: ["Proceso de desarrollo", "Aprendizajes", "Archivos o enlace"],
  },
  {
    id: "sentinel", kind: "Personal", name: "Sent¡nel",
    short: "Detecta la somnolencia del conductor con la cámara.",
    description: "La fatiga y la somnolencia al volante son una de las principales causas de accidentes en el mundo. Sent¡nel busca actuar en el momento en que el conductor empieza a mostrar signos de sueño, y no después. Al abrir la app, el usuario inicia sesión y entra a Monitoreo: la cámara se activa y analiza el rostro del conductor mientras maneja.",
    problem: "La fatiga y el sueño de los conductores al volante.",
    goal: "Mantener despiertos y alerta a los conductores para evitar tragedias en las carreteras.",
    role: "Creación de la base de datos y programación.",
    process: [
      "Entrenamiento del modelo de IA con Teachable Machine.",
      "Desarrollo de la app con Flutter y Dart.",
      "Análisis del rostro con TensorFlow.",
      "Autenticación y almacenamiento con Firebase.",
    ],
    tools: ["Teachable Machine", "Flutter", "Dart", "TensorFlow", "Firebase"], files: [],
    images: [{ src: "/img/equipo-digital-talent.jpg", caption: "Mi equipo en el evento Digital Talent Project – ¡Supérate!" }],
    results: "Una app funcional.", learnings: "",
    pending: ["Capturas de la app (la imagen actual es la foto del equipo)", "Aprendizajes", "Archivos o enlace"],
  },
  {
    id: "ingenia", kind: "Personal", name: "Ingenia",
    short: "Plataforma para conectar trabajadores de la construcción con empleadores.",
    description: "Plataforma digital pensada para la construcción. Permite gestionar proyectos y conectar con trabajadores del sector.",
    problem: "La falta de empleo de trabajadores del sector, como los ingenieros.",
    goal: "Facilitar el contacto entre el albañil y el empleador, y optimizar esos procesos.",
    role: "Programación.",
    process: [], tools: ["HTML", "CSS", "JavaScript", "PHP", "Power Automate"], files: [], images: [],
    results: "Una propuesta de valor y un modelo de ecosistema digital diseñado para resolver la mala planificación, la falta de visibilidad y la baja adopción tecnológica en obras a pequeña escala.",
    learnings: "", pending: ["Capturas o evidencias", "Proceso de desarrollo", "Aprendizajes", "Archivos o enlace"],
  },
  ...activities,
  {
    id: "portafolio", kind: "Aplicación web", name: "Este portafolio (frontend y backend)",
    short: "Next.js, React, TypeScript, Tailwind y API REST.",
    description: "Portafolio web con navegación por botones, sin página vertical. Cada sección cambia el contenido del panel principal y cada proyecto abre una vista de detalle.",
    problem: "Reunir en un solo lugar mi perfil, mis proyectos y las actividades del curso.",
    goal: "Publicar un portafolio original, responsive y funcional en Vercel.",
    role: "Diseño de la propuesta, personalización del contenido y despliegue.",
    process: [
      "Next.js (App Router) como framework; React para los componentes; TypeScript para el tipado.",
      "app/page.tsx controla qué sección se muestra; components/Sections.tsx contiene las secciones y el detalle de proyectos.",
      "Los textos viven en data/ (content.ts, projects.ts, activities.ts), separados del diseño.",
      "Backend: app/api/contact/route.ts implementa POST /api/contact con validación de nombre, correo y mensaje, y responde en JSON.",
      "El envío del correo usa Resend con variables de entorno (.env.local y Vercel); sin ellas la API responde con un error claro.",
    ],
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Lucide React", "Git y GitHub", "Vercel"], files: [],
    images: [], results: "Frontend y endpoint implementados. El envío real de correos depende de configurar RESEND_API_KEY.",
    learnings: "", pending: ["Enlace al repositorio", "URL de Vercel", "Capturas del funcionamiento"],
  },
];
