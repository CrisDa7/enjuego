# EnJuego - Reglas de negocio deportivas

## 1. Información general

- Producto: EnJuego.
- Propietario: CK Systems.
- Versión: 1.0.0.
- Estado: Borrador para validación.
- Enfoque: Multideportivo y multiempresa.

## 2. Disciplinas deportivas

- RN-DEP-001: Cada competición deberá asociarse a una disciplina habilitada.
- RN-DEP-002: Cada disciplina tendrá capacidades deportivas identificables.
- RN-DEP-003: Las disciplinas compartirán un núcleo común de gestión.
- RN-DEP-004: Los sistemas de puntuación dependerán de la disciplina.
- RN-DEP-005: Los eventos deportivos dependerán de la disciplina.
- RN-DEP-006: Las estadísticas dependerán de la disciplina.
- RN-DEP-007: SUPER_ADMIN administrará el catálogo de disciplinas.
- RN-DEP-008: ADMIN configurará parámetros compatibles con la disciplina.
- RN-DEP-009: Desactivar una disciplina no eliminará competiciones históricas.
- RN-DEP-010: Las nuevas disciplinas deberán incorporarse mediante capacidades especializadas.
- RN-DEP-011: Los organizadores no podrán ejecutar código arbitrario como reglamento.
- RN-DEP-012: Las opciones incompatibles deberán ocultarse o rechazarse.

## 3. Campeonatos y categorías

- RN-CAM-001: Cada campeonato pertenecerá a una organización.
- RN-CAM-002: Un administrador solo gestionará campeonatos autorizados.
- RN-CAM-003: Cada campeonato tendrá nombre y edición identificables.
- RN-CAM-004: Cada campeonato podrá contener una o varias categorías.
- RN-CAM-005: Una competición sin categorías explícitas utilizará una categoría general.
- RN-CAM-006: Cada categoría podrá tener su propio formato.
- RN-CAM-007: Cada categoría tendrá sus propias inscripciones.
- RN-CAM-008: Cada categoría tendrá sus propias estadísticas.
- RN-CAM-009: Cada categoría podrá tener reglas particulares compatibles.
- RN-CAM-010: Las fechas deportivas serán independientes de la vigencia comercial.
- RN-CAM-011: La fecha de finalización prevista no finalizará automáticamente el campeonato.
- RN-CAM-012: Los campeonatos nuevos comenzarán como borradores.
- RN-CAM-013: Los borradores no serán visibles públicamente.
- RN-CAM-014: La publicación requerirá autorización y datos mínimos válidos.
- RN-CAM-015: Iniciar una competición requerirá validar sus condiciones deportivas.
- RN-CAM-016: Los campeonatos podrán suspenderse mediante una justificación.
- RN-CAM-017: Los campeonatos suspendidos podrán reanudarse mediante autorización.
- RN-CAM-018: Finalizar un campeonato requerirá resolver sus encuentros y asuntos pendientes.
- RN-CAM-019: Los campeonatos finalizados conservarán su historial.
- RN-CAM-020: Las correcciones históricas requerirán procedimientos autorizados.
- RN-CAM-021: Las nuevas ediciones tendrán registros independientes.
- RN-CAM-022: Los campeonatos con actividad histórica no podrán eliminarse directamente.
- RN-CAM-023: La cancelación deberá registrar motivo y responsable.
- RN-CAM-024: Los campeonatos demostrativos deberán identificarse claramente.

## 4. Reglamentos configurables

