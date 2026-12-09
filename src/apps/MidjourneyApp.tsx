import React, { useState } from 'react';
import { Compass, FolderHeart, ImagePlus, MessageCircle, ShieldCheck, Sparkles } from 'lucide-react';
import { BrandGlyph } from '../components/AppIcons';
import type { AppearanceMode } from '../types/os';

interface GalleryBatch {
  id: string;
  prompt: string;
  params: string;
  palettes: [string, string, string, string][];
}

const INITIAL_BATCHES: GalleryBatch[] = [
  {
    id: 'mj1',
    prompt: 'minimalist luminous liquid glass San Francisco Golden Gate wave wallpaper, ethereal refraction',
    params: '--v 7 --ar 16:9 --stylize 250 --stealth',
    palettes: [
      ['#0EA5E9', '#1D4ED8', '#FDE68A', '极光透镜'],
      ['#EA580C', '#7C2D12', '#FDBA74', '金门暮光'],
      ['#0F172A', '#312E81', '#38BDF8', '深夜海湾'],
      ['#10B981', '#0369A1', '#A7F3D0', '晴昼海岸'],
    ],
  },
];

export const MidjourneyApp: React.FC<{ appearance: AppearanceMode }> = ({ appearance }) => {
  const isDark = appearance === 'dark';
  const [nav, setNav] = useState<'Create' | 'Explore' | 'Organize' | 'Chat'>('Create');
  const [ar, setAr] = useState<'16:9' | '1:1' | '9:16'>('16:9');
  const [promptInput, setPromptInput] = useState('');
  const [batches, setBatches] = useState<GalleryBatch[]>(INITIAL_BATCHES);
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const handleImagine = (e: React.FormEvent) => {
    e.preventDefault();
    const p = promptInput.trim();
    if (!p) return;
    setPromptInput('');
    setBatches((prev) => [
      {
        id: `mj-${Date.now()}`,
        prompt: p,
        params: `--v 7 --ar ${ar} --stylize 250 --stealth`,
        palettes: [
          ['#6366F1', '#0EA5E9', '#E0F2FE', 'V1 晶透'],
          ['#F59E0B', '#BE185D', '#FEF3C7', 'V2 暖阳'],
          ['#111827', '#4338CA', '#F5D08A', 'V3 黑金'],
          ['#0D9488', '#1E3A8A', '#99F6E4', 'V4 碧海'],
        ],
      },
      ...prev,
    ]);
  };

  const bgMain = isDark ? '#111215' : '#FFFFFF';
  const bgSide = isDark ? '#17191E' : '#F6F7F9';
  const bgCard = isDark ? '#1E2128' : '#F9FAFB';
  const borderCol = isDark ? 'rgba(255,255,255,0.1)' : '#E5E7EB';
  const textMain = isDark ? '#F3F4F6' : '#111827';
  const textMuted = isDark ? '#9CA3AF' : '#6B7280';

  return (
    <div className="flex flex-1 min-h-0 text-[13px]" style={{ background: bgMain, color: textMain }}>
      {/* Left Sidebar */}
      <aside
        className="w-[194px] shrink-0 pt-10 pb-3 px-2.5 border-r flex flex-col select-none"
        style={{ background: bgSide, borderColor: borderCol }}
      >
        <div className="flex items-center gap-2 px-2 mb-4">
          <BrandGlyph appId="midjourney" size={18} />
          <span className="font-bold text-[14.5px]">Midjourney</span>
        </div>

        <nav className="space-y-1 flex-1">
          {(
            [
              { id: 'Explore', icon: Compass, label: 'Explore' },
              { id: 'Create', icon: ImagePlus, label: 'Create' },
              { id: 'Organize', icon: FolderHeart, label: 'Organize' },
              { id: 'Chat', icon: MessageCircle, label: 'Chat' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setNav(item.id)}
              className="w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2.5 text-left cursor-default"
              style={{
                background: nav === item.id ? (isDark ? 'rgba(59,130,246,0.18)' : '#EBF3FF') : 'transparent',
                color: nav === item.id ? '#3B82F6' : textMain,
                fontWeight: nav === item.id ? 600 : 400,
              }}
            >
              <item.icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div
          className="p-2.5 rounded-xl border space-y-1"
          style={{ background: bgCard, borderColor: borderCol }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-bold">Mega Plan</span>
            <span className="px-1.5 py-0.5 rounded bg-blue-500 text-white text-[9.5px] font-bold">MEGA</span>
          </div>
          <div className="text-[10.5px]" style={{ color: textMuted }}>
            $120/月 · 60h Fast
          </div>
          <div className="text-[10.5px] text-emerald-500 flex items-center gap-1 font-medium">
            <ShieldCheck className="w-3 h-3" /> Stealth 隐身已开启
          </div>
        </div>
      </aside>

      {/* Main Create Feed */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Full-width Imagine Prompt Bar */}
        <header className="px-4 py-2.5 border-b flex items-center gap-2 shrink-0" style={{ borderColor: borderCol }}>
          <form
            onSubmit={handleImagine}
            className="flex-1 flex items-center gap-2 px-3 py-1.5 rounded-xl border"
            style={{ background: bgCard, borderColor: borderCol }}
          >
            <Sparkles className="w-4 h-4 text-blue-500 shrink-0" />
            <input
              type="text"
              value={promptInput}
              onChange={(e) => setPromptInput(e.target.value)}
              placeholder="What will you imagine? 输入画面描述词…"
              className="flex-1 min-w-0 bg-transparent outline-none text-[13px] placeholder:opacity-55"
            />
            <button
              type="button"
              onClick={() => setAr((a) => (a === '16:9' ? '1:1' : a === '1:1' ? '9:16' : '16:9'))}
              className="px-2 py-0.5 rounded border text-[11px] font-mono"
              style={{ borderColor: borderCol, color: textMuted }}
            >
              --ar {ar}
            </button>
            <button
              type="submit"
              className="px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-[12px] font-semibold"
            >
              Imagine
            </button>
          </form>
        </header>

        <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-5 mac-scroll">
          {batches.map((b) => (
            <div key={b.id} className="space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-[12px]">
                <span className="font-medium truncate">{b.prompt}</span>
                <span className="text-[11px] font-mono shrink-0" style={{ color: textMuted }}>
                  {b.params}
                </span>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
                {b.palettes.map(([c1, c2, c3, label], idx) => (
                  <div
                    key={idx}
                    onClick={() => setActiveTag(`${b.id}-${idx}`)}
                    className="group relative aspect-[16/10] rounded-xl overflow-hidden border cursor-pointer"
                    style={{ borderColor: activeTag === `${b.id}-${idx}` ? '#3B82F6' : borderCol }}
                  >
                    <svg viewBox="0 0 240 150" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
                      <defs>
                        <linearGradient id={`mjb-${b.id}-${idx}`} x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor={c1} />
                          <stop offset="100%" stopColor={c2} />
                        </linearGradient>
                      </defs>
                      <rect width="240" height="150" fill={`url(#mjb-${b.id}-${idx})`} />
                      <circle cx={60 + idx * 38} cy={46} r="36" fill={c3} fillOpacity="0.65" />
                      <path
                        d={`M0,${112 - idx * 8} Q90,62 165,98 T240,78 L240,150 L0,150 Z`}
                        fill="#FFFFFF"
                        fillOpacity="0.24"
                      />
                    </svg>
                    <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/75 to-transparent flex items-center justify-between text-white text-[10.5px]">
                      <span className="font-semibold">{label}</span>
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity px-1.5 py-0.5 rounded bg-white/20">
                        Upscale
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
