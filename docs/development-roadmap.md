# EnJuego - Hoja de ruta de desarrollo

## 1. Información general

- Producto: EnJuego.
- Propietario: CK Systems.
- Versión: 1.0.0.
- Estado: Planificación inicial.
- Modelo comercial: SaaS multiempresa.
- Enfoque deportivo: Multideportivo.
- Metodología: Desarrollo incremental e iterativo.

## 2. Objetivo

Establecer una secuencia de desarrollo que permita
construir EnJuego de manera organizada, verificable,
segura y comercialmente sostenible.

Cada incremento deberá aportar funcionalidades
integradas y verificables.

## 3. Principios de desarrollo

- Desarrollo incremental.
- Priorización basada en valor y riesgo.
- Separación de responsabilidades.
- Pruebas automatizadas continuas.
- Seguridad desde el diseño.
- Aislamiento multiempresa.
- Reutilización de componentes.
- Documentación actualizada.
- Integridad de datos.
- Extensibilidad multideportiva.
- Prevención de regresiones.
- Configuración dinámica desde el backend.
- Evitar complejidad innecesaria.
- Entregables verificables.

## 4. Estrategia de versionamiento

Se utilizará Git y GitHub.

Ramas principales:

- main: versiones estables.
- develop: integración de funcionalidades.

Ramas temporales:

- feature: nuevas funcionalidades.
- fix: correcciones ordinarias.
- hotfix: correcciones urgentes de producción.
- release: preparación de versiones cuando corresponda.

Ejemplos:

    feature/frontend-foundation
    feature/backend-foundation
    feature/database-foundation
    feature/hu-011-super-admin
    feature/hu-012-authentication
    fix/championship-validation

Las ramas de trabajo partirán de develop actualizado.

Los cambios deberán revisarse antes de integrarse.

No se desarrollarán funcionalidades directamente
sobre main.

## 5. Convenciones de commits

Se utilizará Conventional Commits.

Tipos principales:

- feat: funcionalidad nueva.
- fix: corrección.
- docs: documentación.
- test: pruebas.
- refactor: reorganización interna.
- chore: mantenimiento.
- build: compilación y dependencias.
- ci: integración continua.
- perf: rendimiento.
- style: formato sin cambios funcionales.

Los commits deberán ser pequeños,
comprensibles y relacionados con su propósito.

## 6. Flujo de desarrollo

1. Seleccionar historia de usuario.
2. Revisar requisitos relacionados.
3. Refinar alcance y criterios de aceptación.
4. Identificar dependencias y riesgos.
5. Diseñar cambios técnicos.
6. Crear rama de trabajo.
7. Implementar funcionalidad.
8. Implementar pruebas automatizadas.
9. Ejecutar verificaciones.
10. Revisar seguridad e integridad.
11. Actualizar documentación.
12. Registrar evidencias.
13. Crear commit.
14. Revisar cambios.
15. Integrar en develop.

## 7. Definition of Ready

Una historia podrá comenzar cuando:

- Tenga objetivo comprensible.
- Tenga alcance definido.
- Tenga criterios de aceptación específicos.
- Tenga requisitos relacionados identificados.
- Tenga dependencias identificadas.
- Tenga riesgos relevantes evaluados.
- Tenga reglas de negocio suficientes.
- Tenga una estrategia de verificación.
- Pueda implementarse como incremento controlado.

## 8. Definition of Done

Una historia podrá considerarse terminada cuando:

- Cumpla los criterios de aceptación.
- Cumpla las reglas de negocio aplicables.
- Respete el aislamiento multiempresa.
- Respete los permisos efectivos.
- Tenga pruebas automatizadas pertinentes.
- Apruebe lint.
- Apruebe comprobación de tipos.
- Apruebe compilación.
- Apruebe pruebas obligatorias.
- No introduzca regresiones bloqueantes.
- No tenga defectos críticos conocidos.
- Tenga documentación actualizada.
- Tenga evidencias de verificación.
- Haya sido revisada.
- Haya sido integrada en develop.

