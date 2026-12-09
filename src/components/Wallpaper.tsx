import React from 'react';
import type { WallpaperId } from '../types/os';

interface WallpaperProps {
  wallpaper: WallpaperId;
  brightness: number;
}

export const Wallpaper: React.FC<WallpaperProps> = ({ wallpaper, brightness }) => {
  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none transition-[filter] duration-200"
      style={{ filter: `brightness(${brightness}%)` }}
    >
      {wallpaper === 'daylight' && (
        <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          <defs>
            <linearGradient id="gg-day-sky" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1D4ED8" />
              <stop offset="38%" stopColor="#3B82F6" />
              <stop offset="72%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#A5F3FC" />
            </linearGradient>
            <radialGradient id="gg-day-sun" cx="76%" cy="22%" r="48%">
              <stop offset="0%" stopColor="#FEF3C7" stopOpacity="0.92" />
              <stop offset="35%" stopColor="#FDE68A" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="gg-day-arch1" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0F172A" stopOpacity="0.58" />
              <stop offset="52%" stopColor="#EA580C" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#FDBA74" stopOpacity="0.45" />
            </linearGradient>
            <linearGradient id="gg-day-arch2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#0284C7" stopOpacity="0.28" />
            </linearGradient>
          </defs>
          <rect width="1920" height="1080" fill="url(#gg-day-sky)" />
          <rect width="1920" height="1080" fill="url(#gg-day-sun)" />
          {/* Sweeping Golden Gate "27" curves */}
          <path
            d="M-120,790 C280,520 560,720 960,420 C1280,180 1580,220 2020,80 L2020,1150 L-120,1150 Z"
            fill="url(#gg-day-arch1)"
          />
          <path
            d="M-100,940 C360,680 740,880 1160,640 C1480,460 1760,520 2020,380 L2020,1150 L-100,1150 Z"
            fill="url(#gg-day-arch2)"
          />
          <path
            d="M160,1080 C410,490 880,320 1320,410 C1580,464 1790,340 1980,190"
            fill="none"
            stroke="#FFFBEB"
            strokeOpacity="0.34"
            strokeWidth="3"
          />
          <circle cx="1450" cy="230" r="220" fill="#FFFFFF" fillOpacity="0.14" />
        </svg>
      )}

      {wallpaper === 'sunset' && (
        <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          <defs>
            <linearGradient id="gg-set-sky" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1E1B4B" />
              <stop offset="40%" stopColor="#6D28D9" />
              <stop offset="72%" stopColor="#DB2777" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
            <radialGradient id="gg-set-glow" cx="72%" cy="62%" r="55%">
              <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.88" />
              <stop offset="45%" stopColor="#FB7185" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#1E1B4B" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="gg-set-wave1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C2410C" stopOpacity="0.68" />
              <stop offset="55%" stopColor="#7C2D12" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#0F172A" stopOpacity="0.82" />
            </linearGradient>
            <linearGradient id="gg-set-wave2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FDBA74" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#311042" stopOpacity="0.75" />
            </linearGradient>
          </defs>
          <rect width="1920" height="1080" fill="url(#gg-set-sky)" />
          <rect width="1920" height="1080" fill="url(#gg-set-glow)" />
          <path
            d="M-120,720 C310,420 710,740 1120,460 C1420,255 1700,320 2020,180 L2020,1140 L-120,1140 Z"
            fill="url(#gg-set-wave1)"
          />
          <path
            d="M-120,880 C390,620 780,910 1240,680 C1550,525 1800,580 2020,460 L2020,1140 L-120,1140 Z"
            fill="url(#gg-set-wave2)"
          />
        </svg>
      )}

      {wallpaper === 'night' && (
        <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          <defs>
            <linearGradient id="gg-nt-sky" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#040711" />
              <stop offset="45%" stopColor="#0B1328" />
              <stop offset="100%" stopColor="#111C38" />
            </linearGradient>
            <radialGradient id="gg-nt-glow1" cx="76%" cy="24%" r="50%">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#040711" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="gg-nt-glow2" cx="25%" cy="74%" r="52%">
              <stop offset="0%" stopColor="#EA580C" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#040711" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="gg-nt-ribbon" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0F172A" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#9A3412" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.36" />
            </linearGradient>
          </defs>
          <rect width="1920" height="1080" fill="url(#gg-nt-sky)" />
          <rect width="1920" height="1080" fill="url(#gg-nt-glow1)" />
          <rect width="1920" height="1080" fill="url(#gg-nt-glow2)" />
          <path
            d="M-120,760 C320,440 720,760 1160,420 C1450,196 1720,250 2020,120 L2020,1140 L-120,1140 Z"
            fill="url(#gg-nt-ribbon)"
          />
          <path
            d="M-80,820 C360,540 760,820 1240,510 C1550,310 1790,340 2020,240"
            fill="none"
            stroke="#FDBA74"
            strokeOpacity="0.22"
            strokeWidth="2"
          />
          <path
            d="M-60,940 C420,710 860,930 1380,680 C1660,545 1840,565 2020,490"
            fill="none"
            stroke="#60A5FA"
            strokeOpacity="0.18"
            strokeWidth="1.8"
          />
        </svg>
      )}
    </div>
  );
};
