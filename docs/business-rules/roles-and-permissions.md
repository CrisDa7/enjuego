# EnJuego - Roles, permisos y autorización

## 1. Información general

- Producto: EnJuego.
- Propietario: CK Systems.
- Versión: 1.0.0.
- Estado: Borrador para validación.
- Modelo: RBAC con restricciones de alcance y contexto.
- Arquitectura: Multiempresa.

## 2. Principios de autorización

- RN-AUT-001: Las operaciones privadas requerirán autenticación.
- RN-AUT-002: La autorización deberá verificarse desde el backend.
- RN-AUT-003: El sistema aplicará el principio de mínimo privilegio.
- RN-AUT-004: Los accesos no autorizados serán denegados por defecto.
- RN-AUT-005: La autenticación no implicará autorización sobre todos los recursos.
- RN-AUT-006: Ocultar elementos del frontend no sustituirá los controles del backend.
- RN-AUT-007: Los permisos deberán mantenerse separados de la lógica visual.
- RN-AUT-008: Las operaciones sensibles deberán quedar auditadas.
- RN-AUT-009: Las restricciones comerciales serán independientes de los roles.
- RN-AUT-010: Los estados deportivos deberán verificarse antes de autorizar modificaciones.

## 3. Roles iniciales

### SUPER_ADMIN

Representa al propietario y operador de la plataforma.

Responsabilidades:

- Administrar organizaciones.
- Registrar administradores.
- Administrar roles y permisos autorizados.
- Gestionar disciplinas deportivas.
- Administrar planes comerciales.
- Gestionar licencias y suscripciones.
- Registrar pagos y abonos.
- Autorizar descuentos.
- Autorizar prórrogas.
- Gestionar renovaciones.
- Gestionar suspensiones administrativas.
- Consultar indicadores globales.
- Consultar auditoría autorizada.
- Administrar configuración de plataforma.
- Gestionar soporte técnico.

### ADMIN

Representa al presidente u organizador autorizado.

Responsabilidades:

- Administrar información de su organización.
- Crear campeonatos autorizados.
- Administrar categorías.
- Configurar reglamentos deportivos.
- Registrar equipos.
- Registrar deportistas.
- Gestionar inscripciones.
- Importar archivos Excel.
- Administrar escenarios deportivos.
- Administrar árbitros y vocales.
- Configurar formatos de competición.
- Generar grupos y sorteos.
- Generar calendarios y cruces.
- Programar y reprogramar partidos.
- Registrar resultados y actas.
- Gestionar observaciones.
- Administrar sanciones.
- Consultar estadísticas.
- Generar reportes.
- Publicar información autorizada.
- Consultar su licencia comercial.
- Solicitar renovaciones y ampliaciones.

## 4. Roles futuros

La arquitectura deberá permitir incorporar:

- TEAM_DELEGATE: Delegado de equipo.
- REFEREE: Árbitro.
- MATCH_OFFICIAL: Vocal.
- SECRETARY: Secretario.
- DISCIPLINARY_OFFICER: Responsable disciplinario.
- SPORT_COORDINATOR: Coordinador deportivo.

Estos roles no estarán habilitados inicialmente.

Los deportistas, representantes y árbitros podrán existir
como entidades deportivas sin cuentas de autenticación.

## 5. Gestión de roles

- RN-RBAC-001: Los roles deberán tener identificadores únicos.
- RN-RBAC-002: Los permisos deberán tener códigos únicos.
- RN-RBAC-003: Los roles podrán asociarse con múltiples permisos.
- RN-RBAC-004: Los permisos podrán reutilizarse entre roles.
- RN-RBAC-005: Los roles iniciales serán SUPER_ADMIN y ADMIN.
- RN-RBAC-006: Los roles deberán permitir ampliaciones futuras.
- RN-RBAC-007: Los usuarios podrán tener asignaciones autorizadas de roles.
- RN-RBAC-008: Las asignaciones deberán identificar su alcance.
- RN-RBAC-009: Los usuarios no podrán elevar sus propios privilegios.
- RN-RBAC-010: ADMIN no podrá asignar privilegios globales.
- RN-RBAC-011: Los roles protegidos no podrán eliminarse arbitrariamente.
- RN-RBAC-012: Las modificaciones de permisos deberán quedar auditadas.
- RN-RBAC-013: Los permisos revocados deberán dejar de autorizar operaciones posteriores.
- RN-RBAC-014: Las asignaciones deberán respetar las capacidades comerciales.
- RN-RBAC-015: Los permisos futuros deberán mantenerse deshabilitados hasta su implementación.
- RN-RBAC-016: Las asignaciones duplicadas deberán evitarse.
- RN-RBAC-017: Los permisos deberán corresponder a operaciones implementadas.
- RN-RBAC-018: Los códigos de permisos serán contratos técnicos estables.

