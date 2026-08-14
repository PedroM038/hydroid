import { useEffect, useState } from 'react'
import { Icon } from './ui'

const navigation = [
  { label: 'Problema', href: '#problema' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Demonstração', href: '#demonstracao' },
  { label: 'Evidências', href: '#evidencias' },
  { label: 'Mercado', href: '#mercado' },
  { label: 'Diferencial', href: '#diferencial' },
]

export function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <a className={`brand ${inverse ? 'brand--inverse' : ''}`} href="#inicio" aria-label="HydroID — início">
      <span className="brand__mark" aria-hidden="true">
        <img src={`${import.meta.env.BASE_URL}logo.png`} alt="" />
      </span>
      <span className="brand__name">Hydro<span>ID</span></span>
    </a>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="site-header__inner shell">
        <Brand inverse />
        <nav className={`site-nav ${open ? 'is-open' : ''}`} aria-label="Navegação principal">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <a className="button button--small button--light mobile-cta" href="#demonstracao" onClick={() => setOpen(false)}>
            Ver demonstração <Icon name="arrow" size={16} />
          </a>
        </nav>
        <a className="button button--small button--light desktop-cta" href="#demonstracao">
          Explorar trajetória <Icon name="arrow" size={16} />
        </a>
        <button
          aria-expanded={open}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          className={`menu-toggle ${open ? 'is-open' : ''}`}
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          <span /><span />
        </button>
      </div>
    </header>
  )
}
