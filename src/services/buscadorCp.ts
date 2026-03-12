import { prisma } from "@/lib/prisma";

export async function buscarCodigosPostales(termino: string) {
  return prisma.codigoPostal.findMany({
    where: {
      OR: [
        { codigo: { contains: termino } },
        { ciudad: { contains: termino, mode: "insensitive" } },
        { provincia: { contains: termino, mode: "insensitive" } }
      ]
    },
    include: {
      zona: true
    },
    take: 25
  });
}
