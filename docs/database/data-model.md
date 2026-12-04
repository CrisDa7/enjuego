# EnJuego - Modelo de base de datos

## 1. Información general

- Producto: EnJuego.
- Propietario: CK Systems.
- Versión: 1.0.0.
- Estado: Diseño conceptual para validación.
- Motor: PostgreSQL.
- ORM: Prisma.
- Modelo: Relacional y multiempresa.

## 2. Principios de diseño

- Integridad referencial.
- Normalización de datos.
- Aislamiento multiempresa.
- Trazabilidad histórica.
- Seguridad por defecto.
- Restricciones de unicidad.
- Operaciones transaccionales.
- Extensibilidad multideportiva.
- Separación comercial y deportiva.
- Migraciones versionadas.
- Protección de datos personales.

## 3. Convenciones

- Entidades Prisma en PascalCase.
- Atributos Prisma en camelCase.
- Tablas físicas en snake_case.
- Identificadores UUID como propuesta inicial.
- Fechas de auditoría createdAt y updatedAt.
- Importes monetarios mediante Decimal.
- Instantes temporales almacenados en UTC.
- Zona horaria inicial America/Guayaquil.
- Fechas de nacimiento mediante tipo DATE.
- Estados mediante enumeraciones controladas.
- Relaciones explícitas mediante claves foráneas.

Los códigos de negocio podrán utilizar identificadores
legibles adicionales sin sustituir las claves primarias.

## 4. Seguridad y autenticación

### ENT-001: User

Identidad autenticada.

Atributos principales:

- id
- email
- passwordHash
- firstName
- lastName
- status
- emailVerifiedAt
- lastLoginAt
- createdAt
- updatedAt

El correo normalizado deberá ser único.

### ENT-002: Role

- id
- code
- name
- description
- isSystemRole
- isActive

Roles iniciales:

- SUPER_ADMIN
- ADMIN

### ENT-003: Permission

- id
- code
- name
- description
- module

El código deberá ser único.

### ENT-004: RolePermission

- roleId
- permissionId

Relación muchos a muchos entre roles y permisos.

### ENT-005: RoleAssignment

- id
- userId
- roleId
- scope
- organizationId
- status
- assignedById
- assignedAt
- revokedAt

Las asignaciones globales no requerirán organización.

Las asignaciones organizacionales requerirán
una organización válida.

Los alcances futuros deberán utilizar relaciones
con integridad referencial verificable.

### ENT-006: Session

- id
- userId
- refreshTokenHash
- expiresAt
- revokedAt
- lastUsedAt
- createdAt

### ENT-007: AccountInvitation

- id
- userId
- organizationId
- tokenHash
- expiresAt
- acceptedAt
- revokedAt

### ENT-008: PasswordResetToken

- id
- userId
- tokenHash
- expiresAt
- usedAt

## 5. Organizaciones

### ENT-009: Organization

- id
- name
- slug
- organizationType
- description
- country
- province
- city
- address
- contactEmail
- contactPhone
- logoFileId
- timezone
- status
- createdAt
- updatedAt

El slug deberá ser único.

### ENT-010: OrganizationMembership

- id
- organizationId
- userId
- status
- joinedAt
- endedAt

La pertenencia no otorgará permisos automáticamente.

Los permisos procederán de asignaciones de roles válidas.

## 6. Gestión comercial

### ENT-011: Plan

- id
- name
- description
- modality
- status

### ENT-012: PlanVersion

- id
- planId
- version
- basePrice
- currency
- durationValue
- durationUnit
- graceDays
- effectiveFrom
- effectiveUntil

Las versiones utilizadas en contratos
deberán conservarse históricamente.

### ENT-013: PlanCapability

- id
- planVersionId
- capabilityCode
- limitValue
- isUnlimited

Capacidades propuestas:

- Cantidad de campeonatos.
- Campeonatos simultáneos.
- Equipos por campeonato.
- Deportistas por equipo.
- Administradores.
- Almacenamiento.
- Funcionalidades adicionales.

### ENT-014: License

- id
- organizationId
- planVersionId
- modality
- agreedPrice
- currency
- startsAt
- originalEndsAt
- endsAt
- graceEndsAt
- administrativeStatus
- activatedAt
- cancelledAt
- createdById

La vigencia efectiva se calculará utilizando
fechas y restricciones administrativas.

### ENT-015: LicenseCapability

- id
- licenseId
- capabilityCode
- limitValue
- isUnlimited

Representa las capacidades realmente contratadas.

### ENT-016: LicenseChampionship

