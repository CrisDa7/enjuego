# EnJuego - Arquitectura del sistema

## 1. Información general

- Producto: EnJuego.
- Propietario: CK Systems.
- Versión: 1.0.0.
- Estado: Borrador para validación.
- Modelo: SaaS multiempresa.
- Enfoque: Multideportivo.
- Arquitectura: Monolito modular.

## 2. Objetivos arquitectónicos

- Garantizar separación de responsabilidades.
- Facilitar mantenimiento y evolución.
- Garantizar aislamiento entre organizaciones.
- Permitir incorporación de nuevos deportes.
- Permitir incorporación de nuevos roles.
- Centralizar las reglas de negocio.
- Facilitar pruebas automatizadas.
- Reducir complejidad operativa inicial.
- Facilitar despliegues reproducibles.
- Proteger información privada.
- Permitir crecimiento progresivo.

## 3. Estilo arquitectónico

EnJuego utilizará un monolito modular.

El backend será una aplicación desplegable con módulos
funcionales claramente delimitados.

Los módulos tendrán responsabilidades identificables
y dependencias controladas.

No se implementarán microservicios inicialmente.

La separación futura de módulos deberá justificarse
mediante necesidades técnicas y operativas reales.

## 4. Stack tecnológico

| Componente | Tecnología |
| --- | --- |
| Frontend | React |
| Lenguaje frontend | TypeScript |
| Compilación | Vite |
| Componentes administrativos | Minimal UI Kit y MUI |
| Navegación | React Router |
| Estado remoto | TanStack Query |
| Backend | NestJS |
| Lenguaje backend | TypeScript |
| API | REST |
| Documentación API | OpenAPI y Swagger |
| Base de datos | PostgreSQL |
| ORM | Prisma |
| Autenticación | JWT y sesiones revocables |
| Autorización | RBAC y alcances |
| Archivos Excel | ExcelJS |
| Pruebas frontend | Vitest y Testing Library |
| Pruebas backend | Jest y Supertest |
| Pruebas E2E | Playwright |
| Contenedores | Docker |
| Entorno local | Docker Compose |
| Versionamiento | Git y GitHub |
| Integración continua | GitHub Actions |

Las versiones deberán seleccionarse mediante
verificación de compatibilidad y mantenimiento.

## 5. Diagrama de contexto

    Visitantes       SUPER_ADMIN       ADMIN
         |                |              |
         +----------------+--------------+
                          |
                React + TypeScript
                          |
                    HTTPS / REST
                          |
                 NestJS + TypeScript
                          |
          +---------------+---------------+
          |               |               |
      PostgreSQL       Archivos         Correo
        Prisma      Almacenamiento   Notificaciones

## 6. Arquitectura frontend

El frontend tendrá dos áreas principales:

- Portal público.
- Panel administrativo privado.

Ambas áreas compartirán infraestructura técnica,
pero tendrán layouts e identidades visuales diferenciadas.

### 6.1 Portal público

- Identidad visual negra y verde lima.
- Diseño moderno, deportivo y responsive.
- Navegación sin autenticación.
- Directorio de campeonatos.
- Páginas públicas de organizaciones.
- Páginas públicas de competiciones.
- Calendarios y resultados.
- Clasificaciones y estadísticas.
- Equipos y plantillas autorizadas.
- Grupos y cruces.
- Disciplina pública autorizada.

La página principal mostrará información seleccionada
sin saturar visualmente al visitante.

### 6.2 Panel administrativo

Se utilizará Minimal UI Kit como base visual.

Se reutilizarán sus componentes, tablas, formularios,
diálogos, navegación, iconografía y sistema de diseño.

No se mezclarán plantillas administrativas anteriores.

La navegación se adaptará a los permisos efectivos.

### 6.3 Estructura propuesta

    frontend/
      public/
        assets/
      src/
        auth/
        components/
        config/
        hooks/
        layouts/
          dashboard/
          public/
        lib/
        pages/
        routes/
        sections/
        services/
        theme/
        types/
        utils/
        tests/
        app.tsx
      package.json
      vite.config.ts

La estructura definitiva respetará las convenciones
de Minimal UI Kit.

## 7. Gestión de estado frontend

- TanStack Query gestionará el estado remoto.
- React gestionará el estado local.
- La autenticación dispondrá de un contexto controlado.
- Las consultas tendrán claves identificables.
- Las mutaciones invalidarán consultas afectadas.
- Los errores se gestionarán consistentemente.
- El cambio de organización limpiará datos privados previos.
- No se duplicará innecesariamente el estado remoto.
- Las reglas deportivas se verificarán desde el backend.
- Los datos de negocio no estarán hardcodeados.

