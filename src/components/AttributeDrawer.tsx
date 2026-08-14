import { useEffect } from 'react'
import { actors, dataSources, evidenceById } from '../data'
import type { Attribute, RoleId } from '../types'
import { Icon } from './ui'

const roleLabel: Record<RoleId, string> = {
  produtor: 'Produtor',
  comprador: 'Comprador',
  auditor: 'Auditor',
}

export default function AttributeDrawer({
  attribute,
  role,
  onClose,
}: {
  attribute: Attribute | null
  role: RoleId
  onClose: () => void
}) {
  useEffect(() => {
    if (!attribute) return
    const handleKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose()
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [attribute, onClose])

  if (!attribute) return null
  const source = dataSources.find((item) => item.id === attribute.sourceId)
  const actor = actors.find((item) => item.id === attribute.suppliedByActorId)
  const evidences = attribute.evidenceIds.map((id) => evidenceById[id]).filter(Boolean)

  return (
    <div className="attribute-drawer" role="dialog" aria-modal="true" aria-labelledby="attribute-drawer-title">
      <button className="attribute-drawer__backdrop" onClick={onClose} type="button" aria-label="Fechar inspeção" />
      <aside className="attribute-drawer__panel">
        <div className="attribute-drawer__top">
          <span>QUEM FORNECEU ESTE DADO?</span>
          <button className="button button--icon button--outline" onClick={onClose} type="button" aria-label="Fechar"><Icon name="close" /></button>
        </div>
        <div className="attribute-drawer__value">
          <small id="attribute-drawer-title">{attribute.label}</small>
          <strong>{attribute.displayValue}</strong>
          <span className={attribute.status === 'demonstrativo_nao_certificado' ? 'is-warning' : ''}>{attribute.statusLabel}</span>
        </div>
        <p>{attribute.description}</p>
        <dl className="attribute-details">
          <div><dt>Origem do dado</dt><dd>{source?.name ?? 'Fonte demonstrativa'}</dd></div>
          <div><dt>Responsável</dt><dd>{actor?.name ?? 'Ator demonstrativo'}</dd></div>
          <div><dt>Tipo</dt><dd>{attribute.valueType.replaceAll('_', ' ')}</dd></div>
          <div><dt>Timestamp</dt><dd>{new Date(attribute.capturedAt).toLocaleString('pt-BR')}</dd></div>
          {attribute.methodology ? <div><dt>Metodologia</dt><dd>{attribute.methodology}</dd></div> : null}
          {attribute.inputCount ? <div><dt>Entradas</dt><dd>{attribute.inputCount} relacionadas</dd></div> : null}
          <div><dt>Versão</dt><dd>{attribute.version}</dd></div>
          <div><dt>Visão atual</dt><dd>{roleLabel[role]}</dd></div>
        </dl>
        <div className="drawer-evidence">
          <div className="drawer-evidence__title"><span>Evidências relacionadas</span><strong>{evidences.length}</strong></div>
          {evidences.map((evidence) => (
            <div className="drawer-evidence__item" key={evidence.id}>
              <span><Icon name="document" size={17} /></span>
              <div><strong>{evidence.fileName}</strong><small>{evidence.availabilityLabel} • {evidence.version}</small></div>
              <Icon name="check" size={16} />
            </div>
          ))}
        </div>
        <div className="attribute-drawer__notice"><Icon name="shield" size={18} /> Informações fictícias organizadas para esta demonstração. Nenhuma conclusão de certificação é emitida.</div>
      </aside>
    </div>
  )
}
