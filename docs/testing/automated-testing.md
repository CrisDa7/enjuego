# Infraestructura de pruebas automatizadas de EnJuego

## 1. Identificación

- Producto: EnJuego.
- Organización: CK Systems.
- Historia de usuario: HU-008.
- Sprint: 1 — Fundamentos técnicos.
- Rama: feature/automated-testing.
- Fecha de aceptación técnica: 2026-12-05.
- Alcance: infraestructura de testing para desarrollo.
- Producción: no autorizada por esta aceptación.

## 2. Objetivo

Establecer una infraestructura reproducible de pruebas
automatizadas para frontend, backend, persistencia y navegador,
con controles de calidad, cobertura y aislamiento.

La infraestructura constituye la base para implementar
integración continua mediante GitHub Actions en HU-009.

## 3. Tecnologías

| Herramienta                | Versión validada | Finalidad                       |
| -------------------------- | ---------------- | ------------------------------- |
| Vitest                     | 4.1.12           | Pruebas unitarias e integración |
| Vitest Coverage V8         | 4.1.12           | Cobertura de código             |
| React Testing Library      | 16.3.3           | Componentes React               |
| Testing Library DOM        | 10.4.2           | Consultas sobre el DOM          |
| Testing Library User Event | 14.6.14          | Interacciones                   |
| Jest DOM                   | 6.9.1            | Aserciones sobre el DOM         |
| jsdom                      | 31.0.1           | Entorno DOM simulado            |
| Supertest                  | 7.3.2            | Integración HTTP                |
| Playwright                 | 1.65.2           | Pruebas de navegador            |
| Prisma                     | 7.10.1           | Integración de persistencia     |
| PostgreSQL                 | 16               | Base de datos real              |
| Node.js                    | 24.23.0          | Entorno de ejecución            |
| npm                        | 11.19.1          | Gestión de dependencias         |

El backend utiliza Vitest en lugar de Jest como ejecutor
de pruebas. Jest DOM aporta matchers y no sustituye a Vitest.

Se conservan las versiones de Vite correspondientes
a cada aplicación.

## 4. Estrategia de pruebas

| Nivel                | Alcance                              | Herramienta           |
| -------------------- | ------------------------------------ | --------------------- |
| Configuración        | Entornos, URL y compilación          | Scripts Node.js       |
| Unitario frontend    | Utilidades y validaciones            | Vitest                |
| Componentes          | Tablas, filtros y apariencia         | React Testing Library |
| Integración frontend | Directorio y parámetros URL          | Vitest y React Router |
| Unitario backend     | Configuración y servicios            | Vitest                |
| Integración HTTP     | API NestJS con persistencia simulada | Supertest             |
| Integración de datos | Prisma y PostgreSQL real             | Vitest y Docker       |
| Navegador            | Navegación e interacción responsive  | Playwright            |
| Aceptación Docker    | Imágenes y comunicación real         | Docker y Node.js      |

Las pruebas deben ser deterministas, independientes,
repetibles y proporcionales al riesgo funcional.

No deben depender de datos de desarrollo ni de servicios
externos que no estén controlados por el laboratorio.

## 5. Organización de archivos

### Frontend

    frontend/
      config/
      scripts/
      src/
      tests/
        unit/
        components/
        integration/
        setup.ts
      e2e/
        fixtures.ts
        administration.spec.ts
        appearance.spec.ts
        championship-directory.spec.ts
        public-navigation.spec.ts
        responsive.spec.ts
      vitest.config.ts
      playwright.config.ts
      tsconfig.test.json

