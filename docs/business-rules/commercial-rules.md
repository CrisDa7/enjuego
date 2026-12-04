# EnJuego - Reglas de negocio comerciales

## 1. Información general

- Producto: EnJuego.
- Propietario: CK Systems.
- Versión: 1.0.0.
- Estado: Borrador para validación.
- Moneda inicial: USD.
- Modelo comercial: Software como servicio (SaaS).

## 2. Propiedad y comercialización

- RN-COM-001: CK Systems será el propietario del software propio de EnJuego.
- RN-COM-002: Los clientes contratarán derechos de uso del servicio.
- RN-COM-003: La contratación no transferirá el código fuente.
- RN-COM-004: No se comercializarán inicialmente licencias de por vida.
- RN-COM-005: Los componentes de terceros deberán respetar sus respectivas licencias.
- RN-COM-006: Los servicios adicionales podrán contratarse independientemente.

## 3. Registro de clientes

- RN-COM-007: SUPER_ADMIN registrará las organizaciones contratantes.
- RN-COM-008: Cada organización tendrá una identidad independiente.
- RN-COM-009: Cada organización tendrá al menos un administrador autorizado para operar.
- RN-COM-010: La contratación estará asociada a la organización y no al presidente como persona.
- RN-COM-011: El cambio de presidente no eliminará la información histórica.
- RN-COM-012: La transferencia de administración deberá quedar auditada.
- RN-COM-013: Los clientes no podrán asignarse privilegios de SUPER_ADMIN.
- RN-COM-014: Los deportistas y delegados no requerirán cuentas en el alcance inicial.
- RN-COM-015: La creación de una organización no implicará automáticamente una licencia activa.

## 4. Modalidades comerciales

- RN-COM-016: El sistema permitirá contratar licencias por campeonato.
- RN-COM-017: El sistema permitirá contratar suscripciones mensuales.
- RN-COM-018: El sistema permitirá contratar suscripciones anuales.
- RN-COM-019: El sistema permitirá contratar planes institucionales.
- RN-COM-020: SUPER_ADMIN podrá configurar nuevas ofertas comerciales compatibles.
- RN-COM-021: Cada modalidad tendrá condiciones de vigencia y capacidad.
- RN-COM-022: Los precios comerciales no estarán hardcodeados.
- RN-COM-023: Las condiciones particulares podrán configurarse por contrato.
- RN-COM-024: Una organización podrá contratar servicios adicionales compatibles.
- RN-COM-025: Las condiciones comerciales deberán informarse antes de activar una licencia.

## 5. Planes y capacidades

- RN-COM-026: SUPER_ADMIN administrará el catálogo de planes.
- RN-COM-027: Cada plan podrá definir una cantidad de campeonatos autorizados.
- RN-COM-028: Cada plan podrá definir límites de equipos.
- RN-COM-029: Cada plan podrá definir límites de deportistas.
- RN-COM-030: Cada plan podrá definir límites de administradores.
- RN-COM-031: Cada plan podrá definir capacidades de almacenamiento.
- RN-COM-032: Cada plan podrá definir funcionalidades adicionales habilitadas.
- RN-COM-033: Las capacidades deberán validarse desde el backend.
- RN-COM-034: Las modificaciones de precios no alterarán contratos anteriores.
- RN-COM-035: Las condiciones contratadas deberán conservarse como una versión histórica.
- RN-COM-036: Los planes retirados no podrán utilizarse para nuevas contrataciones.
- RN-COM-037: Retirar un plan no cancelará automáticamente contratos vigentes.
- RN-COM-038: El administrador podrá consultar las capacidades de su licencia.
- RN-COM-039: Las ampliaciones deberán quedar registradas.

## 6. Consumo de campeonatos

- RN-COM-040: Cada licencia deberá definir cómo se consumen sus cupos de campeonatos.
- RN-COM-041: Una licencia por campeonato autorizará la competición contratada.
- RN-COM-042: Los planes anuales podrán autorizar varias competiciones.
- RN-COM-043: Los borradores no consumirán cupos hasta su activación comercial.
- RN-COM-044: La activación deberá verificar la capacidad disponible.
- RN-COM-045: Eliminar o archivar un campeonato no devolverá automáticamente un cupo consumido.
- RN-COM-046: Finalizar un campeonato no devolverá automáticamente un cupo contratado por periodo.
- RN-COM-047: Los cupos concurrentes y los cupos totales por periodo deberán diferenciarse.
- RN-COM-048: Las excepciones comerciales requerirán autorización de SUPER_ADMIN.
- RN-COM-049: Las categorías no consumirán cupos independientes salvo condición contractual explícita.
- RN-COM-050: Las nuevas ediciones deberán registrarse como competiciones independientes.

