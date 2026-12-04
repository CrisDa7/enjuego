# EnJuego - Requisitos funcionales

## Información del documento

- Producto: EnJuego.
- Propietario: CK Systems.
- Versión: 1.0.0.
- Estado: Borrador para validación.
- Documento relacionado: vision-and-scope.md.

## Prioridades

- MUST: Obligatorio para el alcance correspondiente.
- SHOULD: Importante, sujeto a planificación.
- COULD: Deseable para versiones posteriores.

Los requisitos MUST del núcleo común son obligatorios.
Los requisitos especializados se implementarán según
las disciplinas habilitadas en cada versión.

## 1. Autenticación (AUT)

- RF-AUT-001 [MUST]: Iniciar sesión mediante correo y contraseña.
- RF-AUT-002 [MUST]: Cerrar sesión de forma segura.
- RF-AUT-003 [MUST]: Recuperar la contraseña.
- RF-AUT-004 [MUST]: Activar cuentas mediante un mecanismo seguro.
- RF-AUT-005 [MUST]: Cambiar la contraseña.
- RF-AUT-006 [MUST]: Consultar y actualizar el perfil propio.
- RF-AUT-007 [MUST]: Revocar sesiones cuando se bloquee una cuenta.
- RF-AUT-008 [MUST]: Diferenciar el estado de la cuenta del estado de la licencia.
- RF-AUT-009 [SHOULD]: Consultar y cerrar sesiones activas.
- RF-AUT-010 [SHOULD]: Habilitar autenticación multifactor.

## 2. Usuarios, roles y permisos (USR)

- RF-USR-001 [MUST]: Registrar usuarios administrativos.
- RF-USR-002 [MUST]: Editar usuarios autorizados.
- RF-USR-003 [MUST]: Activar, desactivar y bloquear usuarios.
- RF-USR-004 [MUST]: Asignar roles y permisos.
- RF-USR-005 [MUST]: Implementar inicialmente SUPER_ADMIN y ADMIN.
- RF-USR-006 [MUST]: Permitir la incorporación futura de nuevos roles.
- RF-USR-007 [MUST]: Asociar usuarios con organizaciones.
- RF-USR-008 [MUST]: Restringir el acceso según organización y permisos.
- RF-USR-009 [MUST]: Transferir la administración de una organización.
- RF-USR-010 [MUST]: Consultar usuarios mediante búsqueda y filtros.
- RF-USR-011 [COULD]: Habilitar delegados con acceso limitado a sus equipos.
- RF-USR-012 [COULD]: Habilitar árbitros y vocales con permisos específicos.

## 3. Organizaciones (ORG)

- RF-ORG-001 [MUST]: Registrar organizaciones deportivas.
- RF-ORG-002 [MUST]: Editar información institucional.
- RF-ORG-003 [MUST]: Registrar representantes y datos de contacto.
- RF-ORG-004 [MUST]: Administrar logotipos e identidad institucional.
- RF-ORG-005 [MUST]: Activar, suspender y archivar organizaciones.
- RF-ORG-006 [MUST]: Asociar administradores autorizados.
- RF-ORG-007 [MUST]: Consultar campeonatos de una organización.
- RF-ORG-008 [MUST]: Consultar historial comercial y deportivo.
- RF-ORG-009 [MUST]: Generar una dirección pública identificable.
- RF-ORG-010 [MUST]: Garantizar aislamiento de información privada.
- RF-ORG-011 [MUST]: Buscar y filtrar organizaciones.

## 4. Gestión comercial (COM)

