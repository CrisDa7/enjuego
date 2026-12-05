# EnJuego - Estrategia de pruebas

## 1. Información general

- Producto: EnJuego.
- Propietario: CK Systems.
- Versión: 1.0.0.
- Estado: Borrador para validación.
- Enfoque: Pruebas continuas basadas en riesgos.
- Arquitectura: Multiempresa y multideportiva.

## 2. Objetivos

- Verificar requisitos funcionales.
- Verificar requisitos no funcionales.
- Validar reglas comerciales.
- Validar reglas deportivas.
- Garantizar aislamiento multiempresa.
- Detectar defectos tempranamente.
- Prevenir regresiones.
- Proteger información personal.
- Verificar integridad de datos.
- Facilitar mantenimiento.
- Reducir riesgos antes de producción.

## 3. Principios de pruebas

- Las pruebas comenzarán durante el análisis.
- Cada historia tendrá criterios verificables.
- Las pruebas se diseñarán antes o durante el desarrollo.
- Los defectos deberán reproducirse cuando sea posible.
- Las correcciones incluirán pruebas de regresión.
- Las pruebas automatizadas serán reproducibles.
- Los resultados deberán conservar evidencia.
- Las pruebas no dependerán de datos reales.
- Los controles críticos no dependerán solo del frontend.
- La cobertura no sustituirá la calidad de las pruebas.

## 4. Enfoque Shift Left

Las actividades de calidad comenzarán antes
de implementar las funcionalidades.

Se revisarán:

- Requisitos.
- Historias de usuario.
- Criterios de aceptación.
- Reglas de negocio.
- Contratos de API.
- Diseños de base de datos.
- Decisiones arquitectónicas.
- Riesgos de seguridad.

Los defectos detectados durante el análisis
deberán corregirse antes de implementar
las funcionalidades afectadas.

## 5. Herramientas propuestas

| Nivel | Herramienta |
| --- | --- |
| Unitarias backend | Jest |
| Unitarias frontend | Vitest |
| Componentes frontend | Testing Library |
| Integración HTTP | Supertest |
| Persistencia | PostgreSQL de prueba |
| E2E | Playwright |
| Calidad estática | ESLint y TypeScript |
| Formato | Prettier |
| Rendimiento | k6 |
| Seguridad dinámica | OWASP ZAP |
| Integración continua | GitHub Actions |

Las herramientas adicionales se incorporarán
según necesidades y compatibilidad.

## 6. Pruebas unitarias

Las pruebas unitarias verificarán comportamientos
aislados y deterministas.

Se priorizarán:

- Cálculo de vigencia comercial.
- Consumo de capacidades.
- Validación de reglamentos.
- Validación de inscripciones.
- Generación de enfrentamientos.
- Distribución de grupos.
- Generación de cruces.
- Cálculo de clasificaciones.
- Criterios de desempate.
- Acumulaciones disciplinarias.
- Sanciones automáticas.
- Validación de marcadores.
- Validación de campos dinámicos.
- Transformaciones de datos.

Las dependencias externas podrán sustituirse
mediante dobles de prueba controlados.

## 7. Pruebas de componentes frontend

Se verificarán:

- Renderizado.
- Formularios.
- Validaciones.
- Tablas.
- Búsquedas.
- Filtros.
- Paginación.
- Diálogos.
- Estados de carga.
- Estados vacíos.
- Manejo de errores.
- Confirmaciones.
- Navegación autorizada.
- Accesibilidad.
- Adaptación responsive.

Las pruebas deberán centrarse en comportamientos
observables y no en detalles internos innecesarios.

## 8. Pruebas de integración

Se verificarán las interacciones entre:

- Controllers.
- Services.
- Guards.
- Policies.
- Prisma.
- PostgreSQL.
- Módulos comerciales.
- Módulos deportivos.
- Almacenamiento.
- Importaciones.
- Auditoría.

Las pruebas de integración de persistencia
utilizarán PostgreSQL real en un entorno aislado.

No se sustituirán todas las pruebas de base de datos
mediante mocks.

## 9. Pruebas de API

Cada endpoint relevante deberá verificar:

- Solicitudes válidas.
- Solicitudes inválidas.
- Campos obligatorios.
- Tipos de datos.
- Autenticación.
- Autorización.
- Alcance organizacional.
- Códigos HTTP.
- Contratos de respuesta.
- Paginación.
- Filtros.
- Conflictos de integridad.
- Restricciones comerciales.
- Ausencia de información privada.

## 10. Pruebas E2E

Los recorridos principales incluirán:

