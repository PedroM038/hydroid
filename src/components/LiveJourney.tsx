import { useMemo, useState } from 'react'
import {
  attributeById,
  custodyEvents,
  journeyRoute,
  rolePermissionById,
  rolePermissions,
  traceableUnit,
} from '../data'
import { useJourneySimulation } from '../hooks/useJourneySimulation'
import type { Attribute, RoleId, RoutePoint, TraceabilityEventType } from '../types'
import AttributeDrawer from './AttributeDrawer'
import LiveMap from './LiveMap'
import { DemoTag, Icon, type IconName, SectionIntro } from './ui'

const roleAttributePriority: Record<RoleId, string[]> = {
  produtor: ['attr-quantity', 'attr-electricity', 'attr-water-consumption', 'attr-purity', 'attr-carbon-intensity', 'attr-renewable-share'],
  comprador: ['attr-quantity', 'attr-origin', 'attr-purity', 'attr-carbon-intensity', 'attr-renewable-share', 'attr-current-custody'],
  auditor: ['attr-carbon-intensity', 'attr-purity', 'attr-production-route', 'attr-electricity', 'attr-current-custody', 'attr-unit-state'],
}

const eventIcons: Record<TraceabilityEventType, IconName> = {
  criacao: 'fingerprint',
  producao: 'layers',
  resultado_ambiental: 'spark',
  evidencia: 'document',
  preparacao_transferencia: 'route',
  transferencia: 'link',
  transporte: 'map',
  atualizacao_rota: 'refresh',
  recebimento: 'check',
}

function RoleSwitcher({ role, onChange }: { role: RoleId; onChange: (role: RoleId) => void }) {
  return (
    <div className="role-switcher">
      <span>Ver como:</span>
      <div role="group" aria-label="Selecionar perspectiva">
        {rolePermissions.map((permission) => (
          <button
            aria-pressed={role === permission.role}
            key={permission.role}
            onClick={() => onChange(permission.role)}
            type="button"
          >
            {permission.label}
          </button>
        ))}
      </div>
    </div>
  )
}