- RF-COM-001 [MUST]: Crear y editar planes comerciales.
- RF-COM-002 [MUST]: Configurar precios y capacidades.
- RF-COM-003 [MUST]: Registrar licencias por campeonato.
- RF-COM-004 [MUST]: Registrar suscripciones mensuales.
- RF-COM-005 [MUST]: Registrar suscripciones anuales.
- RF-COM-006 [MUST]: Registrar planes institucionales.
- RF-COM-007 [MUST]: Configurar fechas de inicio y vencimiento.
- RF-COM-008 [MUST]: Configurar periodos de gracia.
- RF-COM-009 [MUST]: Aplicar descuentos autorizados.
- RF-COM-010 [MUST]: Registrar pagos manuales y abonos.
- RF-COM-011 [MUST]: Registrar comprobantes de pago.
- RF-COM-012 [MUST]: Registrar renovaciones.
- RF-COM-013 [MUST]: Registrar prórrogas gratuitas o pagadas.
- RF-COM-014 [MUST]: Consultar el historial de transacciones.
- RF-COM-015 [MUST]: Controlar límites de campeonatos.
- RF-COM-016 [MUST]: Controlar límites de equipos y administradores.
- RF-COM-017 [MUST]: Determinar automáticamente la vigencia comercial.
- RF-COM-018 [MUST]: Restringir operaciones de escritura al vencer la licencia.
- RF-COM-019 [MUST]: Permitir acceso histórico según política contractual.
- RF-COM-020 [MUST]: Restablecer permisos comerciales mediante renovación.
- RF-COM-021 [MUST]: Consultar información de la licencia propia.
- RF-COM-022 [MUST]: Registrar condiciones comerciales personalizadas.
- RF-COM-023 [SHOULD]: Administrar periodos de demostración.
- RF-COM-024 [SHOULD]: Consultar indicadores comerciales.
- RF-COM-025 [COULD]: Integrar pasarelas de pago.

## 5. Disciplinas deportivas (DEP)

- RF-DEP-001 [MUST]: Administrar el catálogo de disciplinas.
- RF-DEP-002 [MUST]: Activar y desactivar disciplinas.
- RF-DEP-003 [MUST]: Asociar configuraciones compatibles por disciplina.
- RF-DEP-004 [MUST]: Definir tipos de resultados compatibles.
- RF-DEP-005 [MUST]: Definir eventos deportivos compatibles.
- RF-DEP-006 [MUST]: Definir estadísticas aplicables.
- RF-DEP-007 [MUST]: Incorporar disciplinas sin rediseñar el núcleo común.
- RF-DEP-008 [MUST]: Mostrar únicamente opciones compatibles con la disciplina.

## 6. Campeonatos y categorías (CAM)

- RF-CAM-001 [MUST]: Crear campeonatos.
- RF-CAM-002 [MUST]: Editar información general.
- RF-CAM-003 [MUST]: Asociar una disciplina deportiva.
- RF-CAM-004 [MUST]: Registrar temporadas o ediciones.
- RF-CAM-005 [MUST]: Administrar categorías.
- RF-CAM-006 [MUST]: Configurar fechas de inicio y finalización.
- RF-CAM-007 [MUST]: Registrar imágenes y descripción.
- RF-CAM-008 [MUST]: Configurar periodos de inscripción.
- RF-CAM-009 [MUST]: Administrar estados del campeonato.
- RF-CAM-010 [MUST]: Publicar y retirar publicaciones autorizadas.
- RF-CAM-011 [MUST]: Suspender y reanudar campeonatos.
- RF-CAM-012 [MUST]: Finalizar campeonatos.
- RF-CAM-013 [MUST]: Conservar el historial deportivo.
- RF-CAM-014 [SHOULD]: Reutilizar configuraciones de ediciones anteriores.
- RF-CAM-015 [MUST]: Consultar campeonatos mediante búsqueda y filtros.

## 7. Reglamentos deportivos (REG)

- RF-REG-001 [MUST]: Configurar reglamentos por competición.
- RF-REG-002 [MUST]: Configurar sistemas de puntuación compatibles.
- RF-REG-003 [MUST]: Ordenar criterios de desempate compatibles.
- RF-REG-004 [MUST]: Configurar límites de deportistas.
- RF-REG-005 [MUST]: Configurar restricciones de inscripción.
- RF-REG-006 [MUST]: Configurar criterios de edad cuando correspondan.
- RF-REG-007 [MUST]: Configurar reglas disciplinarias compatibles.
- RF-REG-008 [MUST]: Configurar resultados por incomparecencia.
- RF-REG-009 [MUST]: Adjuntar reglamentos oficiales en PDF.
- RF-REG-010 [MUST]: Versionar configuraciones de reglamentos.
- RF-REG-011 [MUST]: Restringir cambios que afecten competiciones iniciadas.
- RF-REG-012 [MUST]: Registrar modificaciones y sus justificaciones.
- RF-REG-013 [MUST]: Configurar campos de inscripción obligatorios.
- RF-REG-014 [SHOULD]: Reutilizar plantillas de reglamentos.
- RF-REG-015 [MUST]: Validar compatibilidad entre reglas y formatos.

## 8. Equipos (EQU)

