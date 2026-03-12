import { describe, expect, it } from "vitest";
import { firmarToken, verificarToken } from "@/lib/jwt";

describe("jwt", () => {
  it("firma y verifica un token", async () => {
    const token = await firmarToken({ usuarioId: "u1", rol: "ADMIN" });
    const payload = await verificarToken(token);
    expect(payload.usuarioId).toBe("u1");
    expect(payload.rol).toBe("ADMIN");
  });
});