- RN-REG-001: Cada competición deberá disponer de un reglamento estructurado.
- RN-REG-002: ADMIN podrá configurar los parámetros deportivos compatibles.
- RN-REG-003: El sistema podrá ofrecer valores iniciales por disciplina.
- RN-REG-004: Los valores iniciales podrán modificarse antes de iniciar la competición.
- RN-REG-005: Los reglamentos deberán validarse antes de su aplicación.
- RN-REG-006: Cada versión del reglamento tendrá un identificador.
- RN-REG-007: Las versiones anteriores deberán conservarse.
- RN-REG-008: Los cambios posteriores al inicio requerirán justificación.
- RN-REG-009: Los cambios que afecten resultados deberán evaluar su impacto.
- RN-REG-010: No se aplicarán cambios retroactivos automáticamente.
- RN-REG-011: Los reglamentos podrán incluir documentos PDF.
- RN-REG-012: Un documento PDF no sustituirá las reglas estructuradas.
- RN-REG-013: Los criterios de desempate tendrán un orden definido.
- RN-REG-014: Las restricciones de inscripción deberán configurarse explícitamente.
- RN-REG-015: Las reglas disciplinarias deberán configurarse según la disciplina.
- RN-REG-016: Las excepciones deberán quedar justificadas y auditadas.
- RN-REG-017: Las reglas particulares de una categoría deberán tener precedencia explícita.
- RN-REG-018: Los reglamentos publicados deberán corresponder a la versión autorizada.

## 5. Equipos

- RN-EQU-001: Cada equipo pertenecerá al catálogo de una organización.
- RN-EQU-002: Un equipo podrá participar en diferentes ediciones.
- RN-EQU-003: La participación requerirá una inscripción independiente.
- RN-EQU-004: No se duplicará una inscripción del mismo equipo en una categoría.
- RN-EQU-005: Los equipos podrán registrar escudo y colores de uniforme.
- RN-EQU-006: Los equipos podrán registrar representantes y contactos.
- RN-EQU-007: Los representantes no requerirán cuentas inicialmente.
- RN-EQU-008: Los contactos privados no se mostrarán públicamente.
- RN-EQU-009: La modificación del equipo no alterará indebidamente su historial.
- RN-EQU-010: Un equipo retirado conservará sus resultados históricos.
- RN-EQU-011: El retiro deberá aplicar el tratamiento definido por el reglamento.
- RN-EQU-012: Los equipos con participación histórica no podrán eliminarse directamente.

## 6. Deportistas e inscripciones

- RN-INS-001: Los deportistas no requerirán cuentas de autenticación.
- RN-INS-002: ADMIN gestionará las inscripciones deportivas.
- RN-INS-003: Los datos obligatorios dependerán del reglamento.
- RN-INS-004: La inscripción deberá identificar competición, categoría y equipo.
- RN-INS-005: La cantidad de deportistas deberá respetar los límites configurados.
- RN-INS-006: Las inscripciones deberán respetar los periodos autorizados.
- RN-INS-007: Las restricciones de edad deberán validarse cuando correspondan.
- RN-INS-008: La fecha de referencia para calcular edades deberá configurarse.
- RN-INS-009: Los dorsales deberán validarse según el reglamento.
- RN-INS-010: Las posiciones deportivas dependerán de la disciplina.
- RN-INS-011: La participación simultánea deberá respetar las reglas configuradas.
- RN-INS-012: No se permitirá duplicar una inscripción deportiva.
- RN-INS-013: Los cambios de equipo deberán respetar las reglas de transferencia.
- RN-INS-014: Las bajas deberán conservar el historial de participación.
- RN-INS-015: Los deportistas podrán reutilizarse en nuevas ediciones.
- RN-INS-016: Los estados de inscripción deberán ser identificables.
- RN-INS-017: Una inscripción rechazada deberá registrar su motivo.
- RN-INS-018: Las excepciones requerirán autorización y justificación.
- RN-INS-019: Los datos personales privados no se publicarán.
- RN-INS-020: Los datos de menores tendrán restricciones reforzadas.
- RN-INS-021: Las fotografías requerirán condiciones de tratamiento autorizadas.
- RN-INS-022: La elegibilidad deberá verificarse antes de confirmar participaciones.

## 7. Importación masiva

