import type { AIAppId, AIAppMeta, AppId } from '../types/os';

export const AI_APPS: AIAppMeta[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    vendor: 'OpenAI',
    tierName: 'ChatGPT Pro',
    badgeLabel: 'PRO',
    priceMonthly: 200,
    priceDisplay: '$200/月',
    primaryModel: 'GPT-5 Pro',
    quotaSummary: '深度思考 & 研究无限次',
    accentColor: '#10A37F',
    seamlessSidebar: true,
    defaultSize: { width: 920, height: 610 },
  },
  {
    id: 'claude',
    name: 'Claude',
    vendor: 'Anthropic',
    tierName: 'Claude Ultra',
    badgeLabel: 'ULTRA',
    priceMonthly: 200,
    priceDisplay: '$200/月',
    primaryModel: 'Claude Opus 4.6',
    quotaSummary: '10× 周额度 · 优先队列',
    accentColor: '#D97757',
    seamlessSidebar: true,
    defaultSize: { width: 980, height: 620 },
  },
  {
    id: 'gemini',
    name: 'Gemini',
    vendor: 'Google DeepMind',
    tierName: 'Google AI Ultra',
    badgeLabel: 'ULTRA',
    priceMonthly: 199.99,
    priceDisplay: '$199.99/月',
    primaryModel: 'Gemini 2.5 Pro · Deep Think',
    quotaSummary: '20× 算力池 · Veo & 30TB',
    accentColor: '#3186FF',
    seamlessSidebar: true,
    defaultSize: { width: 920, height: 610 },
  },
  {
    id: 'grok',
    name: 'Grok',
    vendor: 'xAI',
    tierName: 'Grok Ultra',
    badgeLabel: 'ULTRA',
    priceMonthly: 200,
    priceDisplay: '$200/月',
    primaryModel: 'Grok 4 Heavy',
    quotaSummary: '50× 周倍率 · Heavy 并行推理',
    accentColor: '#FFFFFF',
    seamlessSidebar: true,
    defaultSize: { width: 900, height: 600 },
  },
  {
    id: 'perplexity',
    name: 'Perplexity',
    vendor: 'Perplexity AI',
    tierName: 'Perplexity Max',
    badgeLabel: 'MAX',
    priceMonthly: 200,
    priceDisplay: '$200/月',
    primaryModel: 'Model Council (Max)',
    quotaSummary: '10,000 月算力点 · 全模型智囊团',
    accentColor: '#22B8CD',
    seamlessSidebar: true,
    defaultSize: { width: 940, height: 610 },
  },
  {
    id: 'cursor',
    name: 'Cursor',
    vendor: 'Anysphere',
    tierName: 'Cursor Ultra',
    badgeLabel: 'ULTRA',
    priceMonthly: 200,
    priceDisplay: '$200/月',
    primaryModel: 'Composer Agent · Ultra',
    quotaSummary: '50× 智能体用量 · 极速优先池',
    accentColor: '#6366F1',
    seamlessSidebar: true,
    defaultSize: { width: 1020, height: 635 },
  },
  {
    id: 'midjourney',
    name: 'Midjourney',
    vendor: 'Midjourney Inc.',
    tierName: 'Midjourney Mega',
    badgeLabel: 'MEGA',
    priceMonthly: 120,
    priceDisplay: '$120/月',
    primaryModel: 'Model V7 · Stealth',
    quotaSummary: '60h Fast GPU · 隐身模式',
    accentColor: '#3B82F6',
    seamlessSidebar: true,
    defaultSize: { width: 960, height: 620 },
  },
  {
    id: 'runway',
    name: 'Runway',
    vendor: 'RunwayML',
    tierName: 'Runway Max',
    badgeLabel: 'MAX',
    priceMonthly: 95,
    priceDisplay: '$95/月',
    primaryModel: 'Gen-4 Turbo / 4K',
    quotaSummary: 'Max 电影级生成 · 4K 导出',
    accentColor: '#A855F7',
    seamlessSidebar: true,
    defaultSize: { width: 980, height: 620 },
  },
];

export const TOTAL_MONTHLY_SPEND = AI_APPS.reduce((sum, a) => sum + a.priceMonthly, 0);

export const AI_APP_MAP: Record<AIAppId, AIAppMeta> = AI_APPS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<AIAppId, AIAppMeta>,
);

export const SYSTEM_APPS_META: Record<
  'finder' | 'settings',
  { id: 'finder' | 'settings'; name: string; seamlessSidebar: boolean; defaultSize: { width: number; height: number } }
> = {
  finder: {
    id: 'finder',
    name: '访达',
    seamlessSidebar: true,
    defaultSize: { width: 780, height: 500 },
  },
  settings: {
    id: 'settings',
    name: '系统设置',
    seamlessSidebar: true,
    defaultSize: { width: 780, height: 540 },
  },
};

export function getAppDisplayName(id: AppId): string {
  if (id === 'finder') return '访达';
  if (id === 'settings') return '系统设置';
  return AI_APP_MAP[id].name;
}