- RF-EQU-001 [MUST]: Registrar equipos.
- RF-EQU-002 [MUST]: Editar información de equipos.
- RF-EQU-003 [MUST]: Registrar escudos y fotografías.
- RF-EQU-004 [MUST]: Registrar representantes y contactos.
- RF-EQU-005 [MUST]: Registrar colores de uniformes.
- RF-EQU-006 [MUST]: Inscribir equipos en campeonatos y categorías.
- RF-EQU-007 [MUST]: Administrar estados de participación.
- RF-EQU-008 [MUST]: Consultar plantillas deportivas.
- RF-EQU-009 [MUST]: Consultar historial de participación.
- RF-EQU-010 [MUST]: Reutilizar equipos en nuevas temporadas.
- RF-EQU-011 [MUST]: Buscar y filtrar equipos.

## 9. Deportistas (ATL)

- RF-ATL-001 [MUST]: Registrar deportistas individualmente.
- RF-ATL-002 [MUST]: Editar información autorizada.
- RF-ATL-003 [MUST]: Registrar datos según configuración de inscripción.
- RF-ATL-004 [MUST]: Asociar deportistas con inscripciones deportivas.
- RF-ATL-005 [MUST]: Registrar dorsales y posiciones cuando correspondan.
- RF-ATL-006 [MUST]: Detectar posibles registros duplicados.
- RF-ATL-007 [MUST]: Consultar historial de participación.
- RF-ATL-008 [MUST]: Consultar estadísticas individuales compatibles.
- RF-ATL-009 [MUST]: Buscar y filtrar deportistas.
- RF-ATL-010 [MUST]: Restringir la exposición pública de datos personales.
- RF-ATL-011 [MUST]: Aplicar protección especial a datos de menores.
- RF-ATL-012 [MUST]: Reutilizar deportistas mediante nuevas inscripciones.

## 10. Inscripciones (INS)

- RF-INS-001 [MUST]: Inscribir equipos en competiciones.
- RF-INS-002 [MUST]: Inscribir deportistas en plantillas.
- RF-INS-003 [MUST]: Validar requisitos del reglamento.
- RF-INS-004 [MUST]: Validar periodos de inscripción.
- RF-INS-005 [MUST]: Validar límites de participantes.
- RF-INS-006 [MUST]: Validar restricciones de participación simultánea.
- RF-INS-007 [MUST]: Aprobar o rechazar inscripciones.
- RF-INS-008 [MUST]: Registrar observaciones.
- RF-INS-009 [MUST]: Gestionar bajas y modificaciones autorizadas.
- RF-INS-010 [MUST]: Conservar historial de inscripciones.
- RF-INS-011 [SHOULD]: Registrar excepciones autorizadas y justificadas.

## 11. Importación y exportación Excel (IMP)

- RF-IMP-001 [MUST]: Generar plantillas Excel de inscripción.
- RF-IMP-002 [MUST]: Adaptar columnas a la configuración del campeonato.
- RF-IMP-003 [MUST]: Descargar plantillas con instrucciones.
- RF-IMP-004 [MUST]: Seleccionar equipo y competición antes de importar.
- RF-IMP-005 [MUST]: Cargar archivos Excel.
- RF-IMP-006 [MUST]: Validar estructura y tipos de datos.
- RF-IMP-007 [MUST]: Validar campos obligatorios.
- RF-IMP-008 [MUST]: Detectar duplicados y conflictos.
- RF-IMP-009 [MUST]: Mostrar una vista previa.
- RF-IMP-010 [MUST]: Identificar errores por fila y columna.
- RF-IMP-011 [MUST]: Descargar reportes de errores.
- RF-IMP-012 [MUST]: Confirmar importaciones válidas.
- RF-IMP-013 [MUST]: Evitar registros parciales ante fallos de importación.
- RF-IMP-014 [MUST]: Registrar historial de importaciones.
- RF-IMP-015 [MUST]: Exportar información autorizada.
- RF-IMP-016 [MUST]: Evitar duplicados al repetir una importación.

## 12. Escenarios deportivos (ESC)

- RF-ESC-001 [MUST]: Registrar canchas, coliseos y escenarios.
- RF-ESC-002 [MUST]: Editar información de escenarios.
- RF-ESC-003 [MUST]: Registrar dirección y ubicación.
- RF-ESC-004 [SHOULD]: Registrar coordenadas geográficas.
- RF-ESC-005 [MUST]: Asociar disciplinas compatibles.
- RF-ESC-006 [MUST]: Registrar horarios de disponibilidad.
- RF-ESC-007 [MUST]: Registrar observaciones y restricciones.
- RF-ESC-008 [MUST]: Activar y desactivar escenarios.
- RF-ESC-009 [MUST]: Consultar programación por escenario.
- RF-ESC-010 [MUST]: Detectar conflictos de ocupación.