## 7. Vigencia comercial

- RN-COM-051: Cada licencia tendrá una fecha de inicio.
- RN-COM-052: Cada licencia tendrá una fecha de vencimiento.
- RN-COM-053: La vigencia comercial será independiente de las fechas deportivas.
- RN-COM-054: SUPER_ADMIN podrá configurar la duración contratada.
- RN-COM-055: Las fechas deberán interpretarse utilizando la zona horaria contractual.
- RN-COM-056: La fecha final deberá tener una interpretación inequívoca.
- RN-COM-057: El estado comercial efectivo deberá verificarse en cada operación protegida.
- RN-COM-058: El vencimiento no dependerá exclusivamente de una tarea programada.
- RN-COM-059: Las licencias futuras no habilitarán operaciones antes de su inicio.
- RN-COM-060: Las fechas comerciales no deberán modificarse sin trazabilidad.

## 8. Estados de licencia

Estados propuestos:

- PENDING: Pendiente de activación.
- SCHEDULED: Contratada con inicio futuro.
- ACTIVE: Vigente.
- GRACE_PERIOD: En periodo de gracia.
- EXPIRED: Vencida.
- SUSPENDED: Suspendida administrativamente.
- CANCELLED: Cancelada.

- RN-COM-061: Cada licencia tendrá un estado comercial identificable.
- RN-COM-062: Las transiciones deberán seguir reglas autorizadas.
- RN-COM-063: Una licencia pendiente no habilitará operaciones comerciales.
- RN-COM-064: Una licencia activa habilitará operaciones dentro de sus capacidades.
- RN-COM-065: Una licencia vencida restringirá las escrituras deportivas correspondientes.
- RN-COM-066: Una suspensión administrativa prevalecerá sobre la vigencia temporal.
- RN-COM-067: Una licencia cancelada no podrá reactivarse automáticamente.
- RN-COM-068: Los cambios manuales de estado requerirán justificación.

## 9. Periodos de gracia

- RN-COM-069: SUPER_ADMIN podrá configurar periodos de gracia.
- RN-COM-070: El periodo de gracia comenzará después del vencimiento ordinario.
- RN-COM-071: La gracia permitirá continuar competiciones previamente autorizadas.
- RN-COM-072: La gracia no permitirá activar nuevos campeonatos.
- RN-COM-073: La gracia no ampliará automáticamente las capacidades contratadas.
- RN-COM-074: El administrador deberá visualizar el tiempo restante.
- RN-COM-075: Finalizada la gracia, se aplicarán las restricciones de vencimiento.
- RN-COM-076: La duración de la gracia podrá ser cero.
- RN-COM-077: Las suspensiones por seguridad o incumplimiento no se anularán por la gracia.

## 10. Prórrogas y ampliaciones

- RN-COM-078: SUPER_ADMIN podrá conceder prórrogas.
- RN-COM-079: Las prórrogas podrán ser gratuitas o pagadas.
- RN-COM-080: Cada prórroga deberá registrar duración y motivo.
- RN-COM-081: Las prórrogas pagadas deberán asociarse a una operación comercial.
- RN-COM-082: La ampliación de un campeonato no extenderá automáticamente la licencia.
- RN-COM-083: Las prórrogas deberán conservar la vigencia originalmente contratada.
- RN-COM-084: Las prórrogas deberán generar una nueva vigencia efectiva.
- RN-COM-085: No se eliminará el historial de ampliaciones anteriores.
- RN-COM-086: El cliente podrá solicitar una ampliación a CK Systems.
- RN-COM-087: Una solicitud no implicará aprobación automática.

## 11. Pagos y abonos

- RN-COM-088: SUPER_ADMIN podrá registrar pagos manuales.
- RN-COM-089: Cada pago tendrá un importe positivo y moneda.
- RN-COM-090: Cada pago tendrá fecha y método de pago.
- RN-COM-091: Los pagos podrán incluir referencias y comprobantes.
- RN-COM-092: Se podrán registrar abonos parciales.
- RN-COM-093: El saldo pendiente deberá calcularse automáticamente.
- RN-COM-094: La activación con saldo pendiente requerirá una condición comercial autorizada.
- RN-COM-095: Los descuentos deberán conservar su valor y justificación.
- RN-COM-096: Los pagos confirmados no podrán eliminarse sin trazabilidad.
- RN-COM-097: Las correcciones deberán realizarse mediante ajustes o reversos autorizados.
- RN-COM-098: Los registros de pago deberán evitar duplicaciones.
- RN-COM-099: Los comprobantes deberán permanecer privados.
- RN-COM-100: Los importes monetarios deberán utilizar precisión decimal.
- RN-COM-101: El registro interno de un pago no sustituirá obligaciones tributarias aplicables.