### Backend

    backend/
      src/
        **/*.spec.ts
      test/
        health.e2e-spec.ts
        integration/
          database.integration-spec.ts
      scripts/
        test-integration.sh
      vitest.config.ts
      vitest.config.e2e.ts
      vitest.config.integration.ts

## 6. Requisitos de ejecución

- Linux con Bash.
- Node.js y npm compatibles con las versiones del proyecto.
- Dependencias instaladas mediante npm ci.
- Docker operativo para integración PostgreSQL.
- Chromium compatible con Playwright.
- Puerto local 4179 disponible para las pruebas E2E.
- Espacio suficiente para reportes y laboratorios temporales.

Desde la raíz del repositorio:

    npm ci
    npm --prefix frontend ci
    npm --prefix backend ci
    npm run test:e2e:install

La integración PostgreSQL requiere disponer localmente
de las imágenes de desarrollo correspondientes.

Consultar la documentación de infraestructura antes
de construir o actualizar dichas imágenes.

No es necesario iniciar la infraestructura de desarrollo
para ejecutar las suites aisladas.

## 7. Comandos centralizados

Todos los comandos siguientes se ejecutan desde
la raíz del repositorio.

| Comando                        | Finalidad                     |
| ------------------------------ | ----------------------------- |
| npm test                       | Regresión rápida              |
| npm run test:frontend          | Vitest frontend               |
| npm run test:backend           | Vitest backend unitario       |
| npm run test:http              | Integración HTTP              |
| npm run test:config            | Validaciones de configuración |
| npm run test:integration       | PostgreSQL aislado            |
| npm run test:e2e               | Playwright                    |
| npm run test:e2e:install       | Instalar Chromium             |
| npm run test:e2e:report        | Abrir reporte Playwright      |
| npm run test:coverage:frontend | Cobertura frontend            |
| npm run test:coverage:backend  | Cobertura backend unitario    |
| npm run test:coverage:http     | Cobertura HTTP                |
| npm run test:coverage          | Cobertura de las tres suites  |
| npm run test:all               | Todas las suites obligatorias |
| npm run quality                | Calidad estática              |
| npm run verify                 | Verificación integral         |

El comando recomendado para cambios cotidianos es npm test.

Antes de integrar cambios importantes debe ejecutarse
npm run verify.

Los comandos encadenados se detienen si una etapa falla.

## 8. Calidad del código de pruebas

Las pruebas frontend forman parte de las comprobaciones
de TypeScript, ESLint, Oxlint y Prettier.

El backend incorpora sus pruebas en TypeScript,
Oxlint con análisis de tipos y Prettier.

La verificación integral también valida la sintaxis
del script Bash de integración.

El typecheck del backend desactiva incremental únicamente
durante la comprobación de tipos para evitar generar
archivos tsbuildinfo dentro de dist.

La configuración de compilación productiva permanece
independiente de esta comprobación.

## 9. Aislamiento de PostgreSQL

El comando test:integration:

1. Comprueba Docker y las imágenes locales requeridas.
2. Crea un laboratorio temporal privado.
3. Copia los archivos necesarios para ejecutar las pruebas.
4. Genera Prisma Client dentro del laboratorio.
5. Genera credenciales aleatorias de 256 bits.
6. Crea una red Docker interna.
7. Inicia PostgreSQL sin publicar puertos.
8. Utiliza almacenamiento tmpfs para la base temporal.
9. Ejecuta las pruebas dentro de un contenedor independiente.
10. Elimina los recursos temporales creados.

Imágenes predeterminadas:

- enjuego-backend:0.1.0-dev
- enjuego-postgres:16-dev

Variables configurables:

- ENJUEGO_TEST_BACKEND_IMAGE
- ENJUEGO_TEST_POSTGRES_IMAGE
- ENJUEGO_TEST_WORK_ROOT

El directorio temporal predeterminado se encuentra bajo
$HOME/backups. Debe ser accesible para el daemon Docker.

La configuración de integración rechaza credenciales
temporales ausentes o que no cumplan el formato requerido.

Las pruebas verifican la identidad de la base de datos
antes de ejecutar operaciones de escritura.

La base original de desarrollo no debe utilizarse
para estas pruebas.

El comando test:database del backend es una comprobación
distinta de conectividad con la base configurada.
No forma parte de la suite aislada.

La limpieza utiliza mecanismos de salida de Bash.
Una terminación forzada mediante SIGKILL puede impedir
la limpieza automática y requerir revisión manual.

## 10. Pruebas de persistencia

| ID        | Escenario                                    |
| --------- | -------------------------------------------- |
| CP-DB-I01 | Identidad y conectividad                     |
| CP-DB-I02 | Consultas parametrizadas                     |
| CP-DB-I03 | Confirmación de transacciones                |
| CP-DB-I04 | Rollback de transacciones                    |
| CP-DB-I05 | Integridad de clave primaria                 |
| CP-DB-I06 | Recuperación después de una consulta fallida |

Estas pruebas utilizan una tabla experimental independiente.
No constituyen migraciones ni modelos de negocio.

## 11. Playwright

Configuración inicial:

- Chromium.
- Escritorio: 1440 x 900.
- Móvil emulado: 390 x 844.
- Servidor exclusivo: http://127.0.0.1:4179.
- Compilación separada: frontend/.e2e-dist.
- Workers: 1.
- Reintentos: 0.
- Reutilización de servidores existentes: desactivada.
- Service workers: bloqueados.
- Solicitudes HTTP externas y API: bloqueadas por fixture.
- Capturas y trazas: disponibles cuando falla una prueba.

Los binarios de Chromium se almacenan por defecto en
$HOME/.cache/enjuego-playwright.

Puede configurarse otra ubicación mediante
PLAYWRIGHT_BROWSERS_PATH.

| ID        | Escenario                           |
| --------- | ----------------------------------- |
| CP-E2E-01 | Navegación pública                  |
| CP-E2E-02 | Página 404                          |
| CP-E2E-03 | Restauración de filtros desde URL   |
| CP-E2E-04 | Actualización y limpieza de filtros |
| CP-E2E-05 | Estado de campeonato inválido       |
| CP-E2E-06 | Persistencia de apariencia          |
| CP-E2E-07 | Tabla administrativa no disponible  |
| CP-E2E-08 | Autenticación todavía deshabilitada |
| CP-E2E-09 | Navegación móvil                    |
| CP-E2E-10 | Directorio móvil sin desbordamiento |

No se validan todavía operaciones de autenticación real,
autorización ni flujos de negocio no implementados.

La emulación móvil no sustituye las pruebas en
dispositivos físicos.

## 12. Cobertura de código

La cobertura se mide mediante V8 con reportes independientes
para frontend, backend unitario e integración HTTP.

### Línea base aceptada

| Indicador  | Frontend | Backend unitario | Backend HTTP |
| ---------- | -------: | ---------------: | -----------: |
| Sentencias |   35.28% |           73.11% |       64.51% |
| Ramas      |   44.50% |           92.20% |       64.93% |
| Funciones  |   27.80% |           82.60% |       73.91% |
| Líneas     |   36.60% |           72.52% |       64.83% |
| Archivos   |      113 |               13 |           13 |

### Política

Los porcentajes anteriores constituyen los umbrales
globales iniciales de sus respectivas suites.

Los módulos críticos seleccionados tienen umbrales
específicos, normalmente del 80% en ramas y líneas.

PrismaService, HealthService y otros módulos seleccionados
tienen umbrales específicos de líneas del 100%.

Las configuraciones Vitest constituyen la fuente de verdad
para los umbrales exactos por archivo.

Se excluyen declaraciones, contratos exclusivamente de tipos,
archivos de pruebas cuando corresponda y código generado
automáticamente por Prisma.

No deben excluirse módulos funcionales para aumentar
artificialmente los porcentajes.

Los reportes de distintas suites no deben sumarse ni
promediarse para afirmar una cobertura global consolidada.

Las pruebas PostgreSQL y Playwright no están incluidas
en los reportes V8 actuales.

La cobertura es un indicador de ejecución de código;
no demuestra por sí sola ausencia de defectos.

### Control negativo

Se comprobó que Vitest rechaza un umbral global de líneas
del 100% cuando la cobertura real es insuficiente.

## 13. Reportes y evidencias

| Reporte                    | Ubicación                             |
| -------------------------- | ------------------------------------- |
| Cobertura frontend         | frontend/coverage/index.html          |
| Cobertura backend unitario | backend/coverage/unit/index.html      |
| Cobertura HTTP             | backend/coverage/http/index.html      |
| Playwright HTML            | frontend/playwright-report/index.html |
| Playwright JSON            | frontend/test-results/results.json    |
| Evidencias Playwright      | frontend/test-results/                |

Los reportes generados no deben incorporarse al repositorio.

Los artefactos Playwright están excluidos de Git y
del contexto Docker del frontend.

Las evidencias locales de aceptación se mantienen
fuera del repositorio bajo $HOME/backups.

No deben almacenarse credenciales privadas en reportes,
capturas, trazas ni archivos versionados.

## 14. Resultados de aceptación

| Suite                  | Aprobadas | Total |
| ---------------------- | --------: | ----: |
| Configuración frontend |        70 |    70 |
| Unitarias frontend     |        44 |    44 |
| Componentes React      |        29 |    29 |
| Integración frontend   |         6 |     6 |
| Unitarias backend      |       101 |   101 |
| Integración HTTP       |        14 |    14 |
| Integración PostgreSQL |         6 |     6 |
| Playwright             |        10 |    10 |
| Aceptación Docker      |         8 |     8 |
| Total                  |       288 |   288 |

El comando npm run verify completó 280 comprobaciones
en 78 segundos durante la regresión final.

Los ocho controles adicionales corresponden al laboratorio
de aceptación Docker.

No se contabilizan nuevamente ejecuciones repetidas.
Algunas comprobaciones cubren comportamientos coincidentes.
El total no equivale a 288 escenarios de negocio independientes.

Controles complementarios aprobados:

- TypeScript sin errores.
- Lint sin errores ni advertencias.
- Formato Prettier.
- Cuatro indicadores de cobertura protegidos en cada una de las tres suites.
- Control negativo de cobertura.
- Tres lockfiles conservados durante la regresión.
- 144 artefactos compilados originales conservados.
- Dos imágenes candidatas construidas desde cero.
- Backend candidato ejecutado sin privilegios de root.
- Tres contenedores originales conservados y saludables.
- Sin recursos temporales residuales al finalizar.

## 15. Seguridad

### Auditoría npm

Se realizaron seis auditorías:

- Raíz: completa y producción.
- Frontend: completa y producción.
- Backend: completa y producción.

Resultado al 2026-12-05:
cero vulnerabilidades conocidas detectadas por npm audit.

Este resultado no garantiza ausencia de vulnerabilidades
en el producto ni en el sistema operativo.

### Auditoría Docker

Docker Scout 1.18.3 informó:

| Severidad       | Frontend candidato | Backend candidato | PostgreSQL |
| --------------- | -----------------: | ----------------: | ---------: |
| Crítica         |                  0 |                 0 |          0 |
| Alta            |                  2 |                 7 |          2 |
| Media           |                  0 |                 9 |          0 |
| Baja            |                  1 |                43 |          1 |
| Sin especificar |                  0 |                 2 |          0 |
| Total           |                  3 |                61 |          3 |

Los 67 hallazgos están contabilizados por imagen.
No representan necesariamente 67 CVE distintos.

### Riesgos residuales altos

| Paquete    | CVE             |
| ---------- | --------------- |
| musl       | CVE-2026-107891 |
| busybox    | CVE-2026-140044 |
| OpenSSL    | CVE-2026-107493 |
| OpenSSL    | CVE-2026-84786  |
| OpenSSL    | CVE-2026-107496 |
| util-linux | CVE-2026-53615  |
| util-linux | CVE-2026-53613  |
| glibc      | CVE-2026-84243  |
| zlib       | CVE-2026-76844  |

Los hallazgos musl y busybox se repiten en dos imágenes.

Los riesgos son conocidos desde HU-007.
El nuevo escaneo mantiene las mismas cantidades.

Se mantienen registrados bajo el alcance de desarrollo.
No se concede una nueva autorización de producción.

Antes de desplegar en producción:

1. Reevaluar las vulnerabilidades con información actualizada.
2. Comprobar disponibilidad de parches compatibles.
3. Construir y validar nuevas imágenes.
4. Mitigar los riesgos o documentar excepciones autorizadas.
5. Ejecutar nuevamente las pruebas de aceptación.

No deben ejecutarse actualizaciones forzadas de dependencias
sin análisis de impacto y regresión.

## 16. Imágenes candidatas

Frontend:

    enjuego-frontend:hu008-candidate-20261205-162438-6793

Backend:

    enjuego-backend:hu008-candidate-20261205-162438-6793

Ambas imágenes fueron construidas y probadas.
No reemplazaron las imágenes activas.

El laboratorio utilizó una red interna, PostgreSQL temporal,
credenciales aleatorias y ningún puerto publicado.

## 17. Evidencias de aceptación

Directorios locales bajo $HOME/backups:

- enjuego-hu008-coverage-acceptance-20261205-160400
- enjuego-hu008-artifact-correction-20261205-161759
- enjuego-hu008-security-audit-20261205-161823
- enjuego-hu008-docker-hardening-20261205-162136
- enjuego-hu008-final-regression-20261205-162300
- enjuego-hu008-candidate-builds-20261205-162438-6793
- enjuego-hu008-candidate-runtime-20261205-162927-6793
- enjuego-hu008-candidate-security-20261205-162949

Estas rutas identifican evidencias de la estación de desarrollo.
No son dependencias necesarias para ejecutar las pruebas.

## 18. Mantenimiento y próximos pasos

Cada nueva historia de usuario debe incorporar pruebas
proporcionales al riesgo y a sus criterios de aceptación.

Las nuevas funcionalidades deben preservar los controles
de calidad y cobertura existentes.

Pendientes:

- Integración continua mediante GitHub Actions, HU-009.
- Gestión global de errores, HU-010.
- Pruebas de autenticación y autorización cuando se implementen.
- Pruebas de aislamiento entre organizaciones.
- Pruebas de reglas de negocio deportivas y comerciales.
- Pruebas de accesibilidad y rendimiento.
- Ampliación de navegadores y dispositivos.
- Reevaluación de seguridad antes de producción.

La aceptación técnica de HU-008 no implica que todos
los requisitos funcionales del producto estén implementados.

El cierre formal se acredita mediante la integración
Git y la actualización del seguimiento del proyecto.