## 13. Árbitros y vocales (ARB)

- RF-ARB-001 [MUST]: Registrar árbitros y vocales.
- RF-ARB-002 [MUST]: Editar información de contacto.
- RF-ARB-003 [MUST]: Asociar disciplinas compatibles.
- RF-ARB-004 [MUST]: Administrar disponibilidad.
- RF-ARB-005 [MUST]: Asignar responsables a partidos.
- RF-ARB-006 [MUST]: Detectar conflictos de horarios.
- RF-ARB-007 [MUST]: Consultar historial de asignaciones.
- RF-ARB-008 [MUST]: Activar y desactivar registros.

## 14. Formatos de competición (FMT)

- RF-FMT-001 [MUST]: Configurar todos contra todos.
- RF-FMT-002 [MUST]: Configurar encuentros de ida y vuelta.
- RF-FMT-003 [MUST]: Configurar eliminación directa.
- RF-FMT-004 [MUST]: Configurar fases de grupos.
- RF-FMT-005 [MUST]: Configurar grupos con eliminación directa.
- RF-FMT-006 [MUST]: Crear y administrar fases.
- RF-FMT-007 [MUST]: Configurar cantidad de grupos.
- RF-FMT-008 [MUST]: Distribuir equipos manualmente.
- RF-FMT-009 [MUST]: Realizar sorteos aleatorios.
- RF-FMT-010 [MUST]: Configurar cantidad de clasificados.
- RF-FMT-011 [MUST]: Configurar criterios de clasificación.
- RF-FMT-012 [MUST]: Configurar cruces eliminatorios.
- RF-FMT-013 [MUST]: Gestionar descansos y pases directos.
- RF-FMT-014 [MUST]: Generar enfrentamientos automáticamente.
- RF-FMT-015 [MUST]: Permitir ajustes autorizados antes de confirmar.
- RF-FMT-016 [MUST]: Validar consistencia del formato.
- RF-FMT-017 [MUST]: Determinar clasificados según resultados confirmados.
- RF-FMT-018 [MUST]: Generar fases posteriores según reglas configuradas.
- RF-FMT-019 [SHOULD]: Configurar encuentros por el tercer puesto.
- RF-FMT-020 [COULD]: Realizar sorteos mediante bombos y restricciones.

## 15. Partidos y programación (PAR)

- RF-PAR-001 [MUST]: Generar calendarios de enfrentamientos.
- RF-PAR-002 [MUST]: Administrar jornadas.
- RF-PAR-003 [MUST]: Registrar fecha y hora de partidos.
- RF-PAR-004 [MUST]: Registrar duración estimada.
- RF-PAR-005 [MUST]: Asignar escenarios deportivos.
- RF-PAR-006 [MUST]: Asignar árbitros y vocales.
- RF-PAR-007 [MUST]: Detectar conflictos de equipos.
- RF-PAR-008 [MUST]: Detectar conflictos de escenarios.
- RF-PAR-009 [MUST]: Detectar conflictos de responsables.
- RF-PAR-010 [MUST]: Reprogramar partidos.
- RF-PAR-011 [MUST]: Suspender, aplazar y cancelar partidos.
- RF-PAR-012 [MUST]: Registrar motivos de modificaciones.
- RF-PAR-013 [MUST]: Registrar observaciones públicas.
- RF-PAR-014 [MUST]: Registrar observaciones internas.
- RF-PAR-015 [MUST]: Administrar estados de partidos.
- RF-PAR-016 [MUST]: Publicar calendarios autorizados.
- RF-PAR-017 [MUST]: Consultar partidos mediante filtros.
- RF-PAR-018 [MUST]: Conservar historial de programación.
- RF-PAR-019 [SHOULD]: Visualizar programación en calendario.
- RF-PAR-020 [COULD]: Automatizar asignación avanzada de horarios.

## 16. Resultados y actas (RES)

