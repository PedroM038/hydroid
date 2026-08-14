import { useEffect, useState } from 'react'
import { beachheadProfile, marketModel, marketScenarios } from '../data'
import { useInView } from '../hooks/useInView'
import { Icon, Reveal, SectionIntro } from './ui'

const competitors = [
  {
    type: 'Status quo',
    title: 'A infraestrutura que já funciona',
    items: ['ERP', 'SCADA', 'planilhas', 'documentos', 'e-mail', 'consultoria'],
    text: 'Resolve partes do processo, mas o contexto pode precisar ser reconstruído entre sistemas e organizações.',
  },
  {
    type: 'Plataformas especializadas',
    title: 'Compliance de combustíveis renováveis',
    items: ['Atmen', 'soluções setoriais'],
    text: 'Alternativas com foco em compliance, cálculo e rastreabilidade para combustíveis e energia.',
  },
  {
    type: 'Plataformas horizontais',
    title: 'DPP, provenance e chain of custody',
    items: ['Circulor', 'Circularise', 'Minespider'],
    text: 'Tecnologias maduras em identidades digitais, proveniência, mass balance e cadeias globais.',
  },
  {
    type: 'Hipótese HydroID',
    title: 'Continuidade no fluxo brasileiro',
    items: ['produtor → receptor', 'dados + evidências'],
    text: 'Foco inicial em tornar a trajetória informacional compreensível sem substituir toda a infraestrutura.',
  },
]

const moatLayers = [
  { label: 'Hoje', items: ['Contexto brasileiro', 'Experiência para H₂', 'Fluxo produtor → receptor', 'Proveniência e evidência', 'Implementação enxuta'] },
  { label: 'Com pilotos', items: ['Modelo de dados validado', 'Conectores', 'Regras versionadas', 'Processos conhecidos', 'Métricas de fricção'] },
  { label: 'Com escala', items: ['Interoperabilidade', 'Rede de participantes', 'Histórico de integração', 'Padrões de evidência', 'Conhecimento acumulado'] },
]

const roadmap = [
  ['01', 'Produtor → Receptor', 'MVP', 'Fluxo mínimo de identidade, atributos, evidências e transferência.'],
  ['02', 'Múltiplas transferências', 'VISÃO', 'Mais participantes sem perder a ordem dos eventos.'],
  ['03', 'Transporte e logística', 'VISÃO', 'Novos operadores, modalidades e checkpoints.'],
  ['04', 'Derivados', 'VISÃO', 'Amônia, metanol e outros produtos relacionados.'],
  ['05', 'Split / Merge', 'VISÃO', 'Divisão e consolidação de unidades rastreáveis.'],
  ['06', 'Mass Balance', 'VISÃO', 'Modelos de cadeia de custódia adequados ao processo.'],
  ['07', 'Integrações', 'VISÃO', 'Conectores com fontes e receptores autorizados.'],
  ['08', 'Interoperabilidade internacional', 'VISÃO', 'Diálogo futuro entre padrões e mercados.'],
]

function AnimatedScenarioNumber({ index }: { index: number }) {
  const { ref, isInView } = useInView<HTMLSpanElement>({ threshold: .5 })
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!isInView) return
    const target = index === 0 ? 510 : index === 1 ? 25 : 5
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const timeoutId = setTimeout(() => setValue(target), 0)
      return () => clearTimeout(timeoutId)
    }
    const start = performance.now()
    const duration = 1100
    let frame = 0
    const animate = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(target * eased))
      if (progress < 1) frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [index, isInView])

  const label = index === 0 ? `${value} projetos` : index === 1 ? `12–${value} sites` : `${value} sites`
  return <span ref={ref}>{label}</span>
}

