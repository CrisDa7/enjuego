# EnJuego - Product Backlog

## 1. Información general

- Producto: EnJuego.
- Propietario: CK Systems.
- Versión: 1.0.0.
- Estado: Borrador para validación.
- Metodología: Desarrollo incremental.
- Arquitectura: Multiempresa y multideportiva.

## 2. Prioridades

- MUST: Obligatorio para el alcance correspondiente.
- SHOULD: Importante.
- COULD: Deseable para futuras versiones.

La prioridad no implica que todas las historias
deban implementarse en el mismo sprint.

## 3. Definición de historias de usuario

Cada historia deberá disponer de:

- Identificador único.
- Épica relacionada.
- Actor.
- Descripción.
- Objetivo.
- Prioridad.
- Criterios de aceptación.
- Dependencias.
- Requisitos relacionados.
- Casos de prueba.
- Estado de implementación.

## 4. EP-01 - Infraestructura

| ID | Historia | Prioridad |
| --- | --- | --- |
| HU-001 | Configurar estructura del proyecto | MUST |
| HU-002 | Integrar plantilla Minimal UI Kit | MUST |
| HU-003 | Configurar backend NestJS | MUST |
| HU-004 | Configurar PostgreSQL y Prisma | MUST |
| HU-005 | Configurar entorno Docker | MUST |
| HU-006 | Configurar variables de entorno | MUST |
| HU-007 | Configurar calidad de código | MUST |
| HU-008 | Configurar pruebas automatizadas | MUST |
| HU-009 | Configurar integración continua | MUST |
| HU-010 | Configurar manejo global de errores | MUST |

## 5. EP-02 - Autenticación y autorización

| ID | Historia | Prioridad |
| --- | --- | --- |
| HU-011 | Crear primer SUPER_ADMIN | MUST |
| HU-012 | Iniciar sesión | MUST |
| HU-013 | Cerrar sesión | MUST |
| HU-014 | Gestionar sesiones | MUST |
| HU-015 | Consultar perfil propio | MUST |
| HU-016 | Cambiar contraseña | MUST |
| HU-017 | Recuperar contraseña | MUST |
| HU-018 | Activar cuenta mediante invitación | MUST |
| HU-019 | Gestionar roles | MUST |
| HU-020 | Gestionar permisos | MUST |
| HU-021 | Asignar roles y alcances | MUST |
| HU-022 | Proteger rutas privadas | MUST |
| HU-023 | Revocar sesiones | MUST |
| HU-024 | Gestionar estado de usuarios | MUST |
| HU-025 | Incorporar autenticación multifactor | SHOULD |

## 6. EP-03 - Organizaciones

| ID | Historia | Prioridad |
| --- | --- | --- |
| HU-026 | Registrar organización | MUST |
| HU-027 | Consultar organizaciones | MUST |
| HU-028 | Editar organización | MUST |
| HU-029 | Registrar administrador de organización | MUST |
| HU-030 | Transferir administración | MUST |
| HU-031 | Suspender organización | MUST |
| HU-032 | Reactivar organización | MUST |
| HU-033 | Archivar organización | MUST |
| HU-034 | Gestionar perfil institucional | MUST |
| HU-035 | Garantizar aislamiento multiempresa | MUST |

## 7. EP-04 - Gestión comercial

