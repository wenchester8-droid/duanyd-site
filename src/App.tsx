import { useCallback, useEffect, useState } from 'react';
import { ChatGPTApp } from './apps/ChatGPTApp';
import { ClaudeApp } from './apps/ClaudeApp';
import { CursorApp } from './apps/CursorApp';
import { FinderApp } from './apps/FinderApp';
import { GeminiApp } from './apps/GeminiApp';
import { GrokApp } from './apps/GrokApp';
import { MidjourneyApp } from './apps/MidjourneyApp';
import { PerplexityApp } from './apps/PerplexityApp';
import { RunwayApp } from './apps/RunwayApp';
import { SettingsApp } from './apps/SettingsApp';
import { AboutMacModal } from './components/AboutMacModal';
import { ControlCenter } from './components/ControlCenter';
import { DesktopWidget } from './components/DesktopWidget';
import { Dock } from './components/Dock';
import { MenuBar } from './components/MenuBar';
import { Spotlight } from './components/Spotlight';
import { Wallpaper } from './components/Wallpaper';
import { WindowFrame } from './components/WindowFrame';
import { AI_APP_MAP, SYSTEM_APPS_META, getAppDisplayName } from './data/apps';
import type {
  AppId,
  AppearanceMode,
  IconStyleMode,
  WallpaperId,
  WindowState,
} from './types/os';

function computeInitialRect(appId: AppId, existingCount: number) {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 900;
  const meta =
    appId === 'finder' || appId === 'settings' ? SYSTEM_APPS_META[appId] : AI_APP_MAP[appId];

  const maxAvailW = vw >= 1280 ? vw - 266 : vw - 36;
  const maxAvailH = vh - 122;
  const width = Math.max(540, Math.min(meta.defaultSize.width, maxAvailW));
  const height = Math.max(380, Math.min(meta.defaultSize.height, maxAvailH));

  const leftAreaW = vw >= 1280 ? vw - 248 : vw;
  const baseX = Math.max(16, Math.round((leftAreaW - width) / 2));
  const baseY = Math.max(36, Math.round((vh - 78 - height) / 2) + 12);

  const offset = (existingCount % 5) * 24;
  return {
    width,
    height,
    x: Math.min(vw - width - 16, baseX + offset),
    y: Math.min(vh - height - 88, baseY + offset),
  };
}