## 6. Alcances de autorización

### GLOBAL

Acceso a operaciones autorizadas de plataforma.

### ORGANIZATION

Acceso limitado a una organización autorizada.

### CHAMPIONSHIP

Acceso limitado a un campeonato autorizado.

### TEAM

Acceso limitado a un equipo autorizado.

### MATCH

Acceso limitado a un partido autorizado.

Los alcances CHAMPIONSHIP, TEAM y MATCH permitirán
incorporar roles especializados progresivamente.

- RN-SCP-001: SUPER_ADMIN tendrá alcance global para sus permisos.
- RN-SCP-002: ADMIN tendrá alcance organizacional.
- RN-SCP-003: Los alcances deberán verificarse desde el backend.
- RN-SCP-004: Un permiso no autorizará recursos fuera del alcance asignado.
- RN-SCP-005: Los recursos subordinados deberán pertenecer al alcance autorizado.
- RN-SCP-006: Las asignaciones deberán verificar la existencia del recurso.
- RN-SCP-007: Las asignaciones deberán verificar la organización correspondiente.
- RN-SCP-008: Los alcances futuros no deberán habilitar accesos implícitos.
- RN-SCP-009: Los accesos globales deberán limitarse a permisos explícitos.
- RN-SCP-010: El alcance de una asignación deberá conservarse en auditoría.

## 7. Aislamiento multiempresa

- RN-TEN-001: Cada organización tendrá una identidad única.
- RN-TEN-002: Los recursos privados deberán asociarse a una organización.
- RN-TEN-003: Las consultas privadas deberán respetar el contexto organizacional.
- RN-TEN-004: El contexto organizacional deberá derivarse de una asignación autorizada.
- RN-TEN-005: No se confiará únicamente en identificadores enviados por el frontend.
- RN-TEN-006: Las consultas por identificador deberán validar pertenencia organizacional.
- RN-TEN-007: Las escrituras deberán validar pertenencia organizacional.
- RN-TEN-008: Las exportaciones deberán respetar el aislamiento.
- RN-TEN-009: Las importaciones deberán respetar el aislamiento.
- RN-TEN-010: Los archivos privados deberán respetar el aislamiento.
- RN-TEN-011: Las estadísticas privadas deberán respetar el aislamiento.
- RN-TEN-012: Las claves de caché privadas deberán considerar la organización.
- RN-TEN-013: Las tareas asíncronas deberán conservar un contexto autorizado.
- RN-TEN-014: Las relaciones entre entidades deberán impedir asociaciones incompatibles.
- RN-TEN-015: Los intentos de acceso indebido deberán gestionarse de forma segura.
- RN-TEN-016: Los listados no deberán revelar registros de otras organizaciones.
- RN-TEN-017: Los cambios de organización deberán validar las asignaciones activas.
- RN-TEN-018: Las pruebas deberán incluir intentos de acceso cruzado.
- RN-TEN-019: La información pública será una excepción explícita y controlada.
- RN-TEN-020: Los recursos públicos no deberán exponer sus campos privados.

## 8. Estados de usuario

Estados propuestos:

- INVITED: Invitado pendiente de activación.
- ACTIVE: Cuenta activa.
- INACTIVE: Cuenta desactivada.
- BLOCKED: Cuenta bloqueada.