| ID | Historia | Prioridad |
| --- | --- | --- |
| HU-036 | Crear planes comerciales | MUST |
| HU-037 | Editar y versionar planes | MUST |
| HU-038 | Configurar capacidades comerciales | MUST |
| HU-039 | Retirar planes comerciales | MUST |
| HU-040 | Contratar licencia por campeonato | MUST |
| HU-041 | Contratar suscripción mensual | MUST |
| HU-042 | Contratar suscripción anual | MUST |
| HU-043 | Configurar contratación personalizada | MUST |
| HU-044 | Registrar pagos | MUST |
| HU-045 | Registrar abonos | MUST |
| HU-046 | Registrar descuentos | MUST |
| HU-047 | Consultar saldo pendiente | MUST |
| HU-048 | Activar licencia | MUST |
| HU-049 | Configurar periodo de gracia | MUST |
| HU-050 | Conceder prórroga gratuita | MUST |
| HU-051 | Conceder prórroga pagada | MUST |
| HU-052 | Renovar licencia | MUST |
| HU-053 | Suspender licencia | MUST |
| HU-054 | Cancelar licencia | MUST |
| HU-055 | Controlar vencimientos | MUST |
| HU-056 | Controlar consumo de cupos | MUST |
| HU-057 | Ampliar capacidades contratadas | MUST |
| HU-058 | Consultar licencia propia | MUST |
| HU-059 | Solicitar renovación o ampliación | MUST |
| HU-060 | Gestionar licencias demostrativas | MUST |

## 8. EP-05 - Disciplinas deportivas

| ID | Historia | Prioridad |
| --- | --- | --- |
| HU-061 | Consultar catálogo de disciplinas | MUST |
| HU-062 | Administrar disciplinas compatibles | MUST |
| HU-063 | Configurar capacidades deportivas | MUST |
| HU-064 | Habilitar y deshabilitar disciplinas | MUST |
| HU-065 | Incorporar motor de reglas por deporte | MUST |

## 9. EP-06 - Campeonatos y categorías

| ID | Historia | Prioridad |
| --- | --- | --- |
| HU-066 | Crear campeonato | MUST |
| HU-067 | Consultar campeonatos | MUST |
| HU-068 | Editar campeonato | MUST |
| HU-069 | Configurar categorías | MUST |
| HU-070 | Configurar fechas deportivas | MUST |
| HU-071 | Gestionar imagen del campeonato | MUST |
| HU-072 | Activar campeonato | MUST |
| HU-073 | Publicar campeonato | MUST |
| HU-074 | Suspender campeonato | MUST |
| HU-075 | Reanudar campeonato | MUST |
| HU-076 | Finalizar campeonato | MUST |
| HU-077 | Cancelar campeonato | MUST |
| HU-078 | Consultar historial de ediciones | MUST |
| HU-079 | Crear nueva edición reutilizando datos | SHOULD |

## 10. EP-07 - Reglamentos

| ID | Historia | Prioridad |
| --- | --- | --- |
| HU-080 | Configurar sistema de puntuación | MUST |
| HU-081 | Configurar criterios de desempate | MUST |
| HU-082 | Configurar restricciones de inscripción | MUST |
| HU-083 | Configurar reglas disciplinarias | MUST |
| HU-084 | Configurar reglas por categoría | MUST |
| HU-085 | Adjuntar reglamento PDF | MUST |
| HU-086 | Validar reglamento | MUST |
| HU-087 | Versionar reglamento | MUST |
| HU-088 | Gestionar excepciones reglamentarias | MUST |

## 11. EP-08 - Equipos y deportistas

| ID | Historia | Prioridad |
| --- | --- | --- |
| HU-089 | Registrar equipo | MUST |
| HU-090 | Consultar equipos | MUST |
| HU-091 | Editar equipo | MUST |
| HU-092 | Gestionar escudo y uniforme | MUST |
| HU-093 | Registrar representante de equipo | MUST |
| HU-094 | Inscribir equipo en campeonato | MUST |
| HU-095 | Retirar equipo | MUST |
| HU-096 | Registrar deportista | MUST |
| HU-097 | Consultar deportistas | MUST |
| HU-098 | Editar deportista | MUST |
| HU-099 | Inscribir deportista en equipo | MUST |
| HU-100 | Validar elegibilidad deportiva | MUST |
| HU-101 | Aprobar inscripción | MUST |
| HU-102 | Rechazar inscripción | MUST |
| HU-103 | Retirar inscripción | MUST |
| HU-104 | Gestionar transferencia deportiva | SHOULD |
| HU-105 | Consultar plantilla de equipo | MUST |

