export type ISODateTime = string;

/** Coordenadas no formato usado por bibliotecas de mapa: [longitude, latitude]. */
export type LngLat = readonly [longitude: number, latitude: number];

export type RoleId = 'produtor' | 'comprador' | 'auditor';

export type UnitStatus =
  | 'criada'
  | 'preparando_transferencia'
  | 'em_transporte'
  | 'recebida';

export type AttributeCategory =
  | 'identidade'
  | 'producao'
  | 'ambiental'
  | 'qualidade'
  | 'logistica'
  | 'custodia';

export type AttributeValueType =
  | 'dado_primario'
  | 'resultado_calculado'
  | 'dado_declarado'
  | 'dado_derivado';

export type AttributeStatus =
  | 'disponivel'
  | 'demonstrativo_nao_certificado'
  | 'atualizacao_simulada';

export type EvidenceType =
  | 'laudo_laboratorial'
  | 'medicao'
  | 'declaracao'
  | 'memoria_de_calculo'
  | 'registro_operacional'
  | 'registro_de_energia'
  | 'documento_de_custodia'
  | 'documento_de_transporte'
  | 'telemetria';

export type EvidenceAvailability =
  | 'disponivel'
  | 'acesso_restrito'
  | 'prevista_na_simulacao';

export type TraceabilityEventType =
  | 'criacao'
  | 'producao'
  | 'resultado_ambiental'
  | 'evidencia'
  | 'preparacao_transferencia'
  | 'transferencia'
  | 'transporte'
  | 'atualizacao_rota'
  | 'recebimento';

export type EventState = 'registrado' | 'programado_na_simulacao';

export type CustodyStatus = 'concluida' | 'em_andamento' | 'prevista';

export type ActorKind =
  | 'produtor'
  | 'transportador'
  | 'receptor'
  | 'laboratorio'
  | 'sistema'
  | 'auditor';

export type DataSourceKind =
  | 'erp'
  | 'scada'
  | 'medidor'
  | 'laboratorio'
  | 'modelo_calculo'
  | 'documento'
  | 'telemetria'
  | 'operador';

export type StakeholderGroupId =
  | 'usuarios'
  | 'receptores'
  | 'sistemas'
  | 'ecossistema'
  | 'instituicoes';

export type MarketScope = 'TAM' | 'SAM' | 'SOM';

export type EvidenceCardCategory =
  | 'ciencia'
  | 'instituicoes'
  | 'mercado'
  | 'tecnologias_similares';

export type InstitutionalActorId = 'coges-pnh2' | 'anp' | 'inmetro' | 'ccee';

export interface DemonstrativeMetadata {
  demonstrative: true;
  disclaimer: string;
}

export interface Quantity {
  value: number;
  unit: string;
  formatted: string;
}

export interface LocationReference {
  id: string;
  name: string;
  region: string;
  coordinates: LngLat;
  fictional: true;
}

export interface TraceableUnit extends DemonstrativeMetadata {
  id: string;
  passportLabel: string;
  product: string;
  description: string;
  quantity: Quantity;
  origin: LocationReference;
  destination: LocationReference;
  productionDate: string;
  status: UnitStatus;
  statusLabel: string;
  currentCustodianId: string;
  currentCustodianLabel: string;
  carbonIntensity: Quantity & {
    attributeId: string;
    resultLabel: string;
  };
  purity: Quantity & { attributeId: string };
  associatedRenewableEnergy: Quantity & { attributeId: string };
  evidenceCount: number;
  registeredEventCount: number;
  participantCount: number;
  lastUpdatedAt: ISODateTime;
  lastUpdatedLabel: string;
  attributeIds: string[];
  evidenceIds: string[];
}

export interface Actor extends DemonstrativeMetadata {
  id: string;
  name: string;
  kind: ActorKind;
  description: string;
  fictional: true;
}

export interface DataSource extends DemonstrativeMetadata {
  id: string;
  name: string;
  kind: DataSourceKind;
  ownerActorId: string;
  description: string;
  fictional: true;
}

export interface Attribute extends DemonstrativeMetadata {
  id: string;
  key: string;
  label: string;
  category: AttributeCategory;
  value: string | number | boolean;
  displayValue: string;
  unit?: string;
  valueType: AttributeValueType;
  status: AttributeStatus;
  statusLabel: string;
  description: string;
  sourceId: string;
  suppliedByActorId: string;
  methodology?: string;
  inputCount?: number;
  secondaryFactorCount?: number;
  capturedAt: ISODateTime;
  effectivePeriod: string;
  version: string;
  evidenceIds: string[];
  visibleTo: RoleId[];
}

