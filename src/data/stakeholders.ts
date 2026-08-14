import type { StakeholderGroup, StakeholderNetwork } from '../types';
import { DEMO_DISCLAIMER, INSTITUTIONAL_NOTICE } from './constants';

export const stakeholderGroups = [
  {
    demonstrative: true,
    disclaimer: DEMO_DISCLAIMER,
    id: 'usuarios',
    label: 'Usuários',
    description: 'Funções internas que produzem, contextualizam ou revisam informações.',
    accent: 'cyan',
    nodes: [
      {
        id: 'stakeholder-producer',
        label: 'Produtor',
        description: 'Cria a unidade e relaciona dados operacionais.',
      },
      {
        id: 'stakeholder-sustainability',
        label: 'Sustentabilidade',
        description: 'Organiza contexto ambiental e suas evidências.',
      },
      {
        id: 'stakeholder-compliance',
        label: 'Compliance',
        description: 'Acompanha requisitos, versões e responsabilidades.',
      },
      {
        id: 'stakeholder-quality',
        label: 'Qualidade',
        description: 'Relaciona medições, amostras e laudos.',
      },
      {
        id: 'stakeholder-operations',
        label: 'Operações',
        description: 'Registra produção, movimentação e recebimento.',
      },
    ],
  },
  {
    demonstrative: true,
    disclaimer: DEMO_DISCLAIMER,
    id: 'receptores',
    label: 'Receptores',
    description: 'Participantes que consomem conjuntos diferentes de dados e evidências.',
    accent: 'lime',
    nodes: [
      {
        id: 'stakeholder-buyer',
        label: 'Comprador',
        description: 'Consulta atributos acordados e evidências relacionadas.',
      },
      {
        id: 'stakeholder-offtaker',
        label: 'Offtaker',
        description: 'Recebe informações necessárias ao fluxo comercial.',
      },
      {
        id: 'stakeholder-auditor',
        label: 'Auditor',
        description: 'Investiga proveniência, histórico, versões e evidências.',
      },
      {
        id: 'stakeholder-certifier',
        label: 'Certificador',
        description: 'Pode consumir informações estruturadas em processo independente da HydroID.',
      },
    ],
  },
  {
    demonstrative: true,
    disclaimer: DEMO_DISCLAIMER,
    id: 'sistemas',
    label: 'Sistemas',
    description: 'Fontes que podem produzir dados em formatos, ritmos e contextos distintos.',
    accent: 'secondary-cyan',
    nodes: [
      {
        id: 'stakeholder-erp',
        label: 'ERP',
        description: 'Identidade, pedidos, quantidade e contraparte.',
      },
      {
        id: 'stakeholder-scada',
        label: 'SCADA',
        description: 'Eventos e parâmetros do processo produtivo.',
      },
      {
        id: 'stakeholder-meters',
        label: 'Medidores',
        description: 'Leituras de energia, recursos e quantidade.',
      },
      {
        id: 'stakeholder-lab',
        label: 'Laboratório',
        description: 'Resultados de análise, métodos e laudos.',
      },
      {
        id: 'stakeholder-apis',
        label: 'APIs',
        description: 'Interfaces para intercâmbio controlado de informações.',
      },
      {
        id: 'stakeholder-documents',
        label: 'Documentos',
        description: 'PDFs, planilhas, declarações e anexos.',
      },
    ],
  },
  {
    demonstrative: true,
    disclaimer: DEMO_DISCLAIMER,
    id: 'ecossistema',
    label: 'Ecossistema',
    description: 'Participantes que movimentam ou recebem a unidade ao longo da cadeia.',
    accent: 'green',
    nodes: [
      {
        id: 'stakeholder-carriers',
        label: 'Transportadores',
        description: 'Recebem custódia e registram movimentações.',
      },
      {
        id: 'stakeholder-hubs',
        label: 'Hubs',
        description: 'Conectam etapas, operadores e transferências.',
      },
      {
        id: 'stakeholder-ports',
        label: 'Portos',
        description: 'Podem concentrar recebimento, armazenagem e expedição.',
      },
      {
        id: 'stakeholder-logistics',
        label: 'Operadores logísticos',
        description: 'Coordenam documentos, rotas e handoffs.',
      },
    ],
  },
  {
    demonstrative: true,
    disclaimer: INSTITUTIONAL_NOTICE,
    id: 'instituicoes',
    label: 'Instituições',
    description: 'Atores com responsabilidades próprias no contexto institucional brasileiro.',
    accent: 'cream',
    nodes: [
      {
        id: 'stakeholder-anp',
        label: 'ANP',
        description: 'Autoridade reguladora no contexto resumido do protótipo.',
      },
      {
        id: 'stakeholder-ccee',
        label: 'CCEE',
        description: 'Gestora de registros no contexto resumido do protótipo.',
      },
      {
        id: 'stakeholder-inmetro',
        label: 'Inmetro',
        description: 'Instituição acreditadora no contexto resumido do protótipo.',
      },
      {
        id: 'stakeholder-coges',
        label: 'Coges-PNH2',
        description: 'Autoridade competente no SBCH2 no contexto resumido do protótipo.',
      },
    ],
  },
] satisfies StakeholderGroup[];

export const stakeholderNetwork = {
  demonstrative: true,
  disclaimer:
    'Mapa conceitual de relações. Não representa integração, contrato ou compartilhamento real entre os atores citados.',
  centerLabel: 'HydroID',
  centerDescription: 'Camada operacional de continuidade informacional para dados e evidências.',
  groups: stakeholderGroups,
} satisfies StakeholderNetwork;