- id
- organizationId
- licenseId
- championshipId
- assignedAt
- releasedAt
- consumptionStatus

Deberá impedirse el consumo duplicado de cupos.

### ENT-017: LicenseExtension

- id
- licenseId
- previousEndsAt
- newEndsAt
- extensionType
- amount
- reason
- authorizedById
- createdAt

### ENT-018: LicenseRenewal

- id
- previousLicenseId
- renewedLicenseId
- renewedById
- renewedAt
- observations

### ENT-019: CommercialCharge

- id
- organizationId
- licenseId
- chargeType
- amount
- currency
- description
- dueAt
- createdAt

### ENT-020: Payment

- id
- organizationId
- amount
- currency
- paymentMethod
- reference
- paidAt
- proofFileId
- status
- registeredById
- observations

### ENT-021: PaymentAllocation

- id
- paymentId
- commercialChargeId
- allocatedAmount

Permite distribuir pagos y abonos entre obligaciones.

### ENT-022: CommercialAdjustment

- id
- commercialChargeId
- adjustmentType
- amount
- reason
- authorizedById
- createdAt

Los descuentos y correcciones deberán
mantener trazabilidad financiera.

## 7. Disciplinas deportivas

### ENT-023: Sport

- id
- code
- name
- description
- strategyKey
- status

La estrategia deberá corresponder a una
implementación deportiva soportada.

### ENT-024: SportCapability

- id
- sportId
- capabilityCode
- configurationSchemaVersion
- isEnabled

### ENT-025: SportEventType

- id
- sportId
- code
- name
- eventCategory
- isActive

Ejemplos:

- Gol.
- Tarjeta amarilla.
- Tarjeta roja.
- Punto.
- Falta.
- Sustitución.

Los eventos disponibles dependerán de la disciplina.

## 8. Campeonatos y categorías

### ENT-026: ChampionshipSeries

- id
- organizationId
- name
- slug
- description

Representa una competición recurrente.

### ENT-027: Championship

- id
- organizationId
- seriesId
- sportId
- name
- slug
- season
- description
- imageFileId
- startsOn
- endsOn
- registrationStartsAt
- registrationEndsAt
- sportingStatus
- publicationStatus
- publishedAt
- createdById
- createdAt
- updatedAt

Cada edición conservará identidad independiente.

### ENT-028: Category

- id
- organizationId
- championshipId
- name
- description
- status

Cada campeonato tendrá al menos una categoría
cuando sea necesario para organizar su competición.

### ENT-029: RegulationVersion

- id
- organizationId
- categoryId
- version
- configuration
- schemaVersion
- regulationFileId
- effectiveAt
- status
- changeReason
- createdById

La configuración estructurada podrá utilizar JSONB
con esquemas versionados y validación de servidor.

### ENT-030: TieBreakerRule

- id
- regulationVersionId
- criterionCode
- priority
- configuration

### ENT-031: RegistrationField

- id
- regulationVersionId
- fieldCode
- label
- dataType
- isRequired
- isPublic
- validationConfiguration
- displayOrder

La configuración de visibilidad no podrá
anular restricciones legales o de privacidad.

## 9. Equipos y deportistas

### ENT-032: Team

- id
- organizationId
- name
- shortName
- crestFileId
- primaryColor
- secondaryColor
- status

### ENT-033: TeamRepresentative

- id
- organizationId
- teamId
- fullName
- email
- phone
- status

No requerirá cuenta de autenticación inicialmente.

### ENT-034: Athlete

- id
- organizationId
- firstName
- lastName
- identificationType
- identificationNumber
- birthDate
- photoFileId
- status
- createdAt
- updatedAt

Los datos sensibles deberán protegerse.

La identificación no se publicará.

### ENT-035: TeamRegistration

- id
- organizationId
- categoryId
- teamId
- status
- registeredAt
- approvedAt
- observations

### ENT-036: AthleteRegistration

- id
- organizationId
- teamRegistrationId
- athleteId
- jerseyNumber
- positionCode
- status
- registeredAt
- approvedAt
- withdrawnAt
- observations

### ENT-037: AthleteRegistrationFieldValue

- id
- athleteRegistrationId
- registrationFieldId
- value

Los valores deberán respetar el tipo
y las validaciones del campo configurado.

### ENT-038: RegistrationException

- id
- organizationId
- athleteRegistrationId
- ruleCode
- reason
- authorizedById
- authorizedAt

### ENT-039: AthleteTransfer

