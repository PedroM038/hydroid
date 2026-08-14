import { useState } from 'react'
import { evidenceCards, institutionalActors, institutionalFlow, stakeholderGroups } from '../data'
import type { EvidenceCardCategory, StakeholderGroupId } from '../types'
import { Icon, Reveal, SectionIntro } from './ui'

const officialResources = [
  {
    label: 'Marco legal',
    title: 'Lei nº 14.948/2024',
    text: 'Institui a política nacional e o SBCH2; define certificação, cadeia de custódia e o limite legal inicial.',
    href: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14948.htm',
  },
  {
    label: 'Regulamentação',
    title: 'Decreto nº 13.096/2026',
    text: 'Detalha atores institucionais, fronteiras de ciclo de vida, registros e prevenção de dupla contagem.',
    href: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d13096.htm',
  },
  {
    label: 'Regulação técnica',
    title: 'Relatório técnico da ANP',
    text: 'Contexto técnico sobre ACV, rastreabilidade, cadeia de custódia, integridade e interoperabilidade.',
    href: 'https://www.gov.br/anp/pt-br/assuntos/hidrogenio/relatorios/certificacao-hidrogenio-baixa-emissao-carbono.pdf',
  },
  {
    label: 'Infraestrutura da qualidade',
    title: 'Acreditação pelo Inmetro',
    text: 'Explica o reconhecimento formal da competência dos organismos de avaliação da conformidade.',
    href: 'https://www.gov.br/inmetro/pt-br/assuntos/acreditacao-reconhecimento-bpl/cgcre/acreditacao',
  },
]

const categoryLabels: Record<EvidenceCardCategory | 'all', string> = {
  all: 'Todas',
  ciencia: 'Ciência',
  instituicoes: 'Instituições',
  mercado: 'Mercado',
  tecnologias_similares: 'Tecnologias similares',
}

function StakeholderNetwork() {
  const [active, setActive] = useState<StakeholderGroupId>('usuarios')
  const activeGroup = stakeholderGroups.find((group) => group.id === active) ?? stakeholderGroups[0]
  return (
    <Reveal className={`stakeholder-network stakeholder-network--${activeGroup.accent}`}>
      <div className="stakeholder-network__visual">
        <svg viewBox="0 0 620 520" aria-hidden="true">
          <path d="M310 260 135 96M310 260 483 87M310 260 555 280M310 260 405 451M310 260 112 417" />
          <circle cx="310" cy="260" r="101" />
          <circle cx="310" cy="260" r="174" />
        </svg>
        <div className="stakeholder-network__core"><span>Hydro<span>ID</span></span><small>continuidade informacional</small></div>
        {stakeholderGroups.map((group, index) => (
          <button
            aria-pressed={active === group.id}
            className={`stakeholder-group stakeholder-group--${index + 1}`}
            key={group.id}
            onClick={() => setActive(group.id)}
            onMouseEnter={() => setActive(group.id)}
            type="button"
          >
            <span>0{index + 1}</span><strong>{group.label}</strong><small>{group.nodes.length} atores</small>
          </button>
        ))}
      </div>
      <div className="stakeholder-network__detail">
        <span className="stakeholder-network__count">{activeGroup.nodes.length.toString().padStart(2, '0')}</span>
        <small>{activeGroup.label.toUpperCase()}</small>
        <h3>{activeGroup.description}</h3>
        <div className="stakeholder-network__nodes">
          {activeGroup.nodes.map((node) => (
            <div key={node.id} tabIndex={0}><strong>{node.label}</strong><span>{node.description}</span></div>
          ))}
        </div>
        <p><Icon name="link" size={15} /> Mapa conceitual. Não representa integração, contrato ou compartilhamento real.</p>
      </div>
    </Reveal>
  )
}

