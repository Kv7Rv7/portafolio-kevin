export const profile = {
  name: "Kevin Orlando Rivera Hernández",
  career: "Licenciatura en Criminología",
  university: "Universidad Francisco Gavidia",
  status: "Bachiller general. Nuevo ingreso a la universidad.",
  email: "kevinoriverah@gmail.com",
  github: "https://github.com/Kv7Rv7",
  linkedin: "",
  phrase: "Criminología con mirada analítica: busco la solución a los problemas y también la construyo con tecnología.",
  about:
    "Soy una persona curiosa que se guía por su brújula moral. Mis valores más representativos son la lealtad, la justicia y la resiliencia. Me motiva buscar una solución a las cosas y me potencia la pasión por lo que hago. Quiero vivir tranquilo en un mundo más justo y ayudar a construirlo.",
  interests: ["Buscar soluciones a problemas", "Deporte: natación, fútbol y béisbol", "Retarme a mí mismo", "Robótica y matemática (clubes)"],
  strengths: ["Picardía", "Astucia", "Pensamiento analítico", "Liderazgo de grupos", "Buena comunicación", "Trabajo en equipo"],
  goals:
    "Quiero ser un profesional que ayude al mundo por medio de la criminología. Me gustaría especializarme, obtener un grado superior y, por qué no, trabajar en el extranjero.",
};

export const experience = {
  work: "Todavía no tengo experiencia laboral formal. Mi experiencia viene del ámbito académico, del liderazgo y de las actividades extracurriculares.",
  leadership: [
    "Líder de varios grupos de trabajo.",
    "Parte de la directiva del salón durante varios años.",
    "Presidente del salón en varias ocasiones.",
  ],
  extra: [
    "Clubes de robótica y de matemática.",
    "Deportes: natación, fútbol y béisbol.",
    "Participación junto a un equipo en la feria CIMAT.",
    "Beca ¡Supérate! (Digital Talent Project): proyectos en equipo.",
  ],
  volunteer: "Nunca he sido voluntario de forma oficial, pero he ayudado en clubes y voluntariados de manera no oficial.",
  achievements: [
    "Mantenerme entre los mejores proyectos de las expo técnico-didácticas del Instituto Técnico Emiliani: 2 primeros lugares y 2 segundos lugares.",
  ],
};

export const skills: { title: string; items: string[]; note?: string }[] = [
  { title: "Lenguajes de programación", items: ["Dart", "JavaScript", "PHP", "HTML", "CSS"] },
  { title: "Desarrollo web", items: ["HTML", "CSS", "JavaScript", "PHP", "React / Next.js / TypeScript / Tailwind (este portafolio)"] },
  { title: "Análisis de datos", items: ["Microsoft Excel (certificaciones Associate y Expert)"] },
  { title: "Bases de datos", items: ["Firebase (autenticación y almacenamiento, en Sent¡nel)"] },
  { title: "Herramientas tecnológicas", items: ["PowerApps", "Power Automate", "Flutter", "Git y GitHub", "Vercel"] },
  {
    title: "Inteligencia artificial y Machine Learning",
    items: ["Teachable Machine", "TensorFlow", "Regresión lineal, árboles de decisión, K-Means y KNN (actividades del curso)"],
  },
  { title: "Habilidades personales", items: ["Pensamiento analítico", "Liderazgo", "Comunicación", "Trabajo en equipo"] },
];

export const education = {
  schools: [
    { name: "Instituto Técnico Emiliani", study: "Bachillerato general", period: "2025 – 2026", state: "Finalizado" },
    { name: "Universidad Francisco Gavidia", study: "Licenciatura en Criminología", period: "2027 – 2031", state: "Próximo ingreso" },
  ],
  courses: ["Beca Preep School", "Beca ¡Supérate! – Fundación Frech"],
  certs: [
    { name: "TOEIC Listening & Reading", year: "2026" },
    { name: "TOEIC Speaking & Writing", year: "2026" },
    { name: "Microsoft Office Excel Associate", year: "2025" },
    { name: "Microsoft Office Excel Expert", year: "2026" },
  ],
  awards: ["Reconocimiento al liderazgo (Beca Preep School)"],
};
