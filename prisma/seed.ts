import { PrismaClient, RolUsuario } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const hash = await bcrypt.hash("admin123", 10);

  await prisma.usuario.upsert({
    where: { email: "admin@cparg.local" },
    update: {},
    create: {
      email: "admin@cparg.local",
      nombre: "Administrador",
      contrasenaHash: hash,
      rol: RolUsuario.ADMIN
    }
  });

  const zonaNorte = await prisma.zona.upsert({
    where: { nombre: "Norte" },
    update: {},
    create: {
      nombre: "Norte",
      descripcion: "Zona operativa norte",
      geojson: {
        type: "Polygon",
        coordinates: [[[-58.6, -34.5], [-58.2, -34.5], [-58.2, -34.2], [-58.6, -34.2], [-58.6, -34.5]]]
      }
    }
  });

  await prisma.codigoPostal.createMany({
    data: [
      { codigo: "1000", ciudad: "CABA", provincia: "Buenos Aires", latitud: -34.6037, longitud: -58.3816, zonaId: zonaNorte.id },
      { codigo: "2000", ciudad: "Rosario", provincia: "Santa Fe", latitud: -32.9442, longitud: -60.6505 }
    ],
    skipDuplicates: true
  });
}

main().finally(async () => prisma.$disconnect());
