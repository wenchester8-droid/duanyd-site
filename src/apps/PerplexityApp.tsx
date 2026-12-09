import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Compass,
  FolderKanban,
  Globe,
  Home,
  Laptop,
  Layers,
  Plus,
  Sparkles,
} from 'lucide-react';
import { BrandGlyph } from '../components/AppIcons';
import { runAIRequest } from '../lib/aiClient';
import type { AppearanceMode } from '../types/os';

interface ThreadQA {
  id: string;
  question: string;
  answer: string;
  sources: { idx: number; site: string; title: string }[];
  followUps: string[];
}

const INITIAL_QA: ThreadQA = {
  id: 'p1',
  question: '如何把个人域名网站打造成 1:1 真实 macOS 27 桌面体验，并保持首屏打开速度？',
  sources: [
    { idx: 1, site: 'apple.com', title: 'macOS 27 Liquid Glass 视觉与菜单栏规范' },
    { idx: 2, site: 'web.dev', title: '零外部重包首屏秒开优化实测' },
    { idx: 3, site: 'cloudflare.com', title: '全球边缘静态分发与 HTTPS 加速' },
  ],
  answer:
    '要同时做到「视觉像原生系统」和「网页打开秒开」，关键有三条：第一，顶部菜单栏与悬浮程序坞使用原生半透明磨砂层配合自适应视口宽高，避免固定死像素分辨率 [1]；第二，图标与壁纸全部采用高清矢量方案，不加载几兆的庞大素材包，保证全球访客一秒内首屏就绪 [2]；第三，将各 AI 窗口做成按需挂载的独立前端客户端，再通过统一适配器按需接通真实模型接口 [3]。',
  followUps: [
    'macOS 27 液态玻璃滑块在浏览器中如何顺滑实现？',
    '哪些 AI 客户端最适合优先接入实时对话？',
  ],
};