## 8. Arquitectura backend

NestJS organizará las funcionalidades mediante módulos.

Cada módulo podrá contener:

- Controllers.
- Services.
- DTOs.
- Policies.
- Repositories cuando aporten valor.
- Servicios de dominio.
- Pruebas automatizadas.

Los controllers gestionarán contratos HTTP.

Los services coordinarán operaciones de negocio.

Las políticas y guards verificarán autorización.

La persistencia utilizará Prisma y PostgreSQL.

Las operaciones deportivas complejas podrán utilizar
servicios independientes del transporte HTTP.

## 9. Estructura propuesta del backend

    backend/
      prisma/
        schema.prisma
        migrations/
        seed.ts
      src/
        common/
          decorators/
          filters/
          guards/
          interceptors/
          pipes/
          exceptions/
        config/
        database/
        modules/
        app.module.ts
        main.ts
      test/
      package.json
      tsconfig.json

La estructura podrá ajustarse a las versiones
seleccionadas de NestJS y Prisma.

## 10. Módulos funcionales

### Seguridad

- auth
- users
- roles
- permissions
- sessions

### Organizaciones

- organizations
- memberships

### Gestión comercial

- plans
- licenses
- payments
- commercial-reports

### Gestión deportiva

- sports
- championships
- categories
- regulations
- teams
- athletes
- registrations
- imports

### Organización de competiciones

- venues
- officials
- competition-formats
- stages
- groups
- draws
- fixtures
- matches

### Resultados y estadísticas

- results
- match-events
- standings
- statistics

### Disciplina

- sanctions
- appeals

### Servicios transversales

- audit
- files
- notifications
- reports
- health

### Exposición pública

- public-api

Los nombres representan límites conceptuales.

Los módulos pequeños podrán agruparse cuando
pertenezcan al mismo contexto funcional.

## 11. Dependencias entre módulos

- Los módulos expondrán interfaces controladas.
- Se evitarán dependencias circulares.
- Los módulos no accederán arbitrariamente a datos ajenos.
- Las reglas comerciales se centralizarán.
- La autorización se centralizará mediante políticas.
- Las estadísticas consumirán resultados oficiales.
- La disciplina consumirá eventos autorizados.
- Los cruces consumirán clasificaciones oficiales.
- El portal público utilizará consultas autorizadas.
- La auditoría será transversal.
- Las dependencias externas utilizarán adaptadores.

## 12. Arquitectura multiempresa

Inicialmente se utilizará una base de datos compartida
con aislamiento lógico por organización.

Cada recurso privado tendrá una relación verificable
con su organización.

Los usuarios tendrán asignaciones de roles y alcances.

El contexto organizacional se obtendrá desde
la identidad y sus asignaciones autorizadas.

No se confiará únicamente en organizationId
recibido desde el cliente.

Las consultas y escrituras verificarán
la pertenencia organizacional del recurso.

Los índices y restricciones considerarán
el contexto multiempresa cuando corresponda.

Las pruebas comprobarán aislamiento en:

- Lecturas.
- Escrituras.
- Archivos.
- Importaciones.
- Exportaciones.
- Tareas asíncronas.

Se evaluará PostgreSQL Row Level Security
como protección adicional durante el diseño físico.

## 13. Arquitectura de autenticación

Se utilizarán credenciales personales.

La autenticación contemplará:

- Inicio de sesión.
- Activación mediante invitación.
- Recuperación de contraseña.
- Contraseñas protegidas mediante hash seguro.
- Tokens de acceso de duración limitada.
- Sesiones renovables y revocables.
- Rotación segura de tokens de renovación.
- Revocación por cierre de sesión.
- Revocación por bloqueo de cuenta.
- Protección contra intentos abusivos.
- Autenticación multifactor para SUPER_ADMIN.

Los tokens de renovación no se almacenarán
en texto plano en la base de datos.

Se priorizarán cookies HttpOnly, Secure y SameSite.

Se implementará protección CSRF según la estrategia
definitiva de cookies y despliegue.

No se almacenarán credenciales persistentes
de autenticación en localStorage.

## 14. Arquitectura de autorización

Se utilizará RBAC complementado con alcances.

Roles iniciales:

- SUPER_ADMIN.
- ADMIN.

Los permisos utilizarán códigos estables.

