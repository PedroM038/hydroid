import { Icon } from './ui'

const attributes = ['Origem', 'Energia', 'Produção', 'CO₂e', 'Custódia', 'Evidência']

function NetworkVisual() {
  return (
    <div className="hero-network" aria-label="Representação animada da trajetória informacional de uma unidade de hidrogênio">
      <div className="hero-network__grid" />
      <svg className="hero-network__lines" viewBox="0 0 760 620" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="hero-line" x1="0" x2="1">
            <stop offset="0" stopColor="#40c0cb" stopOpacity=".12" />
            <stop offset=".48" stopColor="#00a8c6" stopOpacity=".8" />
            <stop offset="1" stopColor="#aee239" stopOpacity=".28" />
          </linearGradient>
          <filter id="hero-glow">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <path className="network-path network-path--main" d="M82 468C150 410 181 497 246 408S356 201 436 282s103 128 172 33 62-194 83-235" />
        <path className="network-path" d="M82 468C146 514 228 555 315 516s84-124 121-234" />
        <path className="network-path" d="M246 408C208 331 163 267 115 205S88 108 72 71" />
        <path className="network-path" d="M436 282C520 232 564 182 628 132s47-50 63-52" />
        <path className="network-path" d="M315 516C421 572 545 514 608 446s61-192 83-366" />
        <path className="network-path" d="M115 205C214 180 326 186 436 282" />
        <circle className="network-node network-node--active" cx="82" cy="468" r="7" />
        <circle className="network-node" cx="115" cy="205" r="5" />
        <circle className="network-node" cx="246" cy="408" r="6" />
        <circle className="network-node" cx="315" cy="516" r="4" />
        <circle className="network-node" cx="436" cy="282" r="7" />
        <circle className="network-node" cx="608" cy="446" r="5" />
        <circle className="network-node" cx="628" cy="132" r="4" />
        <circle className="network-node" cx="691" cy="80" r="7" />
        <circle className="network-traveler" cx="0" cy="0" r="8" filter="url(#hero-glow)" />
      </svg>

      <div className="network-source network-source--a"><span />SCADA</div>
      <div className="network-source network-source--b"><span />LAB</div>
      <div className="network-source network-source--c"><span />MEDIDOR</div>
      <div className="network-source network-source--d"><span />ERP</div>

      <div className="unit-orbit">
        <div className="unit-orbit__ring" />
        <div className="unit-card">
          <div className="unit-card__top">
            <span className="unit-card__id">HYD-26-0142</span>
            <span className="live-dot" />
          </div>
          <div className="unit-card__molecule">H<sub>2</sub></div>
          <div>
            <strong>Unidade rastreável</strong>
            <span>História em construção</span>
          </div>
        </div>
      </div>

      <div className="attribute-stream">
        {attributes.map((attribute, index) => (
          <span key={attribute} style={{ '--attribute-index': index } as React.CSSProperties}>
            <i />{attribute}
          </span>
        ))}
      </div>

      <div className="hero-proof-card">
        <span className="hero-proof-card__icon"><Icon name="link" size={17} /></span>
        <span><small>Contexto associado</small><strong>Origem → evidência</strong></span>
        <Icon name="check" size={17} />
      </div>
    </div>
  )
}

export default function HeroNetwork() {
  return (
    <section className="hero section-dark" id="inicio">
      <div className="hero__atmosphere" aria-hidden="true" />
      <div className="shell hero__inner">
        <div className="hero__content">
          <div className="prototype-label"><span /> Protótipo conceitual <i /> Hackathon Hidrogênio Brasil</div>
          <h1>Cada unidade de hidrogênio tem uma <em>trajetória.</em></h1>
          <p className="hero__lead">
            A HydroID preserva a história por trás dos dados — conectando identidade, proveniência, evidências e cadeia de custódia do hidrogênio de baixa emissão.
          </p>
          <div className="hero__actions">
            <a className="button button--primary" href="#demonstracao">
              Acompanhar uma unidade <Icon name="arrow" size={18} />
            </a>
            <a className="text-link" href="#problema">Entender o problema <span>↓</span></a>
          </div>
          <div className="hero__footnote">
            <span>Camada operacional de dados</span>
            <span>Evidências vinculadas</span>
            <span>Sem substituir certificação</span>
          </div>
        </div>
        <NetworkVisual />
      </div>
      <div className="scroll-cue"><span /> Continue para seguir os dados</div>
    </section>
  )
}
