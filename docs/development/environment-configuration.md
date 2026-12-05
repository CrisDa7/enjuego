# Configuración de variables de entorno

Proyecto: EnJuego
Empresa: CK Systems
Historia de usuario: HU-006
Sprint: 1
Fecha: 2026-12-05

## 1. Objetivo y alcance

Centralizar, validar y tipar la configuración del sistema,
separando las variables públicas de las privadas.

La configuración inválida debe impedir el arranque del
backend o la compilación del frontend.

Esta implementación comprende:

- Backend NestJS.
- Frontend React y Vite.
- PostgreSQL y Prisma.
- Docker Compose.
- Configuración local y preparación de despliegues.
- Pruebas automatizadas de configuración.

## 2. Arquitectura de configuración

### Backend

    Variables externas y archivo .env local
                    |
            EnvironmentModule
                    |
            Validación con Zod
                    |
              ConfigService
                    |
         NestJS / Prisma / CORS

Archivos principales:

- backend/src/config/environment.module.ts
- backend/src/config/env.schema.ts
- backend/src/config/env.validation.ts
- backend/src/config/url.validation.ts
- backend/src/config/configure-application.ts

### Frontend

    Variables externas y archivos de entorno
                    |
                Vite
                    |
            Validación con Zod
                    |
             __ENJUEGO_ENV__
                    |
            Configuración tipada
                    |
                 React

Archivos principales:

- frontend/config/env.schema.ts
- frontend/config/env.contract.ts
- frontend/config/url.validation.ts
- frontend/src/config/env.ts
- frontend/src/config/env.types.ts
- frontend/src/config-global.ts
- frontend/src/vite-env.d.ts
- frontend/vite.config.ts

Zod se utiliza durante la configuración de Vite,
sin incorporarlo deliberadamente al código del navegador.

## 3. Variables del backend

Archivo de referencia: backend/.env.example.

| Variable | Valor predeterminado | Restricción |
|---|---|---|
| NODE_ENV | development | development, test, production |
| APP_ENV | development | development, test, staging, production |
| HOST | 127.0.0.1 | localhost o dirección IP válida |
| PORT | 3000 | Entero entre 1 y 65535 |
| DATABASE_URL | Sin valor predeterminado | URL PostgreSQL obligatoria |
| DATABASE_CONNECTION_TIMEOUT_MS | 5000 | Entero entre 1000 y 60000 |
| CORS_ORIGINS | localhost y 127.0.0.1, puerto 3039 | Orígenes HTTP o HTTPS válidos |
| PUBLIC_APP_URL | http://localhost:3039 | URL HTTP o HTTPS válida |
| LOG_LEVEL | log | fatal, error, warn, log, debug, verbose |

DATABASE_URL es información privada.

La URL requiere usuario, contraseña, servidor y nombre
de base de datos.

No se acepta el marcador REPLACE_WITH_SECURE_PASSWORD.

La validación de formato no garantiza que la base de datos
esté disponible ni que las credenciales sean correctas.

## 4. Variables del frontend

Archivo de referencia: frontend/.env.example.

| Variable | Valor predeterminado | Uso |
|---|---|---|
| VITE_APP_NAME | EnJuego | Nombre de aplicación |
| VITE_APP_ENV | development | Entorno funcional |
| VITE_API_BASE_URL | /api/v1 | URL base de la API |
| VITE_PUBLIC_APP_URL | Opcional en desarrollo | URL pública |
| DEV_SERVER_HOST | 127.0.0.1 | Host de Vite |
| DEV_SERVER_PORT | 3039 | Puerto de Vite |
| DEV_API_PROXY_TARGET | http://127.0.0.1:5056 | Destino del proxy |

Los entornos funcionales admitidos son:

- development.
- test.
- staging.
- production.

DEV_SERVER_HOST admite localhost, 127.0.0.1 y 0.0.0.0.

DEV_SERVER_PORT debe estar entre 1 y 65535.

El servidor de desarrollo y el servidor preview utilizan
strictPort para evitar cambios silenciosos de puerto.

Las variables VITE_* deben considerarse públicas.

## 5. Variables de infraestructura

Archivo de referencia: infra/.env.example.

| Variable | Ejemplo o valor predeterminado |
|---|---|
| POSTGRES_DB | enjuego_dev |
| POSTGRES_USER | enjuego_app |
| POSTGRES_PASSWORD | Contraseña privada obligatoria |
| POSTGRES_PORT | 5438 |
| BACKEND_PORT | 5056 |
| FRONTEND_PORT | 3045 |
| VITE_DEV_PORT | 3039 |
| DATABASE_CONNECTION_TIMEOUT_MS | 5000 |
| LOG_LEVEL | log |