## 9. Plan de sprints

### SPRINT-00: Documentación inicial

Objetivo:

Definir los fundamentos del producto.

Entregables:

- Visión y alcance.
- Requisitos funcionales.
- Requisitos no funcionales.
- Reglas comerciales.
- Reglas deportivas.
- Roles y permisos.
- Product Backlog.
- Criterios de aceptación.
- Arquitectura del sistema.
- Modelo conceptual de datos.
- Estrategia de pruebas.
- Hoja de ruta.

Criterio de cierre:

Documentación revisada y versionada.

### SPRINT-01: Fundamentos técnicos

Objetivo:

Preparar una base de desarrollo reproducible.

Historias relacionadas:

- HU-001 a HU-010.

Entregables:

- Integración de Minimal UI Kit.
- Verificación de licencia de la plantilla.
- Eliminación controlada de módulos demostrativos.
- Identidad visual administrativa.
- Layout público independiente.
- Configuración de React y TypeScript.
- Configuración de Vite.
- Configuración de NestJS.
- Configuración de PostgreSQL.
- Configuración de Prisma.
- Configuración de Docker Compose.
- Variables de entorno.
- Manejo global de errores.
- Configuración de lint y formato.
- Configuración inicial de pruebas.
- Integración continua.

Criterio de cierre:

Frontend y backend compilables,
base de datos disponible y entorno reproducible.

### SPRINT-02: Autenticación y autorización

Objetivo:

Establecer acceso seguro a la plataforma.

Historias relacionadas:

- HU-011 a HU-025.

Entregables:

- Usuario SUPER_ADMIN inicial.
- Inicio de sesión.
- Cierre de sesión.
- Gestión de sesiones.
- Recuperación de contraseña.
- Invitaciones.
- Perfil de usuario.
- Roles.
- Permisos.
- Asignaciones de roles.
- Protección de rutas.
- Revocación de acceso.
- Estados de usuario.
- Pruebas de autorización.

Criterio de cierre:

Acceso autenticado y autorización verificable.

La autenticación multifactor de SUPER_ADMIN
deberá resolverse antes del lanzamiento comercial.

### SPRINT-03: Organizaciones y gestión comercial

Objetivo:

Permitir a CK Systems incorporar clientes
y administrar sus condiciones comerciales.

Historias relacionadas:

- HU-026 a HU-060.

Entregables:

- Registro de organizaciones.
- Administración de organizaciones.
- Administradores organizacionales.
- Transferencia de administración.
- Planes comerciales.
- Versiones de planes.
- Capacidades contratadas.
- Licencias mensuales.
- Licencias por campeonato.
- Licencias anuales.
- Licencias personalizadas.
- Pagos y abonos.
- Descuentos.
- Periodos de gracia.
- Prórrogas.
- Renovaciones.
- Restricciones por vencimiento.
- Consulta de licencia.
- Entornos demostrativos.

Criterio de cierre:

Dos organizaciones independientes pueden
operar con licencias y permisos diferentes.

### SPRINT-04: Gestión de campeonatos

Objetivo:

Permitir a los organizadores configurar competiciones.

Historias relacionadas:

- HU-061 a HU-088.

Entregables:

- Catálogo de disciplinas.
- Capacidades deportivas.
- Estrategias por disciplina.
- Registro de campeonatos.
- Ediciones y temporadas.
- Categorías.
- Periodos de inscripción.
- Estados deportivos.
- Activación comercial.
- Publicación.
- Reglamentos configurables.
- Sistemas de puntuación.
- Criterios de desempate.
- Restricciones de inscripción.
- Reglas disciplinarias.
- Reglamentos PDF.
- Versiones de reglamentos.

Criterio de cierre:

Un administrador puede configurar
un campeonato con reglas compatibles.

### SPRINT-05: Equipos y deportistas

Objetivo:

Digitalizar el registro de participantes.

