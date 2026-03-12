"use client";
import { useState } from "react";

export default function PaginaLogin() {
  const [mensaje, setMensaje] = useState("");

  async function enviar(formData: FormData) {
    const payload = {
      email: String(formData.get("email")),
      contrasena: String(formData.get("contrasena"))
    };

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    setMensaje(res.ok ? "Login exitoso" : "Credenciales inválidas");
  }

  return (
    <form action={enviar}>
      <h2>Acceso</h2>
      <input name="email" type="email" placeholder="Email" required />
      <input name="contrasena" type="password" placeholder="Contraseña" required />
      <button type="submit">Ingresar</button>
      <p>{mensaje}</p>
    </form>
  );
}