- RN-IMP-001: ADMIN podrá descargar plantillas Excel oficiales.
- RN-IMP-002: Las columnas deberán adaptarse a los campos configurados.
- RN-IMP-003: Las plantillas deberán identificar campos obligatorios.
- RN-IMP-004: La importación deberá asociarse a una competición y equipo autorizados.
- RN-IMP-005: Los archivos deberán validarse antes de procesarse.
- RN-IMP-006: Los datos deberán validarse desde el backend.
- RN-IMP-007: Los duplicados deberán detectarse dentro del archivo.
- RN-IMP-008: Los conflictos deberán detectarse contra registros existentes.
- RN-IMP-009: La vista previa no creará registros deportivos.
- RN-IMP-010: Los errores deberán identificar fila y campo.
- RN-IMP-011: Una importación con errores bloqueantes no podrá confirmarse.
- RN-IMP-012: La confirmación deberá revalidar los datos.
- RN-IMP-013: La importación confirmada deberá ser transaccional.
- RN-IMP-014: Repetir una importación no deberá duplicar inscripciones.
- RN-IMP-015: Las importaciones deberán registrar usuario, fecha y resultado.
- RN-IMP-016: Los archivos originales estarán sujetos a políticas de conservación.

## 8. Escenarios deportivos

- RN-ESC-001: Cada escenario pertenecerá al catálogo de una organización.
- RN-ESC-002: Los escenarios podrán admitir varias disciplinas.
- RN-ESC-003: Los escenarios podrán registrar dirección y ubicación.
- RN-ESC-004: Los escenarios podrán registrar fotografías y características.
- RN-ESC-005: Los escenarios podrán registrar horarios de disponibilidad.
- RN-ESC-006: Los escenarios podrán registrar restricciones y observaciones.
- RN-ESC-007: Un escenario podrá desactivarse temporalmente.
- RN-ESC-008: Un escenario desactivado no admitirá nuevas asignaciones ordinarias.
- RN-ESC-009: No se permitirán ocupaciones incompatibles simultáneas.
- RN-ESC-010: Los conflictos deberán considerar duración y tiempo de reserva.
- RN-ESC-011: Los cambios de escenario deberán conservar el historial.
- RN-ESC-012: Los escenarios con encuentros históricos no podrán eliminarse directamente.

## 9. Árbitros y vocales

- RN-ARB-001: Los árbitros y vocales podrán registrarse sin cuentas de usuario.
- RN-ARB-002: Los responsables podrán asociarse a disciplinas compatibles.
- RN-ARB-003: Los responsables podrán registrar disponibilidad.
- RN-ARB-004: Las asignaciones deberán respetar los horarios disponibles.
- RN-ARB-005: No se permitirán asignaciones incompatibles simultáneas.
- RN-ARB-006: Las sustituciones deberán quedar registradas.
- RN-ARB-007: Los datos privados de contacto no serán públicos.
- RN-ARB-008: Los responsables desactivados no admitirán nuevas asignaciones ordinarias.
- RN-ARB-009: El historial de asignaciones deberá conservarse.

## 10. Formatos de competición

- RN-FMT-001: Cada categoría tendrá un formato de competición definido.
- RN-FMT-002: El sistema admitirá todos contra todos.
- RN-FMT-003: El sistema admitirá enfrentamientos de ida y vuelta.
- RN-FMT-004: El sistema admitirá eliminación directa.
- RN-FMT-005: El sistema admitirá fases de grupos.
- RN-FMT-006: El sistema admitirá grupos seguidos de eliminación directa.
- RN-FMT-007: Las competiciones podrán organizarse mediante fases.
- RN-FMT-008: Cada fase tendrá condiciones de inicio y finalización.
- RN-FMT-009: La cantidad de equipos deberá ser compatible con el formato.
- RN-FMT-010: Los descansos deberán gestionarse sin crear resultados ficticios.
- RN-FMT-011: Los pases directos deberán identificarse explícitamente.
- RN-FMT-012: Los encuentros de ida y vuelta deberán identificar cada partido.
- RN-FMT-013: Los formatos deberán validarse antes de generar encuentros.
- RN-FMT-014: La generación deberá evitar enfrentamientos duplicados no previstos.
- RN-FMT-015: Los equipos no podrán enfrentarse a sí mismos.
- RN-FMT-016: Los cambios de formato posteriores al inicio estarán restringidos.
- RN-FMT-017: Las fases posteriores dependerán de clasificaciones oficiales.
- RN-FMT-018: El formato podrá contemplar encuentros por posiciones finales.

