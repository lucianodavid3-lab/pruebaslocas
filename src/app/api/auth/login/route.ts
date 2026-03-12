import { NextResponse } from "next/server";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { firmarToken } from "@/lib/jwt";

const esquema = z.object({
  email: z.string().email(),
  contrasena: z.string().min(6)
});

export async function POST(request: Request) {
  const body = await request.json();
  const validacion = esquema.safeParse(body);
  if (!validacion.success) {
    return NextResponse.json({ error: "Payload inválido" }, { status: 400 });
  }

  const usuario = await prisma.usuario.findUnique({ where: { email: validacion.data.email } });
  if (!usuario) return NextResponse.json({ error: "Credenciales inválidas" }, { status: 401 });

  const ok = await bcrypt.compare(validacion.data.contrasena, usuario.contrasenaHash);
  if (!ok) return NextResponse.json({ error: "Credenciales inválidas" }, { status: 401 });

  const token = await firmarToken({ usuarioId: usuario.id, rol: usuario.rol });
  const respuesta = NextResponse.json({ mensaje: "ok" });
  respuesta.cookies.set("token", token, { httpOnly: true, sameSite: "lax", secure: false, path: "/" });
  return respuesta;
}
