# HU-011 - Creación del primer SUPER_ADMIN

## 1. Información general

- Proyecto: EnJuego.
- Propietario: CK Systems.
- Sprint: 2 - Autenticación y autorización.
- Historia: HU-011.
- Prioridad: MUST.
- Rama: feature/initial-super-admin.
- Validación local: 10 de diciembre de 2026.
- Estado: implementación y validación local completadas.
- Integración remota: pendiente de Pull Request y CI.

## 2. Objetivo

Proporcionar un procedimiento administrativo privado para crear
el primer SUPER_ADMIN de EnJuego de manera segura, auditable,
transaccional y no repetible.

La inicialización requiere acceso autorizado al entorno de
ejecución del backend.

No se proporciona un formulario público, endpoint HTTP,
contraseña predeterminada ni creación automática de usuarios
durante el inicio de la aplicación.

## 3. Arquitectura

Componentes implementados:

- bootstrap-input.ts: validación de datos.
- password-policy.ts: política inicial de contraseñas.
- password.service.ts: hash y verificación Argon2id.
- initial-roles.ts: catálogo inicial de roles.
- initial-role-assignment.ts: asignación global inicial.
- bootstrap.service.ts: coordinación transaccional.
- bootstrap-command.ts: lógica del comando administrativo.
- bootstrap-terminal.ts: interacción con terminal.
- bootstrap.module.ts: contexto privado NestJS.
- bootstrap.cli.ts: punto de entrada del ejecutable.

BootstrapModule permanece separado de AppModule.

La inicialización no crea un servidor HTTP.

## 4. Modelo de persistencia

Tablas incorporadas:

| Tabla | Responsabilidad |
| --- | --- |
| users | Identidades y credenciales |
| roles | Catálogo de roles |
| role_assignments | Asignaciones administrativas |
| bootstrap_state | Registro único de inicialización |
| audit_logs | Trazabilidad administrativa |

Migración inicial:

prisma/migrations/20261208021830_initial_identity/migration.sql

Se utilizan identificadores UUID para las entidades de negocio,
fechas UTC, claves foráneas y restricciones de integridad.

Las restricciones SQL adicionales protegen:

- Normalización del correo.
- Identificador único de bootstrap.
- Alcance GLOBAL sin organización.
- Coherencia del estado de revocación.
- Unicidad de asignaciones globales activas.
- Alcance inicial de auditoría.

Las restricciones organizacionales deberán ampliarse cuando
existan las entidades y relaciones correspondientes.

## 5. Roles iniciales

SUPER_ADMIN:

- Rol protegido del sistema.
- Estado activo.
- Alcance inicial GLOBAL.
- Representa la administración de plataforma.

ADMIN:

- Rol protegido del sistema.
- Estado activo.
- Preparado para administración organizacional.
- No se crea una cuenta ADMIN durante el bootstrap.
- No se habilitan asignaciones organizacionales todavía.

Los roles existentes válidos se reutilizan sin sobrescribirlos.
Los roles incompatibles o deshabilitados no se reactivan
automáticamente.

El alcance GLOBAL no implica autorización universal.
Los permisos explícitos y sus controles pertenecen a historias
posteriores de autenticación y autorización.

## 6. Validación de identidad

- Nombre y apellido obligatorios.
- Longitud máxima de nombres: 100 unidades UTF-16.
- Correo ASCII válido, máximo 254 caracteres.
- Normalización de correo mediante trim y minúsculas.
- Correo único en PostgreSQL.
- Contraseña de 15 a 128 caracteres Unicode.
- Confirmación exacta de contraseña.
- Rechazo de campos desconocidos.
- Rechazo de contraseñas localmente prohibidas.
- Rechazo de contraseñas formadas por un único carácter repetido.

El estado, rol y alcance no son campos configurables por
el operador durante la inicialización.

La cuenta inicial se crea con estado ACTIVE.
emailVerifiedAt y lastLoginAt permanecen nulos.

## 7. Protección de contraseñas

Algoritmo: Argon2id nativo de Node.js.