## 11. Grupos y sorteos

- RN-GRU-001: ADMIN podrá configurar la cantidad de grupos.
- RN-GRU-002: ADMIN podrá distribuir equipos manualmente.
- RN-GRU-003: ADMIN podrá realizar sorteos aleatorios.
- RN-GRU-004: Un equipo no podrá pertenecer a dos grupos de la misma fase.
- RN-GRU-005: Los grupos deberán respetar sus capacidades configuradas.
- RN-GRU-006: Los grupos desiguales requerirán una configuración válida.
- RN-GRU-007: La cantidad de clasificados deberá definirse antes del inicio.
- RN-GRU-008: Los criterios para mejores terceros deberán configurarse cuando correspondan.
- RN-GRU-009: Los sorteos deberán permitir revisión antes de confirmar.
- RN-GRU-010: Los sorteos confirmados deberán conservar su resultado.
- RN-GRU-011: Las modificaciones posteriores deberán quedar auditadas.
- RN-GRU-012: Los cambios no deberán invalidar resultados sin un procedimiento autorizado.
- RN-GRU-013: Los criterios de comparación entre grupos deberán definirse explícitamente.

## 12. Cruces eliminatorios

- RN-CRU-001: Los cruces podrán definirse mediante posiciones de clasificación.
- RN-CRU-002: Los cruces podrán configurarse manualmente cuando el formato lo permita.
- RN-CRU-003: Los cruces podrán generarse mediante sorteos autorizados.
- RN-CRU-004: Un clasificado no podrá ocupar dos plazas incompatibles.
- RN-CRU-005: Los cruces deberán utilizar clasificaciones oficiales.
- RN-CRU-006: Las cantidades incompatibles requerirán fases preliminares o pases directos.
- RN-CRU-007: Cada llave deberá identificar sus encuentros asociados.
- RN-CRU-008: Las llaves de ida y vuelta deberán considerar el resultado agregado.
- RN-CRU-009: Los mecanismos de desempate dependerán de la disciplina y reglamento.
- RN-CRU-010: Los ganadores avanzarán según las reglas configuradas.
- RN-CRU-011: Los cruces pendientes podrán mostrar plazas aún no determinadas.
- RN-CRU-012: Las correcciones de resultados deberán evaluar llaves posteriores afectadas.
- RN-CRU-013: No se modificarán automáticamente encuentros posteriores ya disputados.
- RN-CRU-014: La resolución de inconsistencias requerirá autorización y trazabilidad.

## 13. Calendarios y partidos

- RN-PAR-001: Cada partido pertenecerá a una competición y fase.
- RN-PAR-002: Los partidos podrán organizarse mediante jornadas.
- RN-PAR-003: Generar enfrentamientos será independiente de asignar horarios.
- RN-PAR-004: Un encuentro podrá permanecer pendiente de programación.
- RN-PAR-005: La programación deberá registrar fecha y hora.
- RN-PAR-006: La programación deberá considerar duración estimada.
- RN-PAR-007: La programación deberá identificar el escenario cuando corresponda.
- RN-PAR-008: Los equipos no podrán disputar encuentros incompatibles simultáneos.
- RN-PAR-009: Los escenarios no podrán tener ocupaciones incompatibles.
- RN-PAR-010: Los árbitros y vocales no podrán tener asignaciones incompatibles.
- RN-PAR-011: Los conflictos deberán revalidarse antes de guardar.
- RN-PAR-012: Los partidos podrán reprogramarse mediante autorización.
- RN-PAR-013: Las reprogramaciones deberán registrar motivo.
- RN-PAR-014: Las fechas anteriores deberán conservarse en el historial.
- RN-PAR-015: Los partidos podrán aplazarse, suspenderse o cancelarse.
- RN-PAR-016: Cada modificación relevante deberá registrar responsable.
- RN-PAR-017: Los partidos podrán registrar observaciones públicas.
- RN-PAR-018: Los partidos podrán registrar observaciones internas.
- RN-PAR-019: Las observaciones internas nunca serán públicas.
- RN-PAR-020: Los calendarios publicados deberán identificar cambios autorizados.
- RN-PAR-021: Los partidos deberán tener estados deportivos identificables.
- RN-PAR-022: Los encuentros finalizados no podrán reprogramarse ordinariamente.
- RN-PAR-023: Los descansos mínimos entre partidos podrán configurarse.
- RN-PAR-024: Las fechas y horas deberán mostrarse en la zona horaria correspondiente.

