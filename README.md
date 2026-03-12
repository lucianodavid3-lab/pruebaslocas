# CP-ARG Logistics Platform

Plataforma logística con autenticación, buscador de códigos postales y gestión de zonas.

## Stack
- Next.js 14 (App Router)
- Prisma + PostgreSQL
- Docker / Docker Compose
- Vitest + Playwright

## Puesta en marcha
```bash
npm install
cp .env.example .env
npx prisma migrate dev --name init
npm run prisma:seed
npm run dev
```

## Docker
```bash
docker compose up --build
```

## Testing
```bash
npm run test
npm run test:e2e
```

## Endpoints principales
- `POST /api/auth/login`
- `GET /api/cps?q=<termino>` (requiere sesión)
- `GET /api/zonas`
- `POST /api/zonas` (solo ADMIN)

## Roles
- `ADMIN`: gestión completa
- `OPERADOR`: consulta operativa
- `CONSULTA`: solo lectura

## Notas de despliegue
- Pipeline CI en `.github/workflows/ci.yml`
- Imagen Docker lista para despliegue en cualquier runtime compatible con contenedores.
