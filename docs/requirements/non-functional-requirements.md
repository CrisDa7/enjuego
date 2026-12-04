# EnJuego - Requisitos no funcionales

## 1. Información general

- Producto: EnJuego.
- Propietario: CK Systems.
- Versión: 1.0.0.
- Estado: Borrador para validación.
- Documento relacionado: software-requirements.md.

## 2. Seguridad (SEG)

- RNF-SEG-001: Todas las comunicaciones en producción deberán utilizar HTTPS.
- RNF-SEG-002: Las contraseñas deberán almacenarse mediante algoritmos seguros de hash.
- RNF-SEG-003: La autorización deberá verificarse desde el backend.
- RNF-SEG-004: Las operaciones privadas deberán requerir autenticación.
- RNF-SEG-005: Los permisos deberán aplicar el principio de mínimo privilegio.
- RNF-SEG-006: El sistema deberá prevenir accesos entre organizaciones no autorizadas.
- RNF-SEG-007: Las entradas deberán validarse desde el backend.
- RNF-SEG-008: El sistema deberá protegerse contra inyecciones SQL.
- RNF-SEG-009: El sistema deberá aplicar controles contra XSS.
- RNF-SEG-010: El sistema deberá aplicar controles contra CSRF cuando corresponda.
- RNF-SEG-011: Los intentos de autenticación deberán estar limitados.
- RNF-SEG-012: Las sesiones deberán tener mecanismos de expiración y revocación.
- RNF-SEG-013: Los secretos deberán gestionarse fuera del código fuente.
- RNF-SEG-014: Los archivos cargados deberán validarse por tamaño, tipo y contenido.
- RNF-SEG-015: Las dependencias deberán someterse a análisis de vulnerabilidades.
- RNF-SEG-016: Las operaciones sensibles deberán registrarse en auditoría.
- RNF-SEG-017: Los errores no deberán exponer información interna del sistema.
- RNF-SEG-018: La API deberá aplicar límites de solicitudes según el riesgo.
- RNF-SEG-019: Las exportaciones deberán respetar los permisos del usuario.
- RNF-SEG-020: Los archivos privados deberán requerir autorización para su descarga.
- RNF-SEG-021: Los tokens de recuperación deberán ser temporales y de un solo uso.
- RNF-SEG-022: Los cambios de permisos deberán reflejarse en las autorizaciones posteriores.
- RNF-SEG-023: Las operaciones comerciales deberán verificarse desde el backend.
- RNF-SEG-024: El sistema deberá contemplar controles basados en OWASP ASVS y OWASP Top 10.
- RNF-SEG-025: La autenticación multifactor deberá priorizarse para SUPER_ADMIN.

## 3. Rendimiento (REN)

Los siguientes valores constituyen objetivos iniciales
sujetos a pruebas y validación de infraestructura.

- RNF-REN-001: El percentil 95 de las consultas habituales de la API deberá responder en un máximo de 500 ms bajo la carga de referencia.
- RNF-REN-002: El percentil 95 de las escrituras habituales deberá responder en un máximo de 1000 ms bajo la carga de referencia.
- RNF-REN-003: Las consultas masivas deberán utilizar paginación.
- RNF-REN-004: Las consultas deberán utilizar índices apropiados.
- RNF-REN-005: Las imágenes públicas deberán optimizarse para la web.
- RNF-REN-006: El frontend deberá utilizar carga diferida cuando resulte conveniente.
- RNF-REN-007: Las operaciones masivas deberán mostrar indicadores de progreso.
- RNF-REN-008: Las importaciones extensas no deberán bloquear las consultas públicas.
- RNF-REN-009: Las estadísticas deberán calcularse eficientemente.
- RNF-REN-010: El portal público deberá aspirar a un LCP de 2,5 segundos o menos en el percentil 75 de visitas.
- RNF-REN-011: El sistema deberá evitar consultas repetitivas innecesarias.
- RNF-REN-012: Las tablas administrativas deberán soportar paginación, búsqueda y filtros.
- RNF-REN-013: La carga de referencia inicial deberá incluir pruebas con 100 usuarios concurrentes.
- RNF-REN-014: Los objetivos de rendimiento deberán verificarse mediante pruebas de carga.

Las operaciones masivas, exportaciones y generación de
reportes tendrán objetivos específicos independientes.

## 4. Escalabilidad (ESC)

