# EnJuego — Backend

API REST para la gestión de campeonatos deportivos.

Un producto de CK Systems.

## Tecnologías

- Node.js 24
- NestJS 12
- TypeScript
- ES Modules
- Vitest
- Supertest
- Oxlint

## Instalación

npm ci

## Desarrollo

npm run start:dev

## Validación

npm run typecheck
npm run lint
npm test
npm run test:e2e
npm run build

## Estado

Backend en desarrollo.
PostgreSQL y Prisma pendientes de integración.

## Calidad de código — HU-007

Controles de TypeScript, linting y Prettier.

Desde la raíz del repositorio:

    npm ci
    npm --prefix frontend ci
    npm --prefix backend ci
    npm run quality

Husky y Commitlint validan los commits locales.

Consulta la [guía de calidad](../docs/development/code-quality.md).