| Parámetro | Valor |
| --- | --- |
| Versión Argon2 | 19 |
| Memoria | 65536 KiB |
| Iteraciones | 3 |
| Paralelismo | 1 |
| Salt | 16 bytes aleatorios |
| Hash | 32 bytes |
| Formato | PHC |

Se utiliza derivación asíncrona y timingSafeEqual.

No se almacenan contraseñas en texto plano.
La contraseña no se recibe mediante argumentos CLI.
La entrada de contraseña y confirmación permanece oculta.

Se verificó el vector criptográfico en Ubuntu y Docker
utilizando Node.js 24.23.0.

Las mediciones individuales fueron 183 ms y 242 ms,
respectivamente. No representan una prueba de carga.

La lista local de contraseñas prohibidas es limitada.
Debe ampliarse antes de producción.

## 8. Transacción de inicialización

El procedimiento realiza:

1. Validar los datos.
2. Generar el hash antes de abrir la transacción.
3. Adquirir pg_advisory_xact_lock(1162758725, 11).
4. Comprobar BootstrapState.
5. Comprobar que no existen usuarios.
6. Crear o reutilizar los roles iniciales.
7. Crear el usuario ACTIVE.
8. Asignar SUPER_ADMIN con alcance GLOBAL.
9. Registrar BootstrapState.
10. Registrar el evento de auditoría.
11. Confirmar la transacción.

Configuración:

- Aislamiento: ReadCommitted.
- Espera máxima de transacción: 5000 ms.
- Timeout de transacción: 15000 ms.

Si falla una operación de persistencia, se revierte la
transacción completa.

El bloqueo transaccional y la unicidad de BootstrapState
impiden completar dos inicializaciones concurrentes.

La desactivación del primer usuario no habilita nuevamente
el procedimiento.

No debe eliminarse el registro de bootstrap para recuperar
acceso a la plataforma.

## 9. Auditoría

Acción: INITIAL_SUPER_ADMIN_CREATED.

Recurso: User.

Motivo: SYSTEM_BOOTSTRAP.

Se registra:

- Identificador del usuario creado.
- Identificador de asignación.
- Rol SUPER_ADMIN.
- Alcance GLOBAL.
- Identificador de trazabilidad.
- Fecha de creación.

actorUserId es nulo porque todavía no existe un actor
autenticado que ejecute la operación.

No se registran contraseñas, hashes ni tokens en el evento.

Si falla la escritura de auditoría, toda la creación
del administrador se revierte.

## 10. Comando administrativo

Comando disponible desde el directorio backend:

    npm run admin:bootstrap

Requisitos previos:

- Entorno autorizado y destino PostgreSQL verificado.
- Respaldo conforme al procedimiento de despliegue.
- Migraciones aplicadas correctamente.
- Backend compilado.
- Terminal interactiva.

El comando solicita nombre, apellido, correo,
contraseña y confirmación de contraseña.

La persistencia requiere confirmación explícita mediante "si".

Códigos de salida:

- 0: creación correcta o cancelación voluntaria.
- 1: rechazo o error controlado.
- 130: interrupción de la entrada.

El código 0 por sí solo no demuestra que se creó una cuenta.
Debe comprobarse el mensaje de resultado.

En caso de resultado incierto, verificar el estado persistido
antes de reintentar.

No registrar ni compartir las credenciales del administrador.

## 11. Despliegue y migraciones

La migración versionada debe aplicarse mediante un entorno
autorizado que disponga de Prisma CLI y acceso a la base
de datos seleccionada.

El comando de migración disponible en backend es:

    npm run db:migrate:deploy

Este comando no debe ejecutarse contra una base de datos
sin verificar previamente su identidad y autorización.

La imagen runtime no contiene npm ni npx.

El ejecutable compilado disponible dentro de la imagen es:

    node /app/dist/modules/identity/bootstrap/bootstrap.cli.js

El procedimiento operativo de producción deberá proporcionar
un entorno separado para ejecutar las migraciones y utilizar
la imagen correspondiente a la versión aprobada del backend.