Historias relacionadas:

- HU-089 a HU-115.

Entregables:

- Catálogo de equipos.
- Escudos y uniformes.
- Representantes.
- Inscripción de equipos.
- Registro de deportistas.
- Plantillas.
- Inscripción de deportistas.
- Validación de elegibilidad.
- Campos dinámicos.
- Plantillas Excel.
- Importación masiva.
- Validación de archivos.
- Vista previa.
- Reporte de errores.
- Confirmación transaccional.
- Historial de importaciones.

Criterio de cierre:

Un administrador puede registrar equipos
e importar plantillas sin duplicados indebidos
ni persistencia parcial ante errores.

### SPRINT-06: Motor de competición

Objetivo:

Organizar los recursos y formatos deportivos.

Historias relacionadas:

- HU-116 a HU-140.

Entregables:

- Registro de escenarios deportivos.
- Disponibilidad de canchas.
- Registro de árbitros y vocales.
- Disponibilidad de oficiales.
- Formatos de competición.
- Fases.
- Todos contra todos.
- Ida y vuelta.
- Eliminación directa.
- Grupos.
- Sorteos.
- Clasificación por fases.
- Cruces.
- Pases directos.
- Avance de participantes.

Criterio de cierre:

Los formatos soportados generan
enfrentamientos consistentes y verificables.

### SPRINT-07: Gestión de partidos

Objetivo:

Administrar la ejecución de los campeonatos.

Historias relacionadas:

- HU-141 a HU-165.

Entregables:

- Generación de calendarios.
- Jornadas.
- Programación de partidos.
- Asignación de escenarios.
- Asignación de oficiales.
- Validación de conflictos.
- Reprogramaciones.
- Suspensiones.
- Aplazamientos.
- Cancelaciones.
- Observaciones públicas.
- Observaciones internas.
- Historial de programación.
- Resultados provisionales.
- Alineaciones.
- Eventos deportivos.
- Periodos y sets.
- Actas.
- Confirmación de resultados.
- Correcciones.
- Publicación de resultados.

Criterio de cierre:

Los partidos pueden gestionarse desde
su programación hasta su resultado oficial.

### SPRINT-08: Estadísticas y disciplina

Objetivo:

Automatizar cálculos deportivos y sanciones.

Historias relacionadas:

- HU-166 a HU-184.

Entregables:

- Tablas de posiciones.
- Estadísticas de equipos.
- Estadísticas individuales.
- Goleadores cuando corresponda.
- Métricas específicas por disciplina.
- Criterios de desempate.
- Recálculo de estadísticas.
- Incidentes disciplinarios.
- Acumulaciones.
- Sanciones automáticas.
- Sanciones manuales.
- Cumplimiento de sanciones.
- Validación de elegibilidad.
- Deducciones de puntos.
- Historial disciplinario.

Las apelaciones y funcionalidades adicionales
se priorizarán según el alcance comercial.

Criterio de cierre:

Los resultados oficiales generan estadísticas
y efectos disciplinarios consistentes.

### SPRINT-09: Portal público

Objetivo:

Ofrecer información deportiva accesible
sin necesidad de autenticación.

Historias relacionadas:

- HU-185 a HU-204.

Entregables:

- Página de inicio.
- Identidad negra y verde lima.
- Campeonatos destacados.
- Directorio de campeonatos.
- Búsqueda y filtros.
- Páginas de organizaciones.
- Páginas de campeonatos.
- Selección de categorías.
- Calendarios.
- Resultados.
- Detalles de partidos.
- Tablas de posiciones.
- Grupos y cruces.
- Estadísticas individuales.
- Equipos.
- Plantillas autorizadas.
- Disciplina pública.
- Reglamentos publicados.
- Enlaces compartibles.
- Diseño responsive.

El diseño visual podrá comenzar
durante los primeros sprints.

Criterio de cierre:

Los visitantes pueden consultar información
publicada sin acceder a información privada.

### SPRINT-10: Preparación comercial