export function App() {
  const [appearance, setAppearance] = useState<AppearanceMode>('light');
  const [wallpaper, setWallpaper] = useState<WallpaperId>('daylight');
  const [iconStyle, setIconStyle] = useState<IconStyleMode>('standard');
  const [glassOpacity, setGlassOpacity] = useState<number>(62);
  const [brightness, setBrightness] = useState<number>(100);
  const [showWidget, setShowWidget] = useState<boolean>(true);
  const [controlCenterOpen, setControlCenterOpen] = useState<boolean>(false);
  const [spotlightOpen, setSpotlightOpen] = useState<boolean>(false);
  const [aboutOpen, setAboutOpen] = useState<boolean>(false);
  const [ctxMenu, setCtxMenu] = useState<{ x: number; y: number } | null>(null);

  const [zCounter, setZCounter] = useState<number>(20);
  const [windows, setWindows] = useState<WindowState[]>(() => {
    const rect = computeInitialRect('chatgpt', 0);
    return [
      {
        id: 'win-chatgpt',
        appId: 'chatgpt',
        title: 'ChatGPT',
        ...rect,
        isMinimized: false,
        isMaximized: false,
        zIndex: 15,
        seamlessSidebar: true,
      },
    ];
  });

  // Sync macOS 27 Liquid Glass slider to CSS custom properties
  useEffect(() => {
    const t = (glassOpacity - 20) / 75; // 0..1
    const blur = Math.round(14 + t * 28);
    const alpha = (0.34 + t * 0.56).toFixed(2);
    document.documentElement.style.setProperty('--lg-blur', `${blur}px`);
    document.documentElement.style.setProperty('--lg-surface-alpha', alpha);
  }, [glassOpacity]);

  // Clamp windows neatly whenever browser viewport resizes
  useEffect(() => {
    const onResize = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      setWindows((prev) =>
        prev.map((w) => {
          const width = Math.min(w.width, vw - 24);
          const height = Math.min(w.height, vh - 110);
          const x = Math.max(8, Math.min(w.x, vw - width - 8));
          const y = Math.max(30, Math.min(w.y, vh - height - 82));
          return { ...w, width, height, x, y };
        }),
      );
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Global keyboard shortcuts (Cmd/Ctrl + K for Spotlight, Escape)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSpotlightOpen((v) => !v);
      } else if ((e.metaKey || e.ctrlKey) && e.key === ',') {
        e.preventDefault();
        launchApp('settings');
      } else if (e.key === 'Escape') {
        setSpotlightOpen(false);
        setControlCenterOpen(false);
        setCtxMenu(null);
        setAboutOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const focusWindow = useCallback((id: string) => {
    setZCounter((z) => {
      const next = z + 1;
      setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, zIndex: next, isMinimized: false } : w)));
      return next;
    });
  }, []);

  const launchApp = useCallback(
    (appId: AppId) => {
      setControlCenterOpen(false);
      setCtxMenu(null);
      setWindows((prev) => {
        const existing = prev.find((w) => w.appId === appId);
        const nextZ = zCounter + 1;
        setZCounter(nextZ);
        if (existing) {
          return prev.map((w) =>
            w.id === existing.id ? { ...w, isMinimized: false, zIndex: nextZ } : w,
          );
        }
        const rect = computeInitialRect(appId, prev.length);
        return [
          ...prev,
          {
            id: `win-${appId}`,
            appId,
            title: getAppDisplayName(appId),
            ...rect,
            isMinimized: false,
            isMaximized: false,
            zIndex: nextZ,
            seamlessSidebar: true,
          },
        ];
      });
    },
    [zCounter],
  );

  const handleToggleAppearance = () => {
    setAppearance((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      setWallpaper(next === 'dark' ? 'night' : 'daylight');
      return next;
    });
  };

  const visibleWindows = windows.filter((w) => !w.isMinimized);
  const topWindow =
    visibleWindows.length > 0
      ? visibleWindows.reduce((a, b) => (a.zIndex > b.zIndex ? a : b))
      : null;

  const openAppIds = new Set<AppId>(windows.map((w) => w.appId));

  const renderAppContent = (appId: AppId) => {
    switch (appId) {
      case 'chatgpt':
        return <ChatGPTApp appearance={appearance} />;
      case 'claude':
        return <ClaudeApp appearance={appearance} />;
      case 'gemini':
        return <GeminiApp appearance={appearance} />;
      case 'grok':
        return <GrokApp appearance={appearance} />;
      case 'perplexity':
        return <PerplexityApp appearance={appearance} />;
      case 'cursor':
        return <CursorApp appearance={appearance} />;
      case 'midjourney':
        return <MidjourneyApp appearance={appearance} />;
      case 'runway':
        return <RunwayApp appearance={appearance} />;
      case 'finder':
        return <FinderApp appearance={appearance} iconStyle={iconStyle} onLaunchApp={launchApp} />;
      case 'settings':
        return (
          <SettingsApp
            appearance={appearance}
            onChangeAppearance={(m) => {
              setAppearance(m);
              setWallpaper(m === 'dark' ? 'night' : 'daylight');
            }}
            glassOpacity={glassOpacity}
            onChangeGlassOpacity={setGlassOpacity}
            wallpaper={wallpaper}
            onChangeWallpaper={setWallpaper}
            iconStyle={iconStyle}
            onChangeIconStyle={setIconStyle}
          />
        );
    }
  };

  const isDark = appearance === 'dark';

  return (
    <div
      className="relative w-full h-dvh overflow-hidden select-none"
      onMouseDown={() => setCtxMenu(null)}
      onContextMenu={(e) => {
        if ((e.target as HTMLElement).dataset.desktopSurface === 'true') {
          e.preventDefault();
          setCtxMenu({
            x: Math.min(e.clientX, window.innerWidth - 190),
            y: Math.min(e.clientY, window.innerHeight - 170),
          });
        }
      }}
    >
      <Wallpaper wallpaper={wallpaper} brightness={brightness} />

      {/* Desktop interactive backdrop layer */}
      <div className="fixed inset-0 z-0" data-desktop-surface="true" />

      <MenuBar
        activeAppName={topWindow ? topWindow.title : '访达'}
        appearance={appearance}
        showWidget={showWidget}
        onToggleAppearance={handleToggleAppearance}
        onToggleWidget={() => setShowWidget((v) => !v)}
        onOpenSettings={() => launchApp('settings')}
        onOpenAbout={() => setAboutOpen(true)}
        onCloseAllWindows={() => setWindows((prev) => prev.map((w) => ({ ...w, isMinimized: true })))}
        onOpenSpotlight={() => setSpotlightOpen(true)}
        onToggleControlCenter={() => setControlCenterOpen((v) => !v)}
        controlCenterOpen={controlCenterOpen}
      />

      <DesktopWidget
        visible={showWidget}
        appearance={appearance}
        iconStyle={iconStyle}
        onLaunchApp={launchApp}
      />

      {/* Open Windows */}
      {windows.map((win) => (
        <WindowFrame
          key={win.id}
          win={win}
          isActive={topWindow?.id === win.id}
          onFocus={() => focusWindow(win.id)}
          onClose={() => setWindows((prev) => prev.filter((w) => w.id !== win.id))}
          onMinimize={() =>
            setWindows((prev) => prev.map((w) => (w.id === win.id ? { ...w, isMinimized: true } : w)))
          }
          onToggleMaximize={() =>
            setWindows((prev) =>
              prev.map((w) => (w.id === win.id ? { ...w, isMaximized: !w.isMaximized } : w)),
            )
          }
          onUpdateRect={(patch) =>
            setWindows((prev) => prev.map((w) => (w.id === win.id ? { ...w, ...patch } : w)))
          }
        >
          {renderAppContent(win.appId)}
        </WindowFrame>
      ))}

      <ControlCenter
        open={controlCenterOpen}
        onClose={() => setControlCenterOpen(false)}
        appearance={appearance}
        onChangeAppearance={(m) => {
          setAppearance(m);
          setWallpaper(m === 'dark' ? 'night' : 'daylight');
        }}
        glassOpacity={glassOpacity}
        onChangeGlassOpacity={setGlassOpacity}
        wallpaper={wallpaper}
        onChangeWallpaper={setWallpaper}
        iconStyle={iconStyle}
        onChangeIconStyle={setIconStyle}
        brightness={brightness}
        onChangeBrightness={setBrightness}
      />

      <Spotlight
        open={spotlightOpen}
        onClose={() => setSpotlightOpen(false)}
        appearance={appearance}
        iconStyle={iconStyle}
        onLaunchApp={launchApp}
      />

      <AboutMacModal open={aboutOpen} appearance={appearance} onClose={() => setAboutOpen(false)} />

      {/* Desktop Context Menu */}
      {ctxMenu && (
        <div
          className="fixed z-50 w-44 py-1.5 rounded-xl liquid-glass border shadow-2xl text-[12.5px]"
          style={{
            left: ctxMenu.x,
            top: ctxMenu.y,
            background: isDark ? 'rgba(28,32,42,0.88)' : 'rgba(255,255,255,0.88)',
            borderColor: isDark ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.85)',
            color: isDark ? '#F8FAFC' : '#0F172A',
          }}
        >
          <button
            type="button"
            onClick={() => {
              const order: WallpaperId[] = ['daylight', 'sunset', 'night'];
              setWallpaper(order[(order.indexOf(wallpaper) + 1) % order.length]);
              setCtxMenu(null);
            }}
            className="w-full px-3 py-1.5 text-left hover:bg-blue-500 hover:text-white"
          >
            切换桌面壁纸
          </button>
          <button
            type="button"
            onClick={() => {
              handleToggleAppearance();
              setCtxMenu(null);
            }}
            className="w-full px-3 py-1.5 text-left hover:bg-blue-500 hover:text-white"
          >
            切换到{isDark ? '浅色外观' : '深色外观'}
          </button>
          <button
            type="button"
            onClick={() => {
              setShowWidget((v) => !v);
              setCtxMenu(null);
            }}
            className="w-full px-3 py-1.5 text-left hover:bg-blue-500 hover:text-white"
          >
            {showWidget ? '隐藏订阅小组件' : '显示订阅小组件'}
          </button>
          <button
            type="button"
            onClick={() => {
              launchApp('settings');
              setCtxMenu(null);
            }}
            className="w-full px-3 py-1.5 text-left hover:bg-blue-500 hover:text-white"
          >
            系统设置…
          </button>
        </div>
      )}

      <Dock
        openAppIds={openAppIds}
        activeAppId={topWindow?.appId ?? null}
        appearance={appearance}
        iconStyle={iconStyle}
        onLaunchApp={launchApp}
        onMinimizeAll={() => setWindows((prev) => prev.map((w) => ({ ...w, isMinimized: true })))}
      />
    </div>
  );
}

export default App;
