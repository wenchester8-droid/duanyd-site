import React from 'react';
import { AI_APPS, TOTAL_MONTHLY_SPEND } from '../data/apps';
import type { AIAppId, AppearanceMode, IconStyleMode } from '../types/os';
import { BrandGlyph } from './AppIcons';

interface DesktopWidgetProps {
  visible: boolean;
  appearance: AppearanceMode;
  iconStyle: IconStyleMode;
  onLaunchApp: (id: AIAppId) => void;
}

export const DesktopWidget: React.FC<DesktopWidgetProps> = ({ visible, appearance, onLaunchApp }) => {
  if (!visible) return null;
  const isDark = appearance === 'dark';

  return (
    <aside
      className="hidden xl:flex fixed top-11 right-4 z-10 w-[224px] p-3.5 rounded-2xl liquid-glass border flex-col select-none transition-colors"
      style={{
        background: isDark
          ? 'rgba(18, 22, 34, var(--lg-surface-alpha, 0.58))'
          : 'rgba(255, 255, 255, var(--lg-surface-alpha, 0.52))',
        borderColor: isDark ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.78)',
        color: isDark ? '#F8FAFC' : '#0F172A',
        boxShadow: '0 16px 40px rgba(0,0,0,0.22)',
      }}
      aria-label="顶配 AI 订阅卡片"
    >
      <div className="flex items-center justify-between text-[11.5px] font-semibold opacity-75">
        <span>AI 顶配订阅</span>
        <span className="inline-flex items-center gap-1 text-[10.5px] text-emerald-500 font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          全部生效
        </span>
      </div>

      <div className="mt-1 text-[23px] font-bold tracking-tight tabular-nums leading-tight">
        ${TOTAL_MONTHLY_SPEND.toFixed(2)}
        <span className="text-[11.5px] font-medium opacity-60 ml-1">/ 月</span>
      </div>
      <div className="text-[11px] opacity-65">8 款客户端全部开通最高档</div>

      <div className="mt-3 grid grid-cols-1 gap-1.5">
        {AI_APPS.map((app) => (
          <button
            key={app.id}
            type="button"
            onClick={() => onLaunchApp(app.id)}
            className="w-full px-2.5 py-1.5 rounded-lg flex items-center justify-between text-left transition-colors cursor-default border"
            style={{
              background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.58)',
              borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.7)',
            }}
          >
            <span className="flex items-center gap-2 min-w-0">
              <BrandGlyph appId={app.id} size={13} className="shrink-0" />
              <span className="text-[11.5px] font-semibold truncate">{app.name}</span>
            </span>
            <span className="text-[10px] font-semibold opacity-75 shrink-0">
              {app.badgeLabel} · {app.priceDisplay}
            </span>
          </button>
        ))}
      </div>
    </aside>
  );
};