export const PerplexityApp: React.FC<{ appearance: AppearanceMode }> = ({ appearance }) => {
  const isDark = appearance === 'dark';
  const [mode, setMode] = useState<'Search' | 'Research' | 'Labs'>('Research');
  const [qaList, setQaList] = useState<ThreadQA[]>([INITIAL_QA]);
  const [activeSource, setActiveSource] = useState<number>(1);
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const cancelRef = useRef<(() => void) | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => () => cancelRef.current?.(), []);
  useEffect(() => {
    if (scrollRef.current && (qaList.length > 1 || streaming)) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [qaList.length, streaming]);

  const askQuestion = (qText: string) => {
    const prompt = qText.trim();
    if (!prompt || streaming) return;
    setInput('');
    const newId = `pq-${Date.now()}`;
    setQaList((prev) => [
      ...prev,
      {
        id: newId,
        question: prompt,
        answer: '',
        sources: [
          { idx: 1, site: 'arxiv.org', title: '多模型智囊团交叉核验摘要' },
          { idx: 2, site: 'github.com', title: '现代前端高性能桌面交互仓库' },
          { idx: 3, site: 'duanyd.com', title: '站点实时集成说明' },
        ],
        followUps: ['展开查看具体细节对比'],
      },
    ]);
    setStreaming(true);
    cancelRef.current = runAIRequest(
      { appId: 'perplexity', model: 'Model Council (Max)', prompt, mode },
      {
        onToken: (partial) => {
          setQaList((prev) => prev.map((x) => (x.id === newId ? { ...x, answer: partial } : x)));
        },
        onDone: (finalText) => {
          setQaList((prev) => prev.map((x) => (x.id === newId ? { ...x, answer: finalText } : x)));
          setStreaming(false);
        },
      },
    );
  };

  const bgMain = isDark ? '#191A1A' : '#FCFAF6';
  const bgSide = isDark ? '#202222' : '#F3F3EE';
  const bgCard = isDark ? '#242626' : '#FFFFFF';
  const borderCol = isDark ? 'rgba(255,255,255,0.1)' : '#E5E3DC';
  const textMain = isDark ? '#ECECE9' : '#13343B';
  const textMuted = isDark ? '#9BA0A0' : '#647477';

  return (
    <div className="flex flex-1 min-h-0 text-[13.5px]" style={{ background: bgMain, color: textMain }}>
      {/* Left Sidebar */}
      <aside
        className="w-[208px] shrink-0 pt-10 pb-3 px-2.5 border-r flex flex-col select-none"
        style={{ background: bgSide, borderColor: borderCol }}
      >
        <div className="flex items-center gap-2 px-2 mb-3">
          <BrandGlyph appId="perplexity" size={17} />
          <span className="font-semibold text-[14.5px] tracking-tight">perplexity</span>
        </div>

        <button
          type="button"
          onClick={() => setQaList([INITIAL_QA])}
          className="mb-3 px-3 py-1.5 rounded-full border text-[12px] font-medium flex items-center justify-between hover:border-[#22B8CD] cursor-default"
          style={{ background: bgCard, borderColor: borderCol }}
        >
          <span className="flex items-center gap-1.5">
            <Plus className="w-3.5 h-3.5 text-[#20808D]" />
            <span>新主题</span>
          </span>
          <span className="text-[10px] opacity-55">⌘I</span>
        </button>

        <nav className="space-y-0.5 text-[12.5px] flex-1">
          {[
            { icon: Home, label: '首页', active: true },
            { icon: Compass, label: '发现' },
            { icon: FolderKanban, label: '空间' },
            { icon: Layers, label: '资料库' },
            { icon: Laptop, label: 'Computer 任务' },
          ].map((item) => (
            <div
              key={item.label}
              className="px-2.5 py-1.5 rounded-lg flex items-center gap-2.5 cursor-default"
              style={{
                background: item.active ? (isDark ? 'rgba(34,184,205,0.14)' : 'rgba(32,128,141,0.10)') : 'transparent',
                color: item.active ? '#20808D' : textMain,
                fontWeight: item.active ? 600 : 400,
              }}
            >
              <item.icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </div>
          ))}
        </nav>

        <div className="pt-2.5 border-t px-2 flex items-center justify-between" style={{ borderColor: borderCol }}>
          <div>
            <div className="text-[12px] font-bold">Perplexity Max</div>
            <div className="text-[10.5px]" style={{ color: textMuted }}>
              $200/月 · 10k 算力点
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#20808D] text-white">MAX</span>
        </div>
      </aside>

      {/* Main Research Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-11 px-5 flex items-center justify-between border-b shrink-0" style={{ borderColor: borderCol }}>
          <div className="flex items-center gap-2 text-[12px]" style={{ color: textMuted }}>
            <Sparkles className="w-3.5 h-3.5 text-[#22B8CD]" />
            <span className="font-semibold" style={{ color: textMain }}>
              Model Council (Max)
            </span>
            <span>· 多模型交叉验证开启</span>
          </div>
          <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-[#22B8CD]/15 text-[#20808D]">
            Max 最高会员
          </span>
        </header>

        <div ref={scrollRef} className="flex-1 min-h-0 overflow-y-auto px-6 py-4 mac-scroll">
          <div className="max-w-[660px] mx-auto space-y-8">
            {qaList.map((qa) => (
              <div key={qa.id} className="space-y-4">
                <h2 className="text-[20px] font-semibold leading-snug" style={{ fontFamily: 'Georgia, serif' }}>
                  {qa.question}
                </h2>

                {/* Sources Strip */}
                <div>
                  <div className="text-[11.5px] font-semibold mb-2 flex items-center gap-1.5" style={{ color: textMuted }}>
                    <Globe className="w-3.5 h-3.5 text-[#20808D]" />
                    <span>信息来源 ({qa.sources.length})</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {qa.sources.map((s) => (
                      <button
                        key={s.idx}
                        type="button"
                        onClick={() => setActiveSource(s.idx)}
                        className="p-2.5 rounded-xl border text-left transition-colors cursor-default"
                        style={{
                          background: bgCard,
                          borderColor: activeSource === s.idx ? '#22B8CD' : borderCol,
                        }}
                      >
                        <div className="text-[10.5px] font-semibold text-[#20808D] flex items-center justify-between">
                          <span>{s.site}</span>
                          <span>[{s.idx}]</span>
                        </div>
                        <div className="mt-1 text-[11.5px] font-medium line-clamp-2 leading-snug">{s.title}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Answer */}
                <div>
                  <div className="text-[11.5px] font-semibold mb-1.5 flex items-center gap-1.5" style={{ color: textMuted }}>
                    <BrandGlyph appId="perplexity" size={13} />
                    <span>回答</span>
                  </div>
                  <div className="text-[13.5px] leading-[1.72] whitespace-pre-wrap">
                    {qa.answer || <span className="opacity-50">正在汇总多模型智囊团回答…</span>}
                  </div>
                </div>

                {/* Follow-ups */}
                <div className="space-y-1.5 pt-1">
                  <div className="text-[11px] font-semibold" style={{ color: textMuted }}>
                    相关追问
                  </div>
                  {qa.followUps.map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => askQuestion(f)}
                      className="w-full px-3 py-2 rounded-xl border text-left text-[12.5px] flex items-center justify-between hover:border-[#22B8CD] transition-colors cursor-default"
                      style={{ background: bgCard, borderColor: borderCol }}
                    >
                      <span>{f}</span>
                      <Plus className="w-3.5 h-3.5 text-[#20808D]" />
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Follow-up Box */}
        <div className="px-6 pb-4 pt-1 shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              askQuestion(input);
            }}
            className="max-w-[660px] mx-auto rounded-2xl border p-2.5 flex items-center gap-2 shadow-sm"
            style={{ background: bgCard, borderColor: borderCol }}
          >
            <div className="flex items-center gap-0.5 p-0.5 rounded-lg" style={{ background: bgSide }}>
              {(['Search', 'Research', 'Labs'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className="px-2 py-1 rounded-md text-[11px] font-semibold cursor-default"
                  style={{
                    background: mode === m ? '#20808D' : 'transparent',
                    color: mode === m ? '#FFFFFF' : textMuted,
                  }}
                >
                  {m}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="继续追问或开启新查证…"
              className="flex-1 min-w-0 bg-transparent outline-none text-[13px] px-1 placeholder:opacity-55"
            />
            <button
              type="submit"
              disabled={streaming}
              className="w-8 h-8 rounded-full bg-[#20808D] text-white flex items-center justify-center shrink-0"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
