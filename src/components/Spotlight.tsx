import React, { useEffect, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { AI_APPS } from '../data/apps';
import type { AppId, AppearanceMode, IconStyleMode } from '../types/os';
import { MacAppIcon } from './AppIcons';

interface SpotlightProps {
  open: boolean;
  onClose: () => void;
  appearance: AppearanceMode;
  iconStyle: IconStyleMode;
  onLaunchApp: (id: AppId) => void;
}

export const Spotlight: React.FC<SpotlightProps> = ({
  open,
  onClose,
  appearance,
  iconStyle,
  onLaunchApp,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  if (!open) return null;

  const isDark = appearance === 'dark';
  const allTargets: { id: AppId; name: string; sub: string }[] = [
    ...AI_APPS.map((a) => ({
      id: a.id as AppId,
      name: a.name,
      sub: `${a.tierName} · ${a.primaryModel} · ${a.priceDisplay}`,
    })),
    { id: 'finder', name: '访达', sub: '查看桌面全部 AI 应用程序' },
    { id: 'settings', name: '系统设置', sub: 'macOS 27 外观、壁纸与订阅账单' },
  ];

  const q = query.trim().toLowerCase();
  const filtered = q
    ? allTargets.filter((t) => t.name.toLowerCase().includes(q) || t.sub.toLowerCase().includes(q))
    : allTargets;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[16vh] bg-black/20"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="w-[560px] max-w-[92vw] rounded-2xl liquid-glass border shadow-2xl overflow-hidden animate-window-pop"
        style={{
          background: isDark ? 'rgba(28,32,44,0.85)' : 'rgba(255,255,255,0.85)',
          borderColor: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.9)',
          color: isDark ? '#F8FAFC' : '#0F172A',
        }}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-black/10 dark:border-white/10">
          <Search className="w-5 h-5 opacity-60 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') onClose();
              if (e.key === 'Enter' && filtered[0]) {
                onLaunchApp(filtered[0].id);
                onClose();
              }
            }}
            placeholder="聚焦搜索 AI 客户端或系统设置…"
            className="flex-1 bg-transparent outline-none text-[16px] placeholder:opacity-50"
          />
          <span className="text-[11px] opacity-50 px-1.5 py-0.5 rounded border border-current/20">ESC</span>
        </div>

        <div className="max-h-[320px] overflow-y-auto p-2 mac-scroll">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onLaunchApp(item.id);
                onClose();
              }}
              className="w-full px-3 py-2 rounded-xl flex items-center gap-3 text-left hover:bg-blue-500 hover:text-white transition-colors group cursor-default"
            >
              <MacAppIcon appId={item.id} size={30} mode={iconStyle} />
              <div className="min-w-0 flex-1">
                <div className="text-[13.5px] font-semibold">{item.name}</div>
                <div className="text-[11.5px] opacity-65 group-hover:opacity-90 truncate">{item.sub}</div>
              </div>
              <span className="text-[11px] opacity-50 group-hover:opacity-90">打开</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
