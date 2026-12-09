import React, { useEffect, useRef } from 'react';
import { Bluetooth, Moon, Radio, Sun, Wifi } from 'lucide-react';
import type { AppearanceMode, IconStyleMode, WallpaperId } from '../types/os';

interface ControlCenterProps {
  open: boolean;
  onClose: () => void;
  appearance: AppearanceMode;
  onChangeAppearance: (mode: AppearanceMode) => void;
  glassOpacity: number;
  onChangeGlassOpacity: (val: number) => void;
  wallpaper: WallpaperId;
  onChangeWallpaper: (wp: WallpaperId) => void;
  iconStyle: IconStyleMode;
  onChangeIconStyle: (style: IconStyleMode) => void;
  brightness: number;
  onChangeBrightness: (val: number) => void;
}

export const ControlCenter: React.FC<ControlCenterProps> = ({
  open,
  onClose,
  appearance,
  onChangeAppearance,
  glassOpacity,
  onChangeGlassOpacity,
  wallpaper,
  onChangeWallpaper,
  iconStyle,
  onChangeIconStyle,
  brightness,
  onChangeBrightness,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    };
    window.addEventListener('mousedown', onDown);
    return () => window.removeEventListener('mousedown', onDown);
  }, [open, onClose]);

  if (!open) return null;

  const isDark = appearance === 'dark';
  const panelBg = isDark ? 'rgba(24, 28, 38, 0.93)' : 'rgba(246, 248, 252, 0.93)';
  const cardBg = isDark ? 'rgba(255, 255, 255, 0.09)' : 'rgba(255, 255, 255, 0.78)';
  const borderCol = isDark ? 'rgba(255, 255, 255, 0.18)' : 'rgba(255, 255, 255, 0.90)';

  return (
    <div
      ref={ref}
      className="fixed top-9 right-3 z-50 w-[318px] p-3 rounded-2xl liquid-glass shadow-2xl border animate-window-pop select-none"
      style={{
        background: panelBg,
        borderColor: borderCol,
        color: isDark ? '#F8FAFC' : '#0F172A',
      }}
    >
      <div className="grid grid-cols-2 gap-2.5">
        {/* Connectivity tile */}
        <div
          className="p-2.5 rounded-xl border flex flex-col gap-2"
          style={{ background: cardBg, borderColor: borderCol }}
        >
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-full bg-blue-500 text-white flex items-center justify-center shrink-0">
              <Wifi className="w-3.5 h-3.5" />
            </span>
            <div className="min-w-0 leading-tight">
              <div className="text-[12px] font-semibold truncate">Wi-Fi</div>
              <div className="text-[10.5px] opacity-65 truncate">duanyd-5G</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-full bg-blue-500 text-white flex items-center justify-center shrink-0">
              <Bluetooth className="w-3.5 h-3.5" />
            </span>
            <div className="min-w-0 leading-tight">
              <div className="text-[12px] font-semibold">蓝牙</div>
              <div className="text-[10.5px] opacity-65">已开启</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-full bg-blue-500 text-white flex items-center justify-center shrink-0">
              <Radio className="w-3.5 h-3.5" />
            </span>
            <div className="min-w-0 leading-tight">
              <div className="text-[12px] font-semibold">隔空投送</div>
              <div className="text-[10.5px] opacity-65">仅限联系人</div>
            </div>
          </div>
        </div>

        {/* Appearance & Icon Mode */}
        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            onClick={() => onChangeAppearance(isDark ? 'light' : 'dark')}
            className="flex-1 p-2.5 rounded-xl border flex items-center gap-2.5 text-left cursor-default transition-transform active:scale-[0.98]"
            style={{ background: cardBg, borderColor: borderCol }}
          >
            <span
              className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                isDark ? 'bg-indigo-500 text-white' : 'bg-amber-400 text-slate-900'
              }`}
            >
              {isDark ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
            </span>
            <div className="leading-tight">
              <div className="text-[12px] font-semibold">外观模式</div>
              <div className="text-[10.5px] opacity-65">{isDark ? '深色' : '浅色'}</div>
            </div>
          </button>

          <div
            className="p-2 rounded-xl border"
            style={{ background: cardBg, borderColor: borderCol }}
          >
            <div className="text-[10.5px] font-semibold opacity-70 mb-1.5">macOS 27 图标</div>
            <div className="grid grid-cols-3 gap-1">
              {(
                [
                  { id: 'standard', label: '标准' },
                  { id: 'dark', label: '深色' },
                  { id: 'clear', label: '透明' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onChangeIconStyle(m.id)}
                  className={`py-1 rounded-md text-[10.5px] font-semibold transition-colors cursor-default ${
                    iconStyle === m.id
                      ? 'bg-blue-500 text-white'
                      : 'hover:bg-black/5 dark:hover:bg-white/10 opacity-80'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* macOS 27 Liquid Glass Slider */}
      <div
        className="mt-2.5 p-2.5 rounded-xl border"
        style={{ background: cardBg, borderColor: borderCol }}
      >
        <div className="flex items-center justify-between text-[11.5px] font-semibold mb-1.5">
          <span>液态玻璃透明度</span>
          <span className="opacity-65 tabular-nums">{glassOpacity}%</span>
        </div>
        <div className="flex items-center gap-2 text-[10px] opacity-65">
          <span>超透</span>
          <input
            type="range"
            min={20}
            max={95}
            value={glassOpacity}
            onChange={(e) => onChangeGlassOpacity(Number(e.target.value))}
            className="flex-1 accent-blue-500 h-1.5 cursor-pointer"
          />
          <span>柔雾</span>
        </div>
      </div>

      {/* Brightness & Wallpapers */}
      <div
        className="mt-2.5 p-2.5 rounded-xl border"
        style={{ background: cardBg, borderColor: borderCol }}
      >
        <div className="flex items-center justify-between text-[11.5px] font-semibold mb-1.5">
          <span>显示器亮度</span>
          <span className="opacity-65 tabular-nums">{brightness}%</span>
        </div>
        <input
          type="range"
          min={65}
          max={110}
          value={brightness}
          onChange={(e) => onChangeBrightness(Number(e.target.value))}
          className="w-full accent-blue-500 h-1.5 cursor-pointer"
        />

        <div className="mt-2.5 pt-2 border-t border-black/10 dark:border-white/10">
          <div className="text-[11px] font-semibold opacity-75 mb-1.5">Golden Gate 壁纸</div>
          <div className="grid grid-cols-3 gap-1.5">
            {(
              [
                { id: 'daylight', label: '晴昼蓝', bg: 'linear-gradient(135deg,#2563EB,#FDBA74)' },
                { id: 'sunset', label: '落日金', bg: 'linear-gradient(135deg,#6D28D9,#F59E0B)' },
                { id: 'night', label: '深夜湾', bg: 'linear-gradient(135deg,#040711,#1E3A8A)' },
              ] as const
            ).map((wp) => (
              <button
                key={wp.id}
                type="button"
                onClick={() => onChangeWallpaper(wp.id)}
                className={`h-9 rounded-lg text-[10.5px] font-semibold text-white flex items-end justify-center pb-1 border transition-all cursor-default ${
                  wallpaper === wp.id ? 'ring-2 ring-blue-500 border-white' : 'border-white/30 opacity-85'
                }`}
                style={{ background: wp.bg, textShadow: '0 1px 2px rgba(0,0,0,0.6)' }}
              >
                {wp.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
