import React, { useState } from 'react';
import type { WindowState } from '../types/os';

interface WindowFrameProps {
  win: WindowState;
  isActive: boolean;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onToggleMaximize: () => void;
  onUpdateRect: (patch: Partial<Pick<WindowState, 'x' | 'y' | 'width' | 'height'>>) => void;
  children: React.ReactNode;
}

export const WindowFrame: React.FC<WindowFrameProps> = ({
  win,
  isActive,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onUpdateRect,
  children,
}) => {
  const [hoverLights, setHoverLights] = useState(false);

  if (win.isMinimized) return null;

  const isNarrow = typeof window !== 'undefined' && window.innerWidth < 768;

  const boxStyle: React.CSSProperties =
    win.isMaximized || isNarrow
      ? {
          left: isNarrow ? 6 : 8,
          top: 30,
          width: isNarrow ? 'calc(100vw - 12px)' : 'calc(100vw - 16px)',
          height: isNarrow ? 'calc(100dvh - 96px)' : 'calc(100dvh - 108px)',
          zIndex: win.zIndex,
        }
      : {
          left: win.x,
          top: win.y,
          width: win.width,
          height: win.height,
          zIndex: win.zIndex,
        };

  const startDrag = (e: React.PointerEvent) => {
    if (win.isMaximized || isNarrow) return;
    const target = e.target as HTMLElement;
    if (target.closest('button, input, textarea, select, a, [data-no-drag="true"]')) {
      return;
    }
    e.preventDefault();
    onFocus();
    const startX = e.clientX;
    const startY = e.clientY;
    const origX = win.x;
    const origY = win.y;

    const onMove = (ev: PointerEvent) => {
      const nextX = Math.max(8 - win.width + 140, Math.min(window.innerWidth - 140, origX + (ev.clientX - startX)));
      const nextY = Math.max(28, Math.min(window.innerHeight - 120, origY + (ev.clientY - startY)));
      onUpdateRect({ x: nextX, y: nextY });
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const startResize = (edge: 'se' | 'e' | 's') => (e: React.PointerEvent) => {
    if (win.isMaximized || isNarrow) return;
    e.stopPropagation();
    e.preventDefault();
    onFocus();
    const startX = e.clientX;
    const startY = e.clientY;
    const origW = win.width;
    const origH = win.height;

    const onMove = (ev: PointerEvent) => {
      const maxW = window.innerWidth - win.x - 8;
      const maxH = window.innerHeight - win.y - 78;
      const patch: Partial<Pick<WindowState, 'width' | 'height'>> = {};
      if (edge === 'se' || edge === 'e') {
        patch.width = Math.max(540, Math.min(maxW, origW + (ev.clientX - startX)));
      }
      if (edge === 'se' || edge === 's') {
        patch.height = Math.max(380, Math.min(maxH, origH + (ev.clientY - startY)));
      }
      onUpdateRect(patch);
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  return (
    <section
      onPointerDown={() => {
        if (!isActive) onFocus();
      }}
      className={`fixed rounded-[18px] overflow-hidden animate-window-pop flex flex-col border transition-shadow ${
        isActive ? 'shadow-[0_28px_80px_rgba(0,0,0,0.48)]' : 'shadow-[0_14px_40px_rgba(0,0,0,0.28)]'
      }`}
      style={{
        ...boxStyle,
        borderColor: isActive ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.16)',
      }}
      aria-label={win.title}
    >
      {/* Top invisible drag strip covering native header height */}
      <div
        onPointerDown={startDrag}
        onDoubleClick={onToggleMaximize}
        className="absolute top-0 left-0 right-0 h-10 z-30"
      />

      {/* Real macOS Traffic Lights positioned seamlessly inside top-left header/sidebar */}
      <div
        className="absolute top-[13px] left-[14px] z-40 flex items-center gap-[7px]"
        onMouseEnter={() => setHoverLights(true)}
        onMouseLeave={() => setHoverLights(false)}
        data-no-drag="true"
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="w-3 h-3 rounded-full bg-[#FF5F57] border border-black/15 flex items-center justify-center text-[8px] font-bold text-[#4D0000] leading-none cursor-default"
          title="关闭"
          aria-label="关闭窗口"
        >
          {hoverLights ? '×' : ''}
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onMinimize();
          }}
          className="w-3 h-3 rounded-full bg-[#FEBC2E] border border-black/15 flex items-center justify-center text-[9px] font-bold text-[#664100] leading-none cursor-default"
          title="最小化"
          aria-label="最小化窗口"
        >
          {hoverLights ? '−' : ''}
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleMaximize();
          }}
          className="w-3 h-3 rounded-full bg-[#28C840] border border-black/15 flex items-center justify-center text-[8px] font-bold text-[#004D00] leading-none cursor-default"
          title="缩放全屏"
          aria-label="最大化窗口"
        >
          {hoverLights ? '+' : ''}
        </button>
      </div>

      {/* App Body */}
      <div className="flex-1 min-h-0 flex flex-col relative z-10">{children}</div>

      {/* Resize handles */}
      {!win.isMaximized && !isNarrow && (
        <>
          <div onPointerDown={startResize('e')} className="absolute top-10 right-0 bottom-3 w-1.5 cursor-ew-resize z-40" />
          <div onPointerDown={startResize('s')} className="absolute left-3 right-3 bottom-0 h-1.5 cursor-ns-resize z-40" />
          <div onPointerDown={startResize('se')} className="absolute right-0 bottom-0 w-3.5 h-3.5 cursor-nwse-resize z-40" />
        </>
      )}
    </section>
  );
};
