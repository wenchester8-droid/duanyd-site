import React, { useState } from 'react';
import { Clapperboard, Download, Film, Pause, Play, Sparkles, Video } from 'lucide-react';
import { BrandGlyph } from '../components/AppIcons';
import type { AppearanceMode } from '../types/os';

export const RunwayApp: React.FC<{ appearance: AppearanceMode }> = () => {
  const [studioMode, setStudioMode] = useState<'Gen-4 Video' | 'Act-One' | 'Director'>('Gen-4 Video');
  const [pan, setPan] = useState(12);
  const [zoom, setZoom] = useState(25);
  const [tilt, setTilt] = useState(-6);
  const [playing, setPlaying] = useState(false);
  const [prompt, setPrompt] = useState('清晨阳光透过玻璃窗照在极简桌面，缓慢平滑推轨镜头，4K 电影质感');
  const [statusNote, setStatusNote] = useState('Gen-4 4K 渲染就绪 · 24fps');

  return (
    <div className="flex flex-1 min-h-0 flex-col bg-[#0B0B0D] text-[#F4F4F5] text-[12.5px]">
      {/* Top Studio Header */}
      <header className="h-11 pl-20 pr-4 border-b border-[#232329] bg-[#111114] flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-2 font-bold text-[13.5px]">
            <BrandGlyph appId="runway" size={16} color="#FFFFFF" />
            <span>Runway</span>
          </span>
          <div className="hidden sm:flex items-center gap-1 p-0.5 rounded-lg bg-[#1A1A1F] border border-[#2A2A32]">
            {(['Gen-4 Video', 'Act-One', 'Director'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setStudioMode(m)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium cursor-default ${
                  studioMode === m ? 'bg-purple-600 text-white' : 'text-[#A1A1AA]'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded-full bg-purple-500/20 border border-purple-400/40 text-purple-300 text-[10.5px] font-bold">
            MAX · $95/月
          </span>
          <button
            type="button"
            onClick={() => setStatusNote('已加入 4K 无损导出队列 (Max 优先)')}
            className="px-2.5 py-1 rounded-lg bg-white text-black font-semibold text-[11px] flex items-center gap-1"
          >
            <Download className="w-3 h-3" />
            <span>Export 4K</span>
          </button>
        </div>
      </header>

      {/* Main Studio Workspace */}
      <div className="flex-1 min-h-0 flex">
        {/* Left Camera & Prompt Inspector */}
        <aside className="w-[238px] shrink-0 border-r border-[#232329] bg-[#111114] p-3 flex flex-col gap-3 overflow-y-auto mac-scroll">
          <div>
            <div className="text-[11px] font-semibold text-[#A1A1AA] mb-1.5">镜头描述词</div>
            <textarea
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full rounded-xl bg-[#1A1A1F] border border-[#2C2C35] p-2.5 text-[12px] outline-none resize-none leading-relaxed"
            />
          </div>

          <div className="p-2.5 rounded-xl bg-[#16161B] border border-[#262630] space-y-2.5">
            <div className="text-[11px] font-semibold text-purple-300 flex items-center gap-1.5">
              <Video className="w-3.5 h-3.5" />
              <span>Camera Control 运镜</span>
            </div>
            <div>
              <div className="flex justify-between text-[11px] text-[#A1A1AA]">
                <span>水平摇移 Pan</span>
                <span className="tabular-nums">{pan}</span>
              </div>
              <input
                type="range"
                min={-30}
                max={30}
                value={pan}
                onChange={(e) => setPan(Number(e.target.value))}
                className="w-full accent-purple-500 h-1.5"
              />
            </div>
            <div>
              <div className="flex justify-between text-[11px] text-[#A1A1AA]">
                <span>推进变焦 Zoom</span>
                <span className="tabular-nums">{zoom}</span>
              </div>
              <input
                type="range"
                min={0}
                max={50}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="w-full accent-purple-500 h-1.5"
              />
            </div>
            <div>
              <div className="flex justify-between text-[11px] text-[#A1A1AA]">
                <span>俯仰 Tilt</span>
                <span className="tabular-nums">{tilt}</span>
              </div>
              <input
                type="range"
                min={-25}
                max={25}
                value={tilt}
                onChange={(e) => setTilt(Number(e.target.value))}
                className="w-full accent-purple-500 h-1.5"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => setStatusNote(`已按 Pan ${pan} / Zoom ${zoom} 重新渲染 10s 分镜`)}
            className="mt-auto w-full py-2 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white font-semibold text-[12px] flex items-center justify-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Generate 4K (10s)</span>
          </button>
        </aside>

        {/* Center Preview + Bottom Timeline */}
        <main className="flex-1 min-w-0 flex flex-col p-3 gap-3 bg-[#0B0B0D]">
          <div className="flex-1 min-h-0 flex items-center justify-center">
            <div className="w-full max-w-[540px] aspect-video rounded-xl overflow-hidden border border-[#2B2B35] relative bg-black shadow-2xl">
              <svg
                viewBox="0 0 640 360"
                preserveAspectRatio="xMidYMid slice"
                className="w-full h-full transition-transform duration-200"
                style={{
                  transform: `translate(${pan * 0.5}px, ${tilt * 0.4}px) scale(${1 + zoom / 220})`,
                }}
              >
                <defs>
                  <linearGradient id="rw-sky" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1E1B4B" />
                    <stop offset="55%" stopColor="#7C3AED" />
                    <stop offset="100%" stopColor="#F59E0B" />
                  </linearGradient>
                </defs>
                <rect width="640" height="360" fill="url(#rw-sky)" />
                <circle cx="480" cy="96" r="56" fill="#FEF3C7" fillOpacity="0.82" />
                <path d="M0,260 Q180,180 350,240 T640,210 L640,360 L0,360 Z" fill="#09090B" fillOpacity="0.65" />
              </svg>
              <div className="absolute top-2.5 left-3 px-2 py-0.5 rounded bg-black/60 text-[10.5px] font-mono">
                {statusNote}
              </div>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="absolute bottom-3 left-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center hover:bg-white/30"
              >
                {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Timeline */}
          <div className="h-[92px] rounded-xl border border-[#232329] bg-[#111114] p-2.5 flex flex-col justify-between shrink-0">
            <div className="flex items-center justify-between text-[10.5px] text-[#A1A1AA]">
              <span className="flex items-center gap-1.5">
                <Clapperboard className="w-3.5 h-3.5 text-purple-400" /> 时间轴 · 00:00 — 00:10
              </span>
              <span>24 fps · 3840×2160</span>
            </div>
            <div className="space-y-1.5">
              <div className="h-5 rounded bg-purple-600/35 border border-purple-500/45 px-2 flex items-center gap-1.5 text-[10.5px] text-purple-200">
                <Film className="w-3 h-3" /> Gen-4 主画面轨 · 晨光推进镜头
              </div>
              <div className="h-4 rounded bg-fuchsia-600/25 border border-fuchsia-500/35 px-2 flex items-center text-[10px] text-fuchsia-200 w-[82%]">
                Camera Control · Pan {pan} / Zoom {zoom}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