## 12. EP-09 - Importación Excel

| ID | Historia | Prioridad |
| --- | --- | --- |
| HU-106 | Configurar campos de inscripción | MUST |
| HU-107 | Descargar plantilla Excel dinámica | MUST |
| HU-108 | Cargar archivo de deportistas | MUST |
| HU-109 | Validar estructura del archivo | MUST |
| HU-110 | Detectar registros duplicados | MUST |
| HU-111 | Validar restricciones deportivas | MUST |
| HU-112 | Consultar vista previa de importación | MUST |
| HU-113 | Descargar reporte de errores | MUST |
| HU-114 | Confirmar importación transaccional | MUST |
| HU-115 | Consultar historial de importaciones | MUST |

## 13. EP-10 - Escenarios y responsables

| ID | Historia | Prioridad |
| --- | --- | --- |
| HU-116 | Registrar escenario deportivo | MUST |
| HU-117 | Consultar escenarios deportivos | MUST |
| HU-118 | Editar escenario deportivo | MUST |
| HU-119 | Configurar disponibilidad de cancha | MUST |
| HU-120 | Registrar ubicación y características | MUST |
| HU-121 | Desactivar escenario deportivo | MUST |
| HU-122 | Registrar árbitro | MUST |
| HU-123 | Registrar vocal | MUST |
| HU-124 | Gestionar disponibilidad de responsables | MUST |
| HU-125 | Consultar asignaciones deportivas | MUST |

## 14. EP-11 - Formatos y cruces

| ID | Historia | Prioridad |
| --- | --- | --- |
| HU-126 | Configurar formato de competición | MUST |
| HU-127 | Configurar fases deportivas | MUST |
| HU-128 | Generar todos contra todos | MUST |
| HU-129 | Generar enfrentamientos de ida y vuelta | MUST |
| HU-130 | Generar eliminación directa | MUST |
| HU-131 | Configurar grupos | MUST |
| HU-132 | Distribuir equipos manualmente | MUST |
| HU-133 | Sortear equipos aleatoriamente | MUST |
| HU-134 | Confirmar sorteo | MUST |
| HU-135 | Configurar criterios de clasificación | MUST |
| HU-136 | Configurar mejores terceros | SHOULD |
| HU-137 | Configurar cruces personalizados | MUST |
| HU-138 | Generar cruces eliminatorios | MUST |
| HU-139 | Gestionar pases directos y descansos | MUST |
| HU-140 | Avanzar equipos entre fases | MUST |

## 15. EP-12 - Calendarios y partidos

| ID | Historia | Prioridad |
| --- | --- | --- |
| HU-141 | Generar calendario deportivo | MUST |
| HU-142 | Consultar calendario | MUST |
| HU-143 | Programar partido | MUST |
| HU-144 | Asignar escenario deportivo | MUST |
| HU-145 | Asignar árbitro y vocal | MUST |
| HU-146 | Validar conflictos de horarios | MUST |
| HU-147 | Reprogramar partido | MUST |
| HU-148 | Aplazar partido | MUST |
| HU-149 | Suspender partido | MUST |
| HU-150 | Cancelar partido | MUST |
| HU-151 | Registrar observación pública | MUST |
| HU-152 | Registrar observación interna | MUST |
| HU-153 | Consultar historial de programación | MUST |
| HU-154 | Publicar calendario deportivo | MUST |

## 16. EP-13 - Resultados y actas

| ID | Historia | Prioridad |
| --- | --- | --- |
| HU-155 | Registrar resultado provisional | MUST |
| HU-156 | Registrar alineaciones | MUST |
| HU-157 | Registrar eventos deportivos | MUST |
| HU-158 | Registrar resultados por periodos o sets | MUST |
| HU-159 | Adjuntar acta de partido | MUST |
| HU-160 | Registrar incomparecencia | MUST |
| HU-161 | Confirmar resultado oficial | MUST |
| HU-162 | Publicar resultado | MUST |
| HU-163 | Corregir resultado oficial | MUST |
| HU-164 | Anular resultado autorizado | MUST |
| HU-165 | Consultar historial de resultados | MUST |