Objetivo:

Preparar una versión demostrable y operable.

Historias relacionadas:

- HU-205 a HU-230.

Entregables:

- Reportes.
- Exportaciones.
- Indicadores comerciales.
- Alertas de vencimiento.
- Notificaciones.
- Auditoría.
- Protección de documentos.
- Políticas de privacidad.
- Respaldos.
- Restauración verificada.
- Monitoreo.
- Pruebas de seguridad.
- Pruebas de rendimiento.
- Pruebas E2E.
- Entorno de staging.
- Configuración de producción.
- Manual de administración.
- Manual de usuario.
- Campeonato demostrativo.
- Procedimiento de soporte.

Los controles transversales de seguridad,
auditoría y privacidad deberán implementarse
desde los primeros sprints aplicables.

Criterio de cierre:

La versión cumple los criterios de lanzamiento
y dispone de evidencias verificables.

## 10. Alcance comercial inicial

La primera versión deberá permitir:

- Registrar organizaciones.
- Invitar administradores.
- Gestionar licencias.
- Configurar campeonatos.
- Configurar reglas deportivas soportadas.
- Registrar equipos.
- Importar deportistas mediante Excel.
- Generar enfrentamientos.
- Programar partidos.
- Registrar resultados.
- Calcular estadísticas.
- Gestionar disciplina.
- Publicar información deportiva.
- Consultar historial.
- Controlar vencimientos comerciales.

Las historias MUST del backlog no representan
automáticamente el alcance completo de la primera versión.

El alcance deberá refinarse antes de cada sprint.

## 11. Estrategia multideportiva

Se implementará un núcleo deportivo reutilizable.

Las disciplinas deberán incorporarse mediante
estrategias especializadas y verificables.

Disciplinas contempladas:

- Fútbol.
- Índor.
- Futsal.
- Baloncesto.
- Voleibol.
- Ecuavóley.
- Otras disciplinas futuras.

No se anunciará compatibilidad comercial
con una disciplina sin verificar sus reglas,
resultados, estadísticas y formatos.

El orden de implementación se definirá
según demanda y complejidad.

## 12. Estrategia de demostración comercial

Se preparará una organización ficticia.

El entorno demostrativo deberá contener:

- Identidad de organización.
- Administrador de demostración.
- Licencia de demostración.
- Campeonato configurado.
- Equipos ficticios.
- Deportistas ficticios.
- Grupos y fases.
- Calendarios.
- Resultados.
- Estadísticas.
- Sanciones.
- Portal público.

La demostración deberá permitir explicar
el flujo completo de gestión deportiva.

Los datos ficticios deberán identificarse
como demostrativos.

## 13. Estrategia de despliegue

Etapas:

1. Desarrollo local.
2. Integración automatizada.
3. Entorno de staging.
4. Pruebas de aceptación.
5. Preparación de producción.
6. Despliegue controlado.
7. Verificación posterior.
8. Monitoreo.
9. Mantenimiento.

La infraestructura se seleccionará
según costos, seguridad y necesidades reales.

No se utilizarán datos reales de clientes
antes de establecer controles adecuados.

## 14. Gestión de versiones

Se utilizará versionamiento semántico.

Versiones propuestas:

- 0.1.0: fundamentos técnicos.
- 0.2.0: autenticación y autorización.
- 0.3.0: organizaciones y gestión comercial.
- 0.4.0: campeonatos y reglamentos.
- 0.5.0: participantes e importaciones.
- 0.6.0: motor de competición.
- 0.7.0: gestión de partidos.
- 0.8.0: estadísticas y disciplina.
- 0.9.0: portal público integrado.
- 1.0.0: primera versión comercial aprobada.

Estas versiones son hitos orientativos.

La publicación de versiones dependerá
del estado real de los entregables.

## 15. Gestión de riesgos

