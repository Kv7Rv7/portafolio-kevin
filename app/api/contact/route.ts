import { NextResponse } from "next/server";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "El cuerpo de la solicitud no es JSON válido." }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();
  const website = String(body.website ?? ""); // campo trampa anti-spam: debe venir vacío

  const errors: Record<string, string> = {};
  if (name.length < 2 || name.length > 80) errors.name = "Escribe tu nombre (2 a 80 caracteres).";
  if (!EMAIL_RE.test(email) || email.length > 120) errors.email = "Escribe un correo válido, por ejemplo nombre@correo.com.";
  if (message.length < 10 || message.length > 2000) errors.message = "El mensaje debe tener entre 10 y 2000 caracteres.";
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, error: "Revisa los campos marcados.", errors }, { status: 400 });
  }
  if (website) return NextResponse.json({ ok: true, message: "Mensaje recibido." }); // bot: se ignora en silencio

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    return NextResponse.json(
      { ok: false, error: "El envío de correos aún no está configurado en el servidor. Escríbeme directamente al correo de contacto." },
      { status: 503 },
    );
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Portafolio <onboarding@resend.dev>",
        to: [to],
        reply_to: email,
        subject: `Mensaje del portafolio de ${name}`,
        html: `<p><b>Nombre:</b> ${esc(name)}</p><p><b>Correo:</b> ${esc(email)}</p><p>${esc(message).replace(/\n/g, "<br>")}</p>`,
      }),
    });
    if (!res.ok) {
      return NextResponse.json({ ok: false, error: "El servicio de correo rechazó el envío. Inténtalo más tarde." }, { status: 502 });
    }
    return NextResponse.json({ ok: true, message: "Mensaje enviado. Gracias por escribirme." });
  } catch {
    return NextResponse.json({ ok: false, error: "No se pudo conectar con el servicio de correo." }, { status: 502 });
  }
}
