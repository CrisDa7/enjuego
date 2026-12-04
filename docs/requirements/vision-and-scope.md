# EnJuego - Vision y alcance del producto

## 1. Informacion general

- Producto: EnJuego.
- Propietario: CK Systems.
- Version del documento: 1.0.0.
- Estado: Borrador inicial.
- Modelo de negocio: Software como servicio (SaaS).
- Mercado inicial: Ecuador.
- Enfoque: Multiempresa y multideportivo.

## 2. Vision

EnJuego es una plataforma digital para la gestion integral
de campeonatos deportivos, orientada a organizaciones,
ligas, instituciones educativas y organizadores de eventos.

La plataforma centraliza la gestion administrativa,
deportiva y comercial de las competiciones, permitiendo
que los aficionados consulten informacion deportiva
desde un portal publico.

## 3. Objetivo general

Desarrollar una plataforma segura, escalable, configurable
y comercializable para gestionar campeonatos deportivos
de diferentes disciplinas y formatos de competicion.

## 4. Objetivos especificos

- Digitalizar la administracion de campeonatos.
- Reducir el registro manual de informacion.
- Automatizar estadisticas y clasificaciones.
- Permitir reglamentos deportivos configurables.
- Facilitar la inscripcion masiva mediante Excel.
- Centralizar calendarios y resultados.
- Gestionar amonestaciones y sanciones.
- Facilitar el acceso publico a la informacion deportiva.
- Comercializar licencias y suscripciones flexibles.
- Garantizar el aislamiento entre organizaciones.

## 5. Clientes potenciales

- Ligas deportivas barriales.
- Ligas deportivas cantonales.
- Organizadores de campeonatos.
- Instituciones educativas.
- Universidades.
- Empresas.
- Clubes deportivos.
- Asociaciones deportivas.
- Organizadores de competiciones privadas.

## 6. Actores iniciales

### SUPER_ADMIN

Representa a CK Systems y administra la plataforma,
organizaciones, usuarios, licencias y suscripciones.

### ADMIN

Representa al presidente u organizador autorizado.
Administra los campeonatos y recursos deportivos
de su organizacion.

### Visitante publico

Consulta campeonatos, equipos, resultados, calendarios
y estadisticas sin necesidad de autenticarse.

## 7. Actores futuros

- Delegado de equipo.
- Arbitro.
- Vocal.
- Secretario.
- Coordinador deportivo.
- Responsable de disciplina.

La arquitectura de autorizacion debe permitir incorporar
nuevos roles y permisos sin redisenar el sistema.

## 8. Alcance funcional inicial

### Gestion de plataforma

- Autenticacion.
- Usuarios.
- Roles y permisos.
- Organizaciones.
- Planes comerciales.
- Licencias y suscripciones.
- Pagos y renovaciones.
- Prorrogas y periodos de gracia.
- Auditoria.

### Gestion deportiva

- Disciplinas deportivas.
- Campeonatos.
- Temporadas.
- Categorias.
- Reglamentos configurables.
- Equipos.
- Deportistas.
- Inscripciones.
- Importacion y exportacion Excel.
- Escenarios deportivos.
- Arbitros.
- Grupos.
- Sorteos.
- Fases.
- Cruces.
- Jornadas.
- Calendarios.
- Partidos.
- Resultados.
- Actas.
- Observaciones publicas e internas.
- Estadisticas.
- Amonestaciones.
- Sanciones.
- Apelaciones.
- Reportes.
- Historial deportivo.

### Portal publico

- Pagina de inicio.
- Campeonatos destacados.
- Directorio de campeonatos.
- Busqueda y filtros.
- Paginas de organizaciones.
- Calendarios y resultados.
- Tablas de posiciones.
- Cruces eliminatorios.
- Estadisticas por disciplina.
- Plantillas de equipos.
- Informacion disciplinaria autorizada.
- Reglamentos publicados.
- Historial de campeonatos.

