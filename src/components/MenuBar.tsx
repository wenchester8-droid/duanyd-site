import React, { useEffect, useRef, useState } from 'react';
import { Search, Wifi } from 'lucide-react';
import type { AppearanceMode } from '../types/os';

interface MenuBarProps {
  activeAppName: string;
  appearance: AppearanceMode;
  showWidget: boolean;
  onToggleAppearance: () => void;
  onToggleWidget: () => void;
  onOpenSettings: () => void;
  onOpenAbout: () => void;
  onCloseAllWindows: () => void;
  onOpenSpotlight: () => void;
  onToggleControlCenter: () => void;
  controlCenterOpen: boolean;
}

function formatMacClock(d: Date): string {
  const month = d.getMonth() + 1;
  const day = d.getDate();
  const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  const wd = weekdays[d.getDay()];
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${month}月${day}日 ${wd} ${hh}:${mm}`;
}

export const MenuBar: React.FC<MenuBarProps> = ({
  activeAppName,
  appearance,
  showWidget,
  onToggleAppearance,
  onToggleWidget,
  onOpenSettings,
  onOpenAbout,
  onCloseAllWindows,
  onOpenSpotlight,
  onToggleControlCenter,
  controlCenterOpen,
}) => {
  const [nowText, setNowText] = useState(() => formatMacClock(new Date()));
  const [appleOpen, setAppleOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = window.setInterval(() => setNowText(formatMacClock(new Date())), 15000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setAppleOpen(false);
      }
    };
    window.addEventListener('mousedown', onDown);
    return () => window.removeEventListener('mousedown', onDown);
  }, []);

  const isDark = appearance === 'dark';

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 h-7 px-3 flex items-center justify-between select-none text-[13px] font-medium"
      style={{
        background: 'linear-gradient(180deg, rgba(0,0,0,0.20) 0%, rgba(0,0,0,0.0) 100%)',
        color: '#FFFFFF',
        textShadow: '0 1px 3px rgba(0,0,0,0.38)',
      }}
    >
      {/* Left: Apple menu + Active App + Standard Menus */}
      <div className="flex items-center gap-1 min-w-0" ref={menuRef}>
        <div className="relative">
          <button
            type="button"
            onClick={() => setAppleOpen((v) => !v)}
            className="h-6 px-2.5 rounded-md flex items-center justify-center hover:bg-white/20 transition-colors cursor-default"
            aria-label="苹果菜单"
          >
            <svg width="13" height="15" viewBox="0 0 170 200" fill="currentColor" aria-hidden="true">
              <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.13-1.9-14.34-6.08-3.69-3.03-7.61-7.79-11.77-14.28-4.69-7.24-8.57-15.67-11.63-25.3-3.06-9.62-4.59-18.88-4.59-27.78 0-10.67 2.66-19.65 7.99-26.92 5.33-7.28 12.16-11.12 20.51-11.54 4.12 0 9.09 1.25 14.92 3.74 5.83 2.49 9.57 3.76 11.22 3.81 1.4 0 5.58-1.48 12.53-4.43 6.96-2.95 12.82-4.2 17.59-3.75 13 1.05 22.77 6.18 29.31 15.4-11.66 7.08-17.43 16.92-17.32 29.52.11 9.83 3.72 18.02 10.84 24.57 4.74 4.35 10.09 7.12 16.05 8.32-1.29 3.71-2.69 7.21-4.15 10.33zM119.22 31.01c0 7.72-2.82 14.94-8.46 21.65-6.8 7.95-15.01 12.55-23.92 11.83-.11-.94-.17-1.94-.17-3.01 0-7.4 3.22-15.32 9.04-21.92 2.91-3.32 6.6-6.08 11.09-8.28 4.48-2.2 8.71-3.4 12.69-3.6.11 1.13.17 2.24.17 3.33z" />
            </svg>
          </button>

          {appleOpen && (
            <div
              className="absolute left-0 top-7 w-56 py-1.5 rounded-xl shadow-2xl liquid-glass border text-[13px] z-50"
              style={{
                background: isDark ? 'rgba(30, 32, 42, 0.84)' : 'rgba(255, 255, 255, 0.84)',
                borderColor: isDark ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.75)',
                color: isDark ? '#F8FAFC' : '#0F172A',
                textShadow: 'none',
              }}
            >
              <button
                type="button"
                onClick={() => {
                  setAppleOpen(false);
                  onOpenAbout();
                }}
                className="w-full px-3.5 py-1.5 text-left hover:bg-blue-500 hover:text-white transition-colors"
              >
                关于本机
              </button>
              <div className="my-1 border-t border-black/10 dark:border-white/10" />
              <button
                type="button"
                onClick={() => {
                  setAppleOpen(false);
                  onOpenSettings();
                }}
                className="w-full px-3.5 py-1.5 text-left hover:bg-blue-500 hover:text-white transition-colors flex justify-between"
              >
                <span>系统设置…</span>
                <span className="opacity-55 text-[11px]">⌘,</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setAppleOpen(false);
                  onToggleAppearance();
                }}
                className="w-full px-3.5 py-1.5 text-left hover:bg-blue-500 hover:text-white transition-colors"
              >
                切换到{isDark ? '浅色外观' : '深色外观'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setAppleOpen(false);
                  onToggleWidget();
                }}
                className="w-full px-3.5 py-1.5 text-left hover:bg-blue-500 hover:text-white transition-colors"
              >
                {showWidget ? '隐藏桌面订阅卡片' : '显示桌面订阅卡片'}
              </button>
              <div className="my-1 border-t border-black/10 dark:border-white/10" />
              <button
                type="button"
                onClick={() => {
                  setAppleOpen(false);
                  onCloseAllWindows();
                }}
                className="w-full px-3.5 py-1.5 text-left hover:bg-blue-500 hover:text-white transition-colors"
              >
                收起全部窗口
              </button>
            </div>
          )}
        </div>

        <span className="px-2 font-bold tracking-tight truncate">{activeAppName}</span>

        <nav className="hidden md:flex items-center gap-0.5 text-[13px] opacity-95">
          {['文件', '编辑', '显示', '窗口', '帮助'].map((item) => (
            <span key={item} className="px-2 py-0.5 rounded hover:bg-white/18 cursor-default">
              {item}
            </span>
          ))}
        </nav>
      </div>

      {/* Right: Spotlight, Wi-Fi, Battery, Control Center, Clock */}
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={onOpenSpotlight}
          className="h-6 px-2 rounded-md hover:bg-white/20 flex items-center justify-center transition-colors cursor-default"
          title="聚焦搜索 (⌘K)"
          aria-label="聚焦搜索"
        >
          <Search className="w-3.5 h-3.5" strokeWidth={2.2} />
        </button>

        <span className="hidden sm:flex h-6 px-1.5 items-center justify-center opacity-95" title="Wi-Fi 已连接">
          <Wifi className="w-3.5 h-3.5" strokeWidth={2.2} />
        </span>

        {/* Battery 100% */}
        <span className="hidden sm:flex h-6 px-1.5 items-center gap-1 opacity-95" title="电池电量 100%">
          <span className="text-[11px] tabular-nums">100%</span>
          <svg width="22" height="11" viewBox="0 0 26 14" fill="none" aria-hidden="true">
            <rect x="1" y="1.5" width="21" height="11" rx="2.6" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.85" />
            <rect x="3" y="3.5" width="17" height="7" rx="1.2" fill="currentColor" />
            <path d="M23.5 4.8V9.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.85" />
          </svg>
        </span>

        {/* Control Center toggle icon */}
        <button
          type="button"
          onClick={onToggleControlCenter}
          className={`h-6 px-2 rounded-md flex items-center justify-center transition-colors cursor-default ${
            controlCenterOpen ? 'bg-white/28' : 'hover:bg-white/20'
          }`}
          title="控制中心"
          aria-label="控制中心"
        >
          <svg width="14" height="13" viewBox="0 0 18 16" fill="none" aria-hidden="true">
            <rect x="1" y="2" width="16" height="5" rx="2.5" stroke="currentColor" strokeWidth="1.4" />
            <circle cx="5.2" cy="4.5" r="1.7" fill="currentColor" />
            <rect x="1" y="9" width="16" height="5" rx="2.5" stroke="currentColor" strokeWidth="1.4" />
            <circle cx="12.8" cy="11.5" r="1.7" fill="currentColor" />
          </svg>
        </button>

        <span className="pl-1 pr-1.5 text-[12.5px] font-medium tabular-nums tracking-tight">
          {nowText}
        </span>
      </div>
    </header>
  );
};