- id
- organizationId
- athleteId
- previousRegistrationId
- newRegistrationId
- reason
- authorizedById
- transferredAt

## 10. Importaciones

### ENT-040: ImportBatch

- id
- organizationId
- categoryId
- teamRegistrationId
- sourceFileId
- fileChecksum
- status
- totalRows
- validRows
- invalidRows
- createdById
- confirmedAt
- createdAt

### ENT-041: ImportRow

- id
- importBatchId
- rowNumber
- normalizedData
- validationStatus

### ENT-042: ImportValidationError

- id
- importRowId
- fieldCode
- errorCode
- message
- severity

Los datos temporales de importación deberán
eliminarse según políticas de conservación.

## 11. Escenarios deportivos

### ENT-043: Venue

- id
- organizationId
- name
- description
- address
- latitude
- longitude
- surfaceType
- capacity
- imageFileId
- observations
- status

### ENT-044: VenueSport

- venueId
- sportId

### ENT-045: VenueAvailability

- id
- venueId
- dayOfWeek
- startsAtLocal
- endsAtLocal
- isActive

### ENT-046: VenueBlock

- id
- venueId
- startsAt
- endsAt
- reason

## 12. Árbitros y vocales

### ENT-047: Official

- id
- organizationId
- firstName
- lastName
- email
- phone
- status

### ENT-048: OfficialSport

- officialId
- sportId

### ENT-049: OfficialAvailability

- id
- officialId
- startsAt
- endsAt
- availabilityType

## 13. Formatos de competición

### ENT-050: CompetitionStage

- id
- organizationId
- categoryId
- name
- stageType
- sequence
- configuration
- status

### ENT-051: CompetitionGroup

- id
- stageId
- name
- sequence

### ENT-052: GroupParticipant

- id
- groupId
- teamRegistrationId
- assignedAt

### ENT-053: StageParticipant

- id
- stageId
- teamRegistrationId
- qualificationSource
- status

### ENT-054: QualificationRule

- id
- sourceStageId
- targetStageId
- configuration
- priority

### ENT-055: Draw

- id
- organizationId
- stageId
- drawType
- configuration
- resultSnapshot
- status
- confirmedById
- confirmedAt

### ENT-056: FixtureGeneration

- id
- organizationId
- stageId
- configuration
- version
- status
- generatedById
- confirmedAt

### ENT-057: MatchRound

- id
- stageId
- name
- sequence

### ENT-058: BracketTie

- id
- stageId
- sequence
- legCount
- status

Representa una eliminatoria que puede
contener uno o varios encuentros.

## 14. Partidos y programación

### ENT-059: Match

- id
- organizationId
- categoryId
- stageId
- groupId
- roundId
- bracketTieId
- status
- publicationStatus
- publicObservation
- internalObservation
- createdAt
- updatedAt

### ENT-060: MatchParticipant

- id
- matchId
- teamRegistrationId
- participantSlot
- qualificationSource
- sourceMatchId

Los participantes pendientes de clasificación
podrán resolverse posteriormente.

### ENT-061: MatchSchedule

- id
- organizationId
- matchId
- venueId
- startsAt
- endsAt
- status
- changeReason
- scheduledById
- createdAt

Cada reprogramación conservará su historial.

### ENT-062: MatchOfficial

- id
- matchId
- officialId
- assignmentRole
- status
- assignedAt

### ENT-063: MatchStatusHistory

- id
- matchId
- previousStatus
- newStatus
- reason
- changedById
- changedAt

## 15. Resultados deportivos

### ENT-064: MatchResult

- id
- organizationId
- matchId
- version
- regulationVersionId
- status
- resolutionType
- winnerParticipantId
- publicObservation
- internalObservation
- confirmedById
- confirmedAt
- publishedAt

Las versiones oficiales deberán conservarse.

### ENT-065: ParticipantScore

- id
- matchResultId
- matchParticipantId
- score
- configuration

### ENT-066: MatchPeriod

- id
- matchResultId
- periodType
- sequence
- status

### ENT-067: PeriodScore

- id
- matchPeriodId
- matchParticipantId
- score

Permite representar sets, cuartos y otros periodos.

### ENT-068: MatchLineup

- id
- matchResultId
- athleteRegistrationId
- matchParticipantId
- lineupRole
- positionCode

### ENT-069: MatchEvent

- id
- organizationId
- matchResultId
- sportEventTypeId
- matchParticipantId
- athleteRegistrationId
- periodId
- elapsedTime
- eventValue
- metadata
- observations

### ENT-070: MatchDocument

