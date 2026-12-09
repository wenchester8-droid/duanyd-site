import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  AudioLines,
  Compass,
  EyeOff,
  Image as ImageIcon,
  Lightbulb,
  MessageSquarePlus,
  PanelLeft,
  Sparkles,
} from 'lucide-react';
import { BrandGlyph } from '../components/AppIcons';
import { runAIRequest } from '../lib/aiClient';
import type { AppearanceMode } from '../types/os';

interface Msg {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  tierUsed?: string;
}

type GrokSpeedTier = 'Fast' | 'Expert' | 'Heavy';

export const GrokApp: React.FC<{ appearance: AppearanceMode }> = ({ appearance }) => {
  const isDark = appearance === 'dark';
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [speedTier, setSpeedTier] = useState<GrokSpeedTier>('Heavy');
  const [deepSearch, setDeepSearch] = useState(true);
  const [privateChat, setPrivateChat] = useState(false);
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      id: 'gk1',
      role: 'user',
      content: '开启 Grok 4 Heavy 多路思考，整理今天全球最值得关注的 3 个教育 AI 动态。',
    },
    {
      id: 'gk2',
      role: 'assistant',
      tierUsed: 'Grok 4 Heavy · 4 路并行已汇总',
      content:
        '已完成 4 路并行校验与全网脉冲汇总：\n\n1. 实时语音口语陪伴延迟进一步压低至 300ms 内，课堂跟读体验已接近真人对话。\n2. 多款作业诊断工具开始引入跨学期知识点热力追踪，减少机械刷题。\n3. 个人创作者桌面工作台流行把多个旗舰模型放进同一入口集中调度。',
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
    const aid = `gka-${Date.now()}`;
    const modelLabel = `Grok 4 ${speedTier}`;
    setMessages((prev) => [
      ...prev,
      { id: `gku-${Date.now()}`, role: 'user', content: prompt },
      { id: aid, role: 'assistant', content: '', tierUsed: `${modelLabel} · Ultra 50×` },
    ]);
    setStreaming(true);
    cancelRef.current = runAIRequest(
      { appId: 'grok', model: modelLabel, prompt },
      {
        onToken: (partial) => {
          setMessages((prev) => prev.map((m) => (m.id === aid ? { ...m, content: partial } : m)));
        },
        onDone: (finalText) => {
          setMessages((prev) => prev.map((m) => (m.id === aid ? { ...m, content: finalText } : m)));
          setStreaming(false);
        },
      },
    );
  };

  const bgMain = isDark ? '#09090B' : '#FFFFFF';
  const bgSide = isDark ? '#0F0F12' : '#F8FAFC';
  const bgBox = isDark ? '#16161A' : '#F4F4F5';
  const borderCol = isDark ? '#27272A' : '#E4E4E7';
  const textMain = isDark ? '#FAFAFA' : '#09090B';
  const textMuted = isDark ? '#A1A1AA' : '#71717A';

  return (
    <div className="flex flex-1 min-h-0 text-[13.5px]" style={{ background: bgMain, color: textMain }}>
      {sidebarOpen && (
        <aside
          className="w-[210px] shrink-0 pt-10 pb-3 px-2.5 border-r flex flex-col select-none"
          style={{ background: bgSide, borderColor: borderCol }}
        >
          <div className="flex items-center justify-between px-1.5 mb-3">
            <span className="flex items-center gap-2 font-bold text-[14px]">
              <BrandGlyph appId="grok" size={16} />
              <span>Grok</span>
            </span>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="p-1 rounded hover:bg-black/5 dark:hover:bg-white/10"
            >
              <PanelLeft className="w-4 h-4" style={{ color: textMuted }} />
            </button>
          </div>

          <div className="space-y-0.5 text-[12.5px]">
            {[
              { icon: MessageSquarePlus, label: '新对话', action: () => setMessages([]) },
              { icon: Compass, label: 'DeepSearch' },
              { icon: AudioLines, label: '语音模式' },
              { icon: ImageIcon, label: 'Imagine' },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.action}
                className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 text-left cursor-default"
              >
                <item.icon className="w-3.5 h-3.5 opacity-80" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          <div className="mt-4 flex-1 min-h-0 overflow-y-auto mac-scroll px-1">
            <div className="px-2 py-1 text-[11px]" style={{ color: textMuted }}>
              历史会话
            </div>
            {['全球教育 AI 实时脉冲', 'Grok Heavy 多路验证', '英语教学短视频灵感'].map((t) => (
              <div
                key={t}
                className="px-2 py-1.5 rounded-lg text-[12px] truncate hover:bg-black/5 dark:hover:bg-white/10 cursor-default"
              >
                {t}
              </div>
            ))}
          </div>

          <div className="pt-2.5 border-t px-2 flex items-center justify-between" style={{ borderColor: borderCol }}>
            <div>
              <div className="text-[12px] font-bold">Grok Ultra</div>
              <div className="text-[10.5px]" style={{ color: textMuted }}>
                $200/月 · 50× 倍率
              </div>
            </div>
            <span
              className="px-2 py-0.5 rounded-full text-[10px] font-bold"
              style={{
                background: isDark ? '#FAFAFA' : '#09090B',
                color: isDark ? '#09090B' : '#FAFAFA',
              }}
            >
              ULTRA
            </span>
          </div>
        </aside>
      )}

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-11 px-4 flex items-center justify-between border-b shrink-0" style={{ borderColor: borderCol }}>
          <div className={`flex items-center gap-2 ${!sidebarOpen ? 'pl-16' : ''}`}>
            {!sidebarOpen && (
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="p-1.5 rounded hover:bg-black/5 dark:hover:bg-white/10"
              >
                <PanelLeft className="w-4 h-4" style={{ color: textMuted }} />
              </button>
            )}
            <span className="font-semibold text-[13.5px]">Grok 4 {speedTier}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPrivateChat((v) => !v)}
              className="px-2.5 py-1 rounded-full border text-[11px] flex items-center gap-1 cursor-default"
              style={{
                borderColor: privateChat ? '#F59E0B' : borderCol,
                color: privateChat ? '#F59E0B' : textMuted,
              }}
            >
              <EyeOff className="w-3 h-3" />
              <span>私密</span>
            </button>
          </div>
        </header>

        <div ref={scrollRef} className="flex-1 min-h-0 overflow-y-auto px-6 py-4 mac-scroll">
          <div className="max-w-[660px] mx-auto space-y-5">
            {messages.length === 0 && (
              <div className="pt-16 text-center">
                <BrandGlyph appId="grok" size={34} className="mx-auto mb-3" />
                <div className="text-[20px] font-semibold">Grok 4 {speedTier}</div>
                <div className="text-[12px] mt-1" style={{ color: textMuted }}>
                  Ultra 50× 优先计算池就绪
                </div>
              </div>
            )}

            {messages.map((m) =>
              m.role === 'user' ? (
                <div key={m.id} className="flex justify-end">
                  <div
                    className="max-w-[80%] px-4 py-2.5 rounded-2xl border text-[13.5px]"
                    style={{ background: bgBox, borderColor: borderCol }}
                  >
                    {m.content}
                  </div>
                </div>
              ) : (
                <div key={m.id} className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full border flex items-center justify-center shrink-0" style={{ borderColor: borderCol }}>
                    <BrandGlyph appId="grok" size={15} />
                  </div>
                  <div className="flex-1 min-w-0">
                    {m.tierUsed && (
                      <div className="mb-1.5 inline-flex items-center gap-1.5 text-[11px] font-semibold" style={{ color: textMuted }}>
                        <Sparkles className="w-3 h-3" />
                        <span>{m.tierUsed}</span>
                      </div>
                    )}
                    <div className="text-[13.5px] leading-[1.68] whitespace-pre-wrap">
                      {m.content || <span className="opacity-50">Grok 正在并行推演…</span>}
                    </div>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>

        {/* Grok Composer with inline Fast / Expert / Heavy switch */}
        <div className="px-6 pb-4 pt-1 shrink-0">
          <form
            onSubmit={handleSend}
            className="max-w-[660px] mx-auto rounded-2xl border p-3"
            style={{ background: bgBox, borderColor: borderCol }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="你想知道什么？"
              className="w-full bg-transparent outline-none text-[13.5px] pb-2.5 placeholder:opacity-55"
            />
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setDeepSearch((v) => !v)}
                  className="px-2.5 py-1 rounded-full border text-[11px] font-medium flex items-center gap-1 cursor-default"
                  style={{
                    borderColor: deepSearch ? textMain : borderCol,
                    color: deepSearch ? textMain : textMuted,
                  }}
                >
                  <Compass className="w-3 h-3" />
                  <span>DeepSearch</span>
                </button>
                <div className="px-2 py-1 rounded-full border text-[11px] flex items-center gap-1" style={{ borderColor: borderCol, color: textMuted }}>
                  <Lightbulb className="w-3 h-3" />
                  <span>Think</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div
                  className="p-0.5 rounded-full border flex items-center text-[11px] font-semibold"
                  style={{ borderColor: borderCol, background: bgMain }}
                >
                  {(['Fast', 'Expert', 'Heavy'] as const).map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setSpeedTier(tier)}
                      className="px-2.5 py-0.5 rounded-full transition-colors cursor-default"
                      style={{
                        background: speedTier === tier ? (isDark ? '#FAFAFA' : '#09090B') : 'transparent',
                        color: speedTier === tier ? (isDark ? '#09090B' : '#FAFAFA') : textMuted,
                      }}
                    >
                      {tier}
                    </button>
                  ))}
                </div>
                <button
                  type="submit"
                  disabled={streaming}
                  className="w-7 h-7 rounded-full flex items-center justify-center"
                  style={{
                    background: isDark ? '#FAFAFA' : '#09090B',
                    color: isDark ? '#09090B' : '#FAFAFA',
                  }}
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
