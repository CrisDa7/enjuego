# EnJuego

Plataforma SaaS para la gestión integral de campeonatos deportivos.

## Desarrollado por

CK Systems
Ingeniería de software e innovación digital.

## Características previstas del producto

- Arquitectura multiempresa.
- Plataforma multideportiva.
- Reglamentos deportivos configurables.
- Gestión de campeonatos y categorías.
- Gestión de equipos y deportistas.
- Importación masiva mediante Excel.
- Grupos, cruces y calendarios.
- Resultados y estadísticas deportivas.
- Gestión disciplinaria.
- Gestión de escenarios deportivos.
- Suscripciones y licencias comerciales.
- Portal público de competiciones.
- Roles y permisos escalables.

## Arquitectura tecnológica

- Frontend: React, TypeScript, Vite y Material UI.
- Backend: NestJS y TypeScript.
- Base de datos: PostgreSQL.
- ORM: Prisma.
- Infraestructura: Docker.

## Estado

Sprint 0 - Análisis y preparación: completado.

Sprint 1 - Fundamentos técnicos: en desarrollo.

La plataforma se encuentra en construcción incremental.
Las funcionalidades de negocio se incorporarán según
la hoja de ruta y las historias de usuario aprobadas.

## Propiedad intelectual

Copyright (c) 2026 CK Systems.
Todos los derechos reservados.

## Configuración de variables de entorno

[Configuración de variables de entorno](docs/development/environment-configuration.md)

## Calidad de código — HU-007

Controles de TypeScript, linting y Prettier.

Desde la raíz del repositorio:

    npm ci
    npm --prefix frontend ci
    npm --prefix backend ci
    npm run quality

Husky y Commitlint validan los commits locales.

Consulta la [guía de calidad](docs/development/code-quality.md).

## Pruebas automatizadas

Desde la raíz del repositorio:

    npm test
    npm run test:coverage
    npm run verify

Consulta la [guía de pruebas automatizadas](docs/testing/automated-testing.md)
para conocer los requisitos, comandos, cobertura y mecanismos de aislamiento.