- id
- matchId
- fileAssetId
- documentType
- visibility
- uploadedById

## 16. Estadísticas

### ENT-071: Standing

- id
- organizationId
- stageId
- groupId
- teamRegistrationId
- played
- won
- drawn
- lost
- points
- position
- calculatedAt

### ENT-072: StandingMetric

- id
- standingId
- metricCode
- metricValue

Permite almacenar métricas específicas por deporte.

### ENT-073: AthleteStatistic

- id
- organizationId
- categoryId
- athleteRegistrationId
- metricCode
- metricValue
- calculatedAt

### ENT-074: StatisticsCalculation

- id
- categoryId
- sourceResultId
- calculationType
- status
- calculatedAt

Las estadísticas serán datos derivados.

No sustituirán los resultados oficiales
como fuente principal de información.

## 17. Disciplina deportiva

### ENT-075: DisciplinaryIncident

- id
- organizationId
- categoryId
- matchEventId
- athleteRegistrationId
- teamRegistrationId
- incidentType
- status
- observations

### ENT-076: Sanction

- id
- organizationId
- categoryId
- incidentId
- athleteRegistrationId
- teamRegistrationId
- regulationVersionId
- sanctionType
- origin
- status
- startsAt
- endsAt
- matchesToServe
- fineAmount
- reason
- authorizedById

### ENT-077: SanctionFulfillment

- id
- sanctionId
- matchId
- fulfillmentType
- fulfilledAt
- observations

### ENT-078: PointsDeduction

- id
- sanctionId
- teamRegistrationId
- stageId
- points
- status

### ENT-079: Appeal

- id
- organizationId
- sanctionId
- reason
- status
- submittedAt
- resolvedAt

### ENT-080: AppealResolution

- id
- appealId
- resolutionType
- reason
- resolvedById
- createdAt

## 18. Archivos y servicios transversales

### ENT-081: FileAsset

- id
- organizationId
- storageKey
- originalName
- mimeType
- sizeBytes
- checksum
- visibility
- uploadedById
- createdAt

### ENT-082: AuditLog

- id
- organizationId
- actorUserId
- action
- resourceType
- resourceId
- previousData
- newData
- reason
- requestId
- createdAt

La auditoría no almacenará contraseñas,
tokens ni secretos de autenticación.

### ENT-083: Notification

- id
- organizationId
- userId
- notificationType
- title
- message
- readAt
- createdAt

### ENT-084: NotificationDelivery

- id
- notificationId
- channel
- status
- attempts
- sentAt
- lastError

### ENT-085: BackgroundJob

- id
- organizationId
- jobType
- idempotencyKey
- status
- attempts
- scheduledAt
- completedAt

Su implementación dependerá de las necesidades
reales de procesamiento asíncrono.

## 19. Portal público

### ENT-086: FeaturedChampionship

- id
- championshipId
- displayOrder
- startsAt
- endsAt
- isActive

### ENT-087: NewsArticle

- id
- organizationId
- championshipId
- title
- slug
- content
- imageFileId
- publicationStatus
- publishedAt

### ENT-088: Sponsor

- id
- organizationId
- name
- logoFileId
- website
- status

### ENT-089: ChampionshipSponsor

- id
- championshipId
- sponsorId
- displayOrder
- isActive

### ENT-090: PublicationHistory

- id
- organizationId
- championshipId
- previousStatus
- newStatus
- changedById
- changedAt

## 20. Relaciones principales

- User N:M Role mediante RoleAssignment.
- Role N:M Permission mediante RolePermission.
- User 1:N Session.
- User N:M Organization mediante OrganizationMembership.
- Organization 1:N License.
- Organization 1:N ChampionshipSeries.
- Organization 1:N Championship.
- Plan 1:N PlanVersion.
- PlanVersion 1:N PlanCapability.
- PlanVersion 1:N License.
- License 1:N LicenseCapability.
- License 1:N LicenseExtension.
- License N:M Championship mediante LicenseChampionship.
- License 1:N CommercialCharge.
- Payment N:M CommercialCharge mediante PaymentAllocation.
- Sport 1:N Championship.
- Sport 1:N SportEventType.
- ChampionshipSeries 1:N Championship.
- Championship 1:N Category.
- Category 1:N RegulationVersion.
- Category 1:N TeamRegistration.
- Team 1:N TeamRegistration.
- TeamRegistration 1:N AthleteRegistration.
- Athlete 1:N AthleteRegistration.
- Category 1:N CompetitionStage.
- CompetitionStage 1:N CompetitionGroup.
- CompetitionGroup 1:N GroupParticipant.
- CompetitionStage 1:N MatchRound.
- CompetitionStage 1:N Match.
- Match 1:N MatchParticipant.
- Match 1:N MatchSchedule.
- Match 1:N MatchOfficial.
- Match 1:N MatchResult.
- MatchResult 1:N ParticipantScore.
- MatchResult 1:N MatchEvent.
- MatchResult 1:N MatchPeriod.
- MatchPeriod 1:N PeriodScore.
- Sanction 1:N SanctionFulfillment.
- Sanction 1:N Appeal.
- Championship N:M Sponsor mediante ChampionshipSponsor.