- RN-USR-001: Los usuarios deberán tener un estado identificable.
- RN-USR-002: Los usuarios invitados deberán activar su cuenta.
- RN-USR-003: Las cuentas bloqueadas no podrán acceder al sistema privado.
- RN-USR-004: Las cuentas desactivadas no podrán iniciar sesión.
- RN-USR-005: La desactivación deberá revocar sesiones autorizadas.
- RN-USR-006: La reactivación requerirá autorización.
- RN-USR-007: El vencimiento comercial no bloqueará automáticamente una cuenta.
- RN-USR-008: Las cuentas deberán ser personales e identificables.
- RN-USR-009: Las contraseñas no deberán almacenarse en texto plano.
- RN-USR-010: Las credenciales iniciales deberán gestionarse de forma segura.
- RN-USR-011: Los enlaces de activación deberán ser temporales y de un solo uso.
- RN-USR-012: Los administradores no podrán consultar contraseñas existentes.
- RN-USR-013: La recuperación de contraseña deberá verificar la identidad.
- RN-USR-014: Los cambios de estado deberán quedar auditados.

## 9. Transferencia de administración

- RN-TRA-001: SUPER_ADMIN podrá autorizar cambios de administrador.
- RN-TRA-002: La transferencia deberá identificar la organización.
- RN-TRA-003: La transferencia deberá verificar al nuevo representante.
- RN-TRA-004: Los accesos anteriores deberán revocarse cuando corresponda.
- RN-TRA-005: Las sesiones anteriores deberán invalidarse cuando corresponda.
- RN-TRA-006: La transferencia no eliminará información deportiva.
- RN-TRA-007: La transferencia no modificará automáticamente la licencia.
- RN-TRA-008: La auditoría histórica conservará al usuario responsable original.
- RN-TRA-009: La transferencia deberá evitar dejar una organización sin administrador autorizado.
- RN-TRA-010: La transferencia deberá ejecutarse de forma transaccional.

## 10. Autorización comercial

- RN-ACL-001: Los permisos deportivos requerirán autorización comercial cuando corresponda.
- RN-ACL-002: Una licencia activa no otorgará permisos de usuario.
- RN-ACL-003: Un permiso de usuario no sustituirá una licencia vigente.
- RN-ACL-004: La licencia aplicable deberá verificarse para cada competición.
- RN-ACL-005: Los límites contratados deberán validarse antes de confirmar operaciones.
- RN-ACL-006: El periodo de gracia permitirá únicamente operaciones autorizadas.
- RN-ACL-007: El vencimiento restringirá las escrituras deportivas correspondientes.
- RN-ACL-008: El acceso histórico respetará permisos y condiciones contractuales.
- RN-ACL-009: Las suspensiones administrativas prevalecerán sobre autorizaciones ordinarias.
- RN-ACL-010: La renovación no restablecerá permisos de seguridad revocados.
- RN-ACL-011: Las operaciones comerciales deberán conservar trazabilidad.
- RN-ACL-012: Las solicitudes de privacidad tendrán procedimientos independientes de la licencia.

## 11. Acceso público

- RN-VIS-001: Los visitantes no requerirán cuentas de usuario.
- RN-VIS-002: Los visitantes solo accederán a información publicada.
- RN-VIS-003: Las rutas públicas deberán utilizar respuestas con campos autorizados.
- RN-VIS-004: Los visitantes no podrán modificar información deportiva.
- RN-VIS-005: Los datos de identificación privados no serán públicos.
- RN-VIS-006: Las observaciones internas no serán públicas.
- RN-VIS-007: Los documentos privados requerirán autorización.
- RN-VIS-008: La información de menores estará restringida por defecto.
- RN-VIS-009: Las publicaciones retiradas no deberán permanecer accesibles por rutas ordinarias.
- RN-VIS-010: Las consultas públicas deberán aplicar controles contra abuso.

## 12. Soporte técnico

- RN-SOP-001: SUPER_ADMIN podrá consultar información necesaria para soporte autorizado.
- RN-SOP-002: Las consultas privadas de soporte deberán limitarse a la finalidad correspondiente.
- RN-SOP-003: Las modificaciones deportivas por soporte requerirán autorización explícita.
- RN-SOP-004: Las intervenciones deberán registrar motivo y responsable.
- RN-SOP-005: Las intervenciones no deberán ocultar la identidad del operador.
- RN-SOP-006: Las correcciones deberán respetar integridad y reglas deportivas.
- RN-SOP-007: No se utilizarán las contraseñas de clientes para prestar soporte.
- RN-SOP-008: La suplantación de sesiones no estará habilitada inicialmente.

