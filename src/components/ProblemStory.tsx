import { useState } from 'react'
import { Icon, Reveal, SectionIntro } from './ui'

const fragmentedSources = [
  { label: 'SCADA', value: '1.240 kg', tone: 'cyan' },
  { label: 'ERP', value: 'Lote #0142', tone: 'muted' },
  { label: 'MEDIDOR', value: '96% energia', tone: 'lime' },
  { label: 'LAB', value: '99,97%', tone: 'cyan' },
  { label: '.xlsx', value: 'versão-final-2', tone: 'warning' },
  { label: '.pdf', value: 'laudo_0142', tone: 'muted' },
  { label: '@email', value: 're: dados rev.', tone: 'warning' },
  { label: 'LOGÍSTICA', value: 'em trânsito', tone: 'lime' },
]

const conventional = ['ERP', 'Excel', 'PDF', 'E-mail', 'Nova planilha', 'Reconciliação']
const continuous = ['Fonte', 'Dado', 'Proveniência', 'Evidência', 'Evento', 'Receptor']

function FragmentationVisual() {
  return (
    <Reveal className="fragmentation-visual">
      <div className="fragmentation-visual__sources">
        {fragmentedSources.map((source, index) => (
          <div className={`source-chip source-chip--${source.tone}`} key={source.label} style={{ '--chip-index': index } as React.CSSProperties}>
            <span className="source-chip__kind">{source.label}</span>
            <strong>{source.value}</strong>
            <i />
          </div>
        ))}
      </div>
      <svg className="fragmentation-lines" viewBox="0 0 800 470" aria-hidden="true">
        <path d="M100 75C218 113 261 225 400 235" />
        <path d="M303 55C333 126 342 194 400 235" />
        <path d="M570 75C502 130 492 193 400 235" />
        <path d="M697 177C594 190 517 215 400 235" />
        <path d="M89 306C212 279 290 253 400 235" />
        <path d="M272 399C326 329 353 279 400 235" />
        <path d="M544 393C497 321 470 274 400 235" />
        <path d="M702 310C591 280 516 253 400 235" />
      </svg>
      <div className="fragmentation-core">
        <span className="fragmentation-core__halo" />
        <span className="fragmentation-core__mark">H<sub>2</sub></span>
        <small>HYD-26-0142</small>
        <strong>Identidade contínua</strong>
      </div>
      <div className="fragmentation-caption"><Icon name="link" size={16} /> contexto preservado entre sistemas</div>
    </Reveal>
  )
}

function FlowComparison() {
  const [mode, setMode] = useState<'before' | 'after'>('before')
  const items = mode === 'before' ? conventional : continuous
  return (
    <Reveal className={`flow-comparison flow-comparison--${mode}`}>
      <div className="flow-comparison__header">
        <div>
          <span className="flow-comparison__eyebrow">Compare o fluxo</span>
          <h3>{mode === 'before' ? 'Quando a história precisa ser reconstruída' : 'Quando contexto e eventos viajam juntos'}</h3>
        </div>
        <div className="segmented-control" aria-label="Comparar fluxos">
          <button aria-pressed={mode === 'before'} onClick={() => setMode('before')} type="button">Fluxo atual</button>
          <button aria-pressed={mode === 'after'} onClick={() => setMode('after')} type="button">Com HydroID</button>
        </div>
      </div>
      <div className="flow-comparison__track">
        {items.map((item, index) => (
          <div className="flow-node" key={item}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <strong>{item}</strong>
            {mode === 'before' && (index === 1 || index === 4) ? <small>versão?</small> : null}
            {index < items.length - 1 ? <Icon name="arrow" size={17} /> : <Icon name={mode === 'before' ? 'refresh' : 'check'} size={17} />}
          </div>
        ))}
      </div>
      <div className="flow-comparison__note">
        {mode === 'before' ? (
          <><Icon name="refresh" size={16} /> Documentos e valores podem exigir nova reconciliação.</>
        ) : (
          <><Icon name="spark" size={16} /> Hipótese a validar: menor reconstrução manual da trajetória informacional.</>
        )}
      </div>
    </Reveal>
  )
}

export default function ProblemStory() {
  return (
    <>
      <section className="section problem-section" id="problema">
        <div className="shell">
          <SectionIntro
            eyebrow="O problema invisível"
            title={<>O hidrogênio chega ao destino.<br /><em>Mas e a história dos seus dados?</em></>}
            description="A molécula de H₂, sozinha, não revela como foi produzida, qual energia utilizou ou qual foi sua intensidade de carbono. Essas respostas vivem em sistemas, documentos e organizações diferentes."
          />
          <div className="problem-grid">
            <FragmentationVisual />
            <Reveal className="problem-copy" delay={100}>
              <span className="large-quote">“</span>
              <p>Comprovar um atributo exige mais do que conhecer seu valor.</p>
              <p className="problem-copy__detail">É preciso saber de onde ele veio, quando foi produzido, por quem, com qual metodologia e qual evidência o sustenta.</p>
              <div className="problem-risks">
                {['Origem incerta', 'Múltiplas versões', 'Evidência dispersa', 'Reconciliação manual'].map((risk) => (
                  <span key={risk}><i />{risk}</span>
                ))}
              </div>
            </Reveal>
          </div>
          <FlowComparison />
        </div>
      </section>
      <div className="statement-band" aria-label="Mensagem principal">
        <div className="statement-band__track">
          <span>Dados não deveriam perder sua história quando mudam de mãos.</span>
          <i>•</i>
          <span>Dados não deveriam perder sua história quando mudam de mãos.</span>
          <i>•</i>
        </div>
      </div>
    </>
  )
}
