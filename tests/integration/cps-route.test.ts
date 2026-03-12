import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/autorizacion", () => ({
  obtenerSesion: vi.fn().mockResolvedValue({ usuarioId: "1", rol: "ADMIN" })
}));
vi.mock("@/services/buscadorCp", () => ({
  buscarCodigosPostales: vi.fn().mockResolvedValue([{ id: "1", codigo: "1000", ciudad: "CABA", provincia: "BA" }])
}));

import { GET } from "@/app/api/cps/route";

describe("GET /api/cps", () => {
  it("devuelve 200", async () => {
    const req = new Request("http://localhost/api/cps?q=1000") as any;
    req.nextUrl = new URL("http://localhost/api/cps?q=1000");
    req.cookies = { get: () => ({ value: "token" }) };
    const res = await GET(req);
    expect(res.status).toBe(200);
  });
});
