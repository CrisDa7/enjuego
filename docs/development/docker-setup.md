# Configuracion del entorno Docker

## 1. Informacion general

| Campo | Valor |
|---|---|
| Proyecto | EnJuego |
| Empresa | CK Systems |
| Historia de usuario | HU-005 |
| Sprint | Sprint 1 - Fundamentos tecnicos |
| Entorno | Desarrollo local |
| Proyecto Docker Compose | enjuego-platform |

## 2. Objetivo

Proporcionar un entorno de desarrollo integrado,
portable y reproducible para el frontend, backend
y base de datos de EnJuego.

El entorno utiliza Docker Compose para administrar
los servicios, redes, configuraciones y volumenes.

## 3. Tecnologias y versiones

| Tecnologia | Version |
|---|---|
| Node.js | 24.23.0 |
| npm de compilacion | 11.19.1 |
| PostgreSQL | 16.16 |
| Nginx | 1.30.8 |
| Prisma | 7.10.1 |
| Frontend | React, TypeScript y MUI |
| Backend | NestJS |
| Arquitectura | linux/amd64 validada |

Las imagenes base estan fijadas mediante digest.

Las actualizaciones de paquetes realizadas durante
la construccion pueden variar segun el estado de
los repositorios. Por tanto, fijar los digest base
no garantiza una reconstruccion binaria identica.

## 4. Estructura de archivos

    enjuego/
    ├── backend/
    │   ├── .dockerignore
    │   ├── .env.example
    │   └── Dockerfile
    ├── frontend/
    │   ├── .dockerignore
    │   ├── Dockerfile
    │   └── nginx/
    │       └── default.conf
    ├── infra/
    │   ├── .env.example
    │   ├── compose.yaml
    │   └── postgres/
    │       └── Dockerfile
    └── docs/
        └── development/
            └── docker-setup.md

## 5. Arquitectura de servicios

El frontend sirve los archivos compilados de React
mediante Nginx.

Nginx redirige las solicitudes /api/ hacia el backend.

El backend utiliza NestJS y Prisma para acceder
a PostgreSQL mediante la red interna de Docker.

| Servicio | Puerto local | Puerto interno |
|---|---|---|
| Frontend | 3045 | 80 |
| Backend | 5056 | 3000 |
| PostgreSQL | 5438 | 5432 |

Los puertos publicados estan restringidos a 127.0.0.1.

Los servicios se comunican mediante sus nombres
dentro de la red interna de Docker Compose.

## 6. Requisitos previos

- Git.
- Docker Engine o Docker Desktop.
- Docker Compose v2.
- Node.js 24.23.0 para desarrollo local.
- npm 11.19.1.
- NVM recomendado para administrar Node.js.
- Docker Scout para auditorias de imagenes.

Verificar la disponibilidad de Docker:

    docker info
    docker compose version

## 7. Variables de entorno

Crear el archivo privado infra/.env utilizando
infra/.env.example como referencia.

    cp -n infra/.env.example infra/.env

Configurar una contrasena segura antes de iniciar
los servicios.

| Variable | Proposito |
|---|---|
| POSTGRES_DB | Nombre de la base de datos |
| POSTGRES_USER | Usuario de PostgreSQL |
| POSTGRES_PASSWORD | Contrasena privada |
| POSTGRES_PORT | Puerto local de PostgreSQL |
| BACKEND_PORT | Puerto local del backend |
| FRONTEND_PORT | Puerto local del frontend |

La configuracion actual construye DATABASE_URL
mediante las variables de PostgreSQL.

Utilizar credenciales compatibles con una URL.
Los caracteres reservados requieren codificacion
adecuada antes de construir DATABASE_URL.

Los archivos .env privados no deben incluirse
en el repositorio ni en las imagenes.

La gestion integral de configuracion se ampliara
durante la HU-006.

## 8. Construccion e inicio

Desde la raiz del repositorio:

    docker compose --env-file infra/.env \
      -f infra/compose.yaml config --quiet

    docker compose --env-file infra/.env \
      -f infra/compose.yaml build

    docker compose --env-file infra/.env \
      -f infra/compose.yaml up -d \
      --wait --wait-timeout 180

