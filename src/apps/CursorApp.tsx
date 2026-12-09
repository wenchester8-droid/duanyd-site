import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  Check,
  ChevronRight,
  FileCode2,
  Files,
  GitBranch,
  Search,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';
import { BrandGlyph } from '../components/AppIcons';
import { runAIRequest } from '../lib/aiClient';
import type { AppearanceMode } from '../types/os';

interface CodeFile {
  path: string;
  name: string;
  lines: { text: string; diff?: 'add' | 'del' }[];
}

const FILES: CodeFile[] = [
  {
    path: 'src/components/Dock.tsx',
    name: 'Dock.tsx',
    lines: [
      { text: "import React, { useState } from 'react';" },
      { text: "import { AI_APPS } from '../data/apps';" },
      { text: '' },
      { text: 'export function getIconScale(dist: number) {' },
      { text: '  if (dist >= 130) return 1;', diff: 'del' },
      { text: '  if (dist >= 130) return 1.0;' },
      { text: '  const factor = Math.cos((dist / 130) * (Math.PI / 2));', diff: 'add' },
      { text: '  return 1 + 0.36 * factor * factor;', diff: 'add' },
      { text: '}' },
    ],
  },
  {
    path: 'src/lib/aiClient.ts',
    name: 'aiClient.ts',
    lines: [
      { text: "import type { AIAppId } from '../types/os';" },
      { text: '' },
      { text: 'export function registerLiveProvider(provider: LiveAIProvider | null) {' },
      { text: '  activeLiveProvider = provider;', diff: 'add' },
      { text: '  // 所有 8 个仿真客户端自动切换至真实调用' },
      { text: '}' },
    ],
  },
];