| ID | Riesgo | Mitigación |
| --- | --- | --- |
| RSK-001 | Acceso entre organizaciones | Autorización y pruebas de aislamiento |
| RSK-002 | Reglas deportivas demasiado variables | Estrategias y configuraciones validadas |
| RSK-003 | Duplicados en importaciones | Validación e idempotencia |
| RSK-004 | Pérdida de datos | Respaldos y restauración verificada |
| RSK-005 | Errores en estadísticas | Pruebas y recálculo desde resultados |
| RSK-006 | Conflictos de programación | Restricciones y transacciones |
| RSK-007 | Licencias inconsistentes | Control comercial centralizado |
| RSK-008 | Exposición de datos personales | Contratos públicos y controles de acceso |
| RSK-009 | Crecimiento excesivo del alcance | Refinamiento y priorización |
| RSK-010 | Dependencias incompatibles | Versiones verificadas y lockfiles |
| RSK-011 | Costos operativos elevados | Infraestructura incremental |
| RSK-012 | Baja adopción comercial | Demostraciones y validación con clientes |
| RSK-013 | Vulnerabilidades | Revisiones y pruebas de seguridad |
| RSK-014 | Dependencia de una sola persona | Documentación y procesos reproducibles |
| RSK-015 | Incumplimiento de licencias de terceros | Revisión de condiciones de uso |

## 16. Indicadores de seguimiento

Se registrarán:

- Historias refinadas.
- Historias implementadas.
- Historias aceptadas.
- Historias bloqueadas.
- Defectos abiertos.
- Defectos críticos.
- Resultados de pruebas.
- Cobertura de módulos críticos.
- Estado de compilación.
- Estado de integración continua.
- Riesgos pendientes.
- Documentación actualizada.

El progreso se calculará mediante
entregables realmente aceptados.

No se considerará una funcionalidad terminada
solo porque su interfaz esté disponible.

## 17. Funcionalidades futuras

Se contemplarán:

- Acceso de delegados.
- Acceso de árbitros.
- Acceso de vocales.
- Inscripciones en línea.
- Pagos electrónicos.
- Programación avanzada.
- Sorteos mediante bombos.
- Aplicación móvil.
- Resultados en tiempo real.
- Dominios personalizados.
- Estadísticas avanzadas.
- Integraciones externas.
- Funcionalidades para patrocinadores.

Las historias HU-231 a HU-240
forman parte del alcance futuro inicial.

Su incorporación dependerá de necesidades
comerciales y validación técnica.

## 18. Criterios de lanzamiento comercial

Antes del lanzamiento se deberá verificar:

- Flujos principales completos.
- Aislamiento multiempresa.
- Autenticación segura.
- Autorización efectiva.
- Protección de datos personales.
- Gestión comercial consistente.
- Integridad deportiva.
- Pruebas automatizadas aprobadas.
- Ausencia de defectos críticos conocidos.
- Respaldos y restauración verificados.
- HTTPS.
- Monitoreo operativo.
- Documentación de usuario.
- Condiciones comerciales.
- Política de privacidad.
- Condiciones de soporte.
- Licencias de componentes externos.
- Costos operativos evaluados.

## 19. Decisiones pendientes

- Duración real de los sprints.
- Capacidad de desarrollo disponible.
- Estimación de historias.
- Alcance definitivo del MVP.
- Disciplinas iniciales.
- Precios comerciales definitivos.
- Límites de suscripciones.
- Condiciones de soporte.
- Proveedor de infraestructura.
- Dominio definitivo.
- Políticas de conservación de datos.
- Validación legal y comercial.

## 20. Consideraciones finales

La hoja de ruta representa una planificación inicial.

Los sprints son bloques de trabajo propuestos,
no compromisos de duración fija.

Las historias podrán dividirse o redistribuirse
según complejidad y dependencias.

La planificación deberá actualizarse
con evidencia obtenida durante el desarrollo.

EnJuego deberá evolucionar como un producto
comercial mantenible de CK Systems.

Este documento no representa funcionalidades
implementadas ni fechas de entrega garantizadas.