Durante HU-011 no se han aplicado migraciones a la base de
datos de desarrollo ni se han creado cuentas administrativas
reales.

## 12. Pruebas automatizadas

Resultados de la regresión local:

| Suite | Aprobadas |
| --- | ---: |
| Configuración | 70 |
| Frontend | 151 |
| Backend unitario | 265 |
| Integración HTTP | 57 |
| PostgreSQL | 29 |
| Playwright | 11 |
| Terminal real | 5 |
| Total | 588 |

Incremento respecto a HU-010: 143 comprobaciones.

El total comprende 518 ejecuciones de pruebas y 70
comprobaciones de configuración. No equivale a 588 casos
funcionales del catálogo maestro.

Se verificaron:

- Validación de entradas y credenciales.
- Compatibilidad y verificación Argon2id.
- Creación y reutilización de roles.
- Asignaciones administrativas.
- Restricciones de la migración.
- Persistencia real.
- Inicialización concurrente.
- Rechazo de inicialización repetida.
- Rollback ante fallo de auditoría.
- Cancelación administrativa.
- Interrupción de terminal.
- Ocultación de contraseñas.
- Regresión frontend y HTTP.

Las pruebas PostgreSQL y CLI utilizan contenedores temporales,
red privada y credenciales ficticias o aleatorias.

## 13. Cobertura

| Métrica | Frontend | Backend | HTTP |
| --- | ---: | ---: | ---: |
| Sentencias | 46.61% | 89.09% | 73.88% |
| Ramas | 56.13% | 94.81% | 74.77% |
| Funciones | 33.19% | 89.70% | 78.57% |
| Líneas | 48.09% | 88.95% | 74.24% |

Todos los umbrales establecidos fueron superados.

Diez archivos de identidad utilizados exclusivamente por
el procedimiento administrativo fueron excluidos del informe
HTTP, no del informe unitario.

Los servicios compartidos deberán reincorporarse al alcance
HTTP cuando sean utilizados por la API de autenticación.

No se redujeron los umbrales.

## 14. Reproducción de pruebas

Desde la raíz del repositorio:

    docker build -t enjuego-backend:hu011-cli-test backend

    ENJUEGO_TEST_BACKEND_IMAGE=enjuego-backend:hu011-cli-test \
      npm run verify

El laboratorio requiere Docker, Node.js y Python 3.

Debe utilizarse una imagen construida desde el código
correspondiente a la revisión que se desea probar.

El pipeline CI construye sus propias imágenes candidatas.

## 15. Seguridad y limitaciones

Las seis auditorías npm reportaron cero vulnerabilidades.

Los tres lockfiles permanecieron intactos.

La imagen candidata fue verificada con usuario no root
y sin npm ni npx.

La auditoría npm no sustituye un escaneo de vulnerabilidades
de las imágenes Docker ni una auditoría integral de seguridad.

Limitaciones y requisitos pendientes:

- Inicio de sesión y sesiones autenticadas.
- Autorización efectiva mediante permisos explícitos.
- Protección contra intentos repetidos de autenticación.
- Ampliación de la lista de contraseñas comprometidas.
- Pruebas de rendimiento bajo concurrencia.
- Autenticación multifactor para SUPER_ADMIN.
- Gestión de recuperación administrativa.
- Escaneo de imágenes antes de producción.
- Procedimiento operativo definitivo de despliegue.
- Integración remota mediante GitHub Actions.

La protección de bootstrap presupone la integridad de la base
de datos y el control de acceso al entorno administrativo.

No protege frente a un operador con capacidad de modificar
arbitrariamente la base de datos.

HU-011 no habilita todavía el inicio de sesión.

## 16. Criterios de cierre

La historia podrá cerrarse cuando:

- Se aprueben las pruebas y auditorías locales.
- La documentación quede versionada.
- La rama sea publicada.
- GitHub Actions apruebe los controles requeridos.
- El Pull Request sea integrado en develop.
- Se actualice el registro maestro de gestión.
