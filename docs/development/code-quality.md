# Calidad de código — EnJuego

## 1. Información general

- Historia de usuario: HU-007.
- Sprint: 1 — Fundamentos técnicos.
- Rama: feature/code-quality.
- Fecha de validación: 5 de diciembre de 2026.
- Producto: EnJuego.
- Organización: CK Systems.
- Estado técnico: validado para desarrollo local.
- Integración y cierre administrativo: consultar el historial Git y la hoja de gestión maestra.

## 2. Objetivo

Establecer controles reproducibles de calidad
para frontend, backend y repositorio Git.

Detectar errores de forma temprana, mantener
convenciones compartidas y prevenir regresiones.

## 3. Herramientas

| Herramienta         | Versión  | Alcance            |
| ------------------- | -------- | ------------------ |
| Node.js             | 24.23.0  | Entorno validado   |
| npm                 | 11.19.1  | Dependencias       |
| ESLint              | 10.16.0  | Frontend           |
| Oxlint              | 1.96.0   | Frontend y backend |
| Tsgolint            | 7.0.2009 | Backend            |
| TypeScript          | 5.8.2    | Frontend           |
| TypeScript          | 6.0.3    | Backend            |
| Prettier            | 3.10.2   | Ambos módulos      |
| Vite Plugin Checker | 1.1.0    | Frontend           |
| Husky               | 9.1.7    | Git Hooks          |
| Commitlint          | 21.3.0   | Mensajes Git       |

## 4. Instalación reproducible

Desde la raíz del repositorio:

    nvm use
    npm ci
    npm --prefix frontend ci
    npm --prefix backend ci
    npm --prefix backend run db:generate

Husky se activa mediante el script prepare.

Las dependencias se conservan mediante tres
archivos package-lock.json independientes.

No utilizar --force ni --legacy-peer-deps
como solución habitual de incompatibilidades.

## 5. Calidad frontend

ESLint es el analizador principal.

Complementos:

- TypeScript ESLint.
- React Hooks.
- React X.
- React DOM.
- Import X.
- Perfectionist.
- Unused Imports.
- Oxlint para controles JSX complementarios.
- Vite Plugin Checker durante el desarrollo.

Archivos de configuración:

- frontend/eslint.config.mjs
- frontend/.oxlintrc-react.json
- frontend/package.json

Se analizan código fuente, scripts y
configuraciones seleccionadas.

Las advertencias bloquean el linting principal.

La migración desde ESLint 9 fue validada
previamente en un laboratorio aislado.

La cobertura de las reglas antiguas de React
no es exhaustivamente equivalente.

## 6. Calidad backend

Oxlint y Tsgolint proporcionan análisis estático.

Controles principales:

- Detección de promesas sin gestionar.
- Restricción del uso explícito de any.
- Bloqueo de advertencias.
- Análisis basado en tipos.
- Análisis de scripts y configuraciones.

Archivos de configuración:

- backend/.oxlintrc.json
- backend/package.json

El código generado por Prisma queda excluido
del linting y formateo manual.

## 7. Convenciones de formato

Configuración compartida:

- .editorconfig
- .prettierrc.json

| Convención          | Estándar       |
| ------------------- | -------------- |
| Codificación        | UTF-8          |
| Indentación         | 2 espacios     |
| Longitud objetivo   | 100 caracteres |
| Comillas JavaScript | Simples        |
| Comillas JSX        | Dobles         |
| Punto y coma        | Sí             |
| Final de línea      | LF             |
| Comas finales       | ES5            |
| Línea final         | Obligatoria    |

Prettier excluye dependencias, archivos privados
y código generado según los ámbitos configurados.

Los contextos Docker independientes no incluyen
automáticamente la configuración raíz de Prettier.

Los builds Docker actuales no dependen de
format:check.

## 8. Comandos de calidad

Desde la raíz:

    npm run quality
    npm run quality:frontend
    npm run quality:backend

