import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { obtenerSesion } from "@/lib/autorizacion";

const esquemaZona = z.object({
  nombre: z.string().min(2),
  descripcion: z.string().optional(),
  geojson: z.any()
});

export async function GET() {
  const zonas = await prisma.zona.findMany({ include: { cps: true } });
  return NextResponse.json(zonas);
}

export async function POST(request: NextRequest) {
  const sesion = await obtenerSesion(request);
  if (!sesion || sesion.rol !== "ADMIN") return NextResponse.json({ error: "Prohibido" }, { status: 403 });

  const body = await request.json();
  const validacion = esquemaZona.safeParse(body);
  if (!validacion.success) return NextResponse.json({ error: "Datos inválidos" }, { status: 400 });

  const zona = await prisma.zona.create({ data: validacion.data });
  return NextResponse.json(zona, { status: 201 });
}