export interface Evidence extends DemonstrativeMetadata {
  id: string;
  title: string;
  fileName: string;
  type: EvidenceType;
  mimeType: string;
  description: string;
  issuedByActorId: string;
  sourceId: string;
  issuedAt: ISODateTime;
  version: string;
  availability: EvidenceAvailability;
  availabilityLabel: string;
  integrityReference: string;
  linkedAttributeIds: string[];
  linkedEventIds: string[];
  visibleTo: RoleId[];
}

export interface TraceabilityEvent extends DemonstrativeMetadata {
  id: string;
  sequence: number;
  type: TraceabilityEventType;
  timestamp: ISODateTime;
  timeLabel: string;
  actorId: string;
  actorLabel: string;
  title: string;
  description: string;
  state: EventState;
  stateLabel: string;
  attributeIds: string[];
  evidenceIds: string[];
  custodyEventId?: string;
  routePointId?: string;
}

export interface CustodyEvent extends DemonstrativeMetadata {
  id: string;
  sequence: number;
  custodianActorId: string;
  custodianLabel: string;
  startedAt: ISODateTime;
  endedAt?: ISODateTime;
  startLabel: string;
  endLabel: string;
  status: CustodyStatus;
  statusLabel: string;
  transferEventId?: string;
  receivedAttributeCount: number;
  evidenceCount: number;
  integrityLabel: string;
}

export interface StakeholderNode {
  id: string;
  label: string;
  description: string;
  fictional?: boolean;
}

export interface StakeholderGroup extends DemonstrativeMetadata {
  id: StakeholderGroupId;
  label: string;
  description: string;
  accent: 'cyan' | 'secondary-cyan' | 'lime' | 'green' | 'cream';
  nodes: StakeholderNode[];
}

export interface StakeholderNetwork extends DemonstrativeMetadata {
  centerLabel: string;
  centerDescription: string;
  groups: StakeholderGroup[];
}

export interface MoneyRange {
  currency: 'BRL';
  min: number;
  max: number;
  formatted: string;
}

export interface NumberRange {
  min: number;
  max: number;
  formatted: string;
}

export interface MarketScenario extends DemonstrativeMetadata {
  scope: MarketScope;
  title: string;
  description: string;
  projectOrSiteRange: NumberRange;
  projectOrSiteLabel: string;
  annualRecurringRevenue: MoneyRange;
  basis: string;
}

export interface MarketModel extends DemonstrativeMetadata {
  title: string;
  subtitle: string;
  annualPricePerSite: MoneyRange;
  assumptionLabel: string;
  scenarios: MarketScenario[];
}

export interface BeachheadProfile extends DemonstrativeMetadata {
  label: string;
  description: string;
  qualificationSignals: string[];
  personas: string[];
}

export interface RoutePoint extends DemonstrativeMetadata {
  id: string;
  order: number;
  name: string;
  shortLabel: string;
  description: string;
  coordinates: LngLat;
  progress: number;
  stageLabel: string;
  custodianActorId: string;
  distanceRemainingKm: number;
  etaLabel: string;
  eventIds: string[];
}

export interface SimulationCheckpoint {
  id: string;
  progress: number;
  title: string;
  eventIds: string[];
  custodyEventId?: string;
}

export interface JourneyRoute extends DemonstrativeMetadata {
  id: string;
  title: string;
  regionLabel: string;
  coordinateNotice: string;
  totalDistanceKm: number;
  initialDistanceRemainingKm: number;
  initialProgress: number;
  initialEtaLabel: string;
  points: RoutePoint[];
  simulation: {
    durationSeconds: number;
    updateIntervalMs: number;
    startDelayMs: number;
    startsPaused: boolean;
    checkpoints: SimulationCheckpoint[];
  };
}

export interface RolePermission extends DemonstrativeMetadata {
  role: RoleId;
  label: string;
  description: string;
  perspectiveSummary: string;
  visibleAttributeIds: string[];
  visibleEvidenceIds: string[];
  capabilities: string[];
  restrictedContent: string[];
}

export interface InstitutionalActor {
  id: InstitutionalActorId;
  name: string;
  role: string;
  description: string;
  relationshipToHydroId: string;
  order: number;
  contextualNotice: string;
}

export interface InstitutionalFlowStep {
  id: string;
  order: number;
  label: string;
  description: string;
  actorIds?: InstitutionalActorId[];
}

export interface InstitutionalContext extends DemonstrativeMetadata {
  title: string;
  subtitle: string;
  notice: string;
  actors: InstitutionalActor[];
  flow: InstitutionalFlowStep[];
}

export interface EvidenceCard extends DemonstrativeMetadata {
  id: string;
  category: EvidenceCardCategory;
  eyebrow: string;
  title: string;
  description: string;
  references: string[];
  usageNote: string;
}

export interface EvidenceLibrary extends DemonstrativeMetadata {
  title: string;
  message: string;
  categoryLabels: Record<EvidenceCardCategory, string>;
  cards: EvidenceCard[];
}