- RNF-ESC-001: La arquitectura deberá permitir incorporar nuevas organizaciones sin duplicar la aplicación.
- RNF-ESC-002: La arquitectura deberá permitir incorporar nuevas disciplinas deportivas.
- RNF-ESC-003: Los roles y permisos deberán ser extensibles.
- RNF-ESC-004: Los planes comerciales deberán ser configurables.
- RNF-ESC-005: Los módulos deberán mantener responsabilidades claramente delimitadas.
- RNF-ESC-006: La infraestructura deberá permitir aumentar recursos según la demanda.
- RNF-ESC-007: El almacenamiento de archivos deberá poder migrarse a servicios especializados.
- RNF-ESC-008: La arquitectura deberá permitir incorporar mecanismos de caché.
- RNF-ESC-009: Las tareas de larga duración deberán poder ejecutarse de forma asíncrona.
- RNF-ESC-010: Las integraciones externas deberán mantenerse desacopladas del núcleo deportivo.
- RNF-ESC-011: El sistema deberá permitir ampliar capacidades sin modificar los datos históricos.

## 5. Disponibilidad (DIS)

- RNF-DIS-001: El servicio deberá aspirar a una disponibilidad mensual inicial del 99,5%.
- RNF-DIS-002: Los mantenimientos programados deberán comunicarse oportunamente.
- RNF-DIS-003: La infraestructura deberá contar con verificaciones de salud.
- RNF-DIS-004: Los fallos de servicios externos deberán gestionarse de forma controlada.
- RNF-DIS-005: El sistema deberá mostrar mensajes comprensibles ante interrupciones.
- RNF-DIS-006: Los despliegues deberán disponer de mecanismos de reversión.
- RNF-DIS-007: Las interrupciones relevantes deberán registrarse.
- RNF-DIS-008: La disponibilidad deberá medirse mediante monitoreo.

El objetivo de disponibilidad no constituye todavía
un acuerdo contractual de nivel de servicio.

## 6. Usabilidad (USA)

- RNF-USA-001: La interfaz inicial deberá estar disponible en español.
- RNF-USA-002: El portal público deberá utilizar la identidad visual de EnJuego.
- RNF-USA-003: El panel administrativo deberá utilizar Minimal UI Kit y Material UI.
- RNF-USA-004: Los componentes administrativos deberán mantener consistencia visual.
- RNF-USA-005: Los formularios deberán identificar los campos obligatorios.
- RNF-USA-006: Los errores de validación deberán mostrarse de forma comprensible.
- RNF-USA-007: Las operaciones destructivas deberán solicitar confirmación.
- RNF-USA-008: Las operaciones prolongadas deberán mostrar su estado.
- RNF-USA-009: Las tablas deberán mostrar estados vacíos, carga y error.
- RNF-USA-010: La navegación deberá mantener una jerarquía clara.
- RNF-USA-011: El portal público deberá evitar saturación visual.
- RNF-USA-012: Los campeonatos deberán poder localizarse mediante búsqueda y filtros.
- RNF-USA-013: Los formularios complejos podrán organizarse en pasos.
- RNF-USA-014: Las importaciones deberán mostrar errores por fila y columna.
- RNF-USA-015: Los mensajes comerciales deberán explicar las restricciones de licencia.
- RNF-USA-016: Las operaciones exitosas deberán mostrar retroalimentación.
- RNF-USA-017: Las fechas y valores monetarios deberán utilizar formatos adecuados para Ecuador.
- RNF-USA-018: La interfaz deberá adaptarse a dispositivos móviles.

## 7. Accesibilidad (ACC)

- RNF-ACC-001: La interfaz deberá aspirar al cumplimiento de WCAG 2.2 nivel AA.
- RNF-ACC-002: Los componentes interactivos deberán permitir navegación por teclado.
- RNF-ACC-003: Los elementos interactivos deberán mostrar indicadores de foco.
- RNF-ACC-004: Los textos deberán mantener contraste suficiente.
- RNF-ACC-005: Las imágenes informativas deberán disponer de texto alternativo.
- RNF-ACC-006: Los formularios deberán disponer de etiquetas accesibles.
- RNF-ACC-007: La información no deberá depender exclusivamente del color.
- RNF-ACC-008: Los diálogos deberán gestionar correctamente el foco.
- RNF-ACC-009: Las tablas deberán mantener una estructura semántica accesible.
- RNF-ACC-010: Los mensajes importantes deberán ser accesibles para tecnologías de asistencia.

## 8. Mantenibilidad (MAN)