Las asignaciones tendrán alcance global
u organizacional en la primera versión.

Los alcances deportivos especializados se incorporarán
progresivamente para roles futuros.

La autorización verificará:

- Identidad.
- Estado de cuenta.
- Sesión.
- Permiso.
- Alcance.
- Organización.
- Licencia aplicable.
- Capacidades contratadas.
- Estado deportivo.
- Reglas de negocio.

Los guards no sustituirán las verificaciones
de pertenencia realizadas en los servicios.

## 15. Arquitectura comercial

Las condiciones comerciales serán persistentes.

Se contemplarán:

- Planes y versiones.
- Licencias.
- Capacidades contratadas.
- Asignaciones de licencias a competiciones.
- Pagos y abonos.
- Descuentos.
- Renovaciones.
- Prórrogas.
- Periodos de gracia.
- Historial comercial.

La vigencia efectiva se calculará desde el backend.

Las tareas programadas generarán notificaciones,
pero no serán el único control de vigencia.

Los precios no estarán hardcodeados.

Los cambios de planes no modificarán automáticamente
las condiciones de contratos anteriores.

El consumo de cupos deberá protegerse
contra operaciones concurrentes.

## 16. Motor multideportivo

Se utilizará un núcleo común y estrategias
especializadas por disciplina.

El núcleo común gestionará:

- Competiciones.
- Categorías.
- Participantes.
- Inscripciones.
- Fases.
- Encuentros.
- Programación.
- Resultados.
- Historial.

Las estrategias especializadas gestionarán:

- Validación de marcadores.
- Eventos deportivos.
- Sistemas de puntuación.
- Criterios de clasificación.
- Desempates.
- Estadísticas individuales.
- Reglas disciplinarias.
- Resolución de enfrentamientos.

Las configuraciones del organizador deberán
validarse contra capacidades soportadas.

No se permitirá ejecutar código arbitrario
introducido por los organizadores.

Contratos conceptuales:

- SportStrategy.
- ScoreValidator.
- EventValidator.
- StandingsCalculator.
- TieBreakerStrategy.
- DisciplinePolicy.
- MatchResolutionStrategy.

Cada nueva disciplina incluirá pruebas específicas.

## 17. Motor de competición

El motor de competición será independiente
de la programación de horarios.

Responsabilidades:

- Validar formatos.
- Distribuir equipos.
- Generar sorteos.
- Generar enfrentamientos.
- Gestionar descansos.
- Gestionar pases directos.
- Generar fases.
- Resolver plazas de clasificación.
- Generar cruces.
- Avanzar participantes.

La generación permitirá revisión antes
de confirmar cambios oficiales.

Los algoritmos serán verificables mediante pruebas.

Los sorteos confirmados conservarán
sus resultados y trazabilidad.

## 18. Programación deportiva

La programación gestionará:

- Fecha.
- Hora.
- Duración.
- Escenario deportivo.
- Árbitros.
- Vocales.
- Disponibilidad.
- Conflictos.
- Reprogramaciones.
- Observaciones públicas.
- Observaciones internas.

Las restricciones se verificarán dentro
de operaciones protegidas contra concurrencia.

La generación de enfrentamientos no implicará
asignación automática de horarios.

## 19. Resultados y estadísticas

Los resultados oficiales y sus eventos serán
fuentes principales de información deportiva.

Los resultados provisionales no alterarán
las estadísticas oficiales.

La confirmación actualizará o solicitará
la actualización consistente de:

- Clasificaciones.
- Estadísticas de equipos.
- Estadísticas individuales.
- Acumulaciones disciplinarias.
- Sanciones derivadas.
- Clasificaciones hacia fases posteriores.

Las operaciones serán idempotentes cuando exista
riesgo de procesamiento repetido.

Las estadísticas podrán reconstruirse
desde los registros deportivos autorizados.

Las correcciones conservarán versiones
y evaluarán sus efectos posteriores.

## 20. Arquitectura de API

Se utilizará una API REST versionada.

Prefijo inicial:

    /api/v1

Rutas conceptuales:

    /api/v1/auth
    /api/v1/organizations
    /api/v1/users
    /api/v1/roles
    /api/v1/plans
    /api/v1/licenses
    /api/v1/sports
    /api/v1/championships
    /api/v1/teams
    /api/v1/athletes
    /api/v1/venues
    /api/v1/matches
    /api/v1/results
    /api/v1/public

Las rutas definitivas se documentarán con OpenAPI.

