import { journeyEventById, journeyRoute } from '../data'
import type { RoutePoint } from '../types'
import { Icon } from './ui'

const screenPoints = [
  { x: 86, y: 420 },
  { x: 238, y: 370 },
  { x: 401, y: 294 },
  { x: 557, y: 190 },
  { x: 688, y: 103 },
]

function positionAt(progress: number) {
  const points = journeyRoute.points
  const nextIndex = points.findIndex((point) => point.progress >= progress)
  if (nextIndex <= 0) return screenPoints[0]
  if (nextIndex === -1) return screenPoints[screenPoints.length - 1]
  const previous = points[nextIndex - 1]
  const next = points[nextIndex]
  const localProgress = (progress - previous.progress) / (next.progress - previous.progress)
  return {
    x: screenPoints[nextIndex - 1].x + (screenPoints[nextIndex].x - screenPoints[nextIndex - 1].x) * localProgress,
    y: screenPoints[nextIndex - 1].y + (screenPoints[nextIndex].y - screenPoints[nextIndex - 1].y) * localProgress,
  }
}

export default function LiveMap({
  progress,
  selectedPoint,
  onSelectPoint,
}: {
  progress: number
  selectedPoint: RoutePoint | null
  onSelectPoint: (point: RoutePoint | null) => void
}) {
  const marker = positionAt(progress)
  const selectedEvent = selectedPoint?.eventIds.length
    ? journeyEventById[selectedPoint.eventIds[selectedPoint.eventIds.length - 1]]
    : null

  return (
    <div className="live-map">
      <div className="live-map__topography" aria-hidden="true" />
      <div className="live-map__place-label live-map__place-label--a">CAUCAIA</div>
      <div className="live-map__place-label live-map__place-label--b">FORTALEZA</div>
      <div className="live-map__place-label live-map__place-label--c">CEARÁ • CENÁRIO</div>
      <svg className="live-map__canvas" viewBox="0 0 760 500" role="img" aria-label="Mapa vetorial demonstrativo de uma rota fictícia no Ceará">
        <defs>
          <linearGradient id="map-sea" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0d4350" />
            <stop offset="1" stopColor="#05242d" />
          </linearGradient>
          <linearGradient id="route-complete" x1="0" x2="1">
            <stop offset="0" stopColor="#aee239" />
            <stop offset="1" stopColor="#00a8c6" />
          </linearGradient>
          <filter id="map-marker-glow">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <clipPath id="route-progress-clip">
            <rect x="0" y="0" width={760 * progress} height="500" />
          </clipPath>
        </defs>
        <path className="map-coast" d="M0 61C107 46 170 82 258 68s174-5 239-36S662 16 760 0v500H0Z" fill="url(#map-sea)" />
        <path className="map-land" d="M0 61C107 46 170 82 258 68s174-5 239-36S662 16 760 0v18c-77 32-113 58-165 83-81 38-147 85-202 139S263 356 190 402 81 471 0 482Z" />
        <g className="map-roads">
          <path d="M15 413C145 361 200 313 329 266S554 124 731 82" />
          <path d="M53 256C194 283 291 255 376 189S537 96 666 36" />
          <path d="M133 488C188 377 207 275 183 118" />
          <path d="M455 463C437 347 467 211 602 91" />
        </g>
        <path className="map-route map-route--base" d="M86 420C147 409 181 398 238 370S340 322 401 294s96-66 156-104 83-62 131-87" />
        <path className="map-route map-route--progress" clipPath="url(#route-progress-clip)" d="M86 420C147 409 181 398 238 370S340 322 401 294s96-66 156-104 83-62 131-87" />
        <g className="map-marker" style={{ transform: `translate(${marker.x}px, ${marker.y}px)` }}>
          <circle className="map-marker__pulse" r="20" />
          <circle className="map-marker__outer" r="12" filter="url(#map-marker-glow)" />
          <circle className="map-marker__inner" r="5" />
        </g>
      </svg>
      <div className="live-map__points">
        {journeyRoute.points.map((point, index) => (
          <button
            aria-label={`Abrir evento em ${point.name}`}
            className={`map-point ${selectedPoint?.id === point.id ? 'is-selected' : ''} ${progress >= point.progress ? 'is-reached' : ''}`}
            key={point.id}
            onClick={() => onSelectPoint(selectedPoint?.id === point.id ? null : point)}
            style={{ left: `${screenPoints[index].x / 7.6}%`, top: `${screenPoints[index].y / 5}%` }}
            type="button"
          >
            <i /><span>{point.name}</span>
          </button>
        ))}
      </div>
      {selectedPoint ? (
        <div className="map-event-card">
          <button aria-label="Fechar detalhe do ponto" onClick={() => onSelectPoint(null)} type="button"><Icon name="close" size={15} /></button>
          <span>{selectedEvent?.type === 'transferencia' ? 'TRANSFERÊNCIA DE CUSTÓDIA' : selectedPoint.stageLabel.toUpperCase()}</span>
          <h4>{selectedEvent?.title ?? selectedPoint.name}</h4>
          <p>{selectedEvent?.description ?? selectedPoint.description}</p>
          <dl>
            <div><dt>Horário</dt><dd>{selectedEvent?.timeLabel ?? 'Simulado'}</dd></div>
            <div><dt>Distância</dt><dd>{selectedPoint.distanceRemainingKm} km restantes</dd></div>
            <div><dt>Evidências</dt><dd>{selectedEvent?.evidenceIds.length ?? 0} relacionadas</dd></div>
            <div><dt>Integridade</dt><dd>Histórico preservado</dd></div>
          </dl>
        </div>
      ) : null}
      <div className="live-map__legend"><span><i /> Rota concluída</span><span><i /> Rota planejada</span></div>
      <div className="live-map__offline"><Icon name="map" size={14} /> Mapa vetorial local</div>
    </div>
  )
}
