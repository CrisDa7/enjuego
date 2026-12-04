# EnJuego - Criterios de aceptación

## 1. Información general

- Producto: EnJuego.
- Propietario: CK Systems.
- Versión: 1.0.0.
- Estado: Borrador para validación.
- Documento relacionado: product-backlog.md.

## 2. Objetivo

Establecer condiciones verificables para aceptar
las funcionalidades desarrolladas en EnJuego.

Cada historia deberá disponer de criterios específicos
antes de comenzar su implementación.

## 3. Formato de escenarios

Se utilizará preferentemente el formato Given-When-Then:

- Dado: contexto y precondiciones.
- Cuando: acción ejecutada.
- Entonces: resultado esperado.

Cada criterio deberá ser verificable, identificable
y relacionado con una historia de usuario.

## 4. Criterios generales de funcionalidad

- CA-FUN-001: La funcionalidad cumple el objetivo de la historia.
- CA-FUN-002: Los campos obligatorios se validan correctamente.
- CA-FUN-003: Los datos inválidos se rechazan.
- CA-FUN-004: Las operaciones válidas producen el resultado esperado.
- CA-FUN-005: Los registros persistentes se almacenan correctamente.
- CA-FUN-006: Los datos se conservan después de recargar la página.
- CA-FUN-007: Las consultas reflejan información actualizada.
- CA-FUN-008: Los errores no generan registros inconsistentes.
- CA-FUN-009: Las operaciones repetidas no producen duplicados indebidos.
- CA-FUN-010: Los estados de las entidades respetan las reglas de negocio.

## 5. Criterios de frontend

- CA-FRO-001: La administración utiliza Minimal UI Kit.
- CA-FRO-002: Las tablas utilizan componentes compatibles con la plantilla.
- CA-FRO-003: Los formularios mantienen consistencia visual.
- CA-FRO-004: Los diálogos mantienen consistencia visual.
- CA-FRO-005: Las interfaces se adaptan a dispositivos móviles.
- CA-FRO-006: Las interfaces muestran estados de carga.
- CA-FRO-007: Las interfaces muestran estados vacíos.
- CA-FRO-008: Las interfaces muestran errores comprensibles.
- CA-FRO-009: Las operaciones exitosas proporcionan retroalimentación.
- CA-FRO-010: Los formularios previenen envíos accidentales repetidos.
- CA-FRO-011: Los datos de negocio proceden del backend.
- CA-FRO-012: Los permisos visibles proceden de la autorización efectiva.
- CA-FRO-013: Los listados admiten paginación cuando corresponda.
- CA-FRO-014: Los filtros y búsquedas funcionan correctamente.
- CA-FRO-015: Las operaciones destructivas requieren confirmación.
- CA-FRO-016: Los componentes respetan criterios de accesibilidad.
- CA-FRO-017: El portal público mantiene su identidad visual.
- CA-FRO-018: No se utilizan datos ficticios como datos reales de producción.

## 6. Criterios de backend

- CA-BAC-001: Los endpoints respetan los contratos de API.
- CA-BAC-002: Las solicitudes se validan desde el servidor.
- CA-BAC-003: Las reglas de negocio se verifican desde el servidor.
- CA-BAC-004: Las respuestas utilizan códigos HTTP apropiados.
- CA-BAC-005: Los errores no exponen información interna sensible.
- CA-BAC-006: Las operaciones críticas utilizan transacciones.
- CA-BAC-007: Las operaciones concurrentes mantienen consistencia.
- CA-BAC-008: Las consultas respetan el alcance autorizado.
- CA-BAC-009: Los endpoints privados requieren autenticación.
- CA-BAC-010: Los endpoints privados verifican permisos.
- CA-BAC-011: Los endpoints se documentan cuando corresponda.
- CA-BAC-012: Las operaciones relevantes generan auditoría.

## 7. Criterios de base de datos

- CA-BDD-001: Las entidades tienen identificadores únicos.
- CA-BDD-002: Las relaciones mantienen integridad referencial.
- CA-BDD-003: Las restricciones previenen duplicados indebidos.
- CA-BDD-004: Los recursos privados identifican su organización.
- CA-BDD-005: Las relaciones impiden asociaciones entre organizaciones incompatibles.
- CA-BDD-006: Los cambios estructurales utilizan migraciones versionadas.
- CA-BDD-007: Las migraciones se verifican en un entorno de prueba.
- CA-BDD-008: Las operaciones fallidas no dejan cambios parciales.
- CA-BDD-009: Los registros históricos se conservan según las reglas aplicables.
- CA-BDD-010: Los datos sensibles reciben protección apropiada.

