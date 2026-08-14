import { useEffect, useState } from 'react'
import { traceableUnit } from '../data'
import { useInView } from '../hooks/useInView'
import { DemoTag, Icon, Reveal, SectionIntro } from './ui'

const passportFields = [
  ['Origem', traceableUnit.origin.name],
  ['Produção', traceableUnit.productionDate],
  ['Quantidade', traceableUnit.quantity.formatted],
  ['Intensidade', traceableUnit.carbonIntensity.formatted],
  ['Evidências', String(traceableUnit.evidenceCount)],
  ['Eventos', String(traceableUnit.registeredEventCount)],
  ['Custódia', `${traceableUnit.participantCount} participantes`],
]

const journeyConcepts = [
  { label: 'Hidrogênio', text: 'A unidade física que percorre a cadeia.', icon: 'spark' },
  { label: 'Identidade', text: 'Uma referência persistente para relacionar sua história.', icon: 'fingerprint' },
  { label: 'Atributos', text: 'Características e resultados associados à unidade.', icon: 'layers' },
  { label: 'Proveniência', text: 'Quem, quando e qual sistema forneceu cada informação.', icon: 'route' },
  { label: 'Evidências', text: 'Medições e documentos que sustentam o contexto.', icon: 'document' },
  { label: 'Eventos', text: 'Mudanças que preservam a ordem da trajetória.', icon: 'clock' },
  { label: 'Custódia', text: 'Responsabilidade transferida sem apagar o histórico.', icon: 'link' },
  { label: 'Compartilhamento', text: 'Acesso proporcional ao papel de cada participante.', icon: 'lock' },
] as const

const mvpQuestions = [
  'O que é esta unidade?',
  'Quem forneceu cada dado?',
  'Qual evidência sustenta cada informação?',
  'O que aconteceu ao longo da trajetória?',
  'Qual versão foi recebida?',
]

function FakeQr() {
  return (
    <span className="fake-qr" aria-label="QR Code fictício, sem link externo" role="img">
      {Array.from({ length: 100 }, (_, index) => {
        const row = Math.floor(index / 10)
        const column = index % 10
        const finder = (row < 3 && column < 3) || (row < 3 && column > 6) || (row > 6 && column < 3)
        const filled = finder || ((row * 7 + column * 5 + index) % 4 < 2 && !(row === 4 && column === 4))
        return <i className={filled ? 'is-filled' : ''} key={index} />
      })}
    </span>
  )
}

function PassportModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose, open])
  if (!open) return null
  return (
    <div className="passport-modal" role="dialog" aria-modal="true" aria-labelledby="passport-modal-title">
      <button className="passport-modal__backdrop" onClick={onClose} type="button" aria-label="Fechar passaporte" />
      <div className="passport-modal__card">
        <button className="button button--icon button--outline passport-modal__close" onClick={onClose} type="button" aria-label="Fechar"><Icon name="close" /></button>
        <span className="passport-modal__eyebrow">HYDROID PASSPORT • DEMONSTRAÇÃO</span>
        <div className="passport-modal__hero">
          <div><small>IDENTIDADE</small><h3 id="passport-modal-title">{traceableUnit.id}</h3><p>{traceableUnit.product}</p></div>
          <FakeQr />
        </div>
        <div className="passport-modal__fields">
          {passportFields.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong>{label === 'Intensidade' ? <small>Não certificado</small> : null}</div>)}
        </div>
        <div className="passport-modal__history">
          <Icon name="route" size={19} /><span><strong>A interface resume. O histórico explica.</strong>Abra qualquer atributo na demonstração para percorrer origem, versão e evidências.</span>
        </div>
        <DemoTag />
      </div>
    </div>
  )
}

function PassportCard() {
  const [open, setOpen] = useState(false)
  return (
    <Reveal className="passport-card">
      <div className="passport-card__shine" />
      <div className="passport-card__header">
        <span>Hydro<span>ID</span> Passport</span>
        <DemoTag compact />
      </div>
      <div className="passport-card__identity">
        <div><small>IDENTIDADE DIGITAL</small><strong>{traceableUnit.id}</strong><p>{traceableUnit.product}</p></div>
        <button aria-label="Abrir passaporte demonstrativo" onClick={() => setOpen(true)} type="button"><FakeQr /><span>ABRIR</span></button>
      </div>
      <div className="passport-card__grid">
        {passportFields.map(([label, value]) => (
          <div key={label}>
            <span>{label}</span><strong>{value}</strong>
            {label === 'Intensidade' ? <small>Resultado demonstrativo • não certificado</small> : null}
          </div>
        ))}
      </div>
      <button className="passport-card__action" onClick={() => setOpen(true)} type="button">Ver trajetória por trás do passaporte <Icon name="arrow" size={17} /></button>
      <PassportModal open={open} onClose={() => setOpen(false)} />
    </Reveal>
  )
}

function MvpChecklist() {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: .3 })
  return (
    <div className={`mvp-checklist ${isInView ? 'is-visible' : ''}`} ref={ref}>
      <div className="mvp-checklist__header"><span>CRITÉRIO DE SUCESSO DO MVP</span><h3>Depois da transferência, o receptor consegue responder?</h3></div>
      <div className="mvp-checklist__items">
        {mvpQuestions.map((question, index) => (
          <div key={question} style={{ '--check-index': index } as React.CSSProperties}>
            <span><Icon name="check" size={17} /></span>
            <strong>{question}</strong>
            <small>Contexto demonstrativo disponível</small>
          </div>
        ))}
      </div>
      <div className="mvp-checklist__result"><Icon name="shield" size={20} /><span><strong>Histórico compreensível para o receptor</strong>Identidade, origem, evidência, eventos e versão seguem relacionados.</span></div>
    </div>
  )
}

function ConceptJourney() {
  const [active, setActive] = useState(0)
  return (
    <Reveal className="concept-journey">
      <div className="concept-journey__rail" role="tablist" aria-label="Da origem ao compartilhamento">
        {journeyConcepts.map((concept, index) => (
          <button
            aria-selected={active === index}
            key={concept.label}
            onClick={() => setActive(index)}
            role="tab"
            type="button"
          >
            <span>{String(index + 1).padStart(2, '0')}</span><strong>{concept.label}</strong>
          </button>
        ))}
      </div>
      <div className="concept-journey__detail">
        <span><Icon name={journeyConcepts[active].icon} size={24} /></span>
        <small>0{active + 1} • CONCEITO</small>
        <h3>{journeyConcepts[active].label}</h3>
        <p>{journeyConcepts[active].text}</p>
        <div><i /> A história avança sem apagar a etapa anterior.</div>
      </div>
    </Reveal>
  )
}

export default function PassportAndMvp() {
  return (
    <>
      <section className="section passport-section">
        <div className="shell">
          <SectionIntro
            eyebrow="HydroID Passport"
            title={<>O passaporte é a interface.<br /><em>A confiança está na trajetória.</em></>}
            description="Um cartão pode resumir a unidade. O que torna esse resumo compreensível é a relação preservada entre dados, fontes, evidências, versões e eventos."
          />
          <div className="passport-layout">
            <PassportCard />
            <MvpChecklist />
          </div>
        </div>
      </section>
      <section className="section section-cream concept-section">
        <div className="shell">
          <SectionIntro
            eyebrow="Da origem à evidência"
            title={<>Uma unidade. <em>Oito camadas de contexto.</em></>}
            description="Selecione cada camada para entender o papel que ela desempenha na continuidade informacional."
          />
          <ConceptJourney />
        </div>
      </section>
    </>
  )
}