POSTGRES_DB, POSTGRES_USER y POSTGRES_PASSWORD
son obligatorias para Docker Compose.

La contraseña debe ser segura y compatible con su
incorporación a la URL PostgreSQL.

Se recomienda generar una contraseña hexadecimal
aleatoria para el entorno local.

No reemplazar las credenciales de una base de datos
existente sin un procedimiento de rotación.

## 6. Configuración por entorno

| Entorno funcional | NODE_ENV backend | Política |
|---|---|---|
| development | development | Desarrollo local |
| development en Docker | production | Runtime optimizado de desarrollo |
| test | test | Pruebas aisladas |
| staging | production | HTTPS obligatorio |
| production | production | HTTPS obligatorio |

NODE_ENV controla el comportamiento del runtime.

APP_ENV identifica el entorno funcional del backend.

VITE_APP_ENV identifica el entorno funcional del frontend.

Un build optimizado no implica que el sistema esté
configurado para un despliegue productivo.

Cuando NODE_ENV es production, APP_ENV debe declararse
explícitamente.

Para staging y production, el backend exige:

- NODE_ENV=production.
- PUBLIC_APP_URL explícita mediante HTTPS.
- CORS_ORIGINS explícitos mediante HTTPS.
- DATABASE_URL válida.

El frontend exige una URL pública HTTPS.

La API puede utilizar /api/v1 cuando existe un proxy
del mismo origen, o una URL absoluta HTTPS.

## 7. Precedencia de variables

### Backend

Orden de precedencia:

1. Variables externas del proceso.
2. Archivo backend/.env cuando está habilitado.
3. Valores predeterminados del esquema.

EnvironmentModule utiliza ConfigModule.forRoot con:

- cache: true.
- skipProcessEnv: true.
- Validación centralizada.
- Exclusión del archivo .env en runtime test y production.

NODE_ENV debe proporcionarse externamente antes de
inicializar la aplicación para activar esta exclusión.

ConfigService entrega los valores validados y tipados.

### Frontend

Vite utiliza loadEnv con los prefijos VITE_ y DEV_.

Las variables externas tienen prioridad sobre los
archivos de entorno.

Los archivos específicos del modo tienen prioridad
sobre los archivos genéricos.

El modo de Vite y VITE_APP_ENV son conceptos diferentes.

La configuración pública se incorpora durante el build.

Cambiar variables después de compilar no modifica
automáticamente el frontend estático.

## 8. Validación y tipado

Zod valida los esquemas del backend y del frontend.

Los puertos y tiempos de espera se convierten a números.

CORS_ORIGINS se convierte a una lista sin duplicados.

Los validadores HTTP rechazan, entre otros casos:

- Protocolos diferentes de HTTP y HTTPS.
- Credenciales incorporadas en la URL.
- Espacios y caracteres de control sin codificar.
- Barras invertidas.
- Consultas y fragmentos.
- Rutas normalizadas de forma diferente.
- Barras duplicadas dentro de la ruta.
- Determinadas secuencias codificadas ambiguas.

VITE_API_BASE_URL acepta exclusivamente /api/v1
o una URL absoluta con esa ruta exacta.

DEV_API_PROXY_TARGET admite un destino HTTP o HTTPS
sin una ruta adicional distinta de la raíz.

El contrato TypeScript comprueba la equivalencia
entre el esquema frontend y el tipo público.

El contrato se ejecuta obligatoriamente en npm run build.

## 9. Seguridad y confidencialidad

No versionar archivos .env privados.

No incorporar contraseñas, tokens o claves privadas
en variables VITE_*.

No introducir secretos en argumentos de compilación
del frontend.

Los errores de validación identifican los campos
incorrectos sin reproducir deliberadamente sus valores.

Los archivos .env.example contienen valores de ejemplo.

La configuración Docker resuelta puede contener secretos.
No compartir la salida completa de docker compose config.

Para validar Compose sin imprimir la configuración:

    docker compose --env-file infra/.env \
      -f infra/compose.yaml config --quiet

La detección de archivos privados por nombre no sustituye
un escaneo completo de secretos.

## 10. Configuración CORS

El backend consume CORS_ORIGINS desde ConfigService.

Los orígenes deben ser exactos y no contener rutas,
consultas, fragmentos ni comodines.