Docker Compose administra las dependencias
entre PostgreSQL, backend y frontend.

## 9. Verificacion de servicios

Consultar el estado:

    docker compose --env-file infra/.env \
      -f infra/compose.yaml ps

Frontend:

    curl -fsS http://127.0.0.1:3045/

Backend directo:

    curl -fsS http://127.0.0.1:5056/api/v1/health

Backend mediante Nginx:

    curl -fsS http://127.0.0.1:3045/api/v1/health

Disponibilidad de Nginx:

    curl -fsS http://127.0.0.1:3045/healthz

El endpoint health del backend verifica la
disponibilidad de la aplicacion.

No constituye una comprobacion continua de
la disponibilidad de la base de datos.

## 10. Administracion de contenedores

Consultar registros:

    docker compose --env-file infra/.env \
      -f infra/compose.yaml logs --tail=100

Consultar registros del backend:

    docker compose --env-file infra/.env \
      -f infra/compose.yaml logs -f backend

Detener los servicios:

    docker compose --env-file infra/.env \
      -f infra/compose.yaml stop

Iniciar los servicios existentes:

    docker compose --env-file infra/.env \
      -f infra/compose.yaml start

Reiniciar exclusivamente el backend:

    docker compose --env-file infra/.env \
      -f infra/compose.yaml restart backend

No ejecutar operaciones globales de limpieza
que puedan afectar otros proyectos.

## 11. Imagen del backend

El Dockerfile utiliza construccion multietapa.

Etapas:

- Base.
- Compilacion.
- Dependencias de produccion.
- Runtime.

La etapa final incluye el codigo compilado
y las dependencias necesarias para la ejecucion.

Medidas aplicadas:

- Imagen base fijada mediante digest.
- Instalacion mediante npm ci.
- Exclusiones mediante .dockerignore.
- Ejecucion como usuario node.
- Eliminacion de npm y npx del runtime.
- Healthcheck HTTP.
- no-new-privileges mediante Docker Compose.

## 12. Imagen del frontend

El frontend se compila mediante Node.js y npm.

La etapa final utiliza Nginx para servir los
archivos estaticos generados.

Configuraciones:

- Construccion multietapa.
- Soporte de rutas SPA.
- Proxy inverso hacia el backend.
- Compresion gzip.
- Cache de recursos estaticos.
- Cabeceras HTTP de seguridad.
- Healthcheck independiente.
- no-new-privileges mediante Docker Compose.

Nginx conserva su modelo de procesos original.
No se considera un contenedor completamente
ejecutado sin privilegios root.

## 13. Imagen de PostgreSQL

Se utiliza una imagen personalizada basada
en PostgreSQL 16 Alpine.

La imagen actualiza paquetes disponibles
en los repositorios estables de Alpine.

Se sustituye gosu por su-exec para reducir
los hallazgos asociados al binario Go.

Se mantienen los nombres de ejecutables
esperados mediante enlaces simbolicos.

Esta adaptacion es personalizada y no forma
parte de la imagen oficial sin modificaciones.

Debe verificarse nuevamente cuando se
actualice la imagen base de PostgreSQL.

Se ha validado:

- Inicializacion de una instancia temporal.
- Cambio al usuario postgres.
- Ejecucion de consultas.
- Restauracion de respaldo logico.
- Inicio con el volumen original.
- Conexion real mediante Prisma.

## 14. Persistencia de datos

Volumen administrado por Docker Compose:

    enjuego-platform_postgres_data

Ruta interna:

    /var/lib/postgresql/data

La recreacion de contenedores debe conservar
este volumen.

No utilizar docker compose down -v como parte
del procedimiento normal de desarrollo.

La actualizacion de PostgreSQL 16.14 a 16.16
conservo el volumen y el identificador del cluster.

La persistencia de registros de negocio debera
validarse cuando existan tablas y datos reales.

## 15. Respaldo de PostgreSQL

