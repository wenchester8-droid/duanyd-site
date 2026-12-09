export type AIAppId =
  | 'chatgpt'
  | 'claude'
  | 'gemini'
  | 'grok'
  | 'perplexity'
  | 'cursor'
  | 'midjourney'
  | 'runway';

export type SystemAppId = 'finder' | 'settings';
export type AppId = AIAppId | SystemAppId;

export type AppearanceMode = 'light' | 'dark';
export type WallpaperId = 'daylight' | 'sunset' | 'night';
export type IconStyleMode = 'standard' | 'dark' | 'clear';

export interface AIAppMeta {
  id: AIAppId;
  name: string;
  vendor: string;
  tierName: string;
  badgeLabel: string;
  priceMonthly: number;
  priceDisplay: string;
  primaryModel: string;
  quotaSummary: string;
  accentColor: string;
  seamlessSidebar: boolean;
  defaultSize: { width: number; height: number };
}

export interface WindowState {
  id: string;
  appId: AppId;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  seamlessSidebar: boolean;
}