## 8. Criterios de seguridad

- CA-SEG-001: Un usuario no autenticado no accede a recursos privados.
- CA-SEG-002: Un usuario sin permisos no ejecuta operaciones restringidas.
- CA-SEG-003: ADMIN no accede a recursos privados de otra organización.
- CA-SEG-004: Manipular identificadores no permite eludir la autorización.
- CA-SEG-005: Las cuentas bloqueadas no utilizan sesiones anteriores.
- CA-SEG-006: Los permisos revocados dejan de autorizar operaciones.
- CA-SEG-007: Las contraseñas no se exponen en respuestas.
- CA-SEG-008: Los secretos no se almacenan en el repositorio.
- CA-SEG-009: Los archivos privados requieren autorización.
- CA-SEG-010: Las entradas maliciosas se rechazan o neutralizan.
- CA-SEG-011: Los registros de aplicación no exponen secretos.
- CA-SEG-012: Las operaciones sensibles conservan trazabilidad.
- CA-SEG-013: Los datos de menores respetan restricciones de privacidad.
- CA-SEG-014: La API pública no devuelve campos privados.

## 9. Criterios comerciales

- CA-COM-001: Las licencias se verifican desde el backend.
- CA-COM-002: Las fechas comerciales son independientes de las deportivas.
- CA-COM-003: Los límites contratados se validan antes de confirmar operaciones.
- CA-COM-004: Las licencias vencidas restringen las escrituras correspondientes.
- CA-COM-005: El vencimiento no elimina información histórica.
- CA-COM-006: El periodo de gracia aplica las condiciones configuradas.
- CA-COM-007: Las prórrogas conservan su historial.
- CA-COM-008: Los pagos y abonos conservan trazabilidad.
- CA-COM-009: Las renovaciones conservan la información deportiva.
- CA-COM-010: Los precios y capacidades proceden de configuraciones persistentes.
- CA-COM-011: Las licencias independientes se evalúan individualmente.
- CA-COM-012: Las restricciones comerciales no sustituyen la autorización.

## 10. Criterios deportivos

- CA-DEP-001: Las competiciones utilizan disciplinas habilitadas.
- CA-DEP-002: Los reglamentos respetan capacidades compatibles.
- CA-DEP-003: Las inscripciones respetan restricciones configuradas.
- CA-DEP-004: Los calendarios no generan enfrentamientos indebidos.
- CA-DEP-005: Los equipos no presentan conflictos de horario.
- CA-DEP-006: Las canchas no presentan ocupaciones incompatibles.
- CA-DEP-007: Los responsables no presentan asignaciones incompatibles.
- CA-DEP-008: Las reprogramaciones conservan historial.
- CA-DEP-009: Los resultados provisionales no alteran estadísticas oficiales.
- CA-DEP-010: Los resultados confirmados actualizan estadísticas correctamente.
- CA-DEP-011: Las correcciones recalculan información afectada.
- CA-DEP-012: Los criterios de desempate respetan el orden configurado.
- CA-DEP-013: Los cruces utilizan clasificaciones autorizadas.
- CA-DEP-014: Las sanciones automáticas no se duplican.
- CA-DEP-015: Las observaciones internas permanecen privadas.
- CA-DEP-016: Las importaciones inválidas no generan registros parciales.
- CA-DEP-017: Los eventos corresponden a participantes autorizados.
- CA-DEP-018: Las estadísticas respetan las particularidades de cada deporte.

## 11. Criterios del portal público

- CA-PUB-001: El portal funciona sin autenticación.
- CA-PUB-002: Los campeonatos no publicados permanecen privados.
- CA-PUB-003: El inicio muestra una selección limitada de campeonatos.
- CA-PUB-004: El directorio permite consultar competiciones publicadas.
- CA-PUB-005: Los filtros permiten localizar campeonatos.
- CA-PUB-006: Cada campeonato dispone de un enlace identificable.
- CA-PUB-007: Las secciones corresponden al deporte y formato.
- CA-PUB-008: Los resultados publicados corresponden a datos autorizados.
- CA-PUB-009: Las estadísticas coinciden con los registros oficiales publicados.
- CA-PUB-010: Los datos privados no aparecen en respuestas públicas.
- CA-PUB-011: El portal funciona en dispositivos móviles.
- CA-PUB-012: Los campeonatos demostrativos se identifican explícitamente.