Crear un directorio privado para los respaldos.

    umask 077
    BACKUP="$HOME/backups/enjuego-$(date +%Y%m%d-%H%M%S)"
    mkdir -p "$BACKUP"

Generar respaldo logico:

    docker compose --env-file infra/.env \
      -f infra/compose.yaml exec -T postgres \
      sh -ec 'pg_dump -Fc -U "$POSTGRES_USER" \
      -d "$POSTGRES_DB"' > "$BACKUP/enjuego.dump"

Respaldar roles y configuraciones globales:

    docker compose --env-file infra/.env \
      -f infra/compose.yaml exec -T postgres \
      sh -ec 'pg_dumpall --globals-only \
      -U "$POSTGRES_USER"' > "$BACKUP/globals.sql"

Generar sumas de integridad:

    (
      cd "$BACKUP"
      sha256sum enjuego.dump globals.sql > SHA256SUMS
      sha256sum -c SHA256SUMS
    )

Los respaldos pueden contener informacion sensible.

No compartir globals.sql ni almacenarlo en Git.

## 16. Restauracion y recuperacion

Antes de actualizar PostgreSQL:

1. Generar un respaldo logico.
2. Respaldar las configuraciones globales.
3. Verificar las sumas de integridad.
4. Registrar el volumen y el identificador del cluster.
5. Conservar las imagenes anteriores.
6. Restaurar el respaldo en una instancia aislada.
7. Comparar los inventarios de tablas y registros.
8. Verificar la conexion con el backend.

La prueba realizada utilizo una instancia temporal
sin acceso a la red y sin montar el volumen original.

La restauracion logica fue satisfactoria.

Limitaciones:

- La base de datos aun no contiene tablas de negocio.
- No se ha probado la restauracion de roles globales.
- No se ha validado la equivalencia de datos reales.
- No se ha ensayado una recuperacion completa
  ante perdida del volumen original.

Una reversion de imagenes no sustituye
un procedimiento de recuperacion de datos.

No revertir versiones de PostgreSQL sin
verificar la compatibilidad del almacenamiento.

## 17. Auditoria de seguridad

Auditar las imagenes mediante Docker Scout.

    docker scout cves \
      local://enjuego-backend:0.1.0-dev

    docker scout cves \
      local://enjuego-frontend:0.1.0-dev

    docker scout cves \
      local://enjuego-postgres:16-dev

Para una auditoria de cierre se recomienda
utilizar los identificadores exactos de las
imagenes de los contenedores activos.

## 18. Resultados de seguridad

Fecha de auditoria: 2026-12-05.

| Imagen | Criticas | Altas | Medias | Bajas | Sin desglose | Total |
|---|---:|---:|---:|---:|---:|---:|
| Backend | 0 | 7 | 9 | 43 | 2 | 61 |
| Frontend | 0 | 2 | 0 | 1 | 0 | 3 |
| PostgreSQL | 0 | 2 | 0 | 1 | 0 | 3 |
| Total | 0 | 11 | 9 | 45 | 2 | 67 |

La auditoria inicial registro 254 hallazgos.

La auditoria final registro 67 hallazgos.

La reduccion observada fue del 73.62 por ciento.

La comparacion es orientativa debido a las
diferencias entre los filtros de auditoria.

Los valores representan hallazgos por imagen
y no necesariamente vulnerabilidades unicas.

## 19. Riesgos residuales

| Paquete | CVE | Situacion |
|---|---|---|
| OpenSSL | CVE-2026-107493 | Sin correccion reportada |
| OpenSSL | CVE-2026-84786 | Sin correccion reportada |
| OpenSSL | CVE-2026-107496 | Sin correccion reportada |
| util-linux | CVE-2026-53615 | Sin correccion reportada |
| util-linux | CVE-2026-53613 | Sin correccion reportada |
| zlib | CVE-2026-76844 | Sin correccion reportada |
| glibc | CVE-2026-84243 | Sin correccion reportada |
| BusyBox | CVE-2026-140044 | Correccion reportada en 1.38.0-r9 |
| musl | CVE-2026-107891 | Correccion reportada en 1.2.6-r6 |