## 13. Catálogo inicial de permisos

Los siguientes códigos representan permisos técnicos propuestos.

### Plataforma

| Permiso | Rol inicial |
| --- | --- |
| platform.dashboard.read | SUPER_ADMIN |
| platform.settings.manage | SUPER_ADMIN |
| organizations.read | SUPER_ADMIN |
| organizations.create | SUPER_ADMIN |
| organizations.update | SUPER_ADMIN |
| organizations.suspend | SUPER_ADMIN |
| organizations.archive | SUPER_ADMIN |
| users.read | SUPER_ADMIN |
| users.create | SUPER_ADMIN |
| users.update | SUPER_ADMIN |
| users.status.manage | SUPER_ADMIN |
| users.roles.assign | SUPER_ADMIN |
| roles.read | SUPER_ADMIN |
| roles.manage | SUPER_ADMIN |
| permissions.read | SUPER_ADMIN |
| sports.catalog.manage | SUPER_ADMIN |
| plans.read | SUPER_ADMIN |
| plans.manage | SUPER_ADMIN |
| licenses.read | SUPER_ADMIN |
| licenses.create | SUPER_ADMIN |
| licenses.renew | SUPER_ADMIN |
| licenses.extend | SUPER_ADMIN |
| licenses.suspend | SUPER_ADMIN |
| licenses.cancel | SUPER_ADMIN |
| licenses.capacity.manage | SUPER_ADMIN |
| payments.read | SUPER_ADMIN |
| payments.create | SUPER_ADMIN |
| payments.reverse | SUPER_ADMIN |
| discounts.manage | SUPER_ADMIN |
| demos.manage | SUPER_ADMIN |
| commercial.reports.read | SUPER_ADMIN |
| platform.audit.read | SUPER_ADMIN |
| support.cases.manage | SUPER_ADMIN |

### Organización

| Permiso | Rol inicial |
| --- | --- |
| organization.dashboard.read | ADMIN |
| organization.profile.read | ADMIN |
| organization.profile.update | ADMIN |
| organization.license.read | ADMIN |
| organization.license.request | ADMIN |
| organization.audit.read | ADMIN |
| championships.read | ADMIN |
| championships.create | ADMIN |
| championships.update | ADMIN |
| championships.activate | ADMIN |
| championships.publish | ADMIN |
| championships.suspend | ADMIN |
| championships.finish | ADMIN |
| championships.cancel | ADMIN |
| categories.manage | ADMIN |
| regulations.read | ADMIN |
| regulations.manage | ADMIN |
| regulations.version | ADMIN |
| teams.read | ADMIN |
| teams.manage | ADMIN |
| athletes.read | ADMIN |
| athletes.manage | ADMIN |
| registrations.read | ADMIN |
| registrations.manage | ADMIN |
| registrations.approve | ADMIN |
| registrations.exceptions.manage | ADMIN |
| imports.preview | ADMIN |
| imports.confirm | ADMIN |
| imports.history.read | ADMIN |
| exports.create | ADMIN |
| venues.read | ADMIN |
| venues.manage | ADMIN |
| officials.read | ADMIN |
| officials.manage | ADMIN |
| formats.manage | ADMIN |
| groups.manage | ADMIN |
| draws.generate | ADMIN |
| draws.confirm | ADMIN |
| fixtures.generate | ADMIN |
| fixtures.confirm | ADMIN |
| matches.read | ADMIN |
| matches.schedule | ADMIN |
| matches.reschedule | ADMIN |
| matches.status.manage | ADMIN |
| matches.observations.manage | ADMIN |
| results.read | ADMIN |
| results.draft | ADMIN |
| results.confirm | ADMIN |
| results.correct | ADMIN |
| results.publish | ADMIN |
| match.documents.manage | ADMIN |
| statistics.read | ADMIN |
| sanctions.read | ADMIN |
| sanctions.manage | ADMIN |
| appeals.manage | ADMIN |
| reports.read | ADMIN |
| reports.export | ADMIN |
| publications.manage | ADMIN |
| notifications.read | ADMIN |

