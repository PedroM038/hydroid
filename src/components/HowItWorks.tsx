import { useEffect, useState } from 'react'
import { Icon, Reveal, SectionIntro } from './ui'

const steps = [
  { number: '01', title: 'Identificar', text: 'Cria uma identidade persistente para a unidade rastreável.', icon: 'fingerprint' },
  { number: '02', title: 'Relacionar', text: 'Associa atributos a atores, sistemas, períodos e fontes.', icon: 'link' },
  { number: '03', title: 'Evidenciar', text: 'Vincula documentos, medições e evidências às informações.', icon: 'document' },
  { number: '04', title: 'Registrar eventos', text: 'Produção, movimentação e alterações tornam-se histórico.', icon: 'layers' },
  { number: '05', title: 'Compartilhar', text: 'Cada papel acessa apenas o necessário para sua função.', icon: 'lock' },
] as const

const claimLayers = [
  { label: 'Resultado', value: '2,4 kgCO₂e/kgH₂', meta: 'Demonstrativo • não certificado', icon: 'spark' },
  { label: 'Metodologia', value: 'HYD-DEMO-LCA v0.3', meta: 'Resultado calculado', icon: 'layers' },
  { label: 'Entradas', value: '7 entradas relacionadas', meta: 'Eletricidade + insumos + produção', icon: 'link' },
  { label: 'Fontes', value: '3 sistemas de origem', meta: 'SCADA • medidor • modelo ambiental', icon: 'route' },
  { label: 'Evidências', value: '4 arquivos encontrados', meta: 'Histórico e versões preservados', icon: 'document' },
] as const

function ClaimTrace({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [onClose, open])

  if (!open) return null
  return (
    <div className="claim-trace" role="dialog" aria-modal="true" aria-labelledby="claim-trace-title">
      <button className="claim-trace__backdrop" onClick={onClose} aria-label="Fechar rastreamento" type="button" />
      <div className="claim-trace__panel">
        <div className="claim-trace__header">
          <div>
            <span>TRACE THIS CLAIM • DEMONSTRAÇÃO</span>
            <h3 id="claim-trace-title">Rastreie esta informação</h3>
          </div>
          <button className="button button--icon button--outline" onClick={onClose} aria-label="Fechar" type="button"><Icon name="close" /></button>
        </div>
        <p className="claim-trace__intro">Desmonte o resultado até as evidências que lhe dão contexto.</p>
        <div className="claim-trace__chain">
          {claimLayers.map((layer, index) => (
            <div className="claim-layer" key={layer.label} style={{ '--layer-index': index } as React.CSSProperties}>
              <span className="claim-layer__index">0{index + 1}</span>
              <span className="claim-layer__icon"><Icon name={layer.icon} size={18} /></span>
              <span className="claim-layer__content"><small>{layer.label}</small><strong>{layer.value}</strong><em>{layer.meta}</em></span>
              {index < claimLayers.length - 1 ? <span className="claim-layer__connector"><Icon name="arrow" size={16} /></span> : <span className="claim-layer__done"><Icon name="check" size={17} /></span>}
            </div>
          ))}
        </div>
        <div className="claim-trace__result">
          <Icon name="shield" size={22} />
          <div><strong>Trajetória informacional encontrada</strong><span>O contexto está preservado. A conclusão oficial pertence ao processo aplicável.</span></div>
          <span>Dados demonstrativos</span>
        </div>
      </div>
    </div>
  )
}

function ClaimInspector() {
  const [expanded, setExpanded] = useState(false)
  const [traceOpen, setTraceOpen] = useState(false)
  return (
    <Reveal className="claim-inspector">
      <div className="claim-inspector__question">
        <span>Você confiaria apenas neste número?</span>
        <button onClick={() => setExpanded((value) => !value)} aria-expanded={expanded} type="button">
          <small>INTENSIDADE DE CARBONO</small>
          <strong>2,4 <span>kgCO₂e/kgH₂</span></strong>
          <em>Resultado demonstrativo • não certificado</em>
          <span className="claim-inspector__expand"><Icon name={expanded ? 'close' : 'search'} size={18} /> {expanded ? 'Recolher contexto' : 'Inspecionar contexto'}</span>
        </button>
      </div>
      <div className={`claim-context ${expanded ? 'is-expanded' : ''}`}>
        <div className="claim-context__header"><span>CONTEXTO DO ATRIBUTO</span><strong>Um número sem contexto é apenas um número.</strong></div>
        <dl>
          <div><dt>Tipo</dt><dd>Resultado calculado</dd></div>
          <div><dt>Origem</dt><dd>Modelo ambiental demonstrativo</dd></div>
          <div><dt>Metodologia</dt><dd>HYD-DEMO-LCA v0.3</dd></div>
          <div><dt>Período</dt><dd>14/08/2026</dd></div>
          <div><dt>Evidências</dt><dd>4 arquivos relacionados</dd></div>
          <div><dt>Status</dt><dd className="not-certified">Não certificado</dd></div>
        </dl>
        <button className="button button--dark" onClick={() => setTraceOpen(true)} type="button">
          Rastreie esta informação <Icon name="route" size={18} />
        </button>
      </div>
      <ClaimTrace open={traceOpen} onClose={() => setTraceOpen(false)} />
    </Reveal>
  )
}

function ProductFlow() {
  return (
    <Reveal className="product-flow">
      <div className="product-flow__column">
        <span className="product-flow__label">Sistemas de origem</span>
        <div className="product-flow__chips">{['ERP', 'SCADA', 'Medidores', 'Laboratórios', 'Documentos', 'APIs'].map((item) => <span key={item}>{item}</span>)}</div>
      </div>
      <div className="product-flow__arrow"><span /><Icon name="arrow" /></div>
      <div className="product-flow__core">
        <div className="product-flow__brand">Hydro<span>ID</span></div>
        <div className="product-flow__modules">{['Identity', 'Events', 'Evidence', 'Provenance', 'Permissions', 'Versions'].map((item) => <span key={item}>{item}</span>)}</div>
      </div>
      <div className="product-flow__arrow"><span /><Icon name="arrow" /></div>
      <div className="product-flow__column product-flow__column--right">
        <span className="product-flow__label">Receptores</span>
        <div className="product-flow__chips">{['Comprador', 'Offtaker', 'Auditor', 'Certificador', 'Parceiro'].map((item) => <span key={item}>{item}</span>)}</div>
      </div>
    </Reveal>
  )
}

export default function HowItWorks() {
  return (
    <section className="section how-section section-cream" id="como-funciona">
      <div className="shell">
        <SectionIntro
          eyebrow="Como a HydroID funciona"
          title={<>Entre quem gera o dado e quem precisa <em>compreendê-lo.</em></>}
          description="A HydroID não substitui os sistemas existentes. Ela organiza identidade, proveniência, evidências, versões e eventos para que a informação mantenha sua história ao atravessar a cadeia."
        />
        <ProductFlow />
        <div className="steps-line">
          {steps.map((step, index) => (
            <Reveal as="article" className="step-card" delay={index * 80} key={step.number}>
              <div className="step-card__top"><span>{step.number}</span><Icon name={step.icon} size={19} /></div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </div>
        <ClaimInspector />
      </div>
    </section>
  )
}
