import { Home, User, Briefcase, FolderOpen, Wrench, GraduationCap, Mail } from "lucide-react";

export type SectionId = "inicio" | "sobre" | "experiencia" | "proyectos" | "habilidades" | "formacion" | "contacto";
export const NAV = [
  { id: "inicio", label: "Inicio", Icon: Home },
  { id: "sobre", label: "Sobre mí", Icon: User },
  { id: "experiencia", label: "Experiencia", Icon: Briefcase },
  { id: "proyectos", label: "Proyectos", Icon: FolderOpen },
  { id: "habilidades", label: "Habilidades", Icon: Wrench },
  { id: "formacion", label: "Formación académica", Icon: GraduationCap },
  { id: "contacto", label: "Contacto", Icon: Mail },
] as const;