## 21. Restricciones de integridad

- RI-001: El correo normalizado de User será único.
- RI-002: Los códigos de Role serán únicos.
- RI-003: Los códigos de Permission serán únicos.
- RI-004: RolePermission no admitirá duplicados.
- RI-005: Las asignaciones activas de rol no se duplicarán.
- RI-006: Los slugs organizacionales serán únicos.
- RI-007: Los slugs de campeonatos serán únicos por organización.
- RI-008: Los códigos de Sport serán únicos.
- RI-009: Los recursos privados respetarán su organización.
- RI-010: Las relaciones no permitirán cruces entre organizaciones.
- RI-011: Una categoría pertenecerá a un campeonato válido.
- RI-012: Un equipo no se inscribirá dos veces en la misma categoría.
- RI-013: Las inscripciones de deportistas evitarán duplicados.
- RI-014: Las restricciones de dorsal dependerán del reglamento.
- RI-015: Un equipo no se enfrentará a sí mismo.
- RI-016: Los participantes pertenecerán a la categoría correspondiente.
- RI-017: Los resultados pertenecerán a partidos válidos.
- RI-018: Los eventos pertenecerán a participantes autorizados.
- RI-019: Existirá como máximo un resultado oficial vigente por partido.
- RI-020: Las versiones históricas no se sobrescribirán arbitrariamente.
- RI-021: Los importes monetarios utilizarán precisión decimal.
- RI-022: Los pagos asignados no superarán el importe disponible.
- RI-023: Las fechas de licencia deberán ser coherentes.
- RI-024: Las prórrogas conservarán las fechas anteriores.
- RI-025: Los consumos comerciales evitarán duplicados.
- RI-026: Los horarios tendrán una duración positiva.
- RI-027: Las reservas activas de cancha evitarán solapamientos.
- RI-028: Las asignaciones activas de árbitros evitarán conflictos.
- RI-029: Los equipos evitarán partidos simultáneos incompatibles.
- RI-030: Las sanciones automáticas evitarán duplicados.
- RI-031: Las importaciones confirmadas serán idempotentes.
- RI-032: Los archivos privados tendrán controles de acceso.
- RI-033: Los datos derivados serán reconstruibles.
- RI-034: Las operaciones críticas serán transaccionales.
- RI-035: La eliminación no comprometerá la integridad histórica.

Las restricciones condicionales y temporales podrán
requerir índices parciales, restricciones de exclusión,
migraciones SQL y validaciones transaccionales.

## 22. Índices propuestos

- User: email normalizado.
- Role: code.
- Permission: code.
- RoleAssignment: userId y organizationId.
- Session: userId y expiresAt.
- Organization: slug y status.
- License: organizationId y endsAt.
- Championship: organizationId y sportingStatus.
- Championship: organizationId y publicationStatus.
- Team: organizationId y name.
- Athlete: organizationId y datos de búsqueda autorizados.
- TeamRegistration: categoryId y teamId.
- AthleteRegistration: teamRegistrationId y athleteId.
- Match: categoryId y status.
- MatchSchedule: venueId y startsAt.
- MatchResult: matchId y version.
- MatchEvent: matchResultId y sportEventTypeId.
- Sanction: categoryId y status.
- AuditLog: organizationId y createdAt.
- Notification: userId y readAt.

Los índices definitivos se seleccionarán
según consultas y mediciones reales.

## 23. Estados independientes

### Usuario

- INVITED
- ACTIVE
- INACTIVE
- BLOCKED

### Organización

- ACTIVE
- SUSPENDED
- ARCHIVED

### Licencia efectiva

- PENDING
- SCHEDULED
- ACTIVE
- GRACE_PERIOD
- EXPIRED
- SUSPENDED
- CANCELLED

### Campeonato

- DRAFT
- REGISTRATION
- READY
- IN_PROGRESS
- SUSPENDED
- FINISHED
- CANCELLED

