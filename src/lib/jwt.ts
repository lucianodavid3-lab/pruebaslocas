import { SignJWT, jwtVerify } from "jose";

const secreto = new TextEncoder().encode(process.env.JWT_SECRET ?? "desarrollo-secreto");

export async function firmarToken(payload: Record<string, string>) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(secreto);
}

export async function verificarToken(token: string) {
  const { payload } = await jwtVerify(token, secreto);
  return payload;
}
