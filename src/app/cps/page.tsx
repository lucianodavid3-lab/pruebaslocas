"use client";
import { useState } from "react";

type ResultadoCp = {
  id: string;
  codigo: string;
  ciudad: string;
  provincia: string;
  zona?: { nombre: string } | null;
};

export default function PaginaCps() {
  const [q, setQ] = useState("");
  const [resultados, setResultados] = useState<ResultadoCp[]>([]);

  async function buscar() {
    const res = await fetch(`/api/cps?q=${encodeURIComponent(q)}`);
    const data = await res.json();
    setResultados(data);
  }

  return (
    <section>
      <h2>Buscador de Códigos Postales</h2>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Código, ciudad o provincia" />
      <button onClick={buscar}>Buscar</button>
      <ul>
        {resultados.map((cp) => (
          <li key={cp.id}>{cp.codigo} - {cp.ciudad} ({cp.provincia}) {cp.zona ? `| Zona: ${cp.zona.nombre}` : ""}</li>
        ))}
      </ul>
    </section>
  );
}