## 17. EP-14 - Estadísticas

| ID | Historia | Prioridad |
| --- | --- | --- |
| HU-166 | Calcular tabla de posiciones | MUST |
| HU-167 | Aplicar criterios de desempate | MUST |
| HU-168 | Calcular estadísticas de equipos | MUST |
| HU-169 | Calcular estadísticas individuales | MUST |
| HU-170 | Consultar tabla de goleadores | MUST |
| HU-171 | Consultar estadísticas por disciplina | MUST |
| HU-172 | Recalcular estadísticas afectadas | MUST |
| HU-173 | Consultar estadísticas históricas | MUST |

## 18. EP-15 - Disciplina deportiva

| ID | Historia | Prioridad |
| --- | --- | --- |
| HU-174 | Registrar amonestaciones | MUST |
| HU-175 | Calcular acumulaciones disciplinarias | MUST |
| HU-176 | Generar sanciones automáticas | MUST |
| HU-177 | Registrar sanción extraordinaria | MUST |
| HU-178 | Gestionar cumplimiento de sanciones | MUST |
| HU-179 | Validar deportistas suspendidos | MUST |
| HU-180 | Registrar multas deportivas | SHOULD |
| HU-181 | Aplicar deducciones de puntos | MUST |
| HU-182 | Registrar apelaciones | SHOULD |
| HU-183 | Resolver apelaciones | SHOULD |
| HU-184 | Consultar historial disciplinario | MUST |

## 19. EP-16 - Portal público

| ID | Historia | Prioridad |
| --- | --- | --- |
| HU-185 | Implementar página pública de inicio | MUST |
| HU-186 | Consultar campeonatos destacados | MUST |
| HU-187 | Consultar directorio de campeonatos | MUST |
| HU-188 | Buscar y filtrar campeonatos | MUST |
| HU-189 | Consultar página de organización | MUST |
| HU-190 | Consultar resumen de campeonato | MUST |
| HU-191 | Seleccionar categoría deportiva | MUST |
| HU-192 | Consultar calendario público | MUST |
| HU-193 | Consultar resultados públicos | MUST |
| HU-194 | Consultar detalle de partido | MUST |
| HU-195 | Consultar tabla de posiciones | MUST |
| HU-196 | Consultar grupos y cruces | MUST |
| HU-197 | Consultar estadísticas individuales | MUST |
| HU-198 | Consultar equipos participantes | MUST |
| HU-199 | Consultar plantilla pública | MUST |
| HU-200 | Consultar disciplina pública autorizada | MUST |
| HU-201 | Consultar reglamento publicado | MUST |
| HU-202 | Compartir enlaces de campeonatos | MUST |
| HU-203 | Consultar últimas noticias | SHOULD |
| HU-204 | Consultar patrocinadores | SHOULD |

## 20. EP-17 - Reportes

| ID | Historia | Prioridad |
| --- | --- | --- |
| HU-205 | Exportar equipos | SHOULD |
| HU-206 | Exportar deportistas autorizados | MUST |
| HU-207 | Exportar calendario deportivo | SHOULD |
| HU-208 | Exportar tabla de posiciones | SHOULD |
| HU-209 | Generar reporte disciplinario | SHOULD |
| HU-210 | Generar reporte de resultados | SHOULD |
| HU-211 | Consultar indicadores comerciales | MUST |
| HU-212 | Exportar historial comercial | SHOULD |

## 21. EP-18 - Notificaciones