## 14. Resultados y actas

- RN-RES-001: Los resultados deberán respetar la estructura de la disciplina.
- RN-RES-002: Los marcadores deberán contener valores válidos.
- RN-RES-003: Los resultados podrán guardarse provisionalmente.
- RN-RES-004: Los resultados provisionales no afectarán estadísticas oficiales.
- RN-RES-005: ADMIN podrá confirmar resultados mediante autorización.
- RN-RES-006: Los resultados confirmados deberán registrar responsable y fecha.
- RN-RES-007: Los eventos deberán corresponder a participantes autorizados.
- RN-RES-008: Las alineaciones deberán validar elegibilidad cuando corresponda.
- RN-RES-009: Los eventos deberán respetar las reglas de la disciplina.
- RN-RES-010: Los resultados por periodos o sets deberán ser consistentes.
- RN-RES-011: Los encuentros podrán registrar observaciones.
- RN-RES-012: Los encuentros podrán adjuntar actas y documentos.
- RN-RES-013: Los documentos privados requerirán autorización.
- RN-RES-014: Los resultados por incomparecencia seguirán el reglamento.
- RN-RES-015: Los encuentros suspendidos tendrán tratamiento reglamentario.
- RN-RES-016: Los encuentros cancelados no generarán resultados ordinarios.
- RN-RES-017: Las correcciones deberán registrar motivo y responsable.
- RN-RES-018: Las versiones anteriores deberán conservarse.
- RN-RES-019: Las correcciones deberán recalcular estadísticas afectadas.
- RN-RES-020: Las correcciones deberán evaluar sanciones derivadas.
- RN-RES-021: Las correcciones deberán evaluar clasificaciones y cruces posteriores.
- RN-RES-022: Confirmar dos veces un resultado no duplicará estadísticas.
- RN-RES-023: Las operaciones concurrentes deberán evitar resultados contradictorios.
- RN-RES-024: Los resultados publicados deberán corresponder a registros oficiales autorizados.

## 15. Clasificaciones y estadísticas

- RN-EST-001: Las estadísticas se calcularán desde registros oficiales.
- RN-EST-002: Los puntos dependerán del reglamento aplicable.
- RN-EST-003: Las victorias, empates y derrotas se calcularán cuando correspondan.
- RN-EST-004: Las anotaciones deberán utilizar unidades propias de la disciplina.
- RN-EST-005: Los criterios de desempate se aplicarán en el orden configurado.
- RN-EST-006: Los enfrentamientos directos deberán calcularse según reglas definidas.
- RN-EST-007: Las deducciones de puntos deberán proceder de resoluciones autorizadas.
- RN-EST-008: Las deducciones no modificarán los marcadores originales.
- RN-EST-009: Las estadísticas deberán distinguir fases y categorías.
- RN-EST-010: Los resultados provisionales no integrarán clasificaciones oficiales.
- RN-EST-011: Los partidos anulados tendrán el tratamiento reglamentario correspondiente.
- RN-EST-012: Los eventos no podrán contabilizarse más de una vez.
- RN-EST-013: Las clasificaciones individuales dependerán de la disciplina.
- RN-EST-014: Los empates no resueltos deberán identificarse explícitamente.
- RN-EST-015: Las estadísticas deberán poder reconstruirse.
- RN-EST-016: Las estadísticas históricas conservarán su contexto reglamentario.
- RN-EST-017: Los cálculos deberán ejecutarse desde el backend.
- RN-EST-018: Las clasificaciones no podrán editarse directamente sin una operación deportiva autorizada.

## 16. Disciplina deportiva

