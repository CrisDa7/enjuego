# HU-010 — Manejo global de errores

## Información general

- Proyecto: EnJuego.
- Sprint: 1 — Fundamentos técnicos.
- Prioridad: MUST.
- Rama: feature/global-error-handling.
- Validación local: 2026-12-07.
- Commit base: 5c2d2b6.

## Objetivo

Centralizar el manejo de errores del backend y frontend,
garantizando respuestas consistentes, seguras y reutilizables.

## Backend

- Filtro global de excepciones NestJS.
- Contrato REST normalizado.
- Clasificación de excepciones Prisma.
- Identificadores UUID v4 por solicitud.
- Cabecera X-Request-Id.
- Logging seguro de errores 5xx.
- Protección de información técnica sensible.
- Cache-Control: no-store en respuestas de error.

### Contrato de respuesta

Cada respuesta de error contiene:

- success: false.
- statusCode: código HTTP.
- code: código interno normalizado.
- message: mensaje público seguro.
- requestId: identificador de solicitud.
- timestamp: fecha y hora ISO 8601.

### Clasificación Prisma

| Código | HTTP |
| --- | --- |
| P2002 | 409 |
| P2003 | 409 |
| P2034 | 409 |
| P2025 | 404 |
| P1001 | 503 |
| P1002 | 503 |
| P1017 | 503 |
| P2024 | 503 |
| P2010 | 500 |
| Errores desconocidos | 500 |

## Frontend

- Cliente HTTP centralizado mediante fetch.
- Configuración API centralizada.
- Timeout predeterminado de 10000 ms.
- Cancelación de solicitudes.
- Validación de endpoints y respuestas JSON.
- Normalización de errores mediante ApiError.
- Error Boundary integrado con React Router.
- ErrorFeedback reutilizable mediante MUI Alert.
- ErrorSnackbar reutilizable mediante MUI Snackbar.
- Mensajes seguros en español.
- Recuperación mediante recarga y regreso al inicio.
- Sin reintentos automáticos.

## Resultados de pruebas

| Suite | Antes | Actual |
| --- | ---: | ---: |
| Configuración | 70 | 70 |
| Frontend | 79 | 151 |
| Backend | 101 | 148 |
| Integración HTTP | 14 | 57 |
| PostgreSQL aislado | 6 | 8 |
| Playwright | 10 | 11 |
| Total | 280 | 445 |

Resultado: 445/445 comprobaciones técnicas aprobadas.

Incremento: 165 comprobaciones automatizadas.

## Cobertura

| Métrica | Frontend | Backend | HTTP |
| --- | ---: | ---: | ---: |
| Sentencias | 46.61% | 79.85% | 73.88% |
| Ramas | 56.13% | 94.59% | 74.77% |
| Funciones | 33.19% | 85.71% | 78.57% |
| Líneas | 48.09% | 79.54% | 74.24% |

Los doce umbrales globales fueron superados.

Cobertura unitaria del directorio de errores backend:
100% en las cuatro métricas.

## Seguridad y calidad

- TypeScript aprobado.
- ESLint aprobado.
- Oxlint sin errores ni advertencias.
- Prettier aprobado.
- Seis auditorías npm sin vulnerabilidades reportadas.
- Tres lockfiles intactos.
- Ninguna dependencia adicional.
- Compilación backend correcta.
- Controladores de pruebas excluidos de producción.
- Laboratorio PostgreSQL aislado y eliminado tras las pruebas.

## Incidencias resueltas

1. Contexto de React Router durante pruebas unitarias.
2. Cobertura insuficiente de ramas HTTP.
3. Dependencia del nombre del chunk de configuración Vite.

Todas fueron resueltas sin reducir umbrales de calidad.

## Verificación

Ejecutar desde la raíz:

    npm run verify

Docker debe estar disponible para las pruebas PostgreSQL.

## Limitaciones

- Autenticación pendiente de Sprint 2.
- Modelos Prisma de negocio todavía no implementados.
- P2002 probado con excepciones simuladas.
- P2010 comprobado con consultas PostgreSQL reales.
- El Error Boundary no captura todos los errores asíncronos.
- Los módulos deben validar sus respuestas y gestionar errores.
- Notificaciones disponibles para futuros módulos de negocio.
- Riesgos residuales de imágenes Docker pendientes.
- Contenedores de desarrollo todavía sin actualizar con HU-010.
- Las auditorías npm no constituyen una auditoría integral.
- Los controles técnicos no equivalen al catálogo completo
  de pruebas funcionales.

## Evidencias

Respaldo local:

    enjuego-hu010-final-20261207-165309

Contiene registros de regresión, compilación, cobertura,
Playwright y auditorías npm.

## Estado de entrega

- Implementación: aprobada localmente.
- Documentación: elaborada.
- Commit y publicación: pendientes.
- GitHub Actions: pendiente.
- Pull Request hacia develop: pendiente.
- Actualización de Google Sheets: pendiente.
- Cierre Sprint 1: pendiente.