- Inicio de sesión.
- Creación de organización.
- Invitación de administrador.
- Contratación de licencia.
- Creación de campeonato.
- Configuración de reglamento.
- Registro de equipos.
- Importación de deportistas.
- Generación de calendario.
- Programación de partidos.
- Confirmación de resultados.
- Consulta de estadísticas.
- Aplicación de sanciones.
- Publicación de campeonato.
- Consulta pública.
- Renovación comercial.

Se utilizarán datos ficticios y reproducibles.

## 11. Pruebas de seguridad

- Autenticación obligatoria.
- Contraseñas protegidas.
- Expiración de sesiones.
- Revocación de sesiones.
- Bloqueo de usuarios.
- Escalamiento de privilegios.
- Manipulación de identificadores.
- Acceso cruzado entre organizaciones.
- Inyección SQL.
- XSS.
- CSRF cuando corresponda.
- Carga de archivos maliciosos.
- Exposición de secretos.
- Acceso a documentos privados.
- Exposición de datos personales.
- Abuso de endpoints.
- Límites de solicitudes.

Las pruebas dinámicas se ejecutarán únicamente
contra entornos autorizados.

## 12. Pruebas multiempresa

Se crearán al menos dos organizaciones ficticias
con usuarios, licencias y datos independientes.

Se comprobará aislamiento en:

- Consultas individuales.
- Listados.
- Creación de registros.
- Actualizaciones.
- Eliminaciones autorizadas.
- Importaciones.
- Exportaciones.
- Archivos.
- Estadísticas.
- Auditoría.
- Caché.
- Tareas asíncronas.

La manipulación de organizationId no deberá
permitir acceder a recursos ajenos.

## 13. Pruebas comerciales

Se verificarán:

- Licencias pendientes.
- Licencias programadas.
- Licencias activas.
- Periodos de gracia.
- Licencias vencidas.
- Licencias suspendidas.
- Licencias canceladas.
- Pagos completos.
- Abonos.
- Descuentos.
- Prórrogas gratuitas.
- Prórrogas pagadas.
- Renovaciones.
- Límites contratados.
- Consumo concurrente de cupos.
- Conservación de historial.
- Independencia de fechas deportivas.

Las pruebas temporales utilizarán un reloj
controlado cuando sea posible.

## 14. Pruebas deportivas

Se verificarán:

- Reglamentos configurables.
- Versiones de reglamentos.
- Inscripciones.
- Restricciones de edad.
- Límites de plantilla.
- Dorsales.
- Equipos retirados.
- Formatos de competición.
- Grupos.
- Sorteos.
- Cruces.
- Descansos.
- Pases directos.
- Programación.
- Reprogramaciones.
- Resultados provisionales.
- Resultados oficiales.
- Correcciones.
- Estadísticas.
- Disciplina.
- Sanciones.
- Apelaciones.

Cada disciplina tendrá pruebas específicas
según sus capacidades implementadas.

## 15. Pruebas de importación Excel

Se contemplarán:

- Archivo válido.
- Archivo vacío.
- Archivo corrupto.
- Formato no permitido.
- Encabezados incorrectos.
- Campos obligatorios ausentes.
- Fechas inválidas.
- Duplicados internos.
- Duplicados existentes.
- Dorsales incompatibles.
- Restricciones deportivas.
- Exceso de registros.
- Exceso de tamaño.
- Fórmulas y contenido inesperado.
- Vista previa.
- Confirmación.
- Revalidación.
- Reintentos.
- Reversión transaccional ante errores.

Las importaciones fallidas no deberán
generar registros parciales.

## 16. Pruebas de concurrencia

Se verificarán operaciones simultáneas sobre:

- Consumo de cupos comerciales.
- Inscripciones.
- Confirmación de importaciones.
- Programación de canchas.
- Asignación de árbitros.
- Programación de equipos.
- Confirmación de resultados.
- Corrección de resultados.
- Generación de sanciones.
- Renovaciones comerciales.

Las pruebas deberán comprobar que no existan
duplicados ni estados inconsistentes.

## 17. Pruebas de rendimiento

Se evaluarán:

- Tiempo de respuesta de API.
- Consultas públicas.
- Paginación.
- Búsquedas.
- Carga de campeonatos.
- Importaciones masivas.
- Cálculo de estadísticas.
- Solicitudes concurrentes.
- Consumo de memoria.
- Consumo de CPU.
- Consultas de base de datos.

Los objetivos iniciales procederán
de los requisitos no funcionales.

Los resultados deberán registrar:

- Entorno.
- Volumen de datos.
- Cantidad de usuarios concurrentes.
- Duración.
- Percentiles.
- Tasa de errores.
- Recursos utilizados.

No se afirmará cumplimiento de rendimiento
sin mediciones reproducibles.

## 18. Pruebas de accesibilidad

Se verificarán:

- Navegación mediante teclado.
- Indicadores de foco.
- Etiquetas de formularios.
- Contraste.
- Textos alternativos.
- Diálogos accesibles.
- Mensajes de validación.
- Semántica de tablas.
- Información no dependiente solo del color.
- Compatibilidad básica con lectores de pantalla.

Se combinarán herramientas automatizadas
y revisiones manuales.

## 19. Pruebas del portal público

Se comprobará:

- Acceso sin autenticación.
- Visualización de campeonatos publicados.
- Ocultación de campeonatos privados.
- Directorio y filtros.
- Enlaces públicos.
- Categorías.
- Calendarios.
- Resultados.
- Clasificaciones.
- Estadísticas.
- Plantillas autorizadas.
- Disciplina autorizada.
- Privacidad de menores.
- Ocultación de observaciones internas.
- Ocultación de documentos privados.
- Compatibilidad móvil.

## 20. Entornos de prueba

Se utilizarán entornos independientes:

- Desarrollo.
- Pruebas automatizadas.
- Staging.
- Producción.

La base de datos de pruebas deberá estar
separada de producción.

Los procesos automatizados deberán verificar
que utilizan una configuración de prueba.

No se ejecutarán limpiezas destructivas
contra bases de datos de producción.

## 21. Datos de prueba

Los datos serán ficticios y reproducibles.

Se contemplarán:

- SUPER_ADMIN de prueba.
- Administradores de prueba.
- Organizaciones independientes.
- Licencias con diferentes estados.
- Campeonatos de diferentes formatos.
- Equipos.
- Deportistas ficticios.
- Canchas.
- Árbitros.
- Resultados.
- Sanciones.

No se utilizarán identificaciones personales
reales ni información privada de clientes.

Las credenciales de prueba no se reutilizarán
en producción.

## 22. Casos de prueba de referencia

| ID | Escenario | Resultado esperado |
| --- | --- | --- |
| CP-001 | Inicio de sesión válido | Acceso autorizado |
| CP-002 | Contraseña incorrecta | Acceso rechazado |
| CP-003 | Usuario bloqueado | Sesión rechazada |
| CP-004 | Permiso insuficiente | Operación rechazada |
| CP-005 | Acceso entre organizaciones | Operación rechazada |
| CP-006 | Licencia activa | Operación permitida si cumple reglas |
| CP-007 | Licencia vencida | Escritura restringida |
| CP-008 | Periodo de gracia | Operaciones permitidas según contrato |
| CP-009 | Prórroga autorizada | Vigencia actualizada |
| CP-010 | Renovación | Historial conservado |
| CP-011 | Cupo agotado | Activación rechazada |
| CP-012 | Consumo simultáneo de cupos | Sin exceso de capacidad |
| CP-013 | Equipo duplicado | Inscripción rechazada |
| CP-014 | Deportista no elegible | Inscripción rechazada |
| CP-015 | Excel válido | Importación confirmada |
| CP-016 | Excel inválido | Sin registros parciales |
| CP-017 | Importación repetida | Sin duplicados indebidos |
| CP-018 | Liga de 10 equipos a una vuelta | 45 partidos |
| CP-019 | Liga de 10 equipos a dos vueltas | 90 partidos |
| CP-020 | Liga de 9 equipos a una vuelta | 36 partidos y descansos |
| CP-021 | Cuatro grupos con dos clasificados | Ocho clasificados |
| CP-022 | Enfrentamiento de equipo consigo mismo | Operación rechazada |
| CP-023 | Conflicto de cancha | Programación rechazada |
| CP-024 | Conflicto de árbitro | Programación rechazada |
| CP-025 | Conflicto de equipo | Programación rechazada |
| CP-026 | Reprogramación válida | Historial conservado |
| CP-027 | Resultado provisional | Sin cambios oficiales |
| CP-028 | Resultado confirmado | Estadísticas actualizadas |
| CP-029 | Corrección de resultado | Estadísticas recalculadas |
| CP-030 | Confirmación repetida | Sin doble contabilización |
| CP-031 | Desempate configurado | Orden correcto |
| CP-032 | Acumulación disciplinaria | Sanción según reglamento |
| CP-033 | Sanción automática repetida | Sin duplicados |
| CP-034 | Deportista suspendido | Elegibilidad restringida |
| CP-035 | Partido aplazado | Sin consumo indebido de sanción |
| CP-036 | Campeonato privado | No disponible públicamente |
| CP-037 | Campeonato publicado | Consulta pública disponible |
| CP-038 | Observación interna | No aparece públicamente |
| CP-039 | Acta privada | Acceso público rechazado |
| CP-040 | Datos privados de menor | No aparecen públicamente |
| CP-041 | Marcador de baloncesto | Validación específica |
| CP-042 | Resultado por sets | Validación específica |
| CP-043 | Cambio de organización | Sin datos privados anteriores |
| CP-044 | Revocación de permisos | Operación posterior rechazada |
| CP-045 | Restauración de respaldo | Datos recuperados y verificados |

