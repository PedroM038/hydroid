import { Brand } from './Header'
import { Icon } from './ui'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-callout">
          <span>NOSSO PROPÓSITO</span>
          <h2>Transformar dados do hidrogênio em informação <em>rastreável e confiável.</em></h2>
          <p>Dados que acompanham o hidrogênio. Evidências que acompanham os dados.</p>
          <a className="button button--primary" href="#demonstracao">Rever a trajetória <Icon name="arrow" size={18} /></a>
        </div>
        <div className="footer-main">
          <div><Brand inverse /><p>Uma camada operacional de continuidade informacional para o hidrogênio de baixa emissão.</p></div>
          <div><span>PROJETO</span><a href="#problema">Problema</a><a href="#como-funciona">Como funciona</a><a href="#demonstracao">Demonstração</a><a href="#diferencial">Diferencial</a></div>
          <div><span>CONTEXTO</span><p>Hackathon Hidrogênio Brasil</p><p>1º SBH2 • UFPR • 2026</p></div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 HydroID • Protótipo conceitual</span>
          <span><Icon name="shield" size={14} /> Dados operacionais exibidos nesta página são simulados.</span>
        </div>
      </div>
    </footer>
  )
}
