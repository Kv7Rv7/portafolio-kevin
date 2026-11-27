import type { Project } from "./projects";

// ► MAÑANA / CUANDO TENGAS EL DOCUMENTO: completa solo estos campos. No hace falta tocar el diseño.
// Imágenes: ponlas en public/img/ y agrégalas así: { src: "/img/regresion-1.png", caption: "Descripción" }
// Archivos: { label: "Notebook", href: "https://github.com/Kv7Rv7/..." }
const base = { description: "", problem: "", goal: "", role: "", process: [], tools: [], files: [], images: [], results: "", learnings: "" };

export const activities: Project[] = [
  {
    ...base, id: "regresion", kind: "Actividad del curso", name: "Regresión lineal (Semana 3)",
    short: "Actividad de la Semana 3. Contenido pendiente de cargar.",
    pending: ["Descripción y objetivo", "Explicación del procedimiento", "Código y archivos", "Resultados", "Gráficas y visualizaciones", "Capturas del funcionamiento", "Aprendizajes"],
  },
  {
    ...base, id: "laberinto", kind: "Actividad del curso", name: "Laberinto (Semana 4)",
    short: "Actividad de la Semana 4 (árboles de decisión). Contenido pendiente de cargar.",
    pending: ["Descripción del problema", "Funcionamiento del algoritmo de árboles de decisión", "Explicación de la solución", "Código y archivos", "Evidencia del funcionamiento", "Capturas del laberinto", "Resultados y aprendizajes"],
  },
  {
    ...base, id: "ai-challenge", kind: "Actividad del curso", name: "AI Challenge: K-Means y KNN",
    short: "Reto con los algoritmos K-Means y KNN. Contenido pendiente de cargar.",
    pending: ["Descripción del reto y objetivo", "Explicación de K-Means", "Explicación de KNN", "Implementación", "Código y archivos", "Resultados", "Gráficas y evidencias"],
  },
  {
    ...base, id: "hotspots", kind: "Actividad del curso", name: "Hotspots Comerciales",
    short: "Proyecto final de actividades. Contenido pendiente de cargar.",
    pending: ["Descripción del proyecto", "Problema identificado y objetivo", "Herramientas utilizadas", "Implementación", "Resultados", "Código y evidencias"],
  },
];
