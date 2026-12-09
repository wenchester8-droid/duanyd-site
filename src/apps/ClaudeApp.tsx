import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  Briefcase,
  ChevronDown,
  Code2,
  Copy,
  FolderKanban,
  Lightbulb,
  MessageSquare,
  PanelLeft,
  Plus,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { BrandGlyph } from '../components/AppIcons';
import { runAIRequest } from '../lib/aiClient';
import type { AppearanceMode } from '../types/os';

interface Msg {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  hasArtifact?: boolean;
}

const MODELS = ['Claude Opus 4.6', 'Claude Sonnet 4.6', 'Claude Haiku 4.5'];

const ARTIFACT_CODE = `// duanyd.com — macOS 27 Liquid Glass Dock
export function computeScale(dist: number) {
  const max = 130;
  if (dist >= max) return 1;
  const f = Math.cos((dist / max) * (Math.PI / 2));
  return 1 + 0.36 * f * f;
}`;

export const ClaudeApp: React.FC<{ appearance: AppearanceMode }> = ({ appearance }) => {
  const isDark = appearance === 'dark';
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [artifactOpen, setArtifactOpen] = useState(true);
  const [artifactTab, setArtifactTab] = useState<'preview' | 'code'>('preview');
  const [extendedThinking, setExtendedThinking] = useState(true);
  const [researchMode, setResearchMode] = useState(false);
  const [model, setModel] = useState(MODELS[0]);
  const [modelOpen, setModelOpen] = useState(false);
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      id: 'c1',
      role: 'user',
      content: '按 Anthropic 的温和排版帮我写一套英语作文鼓励式评语，并生成右侧可预览卡片。',
    },
    {
      id: 'c2',
      role: 'assistant',
      content:
        '已按你的教学尺度整理好作文点评模板：先肯定孩子写得亮眼的细节，再给一条立刻就能改好的具体建议，保留 17–18 分高分段的留白感。\n\n右侧已为你生成 Artifacts 实时预览与结构代码，可以直接切过去查看。',
      hasArtifact: true,
    },
  ]);

  const cancelRef = useRef<(() => void) | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => () => cancelRef.current?.(), []);
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages.length, streaming]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const prompt = input.trim();
    if (!prompt || streaming) return;
    setInput('');
    const aid = `ca-${Date.now()}`;
    setMessages((prev) => [
      ...prev,
      { id: `cu-${Date.now()}`, role: 'user', content: prompt },
      { id: aid, role: 'assistant', content: '' },
    ]);
    setStreaming(true);
    cancelRef.current = runAIRequest(
      { appId: 'claude', model, prompt },
      {
        onToken: (partial) => {
          setMessages((prev) => prev.map((m) => (m.id === aid ? { ...m, content: partial } : m)));
        },
        onDone: (finalText) => {
          setMessages((prev) =>
            prev.map((m) => (m.id === aid ? { ...m, content: finalText, hasArtifact: true } : m)),
          );
          setStreaming(false);
        },
      },
    );
  };

  const bgMain = isDark ? '#262624' : '#FAF9F5';
  const bgSide = isDark ? '#1F1E1C' : '#F3F1EA';
  const bgCard = isDark ? '#30302E' : '#FFFFFF';
  const borderCol = isDark ? 'rgba(255,255,255,0.09)' : '#E5E0D5';
  const textMain = isDark ? '#ECEAE4' : '#1F1E1B';
  const textMuted = isDark ? '#9E9B92' : '#716D65';

  return (
    <div className="flex flex-1 min-h-0 text-[13.5px]" style={{ background: bgMain, color: textMain }}>
      {/* Left Sidebar */}
      {sidebarOpen && (
        <aside
          className="w-[216px] shrink-0 flex flex-col pt-10 pb-2.5 px-2.5 border-r select-none"
          style={{ background: bgSide, borderColor: borderCol }}
        >
          <div className="flex items-center justify-between px-1 mb-2">
            <div className="flex items-center gap-2 font-semibold text-[14px]">
              <BrandGlyph appId="claude" size={16} />
              <span style={{ fontFamily: 'Georgia, serif' }}>Claude</span>
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="p-1 rounded-md hover:bg-black/5 dark:hover:bg-white/10"
            >
              <PanelLeft className="w-4 h-4" style={{ color: textMuted }} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMessages([])}
            className="mt-1 mb-2.5 px-2.5 py-1.5 rounded-lg flex items-center gap-2 font-medium text-[12.5px] hover:bg-black/5 dark:hover:bg-white/10 cursor-default"
          >
            <span className="w-5 h-5 rounded-full bg-[#D97757] text-white flex items-center justify-center">
              <Plus className="w-3.5 h-3.5" />
            </span>
            <span>新对话</span>
          </button>

          <div className="space-y-0.5 text-[12.5px]">
            {[
              { icon: MessageSquare, label: '对话', active: true },
              { icon: FolderKanban, label: '项目' },
              { icon: Code2, label: 'Artifacts' },
              { icon: Briefcase, label: 'Cowork' },
            ].map((item) => (
              <div
                key={item.label}
                onClick={() => {
                  if (item.label === 'Artifacts') setArtifactOpen((v) => !v);
                }}
                className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg cursor-default"
                style={{
                  background: item.active ? (isDark ? 'rgba(255,255,255,0.08)' : '#E8E4DA') : 'transparent',
                  fontWeight: item.active ? 600 : 400,
                }}
              >
                <item.icon className="w-3.5 h-3.5 opacity-75" />
                <span>{item.label}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex-1 min-h-0 overflow-y-auto mac-scroll px-1">
            <div className="px-2 py-1 text-[11px] font-medium" style={{ color: textMuted }}>
              近期对话
            </div>
            {['英语作文评语卡片', 'macOS 27 交互细节', '课堂听力脚本润色'].map((title) => (
              <div
                key={title}
                className="px-2 py-1.5 rounded-lg text-[12px] truncate hover:bg-black/5 dark:hover:bg-white/10 cursor-default"
              >
                {title}
              </div>
            ))}
          </div>

          <div className="pt-2 border-t flex items-center justify-between px-2" style={{ borderColor: borderCol }}>
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-6 h-6 rounded-full bg-[#D97757] text-white text-[11px] font-bold flex items-center justify-center">
                D
              </span>
              <div className="leading-tight min-w-0">
                <div className="text-[12px] font-semibold truncate">Dean</div>
                <div className="text-[10px]" style={{ color: textMuted }}>
                  Ultra · $200/月
                </div>
              </div>
            </div>
            <span className="px-1.5 py-0.5 rounded bg-[#D97757]/18 text-[#D97757] text-[10px] font-bold">
              ULTRA
            </span>
          </div>
        </aside>
      )}

      {/* Center Conversation Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header
          className="h-11 px-4 flex items-center justify-between border-b shrink-0"
          style={{ borderColor: borderCol }}
        >
          <div className={`flex items-center gap-2 min-w-0 ${!sidebarOpen ? 'pl-16' : ''}`}>
            {!sidebarOpen && (
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="p-1.5 rounded-md hover:bg-black/5 dark:hover:bg-white/10"
              >
                <PanelLeft className="w-4 h-4" style={{ color: textMuted }} />
              </button>
            )}
            <span className="font-medium truncate" style={{ fontFamily: 'Georgia, serif' }}>
              英语作文分层点评模板
            </span>
          </div>
          <button
            type="button"
            onClick={() => setArtifactOpen((v) => !v)}
            className="px-2.5 py-1 rounded-lg border text-[11.5px] font-medium flex items-center gap-1.5 cursor-default"
            style={{ borderColor: borderCol, background: bgCard }}
          >
            <Code2 className="w-3.5 h-3.5 text-[#D97757]" />
            <span>{artifactOpen ? '收起 Artifact' : '打开 Artifact'}</span>
          </button>
        </header>

        <div ref={scrollRef} className="flex-1 min-h-0 overflow-y-auto px-5 py-4 mac-scroll">
          <div className="max-w-[580px] mx-auto space-y-5">
            {messages.length === 0 && (
              <div className="pt-14 text-center">
                <BrandGlyph appId="claude" size={34} className="mx-auto mb-3" />
                <div className="text-[22px]" style={{ fontFamily: 'Georgia, serif' }}>
                  下午好，段老师
                </div>
                <div className="text-[12px] mt-1" style={{ color: textMuted }}>
                  Claude Ultra · 10× 尊享额度已就绪
                </div>
              </div>
            )}
            {messages.map((m) =>
              m.role === 'user' ? (
                <div key={m.id} className="flex justify-end">
                  <div
                    className="max-w-[82%] px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed"
                    style={{ background: isDark ? '#343330' : '#EFECE4' }}
                  >
                    {m.content}
                  </div>
                </div>
              ) : (
                <div key={m.id} className="space-y-2.5">
                  <div className="flex items-start gap-3">
                    <BrandGlyph appId="claude" size={18} className="mt-1 shrink-0" />
                    <div className="flex-1 text-[13.5px] leading-[1.7] whitespace-pre-wrap">
                      {m.content || <span className="opacity-50">正在思考…</span>}
                    </div>
                  </div>
                  {m.hasArtifact && (
                    <button
                      type="button"
                      onClick={() => setArtifactOpen(true)}
                      className="ml-7 px-3.5 py-2 rounded-xl border flex items-center gap-3 text-left hover:border-[#D97757] transition-colors cursor-default"
                      style={{ background: bgCard, borderColor: borderCol }}
                    >
                      <span className="w-8 h-8 rounded-lg bg-[#D97757]/15 text-[#D97757] flex items-center justify-center">
                        <Sparkles className="w-4 h-4" />
                      </span>
                      <div>
                        <div className="text-[12.5px] font-semibold">作文分层评价卡片 &amp; 交互组件</div>
                        <div className="text-[11px]" style={{ color: textMuted }}>
                          点击查看实时 Artifact
                        </div>
                      </div>
                    </button>
                  )}
                </div>
              ),
            )}
          </div>
        </div>

        {/* Claude Composer */}
        <div className="px-5 pb-4 pt-1 shrink-0">
          <form
            onSubmit={handleSend}
            className="max-w-[580px] mx-auto rounded-2xl border p-3 shadow-sm"
            style={{ background: bgCard, borderColor: borderCol }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="如何为您效劳？"
              className="w-full bg-transparent outline-none text-[13.5px] pb-2.5 placeholder:opacity-55"
            />
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  className="w-7 h-7 rounded-lg border flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10"
                  style={{ borderColor: borderCol }}
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setExtendedThinking((v) => !v)}
                  className="px-2 py-1 rounded-lg border text-[11px] font-medium flex items-center gap-1 cursor-default"
                  style={{
                    borderColor: extendedThinking ? '#D97757' : borderCol,
                    color: extendedThinking ? '#D97757' : textMuted,
                    background: extendedThinking ? 'rgba(217,119,87,0.10)' : 'transparent',
                  }}
                >
                  <Lightbulb className="w-3 h-3" />
                  <span>扩展思考</span>
                </button>
                <button
                  type="button"
                  onClick={() => setResearchMode((v) => !v)}
                  className="px-2 py-1 rounded-lg border text-[11px] font-medium flex items-center gap-1 cursor-default"
                  style={{
                    borderColor: researchMode ? '#D97757' : borderCol,
                    color: researchMode ? '#D97757' : textMuted,
                  }}
                >
                  <Search className="w-3 h-3" />
                  <span>研究</span>
                </button>
              </div>

              <div className="flex items-center gap-2 relative" data-no-drag="true">
                <button
                  type="button"
                  onClick={() => setModelOpen((v) => !v)}
                  className="px-2 py-1 rounded-lg text-[11.5px] font-medium flex items-center gap-1 hover:bg-black/5 dark:hover:bg-white/10 cursor-default"
                  style={{ color: textMuted }}
                >
                  <span>{model}</span>
                  <ChevronDown className="w-3 h-3" />
                </button>
                {modelOpen && (
                  <div
                    className="absolute right-10 bottom-9 w-48 p-1 rounded-xl border shadow-xl z-30"
                    style={{ background: bgCard, borderColor: borderCol }}
                  >
                    {MODELS.map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => {
                          setModel(m);
                          setModelOpen(false);
                        }}
                        className="w-full px-2.5 py-1.5 rounded-lg text-left text-[12px] hover:bg-black/5 dark:hover:bg-white/10"
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={streaming}
                  className="w-7 h-7 rounded-lg bg-[#D97757] text-white flex items-center justify-center hover:brightness-105"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Side-by-side Artifacts Panel */}
      {artifactOpen && (
        <aside
          className="hidden md:flex w-[340px] shrink-0 border-l flex-col"
          style={{ background: bgCard, borderColor: borderCol }}
        >
          <div className="h-11 px-3 flex items-center justify-between border-b shrink-0" style={{ borderColor: borderCol }}>
            <div className="flex items-center gap-1 p-0.5 rounded-lg" style={{ background: bgSide }}>
              {(
                [
                  { id: 'preview', label: '预览' },
                  { id: 'code', label: '代码' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setArtifactTab(t.id)}
                  className="px-2.5 py-1 rounded-md text-[11.5px] font-medium cursor-default"
                  style={{
                    background: artifactTab === t.id ? bgCard : 'transparent',
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setArtifactOpen(false)}
              className="p-1 rounded hover:bg-black/5 dark:hover:bg-white/10"
            >
              <X className="w-4 h-4" style={{ color: textMuted }} />
            </button>
          </div>

          <div className="flex-1 min-h-0 overflow-y-auto p-4 mac-scroll">
            {artifactTab === 'preview' ? (
              <div className="space-y-3">
                <div
                  className="p-4 rounded-xl border"
                  style={{ background: bgMain, borderColor: borderCol }}
                >
                  <div className="text-[11px] font-bold text-[#D97757] uppercase tracking-wider">
                    学生作文反馈卡片 · 示例
                  </div>
                  <div className="mt-1.5 text-[15px] font-semibold" style={{ fontFamily: 'Georgia, serif' }}>
                    Unit 1 · My New Friend
                  </div>
                  <div className="mt-2 text-[12px] leading-relaxed" style={{ color: textMuted }}>
                    开头用提问引入很自然，人物外貌描写词也很准确；注意第三人称单数处把 &quot;He like&quot; 改为 &quot;He likes&quot; 就很稳了。
                  </div>
                  <div className="mt-3 flex items-center justify-between pt-2.5 border-t text-[11.5px]" style={{ borderColor: borderCol }}>
                    <span>本次语言质量</span>
                    <span className="font-bold text-[#D97757]">17 / 20</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-xl p-3 bg-[#1A1A18] text-[#EDE9DF] font-mono text-[11.5px] leading-relaxed relative">
                <Copy className="w-3.5 h-3.5 absolute top-3 right-3 opacity-60" />
                <pre className="whitespace-pre-wrap">{ARTIFACT_CODE}</pre>
              </div>
            )}
          </div>
        </aside>
      )}
    </div>
  );
};