## 12. Renovaciones

- RN-COM-102: Las licencias podrán renovarse antes de vencer.
- RN-COM-103: Las licencias vencidas podrán contratar un nuevo periodo autorizado.
- RN-COM-104: La renovación conservará el historial comercial anterior.
- RN-COM-105: La renovación anticipada deberá respetar el tiempo contratado restante.
- RN-COM-106: Una renovación posterior al vencimiento tendrá fechas explícitas.
- RN-COM-107: Los precios de renovación podrán diferir de los anteriores.
- RN-COM-108: El cliente conservará su cuenta administrativa.
- RN-COM-109: La renovación restablecerá las operaciones comerciales autorizadas.
- RN-COM-110: La renovación no eliminará sanciones deportivas ni restricciones de seguridad.
- RN-COM-111: Las renovaciones no duplicarán organizaciones ni usuarios.
- RN-COM-112: Los equipos y deportistas podrán reutilizarse mediante nuevas inscripciones.

## 13. Vencimiento y acceso histórico

- RN-COM-113: El vencimiento comercial no desactivará automáticamente la cuenta.
- RN-COM-114: El administrador podrá iniciar sesión si su cuenta permanece habilitada.
- RN-COM-115: El administrador podrá consultar el historial autorizado.
- RN-COM-116: El administrador podrá consultar información comercial.
- RN-COM-117: Las exportaciones históricas estarán sujetas a permisos y contrato.
- RN-COM-118: No podrán registrarse nuevos resultados sin autorización comercial vigente.
- RN-COM-119: No podrán registrarse nuevas inscripciones sin autorización comercial vigente.
- RN-COM-120: No podrán reprogramarse partidos sin autorización comercial vigente.
- RN-COM-121: No podrán modificarse reglamentos ni sanciones sin autorización comercial vigente.
- RN-COM-122: El vencimiento no finalizará automáticamente un campeonato.
- RN-COM-123: El vencimiento no eliminará automáticamente información deportiva.
- RN-COM-124: La publicación histórica estará sujeta a privacidad y condiciones contractuales.
- RN-COM-125: Las solicitudes legítimas de privacidad deberán poder atenderse aunque la licencia esté vencida.

## 14. Suspensiones administrativas

- RN-COM-126: SUPER_ADMIN podrá suspender una licencia por motivos autorizados.
- RN-COM-127: Toda suspensión deberá registrar motivo y responsable.
- RN-COM-128: La suspensión de una cuenta será independiente de la licencia.
- RN-COM-129: La suspensión de una organización será independiente de sus campeonatos.
- RN-COM-130: La suspensión deberá aplicarse desde el backend.
- RN-COM-131: La reactivación requerirá autorización.
- RN-COM-132: Una renovación no levantará automáticamente una suspensión administrativa.
- RN-COM-133: El alcance de cada suspensión deberá quedar identificado.

## 15. Demostraciones comerciales

- RN-COM-134: SUPER_ADMIN podrá crear licencias de demostración.
- RN-COM-135: Las demostraciones tendrán vigencia y capacidades configurables.
- RN-COM-136: Los datos demostrativos deberán ser ficticios.
- RN-COM-137: Las demostraciones no deberán exponer información de clientes reales.
- RN-COM-138: Una demostración podrá convertirse en contratación comercial mediante autorización.
- RN-COM-139: Los campeonatos demostrativos no deberán confundirse con competiciones oficiales.

## 16. Notificaciones comerciales

- RN-COM-140: El sistema notificará próximos vencimientos.
- RN-COM-141: Los intervalos de recordatorio serán configurables.
- RN-COM-142: El sistema notificará el inicio del periodo de gracia.
- RN-COM-143: El sistema notificará el final del periodo de gracia.
- RN-COM-144: El sistema notificará renovaciones y prórrogas.
- RN-COM-145: Los avisos deberán indicar la fecha efectiva de vencimiento.
- RN-COM-146: Los avisos no deberán duplicarse innecesariamente.
- RN-COM-147: Los fallos de notificación no alterarán la vigencia comercial.

## 17. Auditoría comercial

- RN-COM-148: Las contrataciones deberán quedar auditadas.
- RN-COM-149: Las modificaciones de precios deberán quedar auditadas.
- RN-COM-150: Los descuentos deberán quedar auditados.
- RN-COM-151: Las prórrogas deberán quedar auditadas.
- RN-COM-152: Los pagos y ajustes deberán quedar auditados.
- RN-COM-153: Las renovaciones deberán quedar auditadas.
- RN-COM-154: Las suspensiones y reactivaciones deberán quedar auditadas.
- RN-COM-155: Las excepciones de capacidad deberán quedar auditadas.
- RN-COM-156: Los registros deberán identificar al usuario responsable.
- RN-COM-157: Los clientes no podrán modificar su historial comercial.