## 12. Criterios de calidad técnica

- CA-CAL-001: El código supera las verificaciones de lint.
- CA-CAL-002: El código supera la comprobación de tipos.
- CA-CAL-003: El proyecto compila correctamente.
- CA-CAL-004: Las pruebas automatizadas correspondientes se ejecutan correctamente.
- CA-CAL-005: Las funcionalidades existentes no presentan regresiones conocidas.
- CA-CAL-006: Las dependencias se revisan antes de incorporarse.
- CA-CAL-007: Las vulnerabilidades relevantes se evalúan y documentan.
- CA-CAL-008: El código evita duplicación innecesaria.
- CA-CAL-009: Los cambios respetan la arquitectura acordada.
- CA-CAL-010: La documentación refleja los cambios implementados.
- CA-CAL-011: Los criterios aplicables tienen evidencia de verificación.
- CA-CAL-012: Los riesgos pendientes se documentan antes de integrar cambios.

## 13. Escenarios de referencia

### EA-001: Acceso autorizado

Dado un administrador activo con permisos suficientes.
Cuando consulta los equipos de su organización.
Entonces obtiene únicamente los registros autorizados.

### EA-002: Acceso cruzado

Dado un administrador de una organización.
Cuando solicita un recurso privado de otra organización.
Entonces el sistema rechaza la operación.

### EA-003: Licencia vencida

Dado un campeonato sin autorización comercial vigente.
Cuando el administrador intenta confirmar un resultado.
Entonces el sistema rechaza la modificación y conserva los datos.

### EA-004: Prórroga comercial

Dada una licencia vencida susceptible de ampliación.
Cuando SUPER_ADMIN autoriza una prórroga válida.
Entonces se actualiza la vigencia y se registra la auditoría.

### EA-005: Importación válida

Dado un archivo Excel con deportistas válidos.
Cuando ADMIN confirma la importación.
Entonces se registran las inscripciones de forma transaccional.

### EA-006: Importación inválida

Dado un archivo Excel con errores bloqueantes.
Cuando ADMIN intenta confirmar la importación.
Entonces no se crean inscripciones parciales.

### EA-007: Conflicto de cancha

Dada una cancha ocupada en un horario determinado.
Cuando ADMIN intenta programar otro partido incompatible.
Entonces el sistema rechaza la asignación ordinaria.

### EA-008: Resultado provisional

Dado un encuentro con marcador provisional.
Cuando se consulta la clasificación oficial.
Entonces el marcador provisional no altera las posiciones.

### EA-009: Resultado confirmado

Dado un encuentro con información deportiva válida.
Cuando ADMIN confirma su resultado.
Entonces se actualizan las estadísticas oficiales correspondientes.

### EA-010: Corrección de resultado

Dado un resultado oficial incorrecto.
Cuando ADMIN realiza una corrección autorizada.
Entonces se conserva el historial y se recalculan los datos afectados.

### EA-011: Campeonato privado

Dado un campeonato en estado borrador.
Cuando un visitante intenta consultarlo.
Entonces no obtiene información privada del campeonato.

### EA-012: Observación interna

Dado un partido con observaciones internas.
Cuando un visitante consulta su detalle público.
Entonces las observaciones internas no aparecen en la respuesta.

## 14. Plantilla para refinamiento de historias

Cada historia deberá documentar:

- Identificador HU.
- Épica.
- Título.
- Actor.
- Descripción.
- Objetivo.
- Prioridad.
- Alcance.
- Exclusiones.
- Precondiciones.
- Dependencias.
- Requisitos funcionales relacionados.
- Requisitos no funcionales relacionados.
- Reglas de negocio relacionadas.
- Permisos necesarios.
- Criterios de aceptación específicos.
- Casos de prueba.
- Evidencias.
- Rama de desarrollo.
- Estado.

## 15. Estrategia de aceptación

Los criterios generales se aplicarán según
la naturaleza de cada historia.

Los criterios específicos se definirán antes
de comenzar su implementación.

Una historia no se considerará terminada
únicamente porque su interfaz visual funcione.

Los criterios no aplicables deberán justificarse.

Los escenarios de referencia no representan
pruebas ejecutadas ni funcionalidades implementadas.