- RN-DIS-001: Los tipos de infracción dependerán de la disciplina.
- RN-DIS-002: Los umbrales disciplinarios serán configurables cuando correspondan.
- RN-DIS-003: Las amonestaciones podrán acumularse según el reglamento.
- RN-DIS-004: El reinicio de acumulaciones deberá configurarse explícitamente.
- RN-DIS-005: Las sanciones automáticas deberán originarse en eventos oficiales.
- RN-DIS-006: Un evento no deberá generar sanciones automáticas duplicadas.
- RN-DIS-007: ADMIN podrá registrar sanciones extraordinarias autorizadas.
- RN-DIS-008: Las sanciones podrán aplicarse a equipos o deportistas.
- RN-DIS-009: Las sanciones podrán expresarse en partidos o periodos.
- RN-DIS-010: El cumplimiento deberá seguir las condiciones reglamentarias.
- RN-DIS-011: Los encuentros aplazados no consumirán sanciones automáticamente.
- RN-DIS-012: El tratamiento de incomparecencias deberá configurarse.
- RN-DIS-013: Los deportistas sancionados tendrán restricciones de elegibilidad.
- RN-DIS-014: Las sanciones deberán registrar su fundamento.
- RN-DIS-015: Las sanciones manuales deberán identificar al responsable.
- RN-DIS-016: Las multas podrán registrarse cuando estén habilitadas.
- RN-DIS-017: Las deducciones de puntos requerirán una resolución autorizada.
- RN-DIS-018: Las apelaciones deberán asociarse a sanciones identificables.
- RN-DIS-019: Una apelación no suspenderá automáticamente una sanción.
- RN-DIS-020: Las resoluciones podrán confirmar, modificar o revocar sanciones.
- RN-DIS-021: Las modificaciones deberán conservar el historial.
- RN-DIS-022: Las correcciones de eventos deberán evaluar sanciones derivadas.
- RN-DIS-023: La publicación disciplinaria deberá respetar la privacidad.
- RN-DIS-024: Las sanciones pendientes entre fases o ediciones seguirán el reglamento.

## 17. Publicación deportiva

- RN-PUB-001: El portal público no requerirá autenticación.
- RN-PUB-002: Solo se mostrarán competiciones publicadas.
- RN-PUB-003: La página de inicio mostrará una selección limitada de campeonatos.
- RN-PUB-004: El directorio permitirá consultar todas las competiciones publicadas disponibles.
- RN-PUB-005: Los visitantes podrán buscar y filtrar campeonatos.
- RN-PUB-006: Cada organización podrá disponer de una página pública.
- RN-PUB-007: Cada campeonato tendrá un enlace identificable.
- RN-PUB-008: Las secciones dependerán de la disciplina y formato.
- RN-PUB-009: Los resultados oficiales deberán diferenciarse de cualquier información provisional autorizada.
- RN-PUB-010: Los datos privados no estarán disponibles mediante la API pública.
- RN-PUB-011: Las plantillas públicas solo mostrarán campos autorizados.
- RN-PUB-012: La información de menores estará restringida por defecto.
- RN-PUB-013: Los documentos publicados deberán estar expresamente autorizados.
- RN-PUB-014: Las observaciones internas no podrán publicarse automáticamente.
- RN-PUB-015: El historial público dependerá de las políticas de conservación.
- RN-PUB-016: Retirar una publicación no eliminará los registros deportivos.
- RN-PUB-017: Los campeonatos demostrativos deberán identificarse como tales.
- RN-PUB-018: El vencimiento comercial no eliminará automáticamente las publicaciones históricas.

## 18. Estados deportivos propuestos

### Campeonato

- DRAFT: Borrador.
- REGISTRATION: Inscripciones.
- READY: Preparado para iniciar.
- IN_PROGRESS: En desarrollo.
- SUSPENDED: Suspendido.
- FINISHED: Finalizado.
- CANCELLED: Cancelado.

### Partido

- PENDING: Pendiente de programación.
- SCHEDULED: Programado.
- IN_PROGRESS: En desarrollo.
- POSTPONED: Aplazado.
- SUSPENDED: Suspendido.
- FINISHED: Finalizado deportivamente.
- CANCELLED: Cancelado.

