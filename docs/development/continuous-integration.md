# Integración continua de EnJuego

## HU-009

Infraestructura de integración continua mediante GitHub Actions.

## Configuración

- Workflow: .github/workflows/ci.yml.
- Runner: Ubuntu 24.04.
- Node.js: 24.23.0.
- npm: 11.19.1.
- Instalaciones reproducibles mediante npm ci.
- Actions fijadas mediante SHA completo.
- Permisos mínimos de lectura.
- Caché basada en lockfiles.
- Cancelación de ejecuciones obsoletas.
- Sin credenciales de producción.

## Trabajos automatizados

1. Code quality.
2. Automated tests and coverage.
3. PostgreSQL integration.
4. Playwright browser tests.
5. Frontend Docker build.
6. Dependency security audit.
7. CI Gate.

CI Gate exige que los seis trabajos anteriores
terminen correctamente.

## Validación local

- 280 comprobaciones técnicas aprobadas.
- 25 comprobaciones del CI Gate aprobadas.
- Seis auditorías npm sin vulnerabilidades detectadas.
- Dos imágenes Docker compiladas y verificadas.
- Actionlint 1.7.12 sin errores.
- Lockfiles conservados.

## Validación remota

### Ejecución positiva

- Commit: 12c84b0.
- Workflow: EnJuego CI #1.
- Resultado: Success.
- Trabajos aprobados: 7/7.
- Duración: 1 minuto y 34 segundos.
- Artefactos generados: 3.

### Ejecución negativa

- Commit: 3d05b68.
- Rama: feature/ci-negative-validation.
- Workflow: EnJuego CI #2.
- Fallo intencional en Code quality.
- CI Gate rechazó correctamente la ejecución.
- Pull Request #1 cerrado sin integrar.
- La rama temporal no debe fusionarse.

## Protección de ramas

Ruleset: EnJuego - Protected branches.

- Estado mostrado: Active.
- Ramas objetivo: main y develop.
- Pull Request obligatorio.
- CI Gate requerido desde GitHub Actions.
- Protección contra force push y eliminación.
- Sin excepciones en Bypass list.
- Cero aprobaciones externas requeridas inicialmente.

El Pull Request negativo mostró la integración
deshabilitada mientras existían controles pendientes
y fallidos. La integración positiva permitirá
comprobar el funcionamiento del control requerido.

## Artefactos

- coverage-reports.
- playwright-reports.
- security-audit-reports.

Retención configurada: 14 días.

Los reportes de la primera ejecución fueron
descargados, respaldados y revisados.

## Política de seguridad

Las auditorías npm bloquean vulnerabilidades altas,
críticas y errores del servicio de auditoría.

Los riesgos residuales de las imágenes Docker
deben reevaluarse antes de producción.

## Integración de cambios

Los cambios deben desarrollarse en ramas feature
y pasar por Pull Requests hacia develop o main.

El workflow no realiza despliegues automáticos.
Los previews existentes de Vercel son independientes.