Se eliminan duplicados y espacios alrededor de los
elementos de la lista.

La configuración actual utiliza credentials: false.

CORS no sustituye autenticación ni autorización.

Una petición de origen no autorizado puede recibir
una respuesta HTTP sin la cabecera de autorización CORS.

En desarrollo Docker se admiten los orígenes locales
de los puertos 3039 y 3045, salvo personalización.

## 11. PostgreSQL y Prisma

PrismaService obtiene DATABASE_URL y
DATABASE_CONNECTION_TIMEOUT_MS desde ConfigService.

PrismaPg recibe la URL y el tiempo de conexión configurado.

Prisma CLI conserva su carga independiente de dotenv.

El script check-database.mjs utiliza EnvironmentModule
sin una segunda carga explícita de dotenv.

Comprobación de conexión real:

    cd backend
    npm run test:database

La comprobación realiza una consulta de solo lectura.

Las pruebas unitarias aíslan las variables externas
mediante vi.stubEnv y vi.unstubAllEnvs.

La prueba del timeout verifica el consumo del valor,
no la duración real de una conexión fallida.

## 12. Integración Docker

Ejecutar desde la raíz del repositorio.

Validar configuración:

    docker compose --env-file infra/.env \
      -f infra/compose.yaml config --quiet

Iniciar el entorno completo:

    docker compose --env-file infra/.env \
      -f infra/compose.yaml up -d --wait

Consultar estado:

    docker compose --env-file infra/.env \
      -f infra/compose.yaml ps

Servicios locales:

| Servicio | Dirección |
|---|---|
| Frontend Docker | http://localhost:3045 |
| Backend Docker | http://localhost:5056 |
| PostgreSQL | 127.0.0.1:5438 |
| Frontend Vite | http://localhost:3039 |

El backend Docker utiliza NODE_ENV=production y
APP_ENV=development.

El frontend Docker recibe variables públicas
mediante argumentos de compilación.

Nginx reenvía las solicitudes /api/ al backend.

Los cambios en variables de compilación del frontend
requieren reconstruir su imagen.

Los cambios de configuración runtime del backend
requieren recrear su contenedor.

No se ejecutan migraciones automáticamente durante
el arranque normal de los contenedores actuales.

No eliminar el volumen PostgreSQL durante estos cambios.

## 13. Configuración Vercel

El despliegue actual corresponde al frontend demostrativo.

Configuración del proyecto:

- Root directory: frontend.
- Install command: npm ci.
- Build command: npm run build.
- Output directory: dist.

No incorporar DATABASE_URL ni secretos del backend.

La configuración funcional predeterminada es development.

El despliegue funcional de staging o production
requiere configurar explícitamente las variables públicas.

Si se utiliza /api/v1, debe existir un proxy o servicio
que resuelva esa ruta en el despliegue correspondiente.

El proxy de Vite no se transfiere automáticamente
a un alojamiento estático.

La disponibilidad del frontend no demuestra que
la API esté desplegada o accesible.

## 14. Pruebas automatizadas

### Backend

    cd backend
    npm run typecheck
    npm run lint
    npm test
    npm run test:e2e
    npm run db:validate
    npm run build
    npm run test:database

### Frontend

    cd frontend
    npm run typecheck
    npm run typecheck:config
    npm run check:env
    npm run check:urls
    npm run check:build-env
    npm run build

Las pruebas frontend requieren que no existan archivos
de entorno locales que interfieran con sus fixtures.

Las pruebas de compilación utilizan directorios
temporales y valores ficticios.

Los escenarios inválidos deben impedir la generación
de un nuevo artefacto en el directorio de prueba.

## 15. Solución de problemas

| Problema | Acción |
|---|---|
| Invalid environment configuration | Revisar los campos indicados |
| Missing required environment configuration | Declarar las variables requeridas |
| Invalid frontend configuration | Revisar las variables VITE_* |
| Invalid Vite configuration | Revisar las variables DEV_* |
| Puerto ocupado | Liberar el puerto o configurar otro |
| Error de conexión PostgreSQL | Revisar servicio, URL y credenciales |
| Error CORS | Revisar el origen exacto |
| API inaccesible en Vercel | Revisar despliegue y enrutamiento |
| Error de contrato TypeScript | Alinear esquema y tipo público |

No solucionar errores desactivando las validaciones.

No utilizar migraciones destructivas como mecanismo
de reparación de configuración.

## 16. Evidencias y limitaciones

Resultados registrados durante HU-006:

