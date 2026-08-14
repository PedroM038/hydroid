import type { InstitutionalContext } from '../types';
import { INSTITUTIONAL_NOTICE } from './constants';

export const institutionalContext = {
  demonstrative: true,
  disclaimer: INSTITUTIONAL_NOTICE,
  title: 'Responsabilidades diferentes, continuidade compartilhada',
  subtitle:
    'A HydroID é apresentada antes e ao redor dos processos oficiais como infraestrutura operacional de dados e evidências.',
  notice: 'A HydroID não substitui processos oficiais de certificação ou registro.',
  actors: [
    {
      id: 'coges-pnh2',
      name: 'Coges-PNH2',
      role: 'Autoridade competente no SBCH2',
      description:
        'Responsabilidade institucional apresentada de forma resumida para contextualizar o protótipo.',
      relationshipToHydroId:
        'A HydroID pode organizar dados antes dos processos competentes; não exerce autoridade institucional.',
      order: 1,
      contextualNotice: INSTITUTIONAL_NOTICE,
    },
    {
      id: 'anp',
      name: 'ANP',
      role: 'Autoridade reguladora',
      description:
        'Papel regulatório apresentado de forma resumida conforme o contexto fornecido no briefing.',
      relationshipToHydroId:
        'A HydroID não regula nem determina conformidade; estrutura informações que podem apoiar processos.',
      order: 2,
      contextualNotice: INSTITUTIONAL_NOTICE,
    },
    {
      id: 'inmetro',
      name: 'Inmetro',
      role: 'Instituição acreditadora',
      description:
        'Papel de acreditação apresentado de forma resumida para diferenciar responsabilidades.',
      relationshipToHydroId:
        'A HydroID não acredita organizações ou resultados; relaciona fontes, evidências e histórico.',
      order: 3,
      contextualNotice: INSTITUTIONAL_NOTICE,
    },
    {
      id: 'ccee',
      name: 'CCEE',
      role: 'Gestora de registros',
      description:
        'Papel de gestão de registros apresentado de forma resumida no contexto do SBCH2.',
      relationshipToHydroId:
        'A HydroID não é registro oficial nem substitui a CCEE; atua na continuidade operacional da informação.',
      order: 4,
      contextualNotice: INSTITUTIONAL_NOTICE,
    },
  ],
  flow: [
    {
      id: 'institutional-company',
      order: 1,
      label: 'Empresa e sistemas',
      description: 'ERP, SCADA, medidores, laboratórios, documentos, APIs e operadores.',
    },
    {
      id: 'institutional-hydroid',
      order: 2,
      label: 'HydroID',
      description: 'Identidade, proveniência, evidências, versões, eventos, custódia e permissões.',
    },
    {
      id: 'institutional-verifiers',
      order: 3,
      label: 'Certificadores e verificadores',
      description: 'Receptores independentes de informações estruturadas, quando aplicável.',
    },
    {
      id: 'institutional-infrastructure',
      order: 4,
      label: 'Infraestrutura institucional',
      description: 'Responsabilidades oficiais que permanecem distintas da HydroID.',
      actorIds: ['coges-pnh2', 'anp', 'inmetro', 'ccee'],
    },
  ],
} satisfies InstitutionalContext;

export const institutionalActors = institutionalContext.actors;
export const institutionalFlow = institutionalContext.flow;