### Resultado

- DRAFT: Provisional.
- CONFIRMED: Confirmado.
- UNDER_REVIEW: En revisión.
- VOIDED: Anulado.

### Inscripción

- PENDING: Pendiente.
- APPROVED: Aprobada.
- REJECTED: Rechazada.
- WITHDRAWN: Retirada.

Los estados deportivos, comerciales y de publicación
deberán mantenerse separados.

La confirmación de resultados no dependerá únicamente
del estado del partido.

## 19. Escenarios deportivos de referencia

### ED-001: Campeonato todos contra todos

Diez equipos disputan una vuelta.
Se generan 45 encuentros sin duplicados.

### ED-002: Campeonato de ida y vuelta

Diez equipos disputan dos vueltas.
Se generan 90 encuentros.

### ED-003: Cantidad impar de equipos

Nueve equipos disputan una vuelta.
Se generan 36 encuentros y descansos correspondientes.

### ED-004: Fase de grupos

Dieciséis equipos se distribuyen en cuatro grupos de cuatro.
Clasifican dos equipos por grupo.
Ocho equipos avanzan a cuartos de final.

### ED-005: Cruces personalizados

El administrador configura los enfrentamientos
entre posiciones de diferentes grupos.

### ED-006: Clasificación no compatible con llave estándar

Clasifican seis equipos.
El sistema exige configurar pases directos
o una fase preliminar compatible.

### ED-007: Importación de deportistas

El administrador carga una plantilla Excel.
El sistema detecta errores y muestra una vista previa.
No se registran deportistas hasta confirmar datos válidos.

### ED-008: Conflicto de cancha

Dos partidos requieren la misma cancha en horarios incompatibles.
El sistema rechaza la segunda asignación ordinaria.

### ED-009: Partido aplazado

El administrador registra el motivo y modifica la programación.
El historial conserva la fecha anterior.

### ED-010: Resultado provisional

El administrador registra un marcador pendiente de revisión.
La tabla oficial permanece sin cambios.

### ED-011: Confirmación de resultado

El administrador confirma un resultado válido.
Se actualizan las estadísticas correspondientes.

### ED-012: Corrección de resultado

Se corrige un resultado oficial mediante autorización.
Se recalculan estadísticas y se evalúan efectos posteriores.

### ED-013: Acumulación de amonestaciones

Un deportista alcanza el umbral configurado.
Se genera una sanción conforme al reglamento.

### ED-014: Deportista suspendido

Se intenta confirmar la participación de un deportista no elegible.
El sistema aplica las restricciones reglamentarias.

### ED-015: Campeonato de baloncesto

El administrador utiliza puntuaciones y periodos compatibles.
No se presentan configuraciones exclusivas de fútbol.

### ED-016: Campeonato de voleibol

El administrador registra resultados por sets.
La clasificación aplica las reglas correspondientes.

### ED-017: Observación interna

El administrador registra información privada de un partido.
La API pública no devuelve esa información.

### ED-018: Campeonato extendido

El campeonato supera su fecha deportiva prevista.
No se finaliza automáticamente.
La continuidad dependerá de sus condiciones comerciales.

### ED-019: Retiro de equipo

Un equipo abandona la competición.
Se conserva su historial y se aplica el reglamento correspondiente.

### ED-020: Nueva edición

Se crea una nueva competición reutilizando equipos y deportistas.
Las inscripciones y estadísticas anteriores permanecen independientes.

## 20. Decisiones pendientes

- Disciplinas habilitadas en la primera versión comercial.
- Parámetros especializados de cada disciplina.
- Tratamiento de retiros e incomparecencias.
- Reglas de transferencia de deportistas.
- Tratamiento de sanciones entre ediciones.
- Restricciones de modificación de reglamentos iniciados.
- Campos mínimos obligatorios de inscripción.
- Políticas de publicación de datos personales.
- Flujos de apelación y resolución.
- Formatos deportivos avanzados.
- Matriz definitiva de transiciones de estados.

Las reglas de este documento deberán validarse antes
de considerarse aprobadas para producción.