- RNF-MAN-001: El código deberá organizarse mediante módulos.
- RNF-MAN-002: El frontend y backend deberán utilizar TypeScript.
- RNF-MAN-003: El código deberá cumplir estándares de lint y formato.
- RNF-MAN-004: La lógica de negocio deberá centralizarse en el backend.
- RNF-MAN-005: Los componentes reutilizables deberán evitar duplicación innecesaria.
- RNF-MAN-006: Los datos de negocio configurables no deberán estar hardcodeados.
- RNF-MAN-007: La API deberá contar con documentación OpenAPI.
- RNF-MAN-008: Los cambios de base de datos deberán utilizar migraciones versionadas.
- RNF-MAN-009: Las decisiones arquitectónicas relevantes deberán documentarse.
- RNF-MAN-010: Las funcionalidades deberán vincularse con requisitos y pruebas.
- RNF-MAN-011: El código deberá mantenerse bajo control de versiones.
- RNF-MAN-012: Las dependencias deberán contar con versiones reproducibles.
- RNF-MAN-013: La configuración deberá diferenciar desarrollo, pruebas y producción.
- RNF-MAN-014: Los cambios deberán revisarse antes de integrarse.
- RNF-MAN-015: Los módulos deportivos deberán disponer de contratos de integración definidos.

## 9. Integridad de datos (INT)

- RNF-INT-001: La base de datos deberá utilizar restricciones de integridad referencial.
- RNF-INT-002: Las operaciones críticas deberán ejecutarse mediante transacciones.
- RNF-INT-003: Las importaciones deberán evitar registros parciales.
- RNF-INT-004: Las operaciones repetidas no deberán duplicar resultados ni pagos.
- RNF-INT-005: Las estadísticas deberán corresponder a resultados oficiales.
- RNF-INT-006: Las correcciones deberán mantener trazabilidad.
- RNF-INT-007: Las operaciones concurrentes deberán evitar inconsistencias.
- RNF-INT-008: Los registros históricos deberán conservar su contexto original.
- RNF-INT-009: Los reglamentos deberán mantener versiones identificables.
- RNF-INT-010: Las operaciones monetarias deberán utilizar representación decimal exacta.
- RNF-INT-011: Las fechas y horas deberán gestionarse de forma consistente.
- RNF-INT-012: Los cambios comerciales no deberán eliminar información deportiva.
- RNF-INT-013: Las estadísticas deberán poder reconstruirse desde los registros oficiales.
- RNF-INT-014: Las restricciones deportivas deberán revalidarse antes de confirmar operaciones.

## 10. Privacidad (PRI)

- RNF-PRI-001: El sistema deberá considerar la Ley Orgánica de Protección de Datos Personales de Ecuador y normativa aplicable.
- RNF-PRI-002: La recopilación de información deberá limitarse a datos necesarios.
- RNF-PRI-003: Los datos privados no deberán exponerse mediante la API pública.
- RNF-PRI-004: Los números de identificación no deberán mostrarse públicamente.
- RNF-PRI-005: Los datos de contacto privados no deberán publicarse.
- RNF-PRI-006: Las fechas completas de nacimiento no deberán publicarse por defecto.
- RNF-PRI-007: Los datos de menores deberán contar con medidas reforzadas de protección.
- RNF-PRI-008: La publicación de fotografías deberá respetar las bases legales aplicables.
- RNF-PRI-009: El sistema deberá permitir atender solicitudes relacionadas con derechos de protección de datos.
- RNF-PRI-010: Los periodos de conservación deberán establecerse mediante políticas documentadas.
- RNF-PRI-011: Los entornos de prueba deberán utilizar datos ficticios o adecuadamente anonimizados.
- RNF-PRI-012: Los archivos de respaldo deberán protegerse contra accesos no autorizados.
- RNF-PRI-013: Los registros de auditoría deberán minimizar datos personales innecesarios.
- RNF-PRI-014: Las responsabilidades de CK Systems y las organizaciones deberán definirse contractualmente.
- RNF-PRI-015: La publicación de información de menores deberá permanecer restringida por defecto.

## 11. Recuperación y respaldos (REC)

- RNF-REC-001: La base de datos deberá contar con respaldos automatizados.
- RNF-REC-002: Los archivos deportivos y documentos deberán incluirse en la estrategia de respaldo.
- RNF-REC-003: Los respaldos deberán almacenarse fuera de la infraestructura principal.
- RNF-REC-004: Los respaldos deberán cifrarse y protegerse mediante controles de acceso.
- RNF-REC-005: El objetivo inicial de pérdida máxima de datos será de 24 horas (RPO).
- RNF-REC-006: El objetivo inicial de recuperación será de 8 horas (RTO).
- RNF-REC-007: Los procedimientos de restauración deberán documentarse.
- RNF-REC-008: Las restauraciones deberán probarse periódicamente.
- RNF-REC-009: Los fallos de respaldo deberán generar alertas.
- RNF-REC-010: La retención de respaldos deberá ajustarse a las políticas de privacidad.

