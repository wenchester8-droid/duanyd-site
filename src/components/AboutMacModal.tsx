import React from 'react';
import type { AppearanceMode } from '../types/os';

interface AboutMacModalProps {
  open: boolean;
  appearance: AppearanceMode;
  onClose: () => void;
}

export const AboutMacModal: React.FC<AboutMacModalProps> = ({ open, appearance, onClose }) => {
  if (!open) return null;
  const isDark = appearance === 'dark';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/25"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="w-[320px] rounded-2xl liquid-glass border shadow-2xl p-6 text-center animate-window-pop relative"
        style={{
          background: isDark ? 'rgba(30,34,46,0.88)' : 'rgba(255,255,255,0.88)',
          borderColor: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.9)',
          color: isDark ? '#F8FAFC' : '#0F172A',
        }}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 left-3 w-3 h-3 rounded-full bg-[#FF5F57] border border-black/15"
          aria-label="关闭关于本机"
        />

        <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-blue-500 via-amber-400 to-rose-500 p-[3px] shadow-lg">
          <div
            className="w-full h-full rounded-full flex items-center justify-center font-bold text-[22px] tracking-tight"
            style={{ background: isDark ? '#111827' : '#F8FAFC' }}
          >
            27
          </div>
        </div>

        <h2 className="mt-4 text-[19px] font-bold tracking-tight">MacBook Pro</h2>
        <div className="text-[12px] opacity-60">duanyd.com 工作站</div>

        <div className="mt-4 space-y-1.5 text-[12px]">
          <div className="flex justify-between">
            <span className="opacity-60">系统</span>
            <span className="font-medium">macOS Golden Gate 27.2</span>
          </div>
          <div className="flex justify-between">
            <span className="opacity-60">芯片</span>
            <span className="font-medium">Apple M4 Max</span>
          </div>
          <div className="flex justify-between">
            <span className="opacity-60">内存</span>
            <span className="font-medium">128 GB 统一内存</span>
          </div>
          <div className="flex justify-between">
            <span className="opacity-60">AI 套装</span>
            <span className="font-medium text-emerald-500">8 款最高级会员生效中</span>
          </div>
        </div>
      </div>
    </div>
  );
};
