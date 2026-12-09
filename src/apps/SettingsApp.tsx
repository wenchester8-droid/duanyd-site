import React, { useState } from 'react';
import { CreditCard, Image, Palette } from 'lucide-react';
import { AI_APPS, TOTAL_MONTHLY_SPEND } from '../data/apps';
import type { AppearanceMode, IconStyleMode, WallpaperId } from '../types/os';
import { BrandGlyph } from '../components/AppIcons';

interface SettingsAppProps {
  appearance: AppearanceMode;
  onChangeAppearance: (m: AppearanceMode) => void;
  glassOpacity: number;
  onChangeGlassOpacity: (v: number) => void;
  wallpaper: WallpaperId;
  onChangeWallpaper: (wp: WallpaperId) => void;
  iconStyle: IconStyleMode;
  onChangeIconStyle: (s: IconStyleMode) => void;
}

export const SettingsApp: React.FC<SettingsAppProps> = ({
  appearance,
  onChangeAppearance,
  glassOpacity,
  onChangeGlassOpacity,
  wallpaper,
  onChangeWallpaper,
  iconStyle,
  onChangeIconStyle,
}) => {
  const [tab, setTab] = useState<'appearance' | 'wallpaper' | 'billing'>('appearance');
  const isDark = appearance === 'dark';
  const bgMain = isDark ? '#1C1D22' : '#F5F5F7';
  const bgSide = isDark ? '#23252C' : '#EAECEF';
  const bgCard = isDark ? '#272932' : '#FFFFFF';
  const borderCol = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)';
  const textMain = isDark ? '#F8FAFC' : '#0F172A';
  const textMuted = isDark ? '#94A3B8' : '#64748B';

  return (
    <div className="flex flex-1 min-h-0 text-[13px]" style={{ background: bgMain, color: textMain }}>
      <aside
        className="w-[196px] shrink-0 pt-10 pb-3 px-2.5 border-r space-y-1 select-none"
        style={{ background: bgSide, borderColor: borderCol }}
      >
        {(
          [
            { id: 'appearance', icon: Palette, label: '外观与液态玻璃' },
            { id: 'wallpaper', icon: Image, label: 'Golden Gate 壁纸' },
            { id: 'billing', icon: CreditCard, label: 'AI 顶配订阅总账' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className="w-full px-2.5 py-2 rounded-lg flex items-center gap-2.5 text-left cursor-default"
            style={{
              background: tab === item.id ? '#3B82F6' : 'transparent',
              color: tab === item.id ? '#FFFFFF' : textMain,
              fontWeight: tab === item.id ? 600 : 400,
            }}
          >
            <item.icon className="w-4 h-4 shrink-0" />
            <span className="truncate">{item.label}</span>
          </button>
        ))}
      </aside>

      <main className="flex-1 min-w-0 overflow-y-auto p-5 space-y-4 mac-scroll">
        {tab === 'appearance' && (
          <>
            <h2 className="text-[16px] font-bold">外观与液态玻璃</h2>
            <div className="p-4 rounded-xl border space-y-4" style={{ background: bgCard, borderColor: borderCol }}>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">外观主题</div>
                  <div className="text-[11.5px]" style={{ color: textMuted }}>
                    切换 macOS 27 浅色或深色界面
                  </div>
                </div>
                <div className="flex gap-1.5">
                  {(['light', 'dark'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => onChangeAppearance(m)}
                      className={`px-3 py-1 rounded-lg text-[12px] font-semibold border ${
                        appearance === m ? 'bg-blue-500 text-white border-blue-500' : ''
                      }`}
                      style={{ borderColor: appearance === m ? undefined : borderCol }}
                    >
                      {m === 'light' ? '浅色' : '深色'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t" style={{ borderColor: borderCol }}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-semibold">macOS 27 液态玻璃透明度</span>
                  <span className="tabular-nums font-semibold text-blue-500">{glassOpacity}%</span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={95}
                  value={glassOpacity}
                  onChange={(e) => onChangeGlassOpacity(Number(e.target.value))}
                  className="w-full accent-blue-500"
                />
              </div>

              <div className="pt-3 border-t flex items-center justify-between" style={{ borderColor: borderCol }}>
                <span className="font-semibold">桌面与程序坞图标样式</span>
                <div className="flex gap-1.5">
                  {(
                    [
                      { id: 'standard', label: '标准' },
                      { id: 'dark', label: '深色' },
                      { id: 'clear', label: '透明玻璃' },
                    ] as const
                  ).map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => onChangeIconStyle(s.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11.5px] font-semibold border ${
                        iconStyle === s.id ? 'bg-blue-500 text-white border-blue-500' : ''
                      }`}
                      style={{ borderColor: iconStyle === s.id ? undefined : borderCol }}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {tab === 'wallpaper' && (
          <>
            <h2 className="text-[16px] font-bold">macOS 27 Golden Gate 壁纸</h2>
            <div className="grid grid-cols-3 gap-3">
              {(
                [
                  { id: 'daylight', label: 'Golden Gate Daylight', bg: 'linear-gradient(135deg,#2563EB,#FDBA74)' },
                  { id: 'sunset', label: 'Golden Gate Sunset', bg: 'linear-gradient(135deg,#6D28D9,#F59E0B)' },
                  { id: 'night', label: 'Golden Gate Night', bg: 'linear-gradient(135deg,#040711,#1E3A8A)' },
                ] as const
              ).map((wp) => (
                <button
                  key={wp.id}
                  type="button"
                  onClick={() => onChangeWallpaper(wp.id)}
                  className={`h-24 rounded-xl border p-2.5 flex items-end text-white text-[11.5px] font-semibold ${
                    wallpaper === wp.id ? 'ring-2 ring-blue-500' : 'opacity-85'
                  }`}
                  style={{ background: wp.bg, borderColor: borderCol, textShadow: '0 1px 2px rgba(0,0,0,0.6)' }}
                >
                  {wp.label}
                </button>
              ))}
            </div>
          </>
        )}

        {tab === 'billing' && (
          <>
            <div className="flex items-center justify-between">
              <h2 className="text-[16px] font-bold">AI 最高会员订阅总账单</h2>
              <span className="text-[15px] font-bold text-emerald-500 tabular-nums">
                ${TOTAL_MONTHLY_SPEND.toFixed(2)} / 月
              </span>
            </div>
            <div className="rounded-xl border divide-y" style={{ background: bgCard, borderColor: borderCol }}>
              {AI_APPS.map((app) => (
                <div key={app.id} className="px-4 py-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <BrandGlyph appId={app.id} size={17} />
                    <div>
                      <div className="font-semibold text-[13px]">{app.tierName}</div>
                      <div className="text-[11px]" style={{ color: textMuted }}>
                        {app.quotaSummary}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-[12.5px] tabular-nums">{app.priceDisplay}</div>
                    <div className="text-[10.5px] text-emerald-500 font-semibold">已生效</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
};