Los recursos privados utilizarán DTOs validados.

Las respuestas públicas utilizarán contratos
específicos sin campos privados.

Los listados permitirán paginación, búsqueda,
filtros y ordenamiento cuando corresponda.

## 21. Gestión de errores

El backend dispondrá de manejo global de excepciones.

Las respuestas identificarán:

- Código de error.
- Mensaje comprensible.
- Errores de validación.
- Identificador de seguimiento.

Códigos HTTP propuestos:

- 400: Solicitud inválida.
- 401: Autenticación requerida o inválida.
- 403: Operación no autorizada.
- 404: Recurso no disponible.
- 409: Conflicto de estado o integridad.
- 422: Incumplimiento de condiciones de negocio.
- 429: Límite de solicitudes excedido.
- 500: Error interno.

La selección entre 403 y 404 evitará revelar
recursos privados de otras organizaciones.

Los errores no expondrán trazas internas,
credenciales ni información sensible.

## 22. Persistencia

PostgreSQL será la fuente principal
de información persistente.

Prisma gestionará el acceso ordinario
y las migraciones.

Se utilizarán:

- Claves primarias.
- Claves foráneas.
- Restricciones únicas.
- Restricciones de integridad.
- Índices.
- Transacciones.
- Tipos decimales para importes monetarios.
- Fechas y horas consistentes.
- Migraciones versionadas.

Las restricciones no representables en Prisma
podrán incorporarse mediante migraciones SQL.

No se utilizará sincronización destructiva
del esquema en producción.

Los datos iniciales serán reproducibles.

Los datos demostrativos permanecerán
separados de los datos reales.

## 23. Archivos y documentos

Los archivos binarios se almacenarán
fuera de las tablas ordinarias de negocio.

La base de datos conservará metadatos,
referencias y condiciones de acceso.

Tipos contemplados:

- Logos.
- Escudos.
- Fotografías.
- Reglamentos PDF.
- Actas.
- Comprobantes.
- Archivos Excel.
- Reportes.

Se distinguirán archivos públicos y privados.

Los archivos privados requerirán autorización.

Se validarán tamaño, formato y contenido.

El almacenamiento local podrá utilizarse
durante desarrollo.

En producción se evaluará almacenamiento
de objetos compatible con S3.

## 24. Importaciones Excel

ExcelJS será la tecnología inicial propuesta.

El proceso contemplará:

1. Generación de plantilla.
2. Recepción del archivo.
3. Validación estructural.
4. Validación de datos.
5. Validación de reglas deportivas.
6. Detección de duplicados.
7. Vista previa.
8. Confirmación.
9. Revalidación.
10. Persistencia transaccional.
11. Registro de auditoría.

Las importaciones grandes podrán procesarse
mediante trabajos asíncronos controlados.

Se establecerán límites de tamaño y registros.

## 25. Notificaciones y tareas programadas

Las tareas programadas podrán gestionar:

- Recordatorios comerciales.
- Vencimientos.
- Periodos de gracia.
- Notificaciones pendientes.
- Procesamiento de archivos.
- Reintentos autorizados.
- Limpieza según políticas de conservación.

Los trabajos serán idempotentes y conservarán
el contexto organizacional.

Se evaluará una cola persistente cuando
las necesidades operativas lo justifiquen.

Redis y BullMQ serán opciones futuras,
no dependencias obligatorias iniciales.

## 26. Portal público y rendimiento

Las consultas públicas utilizarán
respuestas específicas de lectura.

Se aplicarán:

- Paginación.
- Índices adecuados.
- Optimización de imágenes.
- Carga diferida.
- Caché cuando corresponda.
- Invalidación de datos publicados.
- Control de solicitudes.
- Metadatos de páginas.

Se evaluará prerenderizado o renderizado
en servidor según las necesidades de SEO.

La caché pública nunca contendrá
información privada.

## 27. Entornos

Se contemplarán:

- Desarrollo local.
- Pruebas automatizadas.
- Staging.
- Producción.

Cada entorno tendrá configuración independiente.

No se compartirán credenciales de producción
con desarrollo ni pruebas.

Los datos reales no se copiarán a entornos
de prueba sin un procedimiento autorizado.

## 28. Infraestructura inicial

Docker Compose permitirá reproducir
el entorno local de desarrollo.

Servicios iniciales propuestos:

- PostgreSQL.
- Backend NestJS.
- Frontend React cuando corresponda.

El frontend podrá ejecutarse fuera de Docker
durante desarrollo para facilitar recarga rápida.