function JourneyTimeline({ events }: { events: ReturnType<typeof useJourneySimulation>['visibleEvents'] }) {
  return (
    <div className="journey-timeline">
      <div className="journey-block__header">
        <div><span>HISTÓRICO ORIENTADO A EVENTOS</span><h3>Timeline da unidade</h3></div>
        <span className="event-count">{events.length} eventos visíveis</span>
      </div>
      <div className="journey-timeline__list" aria-live="polite">
        {events.map((event, index) => (
          <article className="timeline-event" key={event.id} style={{ '--event-index': index } as React.CSSProperties}>
            <time>{event.timeLabel}</time>
            <span className="timeline-event__icon"><Icon name={eventIcons[event.type]} size={15} /></span>
            <div>
              <strong>{event.title}</strong>
              <p>{event.description}</p>
              <small>{event.actorLabel} • {event.evidenceIds.length} evidência{event.evidenceIds.length === 1 ? '' : 's'}</small>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

function CustodyChain({ progress }: { progress: number }) {
  return (
    <div className="custody-chain">
      <div className="journey-block__header">
        <div><span>CADEIA DE CUSTÓDIA</span><h3>Responsabilidade por evento</h3></div>
      </div>
      <div className="custody-chain__list">
        {custodyEvents.map((custody, index) => {
          const concluded = index === 0 ? progress >= .04 : index === 1 ? progress >= 1 : progress >= 1
          const active = index === 0 ? progress < .04 : index === 1 ? progress >= .04 && progress < 1 : progress >= 1
          const label = index === 0
            ? (concluded ? 'Transferida' : 'Custódia atual')
            : index === 1
              ? (concluded ? 'Transferida' : active ? 'Em andamento' : 'Aguardando')
              : (active ? 'Recebido' : 'Prevista')
          return (
            <div className={`custody-item ${active ? 'is-active' : ''} ${concluded ? 'is-concluded' : ''}`} key={custody.id}>
              <span className="custody-item__node">{concluded || active ? <Icon name={concluded ? 'check' : 'route'} size={15} /> : index + 1}</span>
              <div>
                <small>CUSTÓDIA #{String(index + 1).padStart(2, '0')}</small>
                <strong>{custody.custodianLabel}</strong>
                <span>{custody.startLabel} → {active && index === 1 ? 'em andamento' : custody.endLabel}</span>
              </div>
              <em>{label}</em>
            </div>
          )
        })}
      </div>
      <div className="custody-chain__privacy"><Icon name="lock" size={16} /><span><strong>Rastreabilidade com permissão</strong>O histórico permanece; o acesso varia por papel.</span></div>
    </div>
  )
}

export default function LiveJourney() {
  const simulation = useJourneySimulation()
  const [role, setRole] = useState<RoleId>('comprador')
  const [selectedPoint, setSelectedPoint] = useState<RoutePoint | null>(null)
  const [selectedAttribute, setSelectedAttribute] = useState<Attribute | null>(null)
  const [mobileTab, setMobileTab] = useState<'mapa' | 'unidade' | 'historico'>('mapa')
  const permission = rolePermissionById[role]

  const estimatedMinute = useMemo(() => 18 + Math.round(simulation.progress * 84), [simulation.progress])
  const simulatedTime = `${String(9 + Math.floor(estimatedMinute / 60)).padStart(2, '0')}:${String(estimatedMinute % 60).padStart(2, '0')}`

  return (
    <section className="section live-journey-section" id="demonstracao">
      <div className="shell">
        <SectionIntro
          light
          eyebrow="HydroID Live Journey"
          title={<>A trajetória acontecendo, <em>evento por evento.</em></>}
          description="Acompanhe uma unidade fictícia entre a Planta Alfa e o Terminal Beta. Posição, eventos, custódia e permissões são simulados localmente — sem integração externa."
        />
        <div className="journey-console" data-mobile-tab={mobileTab}>
          <div className="journey-console__topbar">
            <div className="live-demo-label"><span className={simulation.isPlaying ? 'is-playing' : ''} /> <strong>LIVE DEMO</strong><small>Dados simulados localmente</small></div>
            <div className="journey-console__clock"><Icon name="clock" size={14} /> 14 AGO 2026 • {simulatedTime} <span>SIMULADO</span></div>
            <div className="journey-controls">
              <button className="button button--small button--light" onClick={simulation.isPlaying ? simulation.pause : simulation.play} type="button">
                <Icon name={simulation.isPlaying ? 'pause' : 'play'} size={16} />
                {simulation.isPlaying ? 'Pausar' : simulation.isComplete ? 'Repetir' : simulation.progress > 0 ? 'Continuar' : 'Iniciar trajetória'}
              </button>
              <button className="button button--icon button--light" onClick={simulation.reset} type="button" aria-label="Reiniciar trajetória"><Icon name="refresh" size={16} /></button>
            </div>
          </div>

          <div className="demo-mobile-tabs" role="tablist" aria-label="Áreas da demonstração">
            {(['mapa', 'unidade', 'historico'] as const).map((tab) => (
              <button aria-selected={mobileTab === tab} key={tab} onClick={() => setMobileTab(tab)} role="tab" type="button">{tab}</button>
            ))}
          </div>

          <div className="journey-main">
            <div className="map-panel demo-view--mapa">
              <div className="map-panel__header">
                <div><span>ROTA DEMONSTRATIVA • CEARÁ</span><h3>{journeyRoute.title}</h3></div>
                <DemoTag compact />
              </div>
              <div className="map-live-stats">
                <div><small>ETAPA</small><strong>{simulation.stage}</strong></div>
                <div><small>DISTÂNCIA RESTANTE</small><strong>{simulation.distanceRemaining} km</strong></div>
                <div><small>ETA</small><strong>{simulation.isComplete ? 'Recebido' : '10:42'} <span>sim.</span></strong></div>
                <div><small>ATUALIZAÇÃO</small><strong>{simulation.isPlaying ? 'agora' : 'pausada'}</strong></div>
              </div>
              <LiveMap progress={simulation.progress} selectedPoint={selectedPoint} onSelectPoint={setSelectedPoint} />
              <div className="route-progress">
                <span style={{ width: `${simulation.progress * 100}%` }} />
              </div>
              <div className="route-progress__labels"><span>Planta Alfa</span><strong>{Math.round(simulation.progress * 100)}% da trajetória</strong><span>Terminal Beta</span></div>
            </div>

            <div className="demo-view--unidade">
              <div className="desktop-role-switch"><RoleSwitcher role={role} onChange={setRole} /></div>
              <UnitPanelWithRole
                role={role}
                currentCustodian={simulation.currentCustodian}
                status={simulation.status}
                onInspect={setSelectedAttribute}
                onRoleChange={setRole}
              />
              <div className="permission-summary"><Icon name="lock" size={15} /><span>{permission.description}</span><strong>{permission.visibleAttributeIds.length} / 18 atributos</strong></div>
            </div>
          </div>

          <div className="journey-lower demo-view--historico">
            <JourneyTimeline events={simulation.visibleEvents} />
            <CustodyChain progress={simulation.progress} />
          </div>
          <div className="journey-console__disclaimer"><Icon name="shield" size={15} /> Todos os nomes operacionais, valores, pontos, documentos e eventos desta demonstração são fictícios. HydroID não certifica estes dados.</div>
        </div>
      </div>
      <AttributeDrawer attribute={selectedAttribute} role={role} onClose={() => setSelectedAttribute(null)} />
    </section>
  )
}

function UnitPanelWithRole({
  role,
  currentCustodian,
  status,
  onInspect,
  onRoleChange,
}: {
  role: RoleId
  currentCustodian: string
  status: string
  onInspect: (attribute: Attribute) => void
  onRoleChange: (role: RoleId) => void
}) {
  const permission = rolePermissionById[role]
  const attributes = roleAttributePriority[role]
    .filter((id) => permission.visibleAttributeIds.includes(id))
    .map((id) => attributeById[id])
    .filter(Boolean)
  return (
    <aside className="unit-panel">
      <div className="mobile-role-switch"><RoleSwitcher role={role} onChange={onRoleChange} /></div>
      <div className="unit-panel__perspective">
        <Icon name="eye" size={15} />
        <span><strong>Visão {permission.label}</strong>{permission.perspectiveSummary}</span>
      </div>
      <div className="unit-panel__identity">
        <div className="unit-panel__molecule">H<sub>2</sub></div>
        <div><span>HYDROID</span><h3>{traceableUnit.id}</h3><p>{traceableUnit.product}</p></div>
        <span className="unit-panel__status"><i />{status}</span>
      </div>
      <div className="unit-panel__route">
        <span><small>ORIGEM</small><strong>{traceableUnit.origin.name}</strong></span>
        <i><Icon name="arrow" size={16} /></i>
        <span><small>DESTINO</small><strong>{traceableUnit.destination.name}</strong></span>
      </div>
      <div className="unit-panel__attributes">
        {attributes.map((attribute) => (
          <button className={attribute.id === 'attr-carbon-intensity' ? 'is-sensitive' : ''} key={attribute.id} onClick={() => onInspect(attribute)} type="button">
            <span>{attribute.label}<Icon name="search" size={13} /></span>
            <strong>{attribute.id === 'attr-current-custody' ? currentCustodian : attribute.id === 'attr-unit-state' ? status : attribute.displayValue}</strong>
            {attribute.id === 'attr-carbon-intensity' ? <small>Demonstrativo • não certificado</small> : <small>{attribute.statusLabel}</small>}
          </button>
        ))}
      </div>
      <div className="unit-panel__footer">
        <span><small>Custódia atual</small><strong>{currentCustodian}</strong></span>
        <span><small>Evidências visíveis</small><strong>{permission.visibleEvidenceIds.length} / 12</strong></span>
      </div>
    </aside>
  )
}
