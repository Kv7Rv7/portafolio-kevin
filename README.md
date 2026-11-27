# Portafolio · Kevin Orlando Rivera Hernández

Portafolio web con estética de **expediente forense interactivo**. Navegación por botones (sin página vertical): cada sección cambia el panel principal y cada proyecto abre una vista de detalle.

![Captura del portafolio](public/captura.png) <!-- agrega aquí tu captura cuando lo tengas desplegado -->

## Tecnologías
Next.js 14 (App Router) · React · TypeScript · Tailwind CSS · Lucide React · Resend (correo) · Git/GitHub · Vercel

## Estructura
```
app/page.tsx              Menú y cambio de secciones
app/api/contact/route.ts  POST /api/contact (validación + envío)
components/Sections.tsx   Secciones, detalle de proyectos y formulario
data/content.ts           Perfil, experiencia, habilidades y formación
data/projects.ts          Proyectos personales y este portafolio
data/activities.ts        Las 4 actividades del curso (completar aquí)
public/img/               Imágenes y evidencias
```

## Instalación y ejecución
```bash
npm install
cp .env.example .env.local   # completa las variables
npm run dev                  # http://localhost:3000
```

## Variables de entorno
| Variable | Para qué sirve |
|---|---|
| `RESEND_API_KEY` | Clave de https://resend.com (no la subas a GitHub) |
| `CONTACT_TO_EMAIL` | Correo que recibe los mensajes |
| `CONTACT_FROM_EMAIL` | Remitente (opcional) |

Sin estas variables, `/api/contact` valida y responde un error 503 claro: no finge enviar.

## Portafolio publicado
URL de Vercel: _pendiente_

## Lo que aprendí
_Pendiente: complétalo con tus palabras antes de entregar._
