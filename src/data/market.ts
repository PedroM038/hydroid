import type { BeachheadProfile, MarketModel, MarketScenario } from '../types';
import { MARKET_DISCLAIMER } from './constants';

export const marketScenarios = [
  {
    demonstrative: true,
    disclaimer: MARKET_DISCLAIMER,
    scope: 'TAM',
    title: 'Mercado total endereçável',
    description: 'Proxy de projetos globais maduros adotado no cenário do Hackathon.',
    projectOrSiteRange: {
      min: 510,
      max: 510,
      formatted: '510 projetos',
    },
    projectOrSiteLabel: 'Projetos globais maduros • proxy exploratório',
    annualRecurringRevenue: {
      currency: 'BRL',
      min: 91_800_000,
      max: 91_800_000,
      formatted: 'R$ 91,8 mi ARR',
    },
    basis: '510 projetos × R$ 180 mil por site/ano; premissa ainda não validada.',
  },
  {
    demonstrative: true,
    disclaimer: MARKET_DISCLAIMER,
    scope: 'SAM',
    title: 'Mercado disponível',
    description: 'Núcleo brasileiro qualificado usado no cenário exploratório.',
    projectOrSiteRange: {
      min: 12,
      max: 25,
      formatted: '12–25 projetos/sites',
    },
    projectOrSiteLabel: 'Núcleo brasileiro qualificado • faixa exploratória',
    annualRecurringRevenue: {
      currency: 'BRL',
      min: 2_160_000,
      max: 4_500_000,
      formatted: 'R$ 2,16–4,50 mi ARR',
    },
    basis: '12–25 sites × R$ 180 mil por site/ano; premissa ainda não validada.',
  },
  {
    demonstrative: true,
    disclaimer: MARKET_DISCLAIMER,
    scope: 'SOM',
    title: 'Objetivo operacional',
    description: 'Cenário de cinco sites até o fim do ano 3, sem caráter de previsão.',
    projectOrSiteRange: {
      min: 5,
      max: 5,
      formatted: '5 sites',
    },
    projectOrSiteLabel: 'Objetivo operacional ao fim do ano 3',
    annualRecurringRevenue: {
      currency: 'BRL',
      min: 900_000,
      max: 900_000,
      formatted: 'R$ 0,90 mi ARR',
    },
    basis: '5 sites × R$ 180 mil por site/ano; premissa ainda não validada.',
  },
] satisfies MarketScenario[];

export const marketModel = {
  demonstrative: true,
  disclaimer: MARKET_DISCLAIMER,
  title: 'Um mercado nascente pede infraestrutura antes de escala.',
  subtitle: 'TAM, SAM e SOM compõem um cenário-base exploratório para discussão no Hackathon.',
  annualPricePerSite: {
    currency: 'BRL',
    min: 180_000,
    max: 180_000,
    formatted: 'R$ 180 mil/site/ano',
  },
  assumptionLabel: 'Premissa comercial ainda não validada',
  scenarios: marketScenarios,
} satisfies MarketModel;

export const beachheadProfile = {
  demonstrative: true,
  disclaimer:
    'Hipótese de cliente inicial a ser validada por entrevistas e pilotos; não representa carteira contratada.',
  label: 'Beachhead',
  description:
    'Produtor ou desenvolvedor brasileiro de H₂ de baixa emissão ou derivado, em projeto avançado ou preparação de certificação/comercialização, com ao menos uma contraparte downstream.',
  qualificationSignals: [
    'Projeto em estágio avançado',
    'Preparação para certificação ou comercialização',
    'Ao menos uma contraparte downstream',
    'Dados distribuídos entre sistemas, documentos ou equipes',
  ],
  personas: ['Sustentabilidade', 'Compliance', 'Qualidade', 'Operações', 'TI', 'Comprador', 'Auditor'],
} satisfies BeachheadProfile;

