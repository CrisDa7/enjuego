# EnJuego - PostgreSQL y Prisma

## 1. Informacion general

- Producto: EnJuego.
- Empresa: CK Systems.
- Sprint: SPRINT-01.
- Historia de usuario: HU-004.
- Objetivo: infraestructura de persistencia modular y reproducible.

## 2. Tecnologias validadas

| Tecnologia | Version |
|---|---|
| Node.js | 24.23.0 |
| npm | 11.19.1 |
| PostgreSQL | 16.16 |
| Prisma CLI | 7.10.1 |
| Prisma Client | 7.10.1 |
| Prisma Adapter PG | 7.10.1 |
| pg | 8.23.1 |
| dotenv | 18.0.10 |

## 3. Arquitectura

- Backend NestJS con arquitectura modular.
- DatabaseModule proporciona y exporta PrismaService.
- PrismaService centraliza el acceso a PostgreSQL.
- Conexion mediante PrismaPg.
- Conexion durante OnModuleInit.
- Desconexion durante OnModuleDestroy.
- DatabaseModule no es global.
- Los modulos consumidores deben importar DatabaseModule.

## 4. Infraestructura local

| Parametro | Valor |
|---|---|
| Proyecto Docker Compose | enjuego-platform |
| Base de datos | enjuego_dev |
| Usuario | enjuego_app |
| Host | 127.0.0.1 |
| Puerto externo | 5438 |
| Puerto interno | 5432 |
| Volumen | enjuego-platform_postgres_data |

La instancia es independiente de otros proyectos.

El puerto se publica exclusivamente en la interfaz local.

El usuario inicial tiene privilegios elevados en desarrollo.
En produccion se aplicara el principio de minimo privilegio.

## 5. Variables de entorno

Archivos de referencia:

- backend/.env.example
- infra/.env.example

Archivos privados:

- backend/.env
- infra/.env

Las credenciales reales no deben almacenarse en Git.

DATABASE_URL es obligatoria para iniciar PrismaService.

La generacion del cliente y las pruebas aisladas
no requieren credenciales reales.

## 6. Inicio de PostgreSQL

Desde la raiz del repositorio:

    docker compose --env-file infra/.env -f infra/compose.yaml up -d --wait postgres

Verificar el estado:

    docker compose --env-file infra/.env -f infra/compose.yaml ps

El archivo infra/.env debe estar previamente configurado.

## 7. Instalacion del backend

Desde el directorio backend:

    npm ci
    npm run build
    npm run typecheck
    npm run lint
    npm test
    npm run test:e2e

Prisma Client se genera automaticamente antes de
los comandos correspondientes.

El cliente generado no se almacena en Git.

## 8. Comandos disponibles

| Comando | Proposito |
|---|---|
| npm run db:validate | Validar esquema |
| npm run db:format | Formatear esquema |
| npm run db:generate | Generar cliente |
| npm run db:migrate:dev | Migraciones de desarrollo |
| npm run db:migrate:deploy | Aplicar migraciones versionadas |
| npm run db:migrate:status | Consultar migraciones |
| npm run db:studio | Explorar datos |
| npm run test:database | Probar conexion real |

## 9. Estrategia de migraciones

El esquema se construira incrementalmente segun
las historias de usuario implementadas.

Durante HU-004 no se crean tablas de negocio
ni migraciones artificiales.

La primera migracion se realizara al implementar
las primeras entidades reales de autenticacion.

Procedimiento:

1. Revisar requisitos y modelo conceptual.
2. Definir entidades Prisma.
3. Validar el esquema.
4. Generar la migracion mediante create-only.
5. Revisar el SQL generado.
6. Aplicar la migracion en desarrollo.
7. Ejecutar pruebas de integridad.
8. Versionar esquema y migraciones.
9. Aplicar migraciones aprobadas en otros entornos.

No utilizar migrate reset ni cambios destructivos
sin autorizacion explicita y estrategia de recuperacion.

No utilizar db push como sustituto de las migraciones.

La ausencia inicial de migraciones no implica
un fallo de conectividad.

## 10. Seguridad de dependencias

Se mantiene Prisma 7.10.1.

No se adoptan versiones Release Candidate de Prisma 8.

Scripts autorizados mediante allowScripts:

- prisma@7.10.1
- @prisma/engines@7.10.1

Las autorizaciones corresponden a versiones exactas.

Overrides temporales:

- @prisma/config@7.10.1: effect@3.22.6.
- @nestjs/cli: minimatch@11.0.10.

Los overrides corrigen vulnerabilidades detectadas
y deberan revisarse al actualizar las dependencias.

## 11. Resultados históricos de HU-004

| Tipo | Cantidad | Resultado |
|---|---:|---|
| Unitarias | 8 | Aprobadas |
| E2E | 4 | Aprobadas |
| Integracion real PostgreSQL | 1 | Aprobada |

Las pruebas E2E utilizan un proveedor simulado
de PrismaService.

La prueba test:database utiliza PostgreSQL real.

Se verifico adicionalmente el arranque completo
de AppModule y el endpoint /api/v1/health.

El endpoint health comprueba el estado del servicio,
no la disponibilidad continua de PostgreSQL.

## 12. Reproducibilidad

Se verifico una instalacion limpia mediante npm ci
en un directorio temporal independiente.

Sin node_modules previo, cliente generado ni archivos .env.

Resultados:

- Instalacion correcta.
- Generacion automatica de Prisma.
- Compilacion correcta.
- TypeScript sin errores.
- Oxlint sin errores ni advertencias.
- Pruebas aprobadas.
- Cero vulnerabilidades reportadas por npm audit.
- Cero scripts pendientes de revision.

La reproducibilidad en GitHub Actions se verificara
durante HU-009.

## 13. Actividades posteriores

- HU-005: entorno Docker completado.
- HU-006: variables de entorno centralizadas.
- HU-007: calidad de código validada técnicamente.
- HU-008: consolidar pruebas automatizadas.
- HU-009: configurar integracion continua.
- HU-010: manejo global de errores.
- Sprint 2: primeras entidades y migraciones reales.


## Configuración centralizada del entorno

Para consultar las variables de conexión, su precedencia,
validación y consumo mediante Prisma, revisar:

[Configuración de variables de entorno](environment-configuration.md).

El comando de inicio de PostgreSQL de esta guía levanta
únicamente el servicio postgres.

Para iniciar todos los servicios, consultar la guía Docker.