## 18. Conservación de información

- RN-COM-158: La conservación de datos deberá establecerse contractualmente.
- RN-COM-159: El vencimiento no implicará eliminación inmediata.
- RN-COM-160: La eliminación definitiva deberá seguir procedimientos autorizados.
- RN-COM-161: Los datos personales estarán sujetos a normativa aplicable.
- RN-COM-162: El acceso histórico no implicará almacenamiento gratuito indefinido.
- RN-COM-163: Los respaldos deberán respetar las políticas de conservación.
- RN-COM-164: Las solicitudes de eliminación deberán evaluarse según obligaciones legales.

## 19. Autorización comercial efectiva

Para permitir una operación deportiva de escritura deberán
evaluarse conjuntamente:

1. Estado de la cuenta.
2. Estado de la organización.
3. Rol y permisos del usuario.
4. Alcance organizacional.
5. Estado efectivo de la licencia aplicable.
6. Capacidades disponibles.
7. Estado del campeonato.
8. Reglas deportivas correspondientes.

Una licencia activa no sustituye las verificaciones
de seguridad ni las reglas deportivas.

Si una organización dispone de varias licencias,
cada competición deberá tener una autorización comercial
identificable para evitar ambigüedades.

## 20. Escenarios comerciales de referencia

### EC-COM-001: Campeonato finalizado dentro del plazo

El cliente finaliza su competición dentro de la vigencia.
El campeonato conserva su historial.
La licencia continúa según sus condiciones contratadas.
No se elimina la cuenta del administrador.

### EC-COM-002: Campeonato extendido

El campeonato requiere tiempo adicional por aplazamientos.
Si existe periodo de gracia, podrá continuar dentro de él.
Si necesita más tiempo, CK Systems podrá aprobar una prórroga.

### EC-COM-003: Vencimiento sin renovación

Finalizada la vigencia y la gracia, se restringen
las escrituras deportivas correspondientes.
El administrador conserva acceso histórico autorizado.

### EC-COM-004: Nueva contratación

El cliente vuelve a contratar después de varios meses.
Se registra una nueva licencia.
Se conserva la organización, los usuarios y el historial.

### EC-COM-005: Cambio de presidente

La organización cambia de representante.
SUPER_ADMIN verifica y autoriza la transferencia.
Se revocan los accesos anteriores que correspondan.
Se conserva toda la información institucional.

### EC-COM-006: Segundo campeonato

El cliente solicita activar otra competición.
El sistema verifica los cupos contratados.
Si no existe capacidad, se requiere una ampliación
o una nueva contratación.

### EC-COM-007: Pago parcial

El cliente realiza un abono.
El sistema registra el pago y calcula el saldo pendiente.
La activación dependerá de las condiciones autorizadas.

### EC-COM-008: Solicitud de licencia de por vida

CK Systems ofrecerá modalidades temporales renovables.
No se transferirá la propiedad del software.

### EC-COM-009: Renovación anticipada

El cliente renueva antes del vencimiento.
Se conserva el periodo contratado restante.
La nueva vigencia queda registrada explícitamente.

### EC-COM-010: Licencias independientes

Una organización tiene dos campeonatos autorizados
mediante licencias diferentes.
El vencimiento de una licencia no bloqueará
automáticamente el campeonato autorizado por la otra.

## 21. Referencias comerciales provisionales

Los siguientes valores son ejemplos para evaluar
la estrategia comercial y no constituyen precios oficiales.

| Modalidad | Precio referencial |
| --- | --- |
| Mensual | USD 20 |
| Por campeonato | USD 120 |
| Anual | USD 199 |
| Institucional | Desde USD 299 |

La duración, cantidad de equipos, cupos y demás
condiciones deberán configurarse en cada plan.

No deberán utilizarse estos valores como constantes
en la lógica de negocio.

## 22. Decisiones pendientes

- Precios comerciales definitivos.
- Costos reales de infraestructura y soporte.
- Límites definitivos por plan.
- Duración estándar de licencias por campeonato.
- Duración estándar del periodo de gracia.
- Política de prórrogas gratuitas y pagadas.
- Condiciones de cancelación y devolución.
- Condiciones de activación mediante abonos.
- Política de conservación histórica.
- Condiciones contractuales y tributarias.
- Política de soporte técnico.
- Canales definitivos de notificación.

Las reglas de este documento deberán validarse antes
de considerarse aprobadas para producción.