- RF-RES-001 [MUST]: Registrar resultados según disciplina.
- RF-RES-002 [MUST]: Registrar eventos deportivos compatibles.
- RF-RES-003 [MUST]: Registrar alineaciones cuando correspondan.
- RF-RES-004 [SHOULD]: Registrar sustituciones cuando correspondan.
- RF-RES-005 [MUST]: Registrar resultados por periodos o sets cuando correspondan.
- RF-RES-006 [MUST]: Registrar amonestaciones y expulsiones compatibles.
- RF-RES-007 [MUST]: Registrar observaciones del encuentro.
- RF-RES-008 [MUST]: Adjuntar actas y documentos.
- RF-RES-009 [MUST]: Guardar resultados provisionales.
- RF-RES-010 [MUST]: Confirmar resultados oficiales.
- RF-RES-011 [MUST]: Publicar resultados confirmados.
- RF-RES-012 [MUST]: Registrar resultados por incomparecencia.
- RF-RES-013 [MUST]: Corregir resultados mediante operaciones autorizadas.
- RF-RES-014 [MUST]: Registrar justificaciones de correcciones.
- RF-RES-015 [MUST]: Recalcular estadísticas afectadas.
- RF-RES-016 [MUST]: Detectar fases posteriores afectadas por correcciones.
- RF-RES-017 [MUST]: Conservar historial de resultados.

## 17. Estadísticas (EST)

- RF-EST-001 [MUST]: Calcular tablas de posiciones.
- RF-EST-002 [MUST]: Calcular partidos jugados.
- RF-EST-003 [MUST]: Calcular victorias, empates y derrotas aplicables.
- RF-EST-004 [MUST]: Calcular puntuación según reglamento.
- RF-EST-005 [MUST]: Aplicar criterios de desempate.
- RF-EST-006 [MUST]: Calcular anotaciones a favor y en contra.
- RF-EST-007 [MUST]: Calcular diferencias deportivas aplicables.
- RF-EST-008 [MUST]: Calcular clasificaciones individuales compatibles.
- RF-EST-009 [MUST]: Calcular estadísticas disciplinarias compatibles.
- RF-EST-010 [MUST]: Consultar estadísticas por fase y categoría.
- RF-EST-011 [MUST]: Actualizar estadísticas desde resultados oficiales.
- RF-EST-012 [MUST]: Aplicar deducciones de puntos autorizadas.
- RF-EST-013 [MUST]: Evitar contabilización duplicada de eventos.
- RF-EST-014 [MUST]: Recalcular estadísticas ante correcciones.
- RF-EST-015 [MUST]: Consultar estadísticas históricas.
- RF-EST-016 [SHOULD]: Generar indicadores deportivos comparativos.

## 18. Gestión disciplinaria (DIS)

- RF-DIS-001 [MUST]: Registrar incidentes disciplinarios.
- RF-DIS-002 [MUST]: Registrar amonestaciones compatibles.
- RF-DIS-003 [MUST]: Registrar expulsiones compatibles.
- RF-DIS-004 [MUST]: Controlar acumulación de amonestaciones.
- RF-DIS-005 [MUST]: Generar sanciones automáticas configuradas.
- RF-DIS-006 [MUST]: Registrar sanciones extraordinarias.
- RF-DIS-007 [MUST]: Registrar sanciones a equipos y deportistas.
- RF-DIS-008 [MUST]: Registrar suspensiones por partidos o fechas.
- RF-DIS-009 [MUST]: Controlar cumplimiento de sanciones.
- RF-DIS-010 [MUST]: Validar elegibilidad deportiva.
- RF-DIS-011 [MUST]: Registrar deducciones de puntos.
- RF-DIS-012 [SHOULD]: Registrar multas deportivas.
- RF-DIS-013 [MUST]: Registrar apelaciones.
- RF-DIS-014 [MUST]: Registrar resoluciones y justificaciones.
- RF-DIS-015 [MUST]: Conservar historial disciplinario.
- RF-DIS-016 [MUST]: Publicar únicamente información autorizada.

## 19. Portal público (PUB)