### Partido

- PENDING
- SCHEDULED
- IN_PROGRESS
- POSTPONED
- SUSPENDED
- FINISHED
- CANCELLED

### Resultado

- DRAFT
- CONFIRMED
- UNDER_REVIEW
- VOIDED

### Inscripción

- PENDING
- APPROVED
- REJECTED
- WITHDRAWN

### Publicación

- UNPUBLISHED
- PUBLISHED
- ARCHIVED

Las transiciones deberán verificarse mediante
reglas de negocio específicas.

## 24. Estrategia multiempresa

Cada entidad privada tendrá una relación directa
o verificable con Organization.

Cuando se almacene organizationId de forma redundante
deberán existir restricciones que impidan inconsistencias.

Se utilizarán claves foráneas compuestas cuando
sean necesarias para garantizar aislamiento.

El backend aplicará filtros organizacionales
en todas las operaciones privadas.

Las consultas públicas utilizarán campos permitidos.

Se evaluará Row Level Security como defensa adicional.

## 25. Estrategia multideportiva

Los datos comunes utilizarán entidades relacionales.

Las configuraciones variables podrán utilizar JSONB
con esquemas versionados y validaciones explícitas.

Los datos críticos de identidad, relaciones, pagos,
resultados y autorización no dependerán exclusivamente
de estructuras JSON sin restricciones.

Los eventos y métricas dependerán de la disciplina.

La incorporación de deportes deberá realizarse
sin duplicar innecesariamente las entidades comunes.

## 26. Conservación histórica

Se conservarán:

- Versiones de reglamentos.
- Versiones de planes comerciales.
- Condiciones contratadas.
- Historial de pagos.
- Renovaciones y prórrogas.
- Inscripciones históricas.
- Programaciones anteriores.
- Resultados corregidos.
- Sanciones y resoluciones.
- Auditoría de cambios.

La conservación estará sujeta a obligaciones legales,
privacidad y condiciones contractuales.

No se aplicará eliminación lógica indiscriminada
a todas las entidades.

## 27. Migraciones

Las modificaciones estructurales se gestionarán
mediante migraciones versionadas.

Se contemplará:

- Migraciones reproducibles.
- Revisión de cambios SQL.
- Pruebas de integridad.
- Respaldos previos cuando corresponda.
- Estrategias de recuperación.
- Compatibilidad con datos existentes.
- Separación de datos demostrativos.
- Prohibición de cambios destructivos no autorizados.

## 28. Implementación incremental

### Fase A: Fundamentos

- User.
- Role.
- Permission.
- RolePermission.
- RoleAssignment.
- Session.
- Organization.
- OrganizationMembership.

### Fase B: Comercial

- Planes.
- Versiones.
- Licencias.
- Capacidades.
- Obligaciones.
- Pagos.
- Prórrogas.
- Renovaciones.

### Fase C: Gestión deportiva

- Disciplinas.
- Campeonatos.
- Categorías.
- Reglamentos.
- Equipos.
- Deportistas.
- Inscripciones.

### Fase D: Competición

- Escenarios.
- Árbitros.
- Fases.
- Grupos.
- Sorteos.
- Calendarios.
- Partidos.

### Fase E: Resultados

- Marcadores.
- Eventos.
- Estadísticas.
- Disciplina.
- Sanciones.

### Fase F: Servicios complementarios

- Importaciones.
- Archivos.
- Auditoría.
- Notificaciones.
- Portal público.
- Reportes.

Los servicios transversales se incorporarán
desde las primeras fases cuando sean necesarios.

## 29. Decisiones pendientes

- Estrategia definitiva de identificadores.
- Diseño físico de claves compuestas.
- Alcances futuros de roles.
- Restricciones temporales de programación.
- Configuración de Row Level Security.
- Modelo especializado por disciplina.
- Políticas de conservación.
- Protección de identificaciones personales.
- Esquemas JSONB versionados.
- Estrategia de estadísticas derivadas.
- Modelo de autenticación multifactor.
- Proveedor de almacenamiento.
- Reglas de eliminación y anonimización.

## 30. Consideraciones finales

Las entidades representan un catálogo conceptual.

No deberán convertirse automáticamente
en tablas sin revisar sus responsabilidades.

El esquema Prisma se construirá incrementalmente
según las historias de usuario implementadas.

Las entidades podrán dividirse, combinarse
o ajustarse durante el diseño lógico y físico.

Este documento no representa una base de datos
implementada ni migraciones ejecutadas.
