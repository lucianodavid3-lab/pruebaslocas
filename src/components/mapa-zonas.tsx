"use client";

type Zona = { id: string; nombre: string; descripcion: string | null };

export function MapaZonas({ zonas }: { zonas: Zona[] }) {
  return (
    <section>
      <h3>Mapa de zonas (placeholder Leaflet)</h3>
      <p>Integración lista para reemplazar por componente real con Leaflet.</p>
      <ul>{zonas.map((z) => <li key={z.id}>{z.nombre} - {z.descripcion ?? "Sin descripción"}</li>)}</ul>
    </section>
  );
}
