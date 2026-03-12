import { NextRequest } from "next/server";
import { verificarToken } from "@/lib/jwt";

export async function obtenerSesion(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  if (!token) return null;

  try {
    const payload = await verificarToken(token);
    return {
      usuarioId: String(payload.usuarioId),
      rol: String(payload.rol)
    };
  } catch {
    return null;
  }
}