Desde frontend o backend:

    npm run lint
    npm run typecheck
    npm run format:check
    npm run format:write
    npm run quality
    npm run build

El comando format:write modifica archivos.

El comando format:check únicamente verifica.

El comando quality no reemplaza las pruebas
automatizadas, auditorías ni compilaciones.

## 9. Git Hooks

Husky y Commitlint se instalan en la raíz.

Archivos versionados:

- .husky/pre-commit
- .husky/commit-msg
- .commitlintrc.json
- package.json
- package-lock.json

### Pre-commit

El hook verifica:

1. Ausencia de cambios rastreados sin preparar.
2. Ausencia de archivos nuevos sin preparar.
3. Integridad mediante git diff --cached --check.
4. Calidad integral frontend.
5. Calidad integral backend.

El commit se rechaza si alguna validación falla.

Esta política restringe los commits parciales.

Se debe revisar git status antes de preparar
archivos para evitar incorporar información privada.

No se utiliza lint-staged.

### Commit-msg

Formato Conventional Commits:

    tipo(alcance): descripción

Tipos permitidos:

- feat
- fix
- docs
- style
- refactor
- perf
- test
- build
- ci
- chore
- revert

Ejemplos:

    feat(championships): add championship module
    fix(auth): validate session expiration
    chore(quality): configure code quality standards

Los hooks locales pueden omitirse.

HU-009 incorporará controles independientes
mediante integración continua.

## 10. Evidencias de calidad

### Frontend

- 113 archivos fuente analizados.
- Cero errores y advertencias.
- 5 comprobaciones específicas de ESLint.
- 2 comprobaciones de referencias JSX.
- 5 comprobaciones complementarias de Oxlint.
- Detección de Hook condicional con Vite Checker.
- 951 módulos procesados durante el build.
- 81 archivos distribuidos idénticos por SHA-256.
- Dependencias directas de producción conservadas.

Se registraron cambios transitivos en Babel
y paquetes @jridgewell del lockfile.

No se garantiza que todas las dependencias
transitivas permanezcan idénticas.

### Backend

- 18 archivos fuente y pruebas analizados.
- 112 reglas activas de código fuente.
- 4 archivos de tooling analizados.
- 97 reglas activas de tooling.
- 4 comprobaciones específicas de calidad.
- Cero errores y advertencias.
- TypeScript, Prisma y NestJS aprobados.

### Equivalencia de formato

- 18 archivos fuente reproducidos con Prettier.
- 81 artefactos frontend binariamente idénticos.
- 21 archivos JavaScript backend reconstruidos.
- 50 artefactos backend sin diferencias binarias.
- 6 JavaScript equivalentes tras normalización.
- 7 source maps con metadatos conservados.

La revisión no demuestra exhaustivamente
equivalencia semántica ni todos los mappings.

### Aceptación de Git Hooks

- 7 comprobaciones Commitlint aprobadas.
- 2 comprobaciones iniciales pre-commit aprobadas.
- 1 commit válido aceptado.
- 5 commits inválidos rechazados.

Los commits de prueba se realizaron en un
repositorio independiente.

## 11. Regresión integral

| Grupo                         | Aprobadas | Fallidas |
| ----------------------------- | --------: | -------: |
| Variables de entorno frontend |        16 |        0 |
| Validación estricta URL       |        42 |        0 |
| Build fail-fast               |        12 |        0 |
| Unitarias backend             |       101 |        0 |
| E2E backend                   |        14 |        0 |
| HTTP integrado                |         7 |        0 |
| Conexión PostgreSQL temporal  |         1 |        0 |
| Total                         |       193 |        0 |

Durante la activación del entorno original
se aprobaron adicionalmente siete comprobaciones
HTTP y una conexión real a PostgreSQL.

Las ejecuciones repetidas se registran por
separado para evitar duplicar casos.

## 12. Seguridad

Se realizaron seis auditorías npm:

- Raíz: completa y producción.
- Frontend: completa y producción.
- Backend: completa y producción.

Resultado: cero vulnerabilidades reportadas.