Los permisos de perfil propio y gestión de sesión
serán capacidades comunes de usuarios autenticados.

La implementación podrá dividir permisos compuestos
cuando sea necesario para aplicar mínimo privilegio.

## 14. Modelo conceptual de datos

### User

Identidad de autenticación.

### Role

Rol registrado en el sistema.

### Permission

Operación técnica autorizable.

### RolePermission

Relación entre roles y permisos.

### RoleAssignment

Asignación de un rol a un usuario con alcance definido.

### Organization

Entidad contratante y contexto de aislamiento.

### AuditLog

Registro de operaciones relevantes.

Las asignaciones deberán disponer de integridad
referencial verificable.

El diseño físico definitivo deberá evitar referencias
polimórficas sin restricciones suficientes.

No se utilizará un único campo de rol en User como
único mecanismo de autorización.

## 15. Evaluación de autorización

Para cada operación privada se verificará:

1. Identidad autenticada.
2. Estado de cuenta.
3. Sesión válida.
4. Asignación activa de rol.
5. Permiso requerido.
6. Alcance autorizado.
7. Pertenencia organizacional del recurso.
8. Estado de la organización.
9. Licencia aplicable cuando corresponda.
10. Capacidades contratadas.
11. Estado del recurso deportivo.
12. Reglas de negocio aplicables.

Si una condición obligatoria falla, la operación
deberá rechazarse sin modificar información.

La validación deberá repetirse dentro de la operación
crítica cuando exista riesgo de concurrencia.

## 16. Escenarios de seguridad

### ES-001: Administrador autorizado

ADMIN consulta equipos de su organización.
La operación se permite si posee el permiso requerido.

### ES-002: Acceso cruzado

ADMIN intenta consultar un equipo privado de otra organización.
La operación se rechaza sin revelar información privada.

### ES-003: Escalada de privilegios

ADMIN intenta asignarse SUPER_ADMIN.
La operación se rechaza.

### ES-004: Manipulación de identificadores

ADMIN modifica un identificador de organización en una solicitud.
El backend verifica el alcance real y rechaza accesos indebidos.

### ES-005: Licencia vencida

ADMIN intenta confirmar un resultado sin autorización comercial.
La operación se rechaza.
La cuenta permanece activa si no existe otra restricción.

### ES-006: Periodo de gracia

ADMIN registra un resultado de una competición autorizada.
La operación se permite si cumple las reglas aplicables.

### ES-007: Cuenta bloqueada

Un usuario bloqueado intenta utilizar una sesión anterior.
La operación se rechaza.

### ES-008: Revocación de permisos

Se retira un permiso de un usuario autenticado.
Las operaciones posteriores dejan de estar autorizadas.

### ES-009: Cambio de presidente

Se transfiere la administración de una organización.
Se conservan datos deportivos e historial comercial.
Los accesos anteriores se revocan cuando corresponda.

### ES-010: Visitante público

Un visitante consulta un campeonato publicado.
La operación se permite sin autenticación.

### ES-011: Documento privado

Un visitante intenta descargar un acta privada.
La operación se rechaza.

### ES-012: Exportación cruzada

ADMIN intenta exportar deportistas de otra organización.
La operación se rechaza.

### ES-013: Delegado futuro

Un delegado intenta modificar otro equipo.
La operación deberá rechazarse por alcance insuficiente.

### ES-014: Intervención de soporte

SUPER_ADMIN solicita una corrección deportiva excepcional.
La intervención deberá autorizarse y quedar auditada.

### ES-015: Licencias independientes

Una organización tiene dos campeonatos con licencias diferentes.
El vencimiento de una licencia no bloquea la otra.

## 17. Decisiones pendientes

- Mecanismo definitivo de autenticación y sesiones.
- Duración de tokens y sesiones.
- Autenticación multifactor.
- Procedimiento de creación del primer SUPER_ADMIN.
- Diseño físico de asignaciones y alcances.
- Granularidad definitiva de permisos.
- Procedimiento de soporte excepcional.
- Política de administración múltiple por organización.
- Gestión futura de delegados y árbitros.
- Política de auditoría y conservación.

Este documento establece el modelo conceptual.
No implica que los controles estén implementados.
