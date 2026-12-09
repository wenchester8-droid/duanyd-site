import React, { useEffect, useRef, useState } from 'react';
import { AI_APPS } from '../data/apps';
import type { AppId, AppearanceMode, IconStyleMode } from '../types/os';
import { MacAppIcon, TrashIcon } from './AppIcons';

interface DockProps {
  openAppIds: Set<AppId>;
  activeAppId: AppId | null;
  appearance: AppearanceMode;
  iconStyle: IconStyleMode;
  onLaunchApp: (appId: AppId) => void;
  onMinimizeAll: () => void;
}

interface DockEntry {
  id: AppId | 'trash';
  label: string;
  tier?: string;
}

const DOCK_ITEMS: DockEntry[] = [
  { id: 'finder', label: '访达' },
  ...AI_APPS.map((a) => ({ id: a.id as AppId, label: a.name, tier: a.tierName })),
  { id: 'settings', label: '系统设置' },
  { id: 'trash', label: '废纸篓' },
];

export const Dock: React.FC<DockProps> = ({
  openAppIds,
  activeAppId,
  appearance,
  iconStyle,
  onLaunchApp,
  onMinimizeAll,
}) => {
  const [mouseX, setMouseX] = useState<number | null>(null);
  const [bouncingId, setBouncingId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [baseSize, setBaseSize] = useState(46);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const syncSize = () => {
      const w = window.innerWidth;
      if (w < 540) setBaseSize(30);
      else if (w < 768) setBaseSize(36);
      else setBaseSize(46);
    };
    syncSize();
    window.addEventListener('resize', syncSize);
    return () => window.removeEventListener('resize', syncSize);
  }, []);

  const isDark = appearance === 'dark';

  const getScale = (id: string): number => {
    if (mouseX === null || baseSize < 38) return 1;
    const el = itemRefs.current[id];
    if (!el) return 1;
    const rect = el.getBoundingClientRect();
    const center = rect.left + rect.width / 2;
    const dist = Math.abs(mouseX - center);
    const maxDist = 130;
    if (dist >= maxDist) return 1;
    const factor = Math.cos((dist / maxDist) * (Math.PI / 2));
    return 1 + 0.36 * factor * factor;
  };

  const handleClick = (entry: DockEntry) => {
    if (entry.id === 'trash') {
      onMinimizeAll();
      return;
    }
    setBouncingId(entry.id);
    window.setTimeout(() => setBouncingId((curr) => (curr === entry.id ? null : curr)), 720);
    onLaunchApp(entry.id);
  };

  return (
    <div className="fixed bottom-2.5 left-1/2 -translate-x-1/2 z-40 max-w-[97vw] select-none">
      <div
        onMouseMove={(e) => setMouseX(e.clientX)}
        onMouseLeave={() => {
          setMouseX(null);
          setHoveredId(null);
        }}
        className="flex items-end gap-1.5 sm:gap-2 px-2.5 sm:px-3 pt-2 pb-2 rounded-[22px] liquid-glass border transition-colors"
        style={{
          background: isDark
            ? 'rgba(22, 26, 38, var(--lg-surface-alpha, 0.62))'
            : 'rgba(255, 255, 255, var(--lg-surface-alpha, 0.56))',
          borderColor: isDark ? 'rgba(255,255,255,0.20)' : 'rgba(255,255,255,0.78)',
          boxShadow: isDark
            ? '0 20px 50px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.16)'
            : '0 20px 48px rgba(15,35,70,0.25), inset 0 1px 0 rgba(255,255,255,0.88)',
        }}
      >
        {DOCK_ITEMS.map((entry, idx) => {
          const scale = getScale(entry.id);
          const itemSize = Math.round(baseSize * scale);
          const lift = Math.round((scale - 1) * 18);
          const isOpen = entry.id !== 'trash' && openAppIds.has(entry.id);
          const isActive = entry.id !== 'trash' && activeAppId === entry.id;
          const showDividerBefore = idx === 1 || idx === AI_APPS.length + 1;

          return (
            <React.Fragment key={entry.id}>
              {showDividerBefore && (
                <div
                  className="self-center w-px h-7 mx-0.5 shrink-0"
                  style={{
                    background: isDark ? 'rgba(255,255,255,0.20)' : 'rgba(15,23,42,0.18)',
                  }}
                />
              )}
              <button
                ref={(el) => {
                  itemRefs.current[entry.id] = el;
                }}
                type="button"
                onClick={() => handleClick(entry)}
                onMouseEnter={() => setHoveredId(entry.id)}
                className={`relative flex flex-col items-center justify-end shrink-0 cursor-default focus:outline-none ${
                  bouncingId === entry.id ? 'animate-dock-bounce' : ''
                }`}
                style={{
                  width: itemSize,
                  height: itemSize,
                  transform: `translateY(${-lift}px)`,
                  transition: mouseX === null ? 'width 0.2s ease, height 0.2s ease, transform 0.2s ease' : 'width 0.07s linear, height 0.07s linear, transform 0.07s linear',
                  zIndex: Math.round(scale * 10),
                }}
                aria-label={entry.label}
              >
                {hoveredId === entry.id && (
                  <div
                    className="absolute -top-9 px-2.5 py-1 rounded-lg liquid-glass border text-[11.5px] font-semibold whitespace-nowrap pointer-events-none shadow-lg"
                    style={{
                      background: isDark ? 'rgba(26,30,42,0.92)' : 'rgba(255,255,255,0.92)',
                      borderColor: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.9)',
                      color: isDark ? '#F8FAFC' : '#0F172A',
                    }}
                  >
                    {entry.tier ? `${entry.label} · ${entry.tier}` : entry.label}
                  </div>
                )}

                {entry.id === 'trash' ? (
                  <TrashIcon size={itemSize} />
                ) : (
                  <MacAppIcon appId={entry.id} size={itemSize} mode={iconStyle} />
                )}

                <span
                  className="absolute -bottom-1.5 w-1 h-1 rounded-full transition-opacity"
                  style={{
                    opacity: isOpen ? 1 : 0,
                    background: isActive
                      ? isDark
                        ? '#FFFFFF'
                        : '#0F172A'
                      : isDark
                        ? 'rgba(255,255,255,0.55)'
                        : 'rgba(15,23,42,0.45)',
                  }}
                />
              </button>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
