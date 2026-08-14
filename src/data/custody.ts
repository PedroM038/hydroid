import type { CustodyEvent } from '../types';
import { DEMO_DISCLAIMER } from './constants';

const demonstrative = {
  demonstrative: true,
  disclaimer: DEMO_DISCLAIMER,
} as const;

export const custodyEvents = [
  {
    ...demonstrative,
    id: 'custody-producer',
    sequence: 1,
    custodianActorId: 'actor-produtor',
    custodianLabel: 'Produtor Demo',
    startedAt: '2026-08-14T08:32:00-03:00',
    endedAt: '2026-08-14T09:18:00-03:00',
    startLabel: '08:32',
    endLabel: '09:18',
    status: 'concluida',
    statusLabel: 'Transferida',
    transferEventId: 'event-custody-transfer',
    receivedAttributeCount: 18,
    evidenceCount: 12,
    integrityLabel: 'Histórico demonstrativo preservado',
  },
  {
    ...demonstrative,
    id: 'custody-carrier',
    sequence: 2,
    custodianActorId: 'actor-transportadora',
    custodianLabel: 'Transportadora Demo',
    startedAt: '2026-08-14T09:18:00-03:00',
    startLabel: '09:18',
    endLabel: 'Em andamento',
    status: 'em_andamento',
    statusLabel: 'Custódia atual',
    transferEventId: 'event-terminal-receipt',
    receivedAttributeCount: 18,
    evidenceCount: 12,
    integrityLabel: 'Histórico demonstrativo preservado',
  },
  {
    ...demonstrative,
    id: 'custody-receiver',
    sequence: 3,
    custodianActorId: 'actor-terminal',
    custodianLabel: 'Terminal Beta',
    startedAt: '2026-08-14T10:42:00-03:00',
    startLabel: '10:42 (simulado)',
    endLabel: 'Recebido',
    status: 'prevista',
    statusLabel: 'Aguardando recebimento simulado',
    transferEventId: 'event-terminal-receipt',
    receivedAttributeCount: 18,
    evidenceCount: 12,
    integrityLabel: 'Histórico demonstrativo disponível ao receptor',
  },
] satisfies CustodyEvent[];

export const custodyEventById = Object.fromEntries(
  custodyEvents.map((event) => [event.id, event]),
) as Record<string, CustodyEvent>;