En producción se evaluará:

- Servidor o plataforma administrada.
- Proxy inverso.
- HTTPS.
- Base de datos protegida.
- Almacenamiento de archivos.
- Respaldos externos.
- Monitoreo.
- Servicio de correo.

La base de datos no deberá exponerse
directamente a Internet.

## 29. Variables de entorno

La configuración incluirá:

- Puerto de aplicación.
- Entorno de ejecución.
- URL de base de datos.
- Configuración de autenticación.
- Orígenes permitidos.
- URL pública.
- Configuración de almacenamiento.
- Configuración de correo.
- Configuración de registros.

Se utilizarán archivos .env.example sin secretos.

Las variables se validarán al iniciar.

Los secretos de producción se gestionarán
fuera del repositorio.

## 30. Observabilidad

El sistema dispondrá de:

- Registros estructurados.
- Identificadores de seguimiento.
- Métricas operativas.
- Verificaciones de salud.
- Monitoreo de errores.
- Alertas de disponibilidad.
- Seguimiento de tareas asíncronas.
- Auditoría de operaciones sensibles.

Los registros operativos y la auditoría
tendrán responsabilidades diferentes.

## 31. Estrategia de pruebas

Frontend:

- Vitest.
- Testing Library.

Backend:

- Jest.
- Supertest.
- PostgreSQL de prueba.

Pruebas integrales:

- Playwright.

Se priorizarán pruebas de:

- Autorización.
- Aislamiento multiempresa.
- Vigencia comercial.
- Consumo de capacidades.
- Importaciones.
- Generación de calendarios.
- Conflictos de programación.
- Resultados.
- Estadísticas.
- Sanciones.
- Privacidad del portal público.

## 32. Integración continua

GitHub Actions verificará:

- Instalación reproducible de dependencias.
- Lint.
- Comprobación de tipos.
- Pruebas automatizadas.
- Compilación.
- Migraciones cuando corresponda.
- Revisión de vulnerabilidades.

Los cambios no deberán integrarse en ramas
protegidas si fallan controles obligatorios.

## 33. Decisiones arquitectónicas

### ADR-001: Monolito modular

Estado: Aceptada.

Motivo: Reducir complejidad inicial y mantener
separación de responsabilidades.

### ADR-002: NestJS y TypeScript

Estado: Aceptada.

Motivo: Arquitectura modular y lenguaje compartido
con el frontend.

### ADR-003: PostgreSQL y Prisma

Estado: Propuesta.

Motivo: Integridad relacional y migraciones versionadas.

### ADR-004: Multiempresa con base compartida

Estado: Propuesta.

Motivo: Simplificar infraestructura inicial
manteniendo aislamiento lógico verificable.

### ADR-005: Minimal UI Kit

Estado: Aceptada.

Motivo: Consistencia visual y reutilización
de componentes administrativos.

### ADR-006: Motor multideportivo

Estado: Aceptada conceptualmente.

Motivo: Incorporar disciplinas sin reconstruir
el núcleo común.

### ADR-007: API REST versionada

Estado: Propuesta.

Motivo: Contratos explícitos y compatibilidad futura.

### ADR-008: RBAC y alcances

Estado: Aceptada conceptualmente.

Motivo: Facilitar incorporación de roles especializados.

### ADR-009: Almacenamiento externo de archivos

Estado: Propuesta.

Motivo: Facilitar gestión y protección de archivos.

### ADR-010: Despliegue incremental

Estado: Propuesta.

Motivo: Reducir riesgos y costos operativos iniciales.

## 34. Decisiones pendientes

- Versiones exactas de dependencias.
- Compatibilidad y licencia de Minimal UI Kit.
- Proveedor de infraestructura.
- Proveedor de almacenamiento.
- Proveedor de correo.
- Dominio definitivo.
- Estrategia definitiva de sesiones.
- Configuración de autenticación multifactor.
- Implementación de aislamiento adicional mediante RLS.
- Necesidad de procesamiento asíncrono.
- Estrategia SEO definitiva.
- Costos operativos.
- Diseño físico de base de datos.
- Disciplinas de la primera versión comercial.

## 35. Consideraciones finales

La arquitectura evolucionará según necesidades
verificables del producto.

Se evitará incorporar infraestructura innecesaria.

Las decisiones técnicas deberán documentarse.

La seguridad, privacidad e integridad
serán responsabilidades transversales.

Este documento representa un diseño inicial.
No constituye evidencia de implementación.