## 12. Compatibilidad y portabilidad (COM)

- RNF-COM-001: La aplicación deberá funcionar en versiones recientes de Chrome, Firefox, Edge y Safari.
- RNF-COM-002: La interfaz deberá adaptarse desde resoluciones móviles de 360 píxeles.
- RNF-COM-003: La aplicación deberá soportar pantallas de escritorio y tabletas.
- RNF-COM-004: Las tablas extensas deberán ofrecer alternativas de navegación en pantallas pequeñas.
- RNF-COM-005: El backend deberá poder ejecutarse mediante contenedores.
- RNF-COM-006: El entorno de desarrollo deberá ser reproducible.
- RNF-COM-007: Las importaciones y exportaciones deberán soportar archivos XLSX.
- RNF-COM-008: La arquitectura deberá evitar dependencias innecesarias de un proveedor de infraestructura.

## 13. Observabilidad (OBS)

- RNF-OBS-001: El backend deberá generar registros estructurados.
- RNF-OBS-002: Los errores deberán disponer de identificadores de seguimiento.
- RNF-OBS-003: El sistema deberá registrar métricas de rendimiento.
- RNF-OBS-004: La infraestructura deberá monitorear disponibilidad.
- RNF-OBS-005: Los errores críticos deberán generar alertas operativas.
- RNF-OBS-006: Los registros no deberán contener contraseñas, tokens ni secretos.
- RNF-OBS-007: Las tareas automatizadas deberán registrar sus resultados.
- RNF-OBS-008: Los errores de importación deberán poder diagnosticarse.
- RNF-OBS-009: Los registros deberán contar con políticas de conservación.
- RNF-OBS-010: Los procesos comerciales automáticos deberán ser auditables.

## 14. Calidad y pruebas (CAL)

- RNF-CAL-001: Las reglas de negocio críticas deberán disponer de pruebas unitarias.
- RNF-CAL-002: Los módulos deberán disponer de pruebas de integración.
- RNF-CAL-003: Los flujos comerciales críticos deberán disponer de pruebas de extremo a extremo.
- RNF-CAL-004: El aislamiento entre organizaciones deberá verificarse mediante pruebas negativas.
- RNF-CAL-005: Las reglas deportivas deberán probarse con escenarios normales y excepcionales.
- RNF-CAL-006: Las importaciones deberán probarse con archivos válidos e inválidos.
- RNF-CAL-007: Las restricciones comerciales deberán probarse en todos los estados de licencia.
- RNF-CAL-008: Los cambios de resultados deberán probar el recálculo de estadísticas.
- RNF-CAL-009: Los módulos críticos tendrán como objetivo inicial una cobertura de ramas del 80%.
- RNF-CAL-010: La integración continua deberá ejecutar verificaciones automatizadas.
- RNF-CAL-011: Los errores críticos conocidos deberán impedir una publicación a producción.
- RNF-CAL-012: Los criterios de aceptación deberán verificarse antes de cerrar funcionalidades.
- RNF-CAL-013: Las migraciones deberán probarse antes de ejecutarse en producción.
- RNF-CAL-014: Las funcionalidades públicas deberán probarse en dispositivos móviles.
- RNF-CAL-015: La cobertura de código no sustituirá las pruebas basadas en riesgos.

## 15. Internacionalización y configuración (CFG)

- RNF-CFG-001: La moneda comercial inicial será USD.
- RNF-CFG-002: La zona horaria inicial será America/Guayaquil.
- RNF-CFG-003: Las marcas temporales deberán almacenarse de forma consistente en UTC.
- RNF-CFG-004: Las organizaciones podrán utilizar zonas horarias configurables cuando se habiliten.
- RNF-CFG-005: Los textos deberán permitir una futura internacionalización.
- RNF-CFG-006: Los parámetros comerciales deberán administrarse sin modificar el código.
- RNF-CFG-007: Los parámetros deportivos deberán configurarse dentro de capacidades compatibles.
- RNF-CFG-008: Las capacidades habilitadas deberán poder controlarse por plan comercial.

## 16. Validación de objetivos

Los objetivos cuantitativos de rendimiento, disponibilidad,
recuperación y cobertura son propuestas iniciales.

Deberán validarse considerando:

- Infraestructura seleccionada.
- Presupuesto operativo.
- Volumen esperado de organizaciones.
- Cantidad de deportistas.
- Concurrencia de visitantes.
- Complejidad de competiciones.
- Condiciones contractuales.
- Resultados de pruebas automatizadas.

Los requisitos legales deberán revisarse antes de utilizar
datos personales reales en producción.

Este documento no certifica cumplimiento ni implica
que los controles estén implementados.