Los casos son escenarios iniciales de referencia.

Cada caso deberá refinarse con precondiciones,
datos, pasos, resultados y trazabilidad.

## 23. Gestión de defectos

Cada defecto deberá registrar:

- Identificador.
- Título.
- Descripción.
- Historia relacionada.
- Entorno.
- Precondiciones.
- Pasos de reproducción.
- Resultado esperado.
- Resultado obtenido.
- Evidencias.
- Severidad.
- Prioridad.
- Estado.
- Responsable.

Severidades propuestas:

- CRITICAL.
- HIGH.
- MEDIUM.
- LOW.

Estados propuestos:

- OPEN.
- IN_PROGRESS.
- FIXED.
- RETEST.
- REOPENED.
- CLOSED.

## 24. Cobertura

La cobertura será un indicador complementario.

Se propone una cobertura de ramas del 80 por ciento
para módulos críticos de negocio.

El objetivo deberá validarse durante
la configuración de las pruebas.

No se excluirán archivos únicamente
para incrementar artificialmente la cobertura.

Se priorizarán comportamientos críticos,
casos negativos y condiciones límite.

## 25. Integración continua

GitHub Actions deberá ejecutar según corresponda:

- Instalación reproducible.
- Lint.
- Comprobación de tipos.
- Pruebas unitarias.
- Pruebas de integración.
- Compilación.
- Validación de migraciones.
- Revisión de dependencias.

Las pruebas E2E podrán ejecutarse
en flujos separados según su duración.

Los controles obligatorios deberán aprobarse
antes de integrar cambios en ramas protegidas.

## 26. Criterios de entrada

Una historia podrá iniciar sus pruebas cuando:

- Existan criterios de aceptación.
- Existan datos de prueba.
- El entorno esté disponible.
- Las dependencias necesarias estén preparadas.
- Los riesgos relevantes estén identificados.

## 27. Criterios de salida

Una historia podrá aceptarse cuando:

- Los criterios aplicables estén verificados.
- Las pruebas obligatorias estén aprobadas.
- No existan defectos críticos conocidos.
- Los defectos restantes estén evaluados.
- No existan regresiones bloqueantes.
- La documentación esté actualizada.
- Exista evidencia de verificación.

Los defectos de aislamiento multiempresa
o exposición de datos privados serán bloqueantes.

## 28. Trazabilidad

Se relacionarán:

- RF: Requisitos funcionales.
- RNF: Requisitos no funcionales.
- RN: Reglas de negocio.
- HU: Historias de usuario.
- CA: Criterios de aceptación.
- CP: Casos de prueba.
- DEF: Defectos.
- ADR: Decisiones arquitectónicas.

La trazabilidad específica se completará
durante el refinamiento de cada historia.

## 29. Respaldos y recuperación

Se comprobarán:

- Generación de respaldos.
- Integridad de archivos.
- Restauración de base de datos.
- Restauración de documentos.
- Disponibilidad posterior a recuperación.
- Tiempo de recuperación.
- Pérdida de datos respecto al respaldo.

Los objetivos RPO y RTO deberán validarse
según infraestructura y condiciones comerciales.

## 30. Consideraciones finales

La estrategia evolucionará durante el desarrollo.

Las herramientas y umbrales son propuestas
sujetas a compatibilidad y validación.

Las pruebas deberán aportar evidencia real
sobre el comportamiento del sistema.

Este documento no representa pruebas ejecutadas,
cobertura obtenida ni funcionalidades implementadas.


## Actualización de implementación HU-008

La infraestructura implementada utiliza Vitest tanto en frontend
como en backend, Supertest para integración HTTP y Playwright
para las pruebas de navegador.

Las referencias a Jest corresponden a la planificación original.

Consultar la [guía de pruebas automatizadas](automated-testing.md)
para conocer las versiones, comandos, cobertura y resultados
realmente validados.