BusyBox y musl afectan tanto al frontend
como a PostgreSQL.

Las versiones corregidas no estaban disponibles
en los repositorios estables consultados durante
las comprobaciones realizadas.

Acciones pendientes:

- Revisar actualizaciones de imagenes base.
- Actualizar Docker Scout y repetir auditorias.
- Evaluar la aplicabilidad de cada vulnerabilidad.
- Aplicar correcciones disponibles.
- Revisar los riesgos antes de publicar el sistema.
- Evaluar el endurecimiento adicional de PostgreSQL.

No mezclar repositorios inestables sin evaluar
su compatibilidad y consecuencias.

Los riesgos residuales no se consideran
formalmente aceptados para produccion.

## 20. Validaciones realizadas

- Construccion limpia de las tres imagenes.
- Validacion de configuracion Docker Compose.
- Estado saludable de los tres servicios.
- Conexion real NestJS, Prisma y PostgreSQL.
- Disponibilidad HTTP del backend.
- Disponibilidad HTTP mediante Nginx.
- Respuesta HTTP 200 para rutas publicas.
- Respuesta HTTP 404 para rutas inexistentes.
- Validacion de configuracion Nginx.
- Backend ejecutado sin privilegios root.
- Ausencia de npm y npx en el backend runtime.
- Contenedores sin modo privilegiado.
- Puertos publicados exclusivamente en localhost.
- Conservacion del volumen original.
- Conservacion del identificador del cluster.
- Restauracion logica en instancia aislada.
- Verificacion de integridad SHA-256.
- Auditoria de las imagenes activas.

Las comprobaciones HTTP no sustituyen
las pruebas de interfaz en navegador.

## 21. Alcance y trabajos pendientes

El entorno corresponde al desarrollo local.

No constituye una infraestructura de
produccion completamente endurecida.

Las siguientes historias ampliaran la base tecnica:

- HU-006: Configuracion de variables de entorno.
- HU-007: Calidad de codigo.
- HU-008: Pruebas automatizadas.
- HU-009: Integracion continua.
- HU-010: Manejo global de errores.

El despliegue publico requerira controles
adicionales de seguridad, gestion de secretos,
TLS, observabilidad y recuperacion ante desastres.

---

EnJuego - Un producto de CK Systems.

Ingenieria de software e innovacion digital.


## 22. Integración de variables de entorno

La configuración incorporada mediante HU-006 se documenta en:

[Configuración de variables de entorno](environment-configuration.md).

El runtime del backend Docker utiliza NODE_ENV=production
y APP_ENV=development.

Las variables públicas del frontend se incorporan durante
la construcción de su imagen.

Los contenedores actuales no ejecutan automáticamente
migraciones durante el arranque.

Los resultados de seguridad de las secciones anteriores
corresponden a la auditoría histórica de HU-005.

Los identificadores CVE fueron localizados nuevamente
en los reportes originales durante HU-006.

La situación de seguridad de las imágenes reconstruidas
debe comprobarse mediante una nueva auditoría.

### Reversión de imágenes de aplicación

Antes de reconstruir las imágenes, conservar sus
identificadores y etiquetas de recuperación.

Si se requiere una reversión, utilizar un archivo Compose
de respaldo y un override que seleccione explícitamente
las imágenes anteriores del backend y frontend.

La recreación debe limitarse a esos dos servicios,
sin reconstruir imágenes ni modificar PostgreSQL.

Verificar previamente la configuración mediante
docker compose config --quiet.

No eliminar volúmenes ni revertir PostgreSQL como parte
de este procedimiento.

La existencia de etiquetas de recuperación no demuestra
que se haya ensayado una reversión completa.

## Actualización HU-007

Frontend y backend reconstruidos, auditados y validados.

PostgreSQL conserva su contenedor, imagen y volumen.

Activación: 7/7 comprobaciones HTTP y conexión real a PostgreSQL aprobadas.

Aceptación exclusiva para desarrollo local.

Persisten riesgos residuales antes de producción.

Consulta [calidad de código](code-quality.md).