| Grupo de comprobaciones | Aprobadas |
|---|---:|
| Pruebas unitarias backend | 101 |
| Pruebas E2E backend | 14 |
| Configuración frontend | 16 |
| URL estrictas frontend | 42 |
| Compilación fail-fast frontend | 12 |
| Proxy Vite HTTP | 7 |
| Docker HTTP | 7 |
| Configuración runtime | 10 |
| CORS HTTP | 14 |
| Arranque fail-fast backend | 10 |
| Precedencia de variables | 6 |
| Contrato TypeScript | 6 |
| Total histórico | 245 |

Las cifras corresponden a comprobaciones acumuladas
en distintas etapas de implementación.

No representan una única ejecución ni 245 pruebas
unitarias independientes.

Las cuatro auditorías npm realizadas el 2026-12-05
reportaron cero vulnerabilidades detectadas.

Las vulnerabilidades de imágenes Docker se evalúan
independientemente de las dependencias npm.

Las comprobaciones HTTP no sustituyen pruebas
de interfaz visual en navegador.

El entorno actual es de desarrollo local y no constituye
una certificación de seguridad para producción.

La reconstrucción, auditoría y validación de las imágenes
finales se completaron durante el cierre de HU-006.

## Documentos relacionados

- [Configuración PostgreSQL](database-setup.md).
- [Entorno Docker](docker-setup.md).
- [Arquitectura del sistema](../architecture/system-architecture.md).
- [Estrategia de pruebas](../testing/testing-strategy.md).

---

EnJuego - Un producto de CK Systems.

Ingeniería de software e innovación digital.


## 17. Evidencia de validación definitiva

Fecha: 2026-12-05.

Estado técnico: implementación y validación local completadas.

### Resultados finales

| Grupo de comprobaciones | Aprobadas |
|---|---:|
| Pruebas unitarias backend | 101/101 |
| Pruebas E2E backend | 14/14 |
| Configuración frontend | 16/16 |
| Validación estricta de URL | 42/42 |
| Fail-fast de compilación frontend | 12/12 |
| Configuración runtime y Prisma | 10/10 |
| Políticas CORS | 14/14 |
| Fail-fast backend Docker | 10/10 |
| Total de regresión final | 219/219 |

Se conservan 245 comprobaciones históricas documentadas.
Las 219 regresiones finales no representan casos nuevos.

### Infraestructura definitiva

- Backend y frontend reconstruidos, auditados y activados.
- PostgreSQL original conservado sin reinicio.
- Volumen y system identifier conservados.
- Tres servicios saludables.
- Siete comprobaciones HTTP aprobadas.
- Dieciocho contenedores de otros proyectos conservados.
- Lockfiles intactos durante la validación final.
- Archivos privados excluidos de Git.

### Imágenes auditadas

- Backend: `sha256:cb5fe2e4b03a108a60f31aea006cd87917a80f7a5cb414b0666f121b96390251`.
- Frontend: `sha256:b00839960091bdab6bfafaf61e53651790a430666ecfb2f883a3da5efadc918d`.
- PostgreSQL: `sha256:f7278732b6bd8dde2f6c09d057077f4b402fb8a080e369e1ff64f5057464e13b`.

### Seguridad residual

Las auditorías npm anteriores no detectaron vulnerabilidades.

Docker Scout reportó 67 hallazgos acumulados:

- Críticos: 0.
- Altos: 11.
- Medios: 9.
- Bajos: 45.
- Sin clasificación: 2.

Las imágenes están validadas para desarrollo local,
no aprobadas para producción pública.

Las vulnerabilidades residuales deben reevaluarse antes
del despliegue productivo.

La actualización de ESLint se validó durante HU-007.
Consulta [calidad de código](code-quality.md).

### Evidencias locales

Directorios bajo `$HOME/backups/`:

- `enjuego-hu006-final-images-20261205-100707`
- `enjuego-hu006-final-security-20261205-100842`
- `enjuego-hu006-final-activation-20261205-105009`
- `enjuego-hu006-final-validation-corrected-20261205-105610`

Los reportes locales no forman parte del repositorio.

### Limitaciones

- Las comprobaciones HTTP no sustituyen pruebas visuales
  ni pruebas funcionales completas en navegador.
- Las pruebas de precedencia y los casos negativos del
  contrato de tipos cuentan con evidencia histórica.
- Las etiquetas locales de recuperación no constituyen
  respaldos independientes de las imágenes.
- La recuperación de las imágenes finales no fue ejecutada.
- La validación de URL no garantiza la confianza del destino.
