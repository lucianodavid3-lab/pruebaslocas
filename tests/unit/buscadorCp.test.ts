import { describe, it, expect, vi } from "vitest";

vi.mock("@/lib/prisma", () => ({
  prisma: {
    codigoPostal: {
      findMany: vi.fn().mockResolvedValue([{ codigo: "1000", ciudad: "CABA" }])
    }
  }
}));

import { buscarCodigosPostales } from "@/services/buscadorCp";

describe("buscador CP", () => {
  it("retorna resultados", async () => {
    const resultados = await buscarCodigosPostales("1000");
    expect(resultados).toHaveLength(1);
  });
});