function MarketSection() {
  return (
    <section className="section market-section section-cream" id="mercado">
      <div className="shell">
        <SectionIntro
          eyebrow="Oportunidade de mercado"
          title={<>Um mercado nascente pede <em>infraestrutura antes de escala.</em></>}
          description="Os números abaixo compõem um cenário de Hackathon para dimensionar a conversa — não uma previsão de receita nem uma validação comercial."
        />
        <div className="market-assumption"><Icon name="spark" size={17} /><span><strong>Premissa do cenário</strong>{marketModel.annualPricePerSite.formatted} • ainda não validada comercialmente</span></div>
        <div className="market-cards">
          {marketScenarios.map((scenario, index) => (
            <Reveal as="article" className={`market-card market-card--${scenario.scope.toLowerCase()}`} delay={index * 90} key={scenario.scope}>
              <div className="market-card__scope"><span>{scenario.scope}</span><small>0{index + 1}</small></div>
              <h3>{scenario.title}</h3>
              <strong className="market-card__number"><AnimatedScenarioNumber index={index} /></strong>
              <p>{scenario.projectOrSiteLabel}</p>
              <div className="market-card__arr"><small>CENÁRIO FINANCEIRO</small><strong>{scenario.annualRecurringRevenue.formatted}</strong></div>
              <span className="market-card__basis">{scenario.basis}</span>
            </Reveal>
          ))}
        </div>
        <div className="market-disclaimer"><Icon name="shield" size={18} /><strong>Cenário-base exploratório.</strong><span>Não representa previsão de receita. Valores, conversão, disposição a pagar e ciclo comercial ainda precisam ser validados.</span></div>
        <Reveal className="beachhead-card">
          <div className="beachhead-card__label"><span>BEACHHEAD</span><strong>Uma hipótese de cliente inicial — a ser validada.</strong></div>
          <div className="beachhead-card__content"><h3>{beachheadProfile.description}</h3><div>{beachheadProfile.qualificationSignals.map((signal) => <span key={signal}><Icon name="check" size={14} />{signal}</span>)}</div></div>
          <div className="beachhead-card__personas"><span>PERSONAS ENVOLVIDAS</span><div>{beachheadProfile.personas.map((persona) => <em key={persona}>{persona}</em>)}</div></div>
        </Reveal>
      </div>
    </section>
  )
}

function StatusQuo() {
  return (
    <section className="status-quo-section">
      <div className="status-quo__grid" />
      <div className="shell status-quo__inner">
        <Reveal className="status-quo__files">
          {['ERP', '.xlsx', 'SCADA', '.pdf', '@email', 'Drive'].map((item, index) => <span style={{ '--file-index': index } as React.CSSProperties} key={item}>{item}</span>)}
        </Reveal>
        <Reveal className="status-quo__copy">
          <span>STATUS QUO</span>
          <h2>O concorrente mais difícil <em>já está instalado.</em></h2>
          <p>O processo atual funciona. O desafio é provar que existe uma forma melhor de preservar contexto, histórico e evidências sem substituir toda a infraestrutura existente.</p>
        </Reveal>
      </div>
    </section>
  )
}

function CompetitiveSection() {
  return (
    <section className="section competitive-section" id="diferencial">
      <div className="shell">
        <SectionIntro
          eyebrow="Alternativas e diferenciação"
          title={<>Não precisamos inventar o passaporte. <em>Precisamos reduzir a fricção.</em></>}
          description="Existem soluções relevantes e processos que já funcionam. A hipótese HydroID é começar pela continuidade verificável de dados e evidências no fluxo brasileiro produtor → receptor."
        />
        <div className="competitive-grid">
          {competitors.map((competitor, index) => (
            <Reveal as="article" className={index === 3 ? 'is-hydroid' : ''} delay={index * 75} key={competitor.type}>
              <span>0{index + 1} • {competitor.type}</span><h3>{competitor.title}</h3><div>{competitor.items.map((item) => <small key={item}>{item}</small>)}</div><p>{competitor.text}</p>
            </Reveal>
          ))}
        </div>
        <div className="moat-intro"><span>O DIFERENCIAL QUE QUEREMOS CONSTRUIR</span><h3>O moat não nasce do QR Code.</h3><p>Nasce do conhecimento acumulado sobre como fazer dados confiáveis atravessarem organizações.</p></div>
        <div className="moat-layers">
          {moatLayers.map((layer, index) => (
            <Reveal className={`moat-layer moat-layer--${index + 1}`} delay={index * 100} key={layer.label}>
              <div><span>0{index + 1}</span><strong>{layer.label}</strong></div>
              <ul>{layer.items.map((item) => <li key={item}><Icon name="check" size={13} />{item}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function FutureRoadmap() {
  return (
    <section className="section future-section section-dark">
      <div className="shell">
        <SectionIntro
          light
          eyebrow="MVP → visão futura"
          title={<>Começar pequeno. <em>Aprender com a cadeia.</em></>}
          description="Apenas o primeiro fluxo compõe o MVP conceitual. Os demais pontos são hipóteses de expansão — não funcionalidades prontas."
        />
        <div className="future-roadmap">
          {roadmap.map(([number, title, status, text], index) => (
            <Reveal className={`roadmap-item ${status === 'MVP' ? 'is-mvp' : ''}`} delay={index * 55} key={number}>
              <span>{number}</span><div><small>{status}</small><h3>{title}</h3><p>{text}</p></div><Icon name={status === 'MVP' ? 'check' : 'arrow'} size={18} />
            </Reveal>
          ))}
        </div>
        <div className="future-principle"><Icon name="spark" size={22} /><p><strong>Visão</strong>Tornar a identidade digital uma parte natural da cadeia do hidrogênio de baixa emissão.</p></div>
      </div>
    </section>
  )
}

export default function MarketAndFuture() {
  return <><MarketSection /><StatusQuo /><CompetitiveSection /><FutureRoadmap /></>
}
