import React from 'react';
import { AppWindow, Folder, HardDrive, Star } from 'lucide-react';
import { AI_APPS, TOTAL_MONTHLY_SPEND } from '../data/apps';
import type { AIAppId, AppearanceMode, IconStyleMode } from '../types/os';
import { MacAppIcon } from '../components/AppIcons';

interface FinderAppProps {
  appearance: AppearanceMode;
  iconStyle: IconStyleMode;
  onLaunchApp: (id: AIAppId) => void;
}

export const FinderApp: React.FC<FinderAppProps> = ({ appearance, iconStyle, onLaunchApp }) => {
  const isDark = appearance === 'dark';
  const bgMain = isDark ? '#1E1F24' : '#FFFFFF';
  const bgSide = isDark ? '#25272E' : '#F3F5F8';
  const borderCol = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)';
  const textMain = isDark ? '#F8FAFC' : '#0F172A';
  const textMuted = isDark ? '#94A3B8' : '#64748B';

  return (
    <div className="flex flex-1 min-h-0 text-[13px]" style={{ background: bgMain, color: textMain }}>
      <aside
        className="w-[184px] shrink-0 pt-10 pb-3 px-2.5 border-r space-y-4 select-none"
        style={{ background: bgSide, borderColor: borderCol }}
      >
        <div>
          <div className="px-2 pb-1 text-[10.5px] font-semibold" style={{ color: textMuted }}>
            个人收藏
          </div>
          <div className="space-y-0.5 text-[12.5px]">
            <div
              className="px-2.5 py-1.5 rounded-lg flex items-center gap-2 font-semibold"
              style={{ background: isDark ? 'rgba(59,130,246,0.2)' : 'rgba(59,130,246,0.12)', color: '#3B82F6' }}
            >
              <AppWindow className="w-3.5 h-3.5" />
              <span>应用程序</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-lg flex items-center gap-2 opacity-75">
              <Star className="w-3.5 h-3.5" />
              <span>顶配订阅清单</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-lg flex items-center gap-2 opacity-75">
              <Folder className="w-3.5 h-3.5" />
              <span>教学课题资料</span>
            </div>
          </div>
        </div>

        <div>
          <div className="px-2 pb-1 text-[10.5px] font-semibold" style={{ color: textMuted }}>
            位置
          </div>
          <div className="px-2.5 py-1.5 rounded-lg flex items-center gap-2 opacity-80 text-[12px]">
            <HardDrive className="w-3.5 h-3.5" />
            <span>duanyd.com Mac</span>
          </div>
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-11 px-4 border-b flex items-center justify-between shrink-0" style={{ borderColor: borderCol }}>
          <span className="font-semibold text-[13.5px]">应用程序 — 8 款顶配 AI 客户端</span>
          <span className="text-[11.5px]" style={{ color: textMuted }}>
            合计 ${TOTAL_MONTHLY_SPEND.toFixed(2)}/月
          </span>
        </header>

        <div className="flex-1 min-h-0 overflow-y-auto p-5 mac-scroll">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {AI_APPS.map((app) => (
              <button
                key={app.id}
                type="button"
                onClick={() => onLaunchApp(app.id)}
                className="p-3 rounded-2xl border flex flex-col items-center text-center hover:scale-[1.03] transition-transform cursor-default"
                style={{
                  background: isDark ? 'rgba(255,255,255,0.04)' : '#FAFAFC',
                  borderColor: borderCol,
                }}
              >
                <MacAppIcon appId={app.id} size={56} mode={iconStyle} />
                <div className="mt-2.5 font-semibold text-[13px]">{app.name}</div>
                <div className="mt-0.5 text-[11px] text-blue-500 font-semibold">{app.tierName}</div>
                <div className="text-[10.5px]" style={{ color: textMuted }}>
                  {app.priceDisplay}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
