import { prisma } from "@/lib/prisma";
import { MapaZonas } from "@/components/mapa-zonas";

export default async function PaginaZonas() {
  const zonas = await prisma.zona.findMany({ orderBy: { nombre: "asc" } });
  return (
    <section>
      <h2>Gestión de zonas</h2>
      <MapaZonas zonas={zonas} />
    </section>
  );
}