| ID | Historia | Prioridad |
| --- | --- | --- |
| HU-213 | Notificar próximos vencimientos | MUST |
| HU-214 | Notificar periodo de gracia | MUST |
| HU-215 | Notificar licencia vencida | MUST |
| HU-216 | Notificar renovación y prórroga | MUST |
| HU-217 | Notificar cambios de programación | SHOULD |
| HU-218 | Notificar sanciones deportivas | SHOULD |
| HU-219 | Consultar centro de notificaciones | SHOULD |

## 22. EP-19 - Auditoría y seguridad

| ID | Historia | Prioridad |
| --- | --- | --- |
| HU-220 | Registrar auditoría comercial | MUST |
| HU-221 | Registrar auditoría deportiva | MUST |
| HU-222 | Registrar cambios de permisos | MUST |
| HU-223 | Consultar auditoría autorizada | MUST |
| HU-224 | Proteger documentos privados | MUST |
| HU-225 | Proteger datos personales | MUST |
| HU-226 | Gestionar conservación de datos | MUST |
| HU-227 | Configurar respaldos | MUST |
| HU-228 | Verificar restauración de respaldos | MUST |
| HU-229 | Configurar monitoreo de errores | MUST |
| HU-230 | Ejecutar pruebas de seguridad | MUST |

## 23. EP-20 - Funcionalidades futuras

| ID | Historia | Prioridad |
| --- | --- | --- |
| HU-231 | Habilitar delegado de equipo | COULD |
| HU-232 | Habilitar cuentas de árbitros | COULD |
| HU-233 | Habilitar cuentas de vocales | COULD |
| HU-234 | Implementar inscripciones en línea | COULD |
| HU-235 | Implementar pagos en línea | COULD |
| HU-236 | Implementar programación automática avanzada | COULD |
| HU-237 | Implementar sorteos mediante bombos | COULD |
| HU-238 | Implementar aplicación móvil | COULD |
| HU-239 | Implementar resultados en tiempo real | COULD |
| HU-240 | Implementar dominios personalizados | COULD |

## 24. Estados de trabajo

- BACKLOG: Pendiente de planificación.
- READY: Preparada para desarrollo.
- IN_PROGRESS: En desarrollo.
- REVIEW: En revisión.
- TESTING: En pruebas.
- DONE: Cumple definición de terminado.
- BLOCKED: Bloqueada por una dependencia.

## 25. Estrategia de ramas

- main: Versiones estables.
- develop: Integración de desarrollo.
- feature/*: Funcionalidades independientes.
- fix/*: Correcciones.
- hotfix/*: Correcciones urgentes de producción.

Ejemplos:

- feature/hu-002-minimal-ui-setup
- feature/hu-003-backend-setup
- feature/hu-012-authentication
- feature/hu-026-organizations
- feature/hu-066-championships

## 26. Definición de preparado

Una historia podrá comenzar cuando:

- Su objetivo esté definido.
- Sus criterios de aceptación estén documentados.
- Sus dependencias estén identificadas.
- Sus reglas de negocio estén relacionadas.
- Su alcance sea suficientemente pequeño.
- Sus riesgos relevantes estén identificados.

## 27. Definición de terminado

Una historia estará terminada cuando:

- Cumpla sus criterios de aceptación.
- Respete las reglas de negocio.
- Respete los controles de autorización.
- Incluya pruebas correspondientes.
- No introduzca errores de compilación.
- Supere las verificaciones de calidad.
- No exponga información privada.
- Disponga de documentación actualizada.
- Haya sido revisada.
- Se encuentre integrada en develop.

## 28. Consideraciones de planificación

El backlog es un inventario inicial de trabajo.

Las historias podrán dividirse o refinarse antes
de incorporarse a un sprint.

Las estimaciones se realizarán después de definir
la arquitectura y los criterios de aceptación.

Las funcionalidades especializadas deberán
priorizarse según las disciplinas habilitadas.

Las historias futuras no forman parte obligatoria
de la primera versión comercial.

La trazabilidad con los requisitos funcionales,
no funcionales y reglas de negocio deberá completarse
durante el refinamiento de cada historia.