export const CursorApp: React.FC<{ appearance: AppearanceMode }> = () => {
  const [activeFile, setActiveFile] = useState(FILES[0].path);
  const [diffStatus, setDiffStatus] = useState<'pending' | 'accepted' | 'rejected'>('pending');
  const [agentTab, setAgentTab] = useState<'Agent' | 'Ask' | 'Plan'>('Agent');
  const [agentModel, setAgentModel] = useState('Claude Opus 4.6');
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [logs, setLogs] = useState<{ q: string; a: string }[]>([
    {
      q: '把 macOS 27 液态玻璃 Dock 的鼠标波形放大曲线优化到 60fps，并预留好模型接口。',
      a: '已完成 Dock.tsx 与 aiClient.ts 的改写，保持零外部重型依赖，可直接在中间编辑器审阅绿红 Diff。',
    },
  ]);

  const cancelRef = useRef<(() => void) | null>(null);
  useEffect(() => () => cancelRef.current?.(), []);

  const currentFile = FILES.find((f) => f.path === activeFile) || FILES[0];

  const handleAgentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const prompt = input.trim();
    if (!prompt || streaming) return;
    setInput('');
    const idx = logs.length;
    setLogs((prev) => [...prev, { q: prompt, a: '' }]);
    setStreaming(true);
    cancelRef.current = runAIRequest(
      { appId: 'cursor', model: agentModel, prompt, mode: agentTab },
      {
        onToken: (partial) => {
          setLogs((prev) => prev.map((item, i) => (i === idx ? { ...item, a: partial } : item)));
        },
        onDone: (finalText) => {
          setLogs((prev) => prev.map((item, i) => (i === idx ? { ...item, a: finalText } : item)));
          setStreaming(false);
        },
      },
    );
  };

  return (
    <div className="flex flex-1 min-h-0 flex-col bg-[#181818] text-[#CCCCCC] text-[12.5px]">
      {/* Authentic Cursor macOS Top Titlebar */}
      <div className="h-9 pl-20 pr-3 border-b border-[#2B2B2B] bg-[#181818] flex items-center justify-between shrink-0 select-none">
        <div className="flex items-center gap-2">
          <BrandGlyph appId="cursor" size={14} color="#FFFFFF" />
          <span className="text-[12px] font-semibold text-[#D4D4D4]">duanyd-site</span>
        </div>
        <div className="hidden sm:flex items-center gap-2 px-6 py-1 rounded-md bg-[#222225] border border-[#303036] text-[11px] text-[#8E8E95]">
          <Search className="w-3 h-3" />
          <span>duanyd-site — Composer &amp; Agent</span>
        </div>
        <div className="px-2 py-0.5 rounded bg-indigo-500/20 border border-indigo-400/40 text-indigo-300 text-[10px] font-bold">
          ULTRA · 50×
        </div>
      </div>

      <div className="flex flex-1 min-h-0">
      {/* Activity Bar */}
      <aside className="w-[46px] shrink-0 pt-3 pb-3 border-r border-[#2B2B2B] bg-[#181818] flex flex-col items-center justify-between select-none">
        <div className="flex flex-col items-center gap-3.5 text-[#858585]">
          <Files className="w-4 h-4 text-white" />
          <Search className="w-4 h-4 hover:text-white" />
          <GitBranch className="w-4 h-4 hover:text-white" />
          <Terminal className="w-4 h-4 hover:text-white" />
        </div>
        <div className="px-1 py-0.5 rounded bg-indigo-500/20 border border-indigo-400/40 text-indigo-300 text-[9px] font-bold">
          ULTRA
        </div>
      </aside>

      {/* File Explorer */}
      <aside className="hidden sm:flex w-[164px] shrink-0 pt-3 pb-3 border-r border-[#2B2B2B] bg-[#181818] flex-col select-none">
        <div className="px-3 pb-2 text-[10.5px] font-semibold uppercase tracking-wider text-[#858585]">
          DUANYD-SITE
        </div>
        <div className="px-2 space-y-0.5">
          {FILES.map((f) => (
            <button
              key={f.path}
              type="button"
              onClick={() => setActiveFile(f.path)}
              className={`w-full px-2 py-1.5 rounded flex items-center gap-1.5 text-left cursor-default ${
                activeFile === f.path ? 'bg-[#2A2D2E] text-white' : 'hover:bg-[#2A2D2E]/60 text-[#B4B4B4]'
              }`}
            >
              <ChevronRight className="w-3 h-3 opacity-60 shrink-0" />
              <FileCode2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span className="truncate text-[12px]">{f.name}</span>
            </button>
          ))}
        </div>
      </aside>

      {/* Central Code Editor */}
      <main className="flex-1 min-w-0 flex flex-col bg-[#1F1F1F]">
        <div className="h-9 border-b border-[#2B2B2B] bg-[#181818] flex items-center justify-between px-2 shrink-0">
          <div className="flex items-center">
            {FILES.map((f) => (
              <button
                key={f.path}
                type="button"
                onClick={() => setActiveFile(f.path)}
                className={`px-3 h-9 text-[12px] flex items-center gap-1.5 border-r border-[#2B2B2B] cursor-default ${
                  activeFile === f.path ? 'bg-[#1F1F1F] text-white border-t-2 border-t-indigo-400' : 'text-[#858585]'
                }`}
              >
                <FileCode2 className="w-3.5 h-3.5 text-sky-400" />
                <span>{f.name}</span>
              </button>
            ))}
          </div>
          {diffStatus === 'pending' ? (
            <div className="flex items-center gap-1.5 pr-1">
              <button
                type="button"
                onClick={() => setDiffStatus('accepted')}
                className="px-2 py-0.5 rounded bg-emerald-600/80 hover:bg-emerald-600 text-white text-[11px] font-semibold flex items-center gap-1"
              >
                <Check className="w-3 h-3" /> Accept
              </button>
              <button
                type="button"
                onClick={() => setDiffStatus('rejected')}
                className="px-2 py-0.5 rounded bg-rose-600/70 hover:bg-rose-600 text-white text-[11px] font-semibold flex items-center gap-1"
              >
                <X className="w-3 h-3" /> Reject
              </button>
            </div>
          ) : (
            <span className="text-[11px] px-2 text-emerald-400 font-medium">
              {diffStatus === 'accepted' ? '✓ 已应用改动' : '已撤销改动'}
            </span>
          )}
        </div>

        <div className="flex-1 min-h-0 overflow-auto p-3 font-mono text-[12px] leading-[1.65] mac-scroll">
          {currentFile.lines.map((line, i) => {
            let rowBg = 'transparent';
            if (diffStatus === 'pending') {
              if (line.diff === 'add') rowBg = 'rgba(34, 197, 94, 0.14)';
              if (line.diff === 'del') rowBg = 'rgba(244, 63, 94, 0.14)';
            }
            return (
              <div key={i} className="flex items-center px-2 rounded" style={{ background: rowBg }}>
                <span className="w-7 text-right pr-3 text-[#5A5A5A] select-none shrink-0">{i + 1}</span>
                <span className="w-3 text-center select-none shrink-0 text-[11px] opacity-80">
                  {diffStatus === 'pending' && line.diff === 'add' ? '+' : diffStatus === 'pending' && line.diff === 'del' ? '-' : ''}
                </span>
                <span className="whitespace-pre text-[#D4D4D4]">{line.text}</span>
              </div>
            );
          })}
        </div>
      </main>

      {/* Right Cursor Agent Panel */}
      <aside className="hidden md:flex w-[272px] shrink-0 border-l border-[#2B2B2B] bg-[#181818] flex-col">
        <div className="h-9 px-3 border-b border-[#2B2B2B] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-1">
            {(['Agent', 'Ask', 'Plan'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setAgentTab(t)}
                className={`px-2 py-0.5 rounded text-[11.5px] font-medium cursor-default ${
                  agentTab === t ? 'bg-[#2B2B2B] text-white' : 'text-[#858585]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <span className="text-[10.5px] font-semibold text-indigo-300 flex items-center gap-1">
            <BrandGlyph appId="cursor" size={12} />
            Ultra · 50×
          </span>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto p-3 space-y-3 mac-scroll">
          {logs.map((item, i) => (
            <div key={i} className="space-y-2">
              <div className="p-2.5 rounded-lg bg-[#232325] border border-[#303034] text-[12px] text-white">
                {item.q}
              </div>
              <div className="text-[12px] leading-relaxed text-[#B8B8BC] whitespace-pre-wrap">
                {item.a || <span className="opacity-50">Agent 正在修改文件…</span>}
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleAgentSubmit} className="p-2.5 border-t border-[#2B2B2B]">
          <div className="rounded-xl bg-[#202022] border border-[#333338] p-2.5">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="告诉 Cursor Agent 下一步改哪里…"
              className="w-full bg-transparent outline-none text-[12px] text-white placeholder:text-[#707075] pb-2"
            />
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() =>
                  setAgentModel((m) => (m === 'Claude Opus 4.6' ? 'GPT-5 Pro' : 'Claude Opus 4.6'))
                }
                className="text-[10.5px] text-[#9A9AA0] hover:text-white flex items-center gap-1"
              >
                <Sparkles className="w-3 h-3 text-indigo-400" />
                <span>{agentModel}</span>
              </button>
              <button
                type="submit"
                disabled={streaming}
                className="w-6 h-6 rounded-md bg-indigo-500 text-white flex items-center justify-center"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </form>
      </aside>
      </div>
    </div>
  );
};