Docker Scout 1.18.3:

| Imagen     | Críticas | Altas | Medias | Bajas | Sin clasificar |
| ---------- | -------: | ----: | -----: | ----: | -------------: |
| Frontend   |        0 |     2 |      0 |     1 |              0 |
| Backend    |        0 |     7 |      9 |    43 |              2 |
| PostgreSQL |        0 |     2 |      0 |     1 |              0 |
| Total      |        0 |    11 |      9 |    45 |              2 |

Total: 67 hallazgos contabilizados por imagen.

No se observó incremento respecto de HU-006.

### Riesgos residuales

Frontend y PostgreSQL:

- BusyBox: CVE-2026-140044.
- musl: CVE-2026-107891.

Las versiones corregidas señaladas por Scout
no pudieron resolverse mediante simulación desde los repositorios
oficiales configurados de Alpine 3.24.

Backend:

- OpenSSL: 3 hallazgos altos.
- util-linux: 2 hallazgos altos.
- glibc: 1 hallazgo alto.
- zlib: 1 hallazgo alto.

Scout no reportó correcciones disponibles
para estos siete hallazgos en Debian.

No se utilizaron repositorios experimentales
ni se forzaron instalaciones incompatibles.

### Decisión de aceptación

Entorno aceptado exclusivamente para desarrollo local.

No aprobado para producción.

Antes de producción se requiere nueva auditoría,
tratamiento de vulnerabilidades y evaluación
formal de riesgos residuales.

## 13. Activación de infraestructura

Frontend y backend fueron validados primero
en una red Docker independiente.

Se utilizó PostgreSQL temporal, sin publicar
puertos ni modificar datos originales.

Resultados de activación:

- Tres contenedores saludables.
- Configuración Nginx válida.
- Siete comprobaciones HTTP aprobadas.
- Conexión real a PostgreSQL aprobada.
- Contenedor, imagen y volumen PostgreSQL conservados.
- Otros proyectos Docker sin reemplazos.
- Tres lockfiles intactos durante la activación.

## 14. Limitaciones

- Cobertura React no exhaustivamente equivalente.
- Pruebas HTTP sin validación visual del navegador.
- Vulnerabilidades residuales Docker pendientes.
- Actualización de Docker Scout pendiente.
- Git Hooks locales no sustituyen controles CI.
- Rollback preparado, pero no ejecutado ante fallo.

## 15. Próximas historias de usuario

- HU-008: consolidar pruebas automatizadas.
- HU-009: configurar integración continua.
- HU-010: configurar manejo global de errores.

## 16. Imágenes definitivas

- frontend: `sha256:318bb556f80db61421e06302152ced59b53325f866d7bdb312f294bf162241dc`
- backend: `sha256:4d383ce6f39923593cdc9c9e2173dab9537bcc0b6feb590abdaa5336f3c7713f`
- postgres: `sha256:f7278732b6bd8dde2f6c09d057077f4b402fb8a080e369e1ff64f5057464e13b`

### Imágenes de recuperación

- frontend: `enjuego-frontend:rollback-hu007-20261205-120638`
- backend: `enjuego-backend:rollback-hu007-20261205-120638`

Las etiquetas locales no constituyen respaldos externos.

## 17. Reportes de evidencia

Reportes conservados fuera del repositorio:

- `enjuego-hu007-baseline-20261205-111740`
- `enjuego-hu007-frontend-acceptance-20261205-113635`
- `enjuego-hu007-frontend-migration-20261205-113816`
- `enjuego-hu007-backend-quality-20261205-114106`
- `enjuego-hu007-format-20261205-114247`
- `enjuego-hu007-format-equivalence-20261205-114656`
- `enjuego-hu007-git-hooks-20261205-115156`
- `enjuego-hu007-hooks-acceptance-20261205-115401`
- `enjuego-hu007-docker-security-20261205-115810`
- `enjuego-hu007-final-regression-20261205-120324`
- `enjuego-hu007-activation-20261205-120638`
