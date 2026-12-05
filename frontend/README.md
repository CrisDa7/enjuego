# EnJuego — Frontend

Plataforma de gestión y consulta de campeonatos deportivos.

Un producto de CK Systems.

## Tecnologías

- React 19
- TypeScript
- Vite 6
- Material UI 7
- Minimal UI Kit
- React Router
- ESLint
- Prettier

## Entorno de referencia

- Node.js 24.23.0
- npm 11.19.1

## Instalación

npm ci

## Desarrollo

npm run dev

## Validación

npm run typecheck
npm run lint
npm audit

## Compilación

npm run build

## Vista previa

npm run start

## Rutas principales

- / : Portal público.
- /campeonatos : Directorio público.
- /sign-in : Interfaz de autenticación.
- /admin : Panel administrativo.
- /admin/campeonatos : Gestión de campeonatos.

## Características implementadas

- Identidad corporativa de EnJuego.
- Modo oscuro predeterminado y modo claro.
- Persistencia de preferencias visuales.
- Diseño responsive.
- Layout público y administrativo.
- Componentes reutilizables.
- Tablas administrativas reutilizables.
- Landing page.
- Directorio público con filtros en URL.
- Carga diferida de páginas y layouts.
- División optimizada de módulos JavaScript.
- Validaciones de TypeScript y ESLint antes del build.

## Estado funcional

Esta versión corresponde a los fundamentos del frontend.

La autenticación real, autorización, conexión con el backend,
persistencia de datos y operaciones de negocio se implementarán
en las historias de usuario correspondientes.

No está destinada todavía a producción.

## Validación

- 12 comprobaciones manuales superadas.
- TypeScript correcto.
- ESLint correcto.
- Build correcto.
- 0 vulnerabilidades detectadas en la auditoría de cierre.

## Licencia

La plantilla original Minimal UI Kit utiliza licencia MIT.
Se conserva su licencia en LICENSE.md.

El código propio de EnJuego pertenece a CK Systems.

## Calidad de código — HU-007

Controles de TypeScript, linting y Prettier.

Desde la raíz del repositorio:

    npm ci
    npm --prefix frontend ci
    npm --prefix backend ci
    npm run quality

Husky y Commitlint validan los commits locales.

Consulta la [guía de calidad](../docs/development/code-quality.md).