- RF-PUB-001 [MUST]: Consultar el portal sin autenticación.
- RF-PUB-002 [MUST]: Mostrar campeonatos destacados.
- RF-PUB-003 [MUST]: Mostrar resultados recientes.
- RF-PUB-004 [MUST]: Mostrar próximos encuentros.
- RF-PUB-005 [MUST]: Consultar directorio de campeonatos publicados.
- RF-PUB-006 [MUST]: Buscar campeonatos y organizaciones.
- RF-PUB-007 [MUST]: Filtrar por disciplina, ubicación y estado.
- RF-PUB-008 [MUST]: Consultar páginas de organizaciones.
- RF-PUB-009 [MUST]: Consultar información de campeonatos.
- RF-PUB-010 [MUST]: Seleccionar categorías.
- RF-PUB-011 [MUST]: Consultar calendarios y resultados.
- RF-PUB-012 [MUST]: Consultar tablas de posiciones.
- RF-PUB-013 [MUST]: Consultar grupos y cruces.
- RF-PUB-014 [MUST]: Consultar estadísticas deportivas compatibles.
- RF-PUB-015 [MUST]: Consultar equipos y plantillas autorizadas.
- RF-PUB-016 [MUST]: Consultar información pública de partidos.
- RF-PUB-017 [MUST]: Consultar sanciones publicadas.
- RF-PUB-018 [MUST]: Consultar reglamentos publicados.
- RF-PUB-019 [MUST]: Consultar historial de competiciones disponible.
- RF-PUB-020 [MUST]: Compartir enlaces directos de campeonatos.
- RF-PUB-021 [MUST]: Ocultar información privada y no publicada.
- RF-PUB-022 [MUST]: Mostrar secciones compatibles con cada disciplina.
- RF-PUB-023 [SHOULD]: Publicar noticias y comunicados.
- RF-PUB-024 [SHOULD]: Mostrar patrocinadores autorizados.

## 20. Reportes (REP)

- RF-REP-001 [MUST]: Generar reportes de equipos inscritos.
- RF-REP-002 [MUST]: Generar reportes de deportistas.
- RF-REP-003 [MUST]: Generar reportes de programación.
- RF-REP-004 [MUST]: Generar reportes de resultados.
- RF-REP-005 [MUST]: Generar reportes de posiciones.
- RF-REP-006 [MUST]: Generar reportes disciplinarios.
- RF-REP-007 [MUST]: Generar reportes comerciales autorizados.
- RF-REP-008 [MUST]: Exportar reportes en Excel.
- RF-REP-009 [SHOULD]: Exportar reportes en PDF.
- RF-REP-010 [MUST]: Aplicar filtros y permisos a las exportaciones.

## 21. Notificaciones (NOT)

- RF-NOT-001 [MUST]: Notificar próximos vencimientos de licencias.
- RF-NOT-002 [MUST]: Notificar licencias vencidas.
- RF-NOT-003 [MUST]: Notificar periodos de gracia.
- RF-NOT-004 [MUST]: Notificar renovaciones y prórrogas.
- RF-NOT-005 [MUST]: Mostrar alertas administrativas.
- RF-NOT-006 [SHOULD]: Configurar anticipación de recordatorios.
- RF-NOT-007 [SHOULD]: Notificar conflictos de programación.
- RF-NOT-008 [SHOULD]: Notificar sanciones pendientes.
- RF-NOT-009 [SHOULD]: Enviar notificaciones por correo.
- RF-NOT-010 [COULD]: Integrar otros canales de notificación.

## 22. Auditoría (AUD)

- RF-AUD-001 [MUST]: Registrar operaciones administrativas relevantes.
- RF-AUD-002 [MUST]: Identificar usuario responsable.
- RF-AUD-003 [MUST]: Identificar organización afectada.
- RF-AUD-004 [MUST]: Registrar fecha, hora y operación.
- RF-AUD-005 [MUST]: Registrar cambios relevantes antes y después.
- RF-AUD-006 [MUST]: Registrar cambios de reglamentos.
- RF-AUD-007 [MUST]: Registrar correcciones de resultados.
- RF-AUD-008 [MUST]: Registrar cambios comerciales.
- RF-AUD-009 [MUST]: Consultar auditoría según permisos.
- RF-AUD-010 [MUST]: Impedir modificaciones no autorizadas de auditoría.
- RF-AUD-011 [MUST]: Evitar registrar contraseñas, tokens y secretos.
- RF-AUD-012 [MUST]: Aplicar políticas de conservación de registros.

## Consideraciones generales

- Los requisitos representan capacidades planificadas.
- No implican que las funcionalidades estén implementadas.
- Las operaciones estarán sujetas a permisos y alcance organizacional.
- Las restricciones comerciales se validarán desde el backend.
- Las reglas deportivas serán configurables dentro de capacidades compatibles.
- La información pública procederá de registros autorizados y publicados.
- No se utilizarán datos de negocio hardcodeados.
- Los requisitos deberán vincularse con historias de usuario y pruebas.
- Los requisitos especializados tendrán criterios de aceptación propios.
- Los requisitos pendientes de validación podrán modificarse.
