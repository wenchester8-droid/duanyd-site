export type Lang =
  | 'zh-CN'
  | 'zh-TW'
  | 'en'
  | 'ja'
  | 'ko'
  | 'es'
  | 'fr'
  | 'de'
  | 'pt'
  | 'ru'
  | 'ar';

export interface LangMeta {
  code: Lang;
  nativeName: string;
  shortLabel: string;
  dir: 'ltr' | 'rtl';
}

export interface IndictmentItem {
  num: string;
  tag: string;
  title: string;
  desc: string;
  stat: string;
}

export interface DictionaryItem {
  pr: string;
  truth: string;
}

export interface SiteCopy {
  pageTitle: string;
  navLive: string;
  navJumpSatire: string;
  ticker: string[];
  heroEyebrow: string;
  heroSub: string;
  ventButton: string;
  ventCountLabel: string;
  posterButton: string;
  posterSaved: string;
  posterCountFmt: (clicks: string) => string;
  posterFooter: string;
  roasts: string[];
  burstWords: string[];
  milestones: { count: number; badge: string }[];
  indictmentHeading: string;
  indictmentSub: string;
  indictments: IndictmentItem[];
  transitionLabel: string;
  transitionTitle: string;
  transitionSub: string;
  satireBannerText: string;
  satireBannerCode: string;
  satireNav: string[];
  satireEyebrow: string;
  satireHeroLine1: string;
  satireHeroLine2: string;
  satireHeroSubEn: string;
  satireLead: string;
  quotaTitle: string;
  quotaBadge: string;
  quotaSessionLabel: string;
  quotaWeeklyLabel: string;
  quotaPromptBtn: string;
  quotaUpgradeBtn: string;
  quotaResetBtn: string;
  quotaDefaultNote: string;
  quotaHitNote: string;
  quotaUpgradeNote: string;
  appealTitle: string;
  appealSubtitle: string;
  appealLabel: string;
  appealReasons: string[];
  appealSubmit: string;
  appealReviewing: string;
  appealStamp: string;
  appealReplies: string[];
  appealLimitReply: string;
  appealCounterLabel: string;
  dictEyebrow: string;
  dictTitle: string;
  dictColPr: string;
  dictColTruth: string;
  dictionary: DictionaryItem[];
  footerQuote: string;
  footerBackTop: string;
}

export const LANGUAGES: LangMeta[] = [
  { code: 'zh-CN', nativeName: '简体中文', shortLabel: '简中', dir: 'ltr' },
  { code: 'zh-TW', nativeName: '繁體中文', shortLabel: '繁中', dir: 'ltr' },
  { code: 'en', nativeName: 'English', shortLabel: 'EN', dir: 'ltr' },
  { code: 'ja', nativeName: '日本語', shortLabel: '日本語', dir: 'ltr' },
  { code: 'ko', nativeName: '한국어', shortLabel: '한국어', dir: 'ltr' },
  { code: 'es', nativeName: 'Español', shortLabel: 'ES', dir: 'ltr' },
  { code: 'fr', nativeName: 'Français', shortLabel: 'FR', dir: 'ltr' },
  { code: 'de', nativeName: 'Deutsch', shortLabel: 'DE', dir: 'ltr' },
  { code: 'pt', nativeName: 'Português', shortLabel: 'PT', dir: 'ltr' },
  { code: 'ru', nativeName: 'Русский', shortLabel: 'RU', dir: 'ltr' },
  { code: 'ar', nativeName: 'العربية', shortLabel: 'AR', dir: 'rtl' },
];
