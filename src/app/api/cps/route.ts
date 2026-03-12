import { NextRequest, NextResponse } from "next/server";
import { buscarCodigosPostales } from "@/services/buscadorCp";
import { obtenerSesion } from "@/lib/autorizacion";

export async function GET(request: NextRequest) {
  const sesion = await obtenerSesion(request);
  if (!sesion) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const termino = request.nextUrl.searchParams.get("q") ?? "";
  const resultados = await buscarCodigosPostales(termino);
  return NextResponse.json(resultados);
}