## 9. Enfoque multideportivo

El sistema dispondra de un nucleo comun de competiciones
y mecanismos especializados por disciplina deportiva.

Se contempla la incorporacion progresiva de:

- Futbol.
- Indor.
- Futbol sala.
- Baloncesto.
- Voleibol.
- Ecuavoley.
- Otras disciplinas deportivas.

Los organizadores podran configurar los parametros
permitidos por cada disciplina.

La incorporacion de nuevas disciplinas no debe requerir
el redisenio completo de la plataforma.

## 10. Formatos de competicion

- Todos contra todos.
- Ida y vuelta.
- Eliminacion directa.
- Fase de grupos.
- Grupos con eliminacion directa.
- Formatos mixtos compatibles con el motor deportivo.

Los organizadores podran configurar grupos, clasificados,
criterios de desempate y cruces segun las capacidades
del formato seleccionado.

## 11. Modelo comercial

La plataforma permitira comercializar:

- Suscripciones mensuales.
- Licencias por campeonato.
- Suscripciones anuales.
- Planes institucionales.
- Ampliaciones y servicios adicionales.

Los precios, vigencias, capacidades, descuentos y
periodos de gracia seran configurables por CK Systems.

Las cuentas de usuario seran independientes de las
licencias comerciales.

Una licencia vencida restringira las operaciones de
escritura correspondientes, sin eliminar automaticamente
la informacion deportiva ni impedir el acceso al historial.

La conservacion de datos y el acceso historico estaran
sujetos a las condiciones contractuales y de privacidad.

No se contempla inicialmente la venta de licencias
de por vida ni la transferencia del codigo fuente.

## 12. Identidad visual

### Portal publico

- Estilo deportivo.
- Fondo oscuro.
- Verde neon como color de acento.
- Diseno moderno y minimalista.
- Navegacion sencilla.
- Adaptacion a dispositivos moviles.

### Panel administrativo

- Minimal UI Kit.
- Material UI.
- Componentes visualmente consistentes.
- Tablas, formularios y dialogos reutilizables.
- Diseno profesional y responsive.

## 13. Principios del producto

- Seguridad desde el backend.
- Aislamiento entre organizaciones.
- Datos de negocio dinamicos.
- Arquitectura modular.
- Permisos escalables.
- Validacion de informacion.
- Integridad de datos.
- Auditoria de operaciones relevantes.
- Proteccion de datos personales.
- Proteccion especial de datos de menores.
- Pruebas automatizadas.
- Documentacion tecnica.
- Mantenimiento continuo.

## 14. Fuera del alcance inicial

- Aplicaciones moviles nativas.
- Transmisiones deportivas en vivo.
- Apuestas deportivas.
- Pasarelas de pago automatizadas.
- Chat entre deportistas.
- Redes sociales internas.
- Inteligencia artificial deportiva.
- Acceso administrativo para todos los deportistas.

Estas funcionalidades podran evaluarse en versiones futuras.

## 15. Criterios generales de exito

- Una organizacion puede gestionar sus competiciones
  sin acceder a informacion privada de otras organizaciones.
- Los organizadores pueden configurar reglamentos compatibles.
- Los deportistas pueden inscribirse mediante Excel.
- Los resultados generan estadisticas consistentes.
- Los visitantes pueden consultar competiciones publicadas.
- CK Systems puede gestionar comercialmente las licencias.
- La plataforma permite incorporar nuevas disciplinas,
  organizaciones y roles de manera progresiva.

## 16. Decisiones pendientes

- Precios comerciales definitivos.
- Limites y capacidades de cada plan.
- Politica contractual de conservacion de datos.
- Disciplinas disponibles en la primera version comercial.
- Reglas especializadas de cada disciplina.
- Proveedor de infraestructura de produccion.
- Dominio definitivo.
- Politica de soporte y niveles de servicio.
- Requisitos legales y de privacidad aplicables.