function InstitutionalContext() {
  return (
    <div className="institutional-context">
      <div className="institutional-flow">
        {institutionalFlow.map((step, index) => (
          <Reveal className={`institutional-flow__step ${step.id === 'institutional-hydroid' ? 'is-hydroid' : ''}`} delay={index * 80} key={step.id}>
            <span>0{index + 1}</span>
            <div><strong>{step.label}</strong><p>{step.description}</p></div>
            {index < institutionalFlow.length - 1 ? <Icon name="arrow" size={18} /> : null}
          </Reveal>
        ))}
      </div>
      <div className="institutional-lower">
        <div className="institutional-actors">
          {institutionalActors.map((actor) => (
            <Reveal as="article" className="institution-card" key={actor.id}>
              <span>{actor.name}</span><strong>{actor.role}</strong><p>{actor.relationshipToHydroId}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="legal-threshold">
          <span>CONTEXTO LEGAL • NÃO É CONCLUSÃO</span>
          <strong>≤ 7 <small>kgCO₂eq/kgH₂</small></strong>
          <h3>Limite legal inicial</h3>
          <p>Para os fins da Lei nº 14.948/2024, o valor inicial é apurado com base em análise do ciclo de vida.</p>
          <div><Icon name="shield" size={17} /> Estar abaixo desse número em uma demonstração não equivale a certificação.</div>
          <a href="https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14948.htm" target="_blank" rel="noreferrer">Consultar a Lei nº 14.948/2024 <Icon name="external" size={14} /></a>
        </Reveal>
      </div>
      <div className="institutional-notice"><Icon name="shield" size={18} /><strong>A HydroID organiza dados e evidências.</strong><span>Não emite certificados, não determina conformidade e não substitui o SBCH2, a ANP, o Inmetro, a CCEE ou o Coges-PNH2.</span></div>
    </div>
  )
}

function EvidenceLibrary() {
  const [category, setCategory] = useState<EvidenceCardCategory | 'all'>('all')
  const filtered = category === 'all' ? evidenceCards : evidenceCards.filter((card) => card.category === category)
  return (
    <>
      <div className="evidence-filter" role="group" aria-label="Filtrar base de evidências">
        {(Object.keys(categoryLabels) as Array<EvidenceCardCategory | 'all'>).map((key) => (
          <button aria-pressed={category === key} key={key} onClick={() => setCategory(key)} type="button">{categoryLabels[key]}</button>
        ))}
      </div>
      <div className="evidence-grid">
        {filtered.map((card, index) => (
          <Reveal as="article" className="evidence-card" delay={(index % 4) * 70} key={card.id}>
            <div className="evidence-card__top"><span>{card.eyebrow}</span><Icon name="document" size={18} /></div>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
            <div className="evidence-card__chips">{card.references.map((reference) => <span key={reference}>{reference}</span>)}</div>
            <small>{card.usageNote}</small>
          </Reveal>
        ))}
      </div>
      <div className="official-resources">
        <div className="official-resources__intro"><span>FONTES PRIMÁRIAS</span><h3>Comece pela fonte original.</h3><p>O contexto regulatório muda. Os links abaixo levam às publicações institucionais usadas nesta narrativa.</p></div>
        <div className="official-resources__list">
          {officialResources.map((resource) => (
            <a href={resource.href} key={resource.title} target="_blank" rel="noreferrer">
              <span>{resource.label}</span><strong>{resource.title}</strong><p>{resource.text}</p><em>Abrir fonte <Icon name="external" size={13} /></em>
            </a>
          ))}
        </div>
      </div>
    </>
  )
}

export default function EcosystemAndEvidence() {
  return (
    <>
      <section className="section ecosystem-section">
        <div className="shell">
          <SectionIntro
            eyebrow="Ecossistema"
            title={<>Muitos atores. <em>Responsabilidades diferentes.</em></>}
            description="Rastreabilidade não significa exposição irrestrita. A HydroID organiza relações entre quem produz a informação, quem movimenta a unidade e quem precisa compreender seu contexto."
          />
          <StakeholderNetwork />
        </div>
      </section>
      <section className="section institutional-section section-cream">
        <div className="shell">
          <SectionIntro
            eyebrow="Contexto institucional • SBCH2"
            title={<>Papéis separados. <em>Uma trajetória verificável.</em></>}
            description="O Sistema Brasileiro de Certificação de Hidrogênio separa orientação pública, regulação, acreditação, certificação e registro. A HydroID atua na continuidade dos dados que podem apoiar esses processos."
          />
          <InstitutionalContext />
        </div>
      </section>
      <section className="section evidence-section" id="evidencias">
        <div className="shell">
          <SectionIntro
            eyebrow="Base de evidências"
            title={<>Um problema documentado. <em>Uma solução em teste.</em></>}
            description="Não estamos partindo de uma tecnologia procurando um problema. Estamos partindo de um problema observado em ciência, instituições e mercado — e testando uma forma de reduzir sua fricção."
          />
          <EvidenceLibrary />
        </div>
      </section>
    </>
  )
}
