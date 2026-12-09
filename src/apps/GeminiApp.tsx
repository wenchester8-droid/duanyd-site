import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  ChevronDown,
  Compass,
  Gem,
  Menu,
  Mic,
  Plus,
  Sparkles,
} from 'lucide-react';
import { BrandGlyph } from '../components/AppIcons';
import { runAIRequest } from '../lib/aiClient';
import type { AppearanceMode } from '../types/os';

interface Msg {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const MODELS = ['2.5 Pro · Deep Think', '2.5 Pro', '2.5 Flash', 'Veo 3 视频创作'];

export const GeminiApp: React.FC<{ appearance: AppearanceMode }> = ({ appearance }) => {
  const isDark = appearance === 'dark';
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [model, setModel] = useState(MODELS[0]);
  const [modelOpen, setModelOpen] = useState(false);
  const [activeChip, setActiveChip] = useState('Deep Research');
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      id: 'g1',
      role: 'user',
      content: '用 Deep Research 梳理近两年中学英语精准诊断与分层教学的高效做法。',
    },
    {
      id: 'g2',
      role: 'assistant',
      content:
        '已完成 48 篇教学研究与课堂实践对比分析，核心结论如下：\n\n1. 建立连续错因标签库：相比单次分数，跨考试追踪同一语法点的重复出错率更能提前发现学习掉队。\n2. 课前 3 分钟微巩固：把班级最弱前 2 项知识点直接生成口头快练，课效提升最明显。\n3. 作文“亮点+1条可改建议”反馈法，对初一学生保持书写意愿最友好。',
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
    const aid = `ga-${Date.now()}`;
    setMessages((prev) => [
      ...prev,
      { id: `gu-${Date.now()}`, role: 'user', content: prompt },
      { id: aid, role: 'assistant', content: '' },
    ]);
    setStreaming(true);
    cancelRef.current = runAIRequest(
      { appId: 'gemini', model, prompt },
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

  const bgMain = isDark ? '#131314' : '#FFFFFF';
  const bgDrawer = isDark ? '#1E1F20' : '#F0F4F9';
  const bgComposer = isDark ? '#1E1F20' : '#F0F4F9';
  const textMain = isDark ? '#E3E3E3' : '#1F1F1F';
  const textMuted = isDark ? '#A8ABB0' : '#5F6368';

  return (
    <div className="flex flex-1 min-h-0 text-[13.5px]" style={{ background: bgMain, color: textMain }}>
      {/* Left Navigation Drawer */}
      {drawerOpen && (
        <aside
          className="w-[218px] shrink-0 pt-10 pb-3 px-3 flex flex-col select-none"
          style={{ background: bgDrawer }}
        >
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 mb-3"
          >
            <Menu className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setMessages([])}
            className="px-3.5 py-2.5 rounded-full flex items-center gap-2.5 text-[13px] font-medium shadow-sm w-fit cursor-default"
            style={{ background: isDark ? '#282A2C' : '#DDE3EA' }}
          >
            <Plus className="w-4 h-4" />
            <span>发起新对话</span>
          </button>

          <div className="mt-5 flex-1 min-h-0 overflow-y-auto mac-scroll space-y-1 text-[12.5px]">
            <div className="px-3 py-1.5 rounded-full flex items-center gap-2.5 hover:bg-black/5 dark:hover:bg-white/10">
              <Gem className="w-3.5 h-3.5 text-blue-500" />
              <span>Gems 管理器</span>
            </div>
            <div className="pt-3 px-3 pb-1 text-[11px] font-medium" style={{ color: textMuted }}>
              近期对话
            </div>
            {['英语精准教学深度研究', '课堂听说素材生成', 'Veo 3 英语故事微电影'].map((t) => (
              <div
                key={t}
                className="px-3 py-1.5 rounded-full truncate hover:bg-black/5 dark:hover:bg-white/10 cursor-default"
              >
                {t}
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-black/10 dark:border-white/10">
            <div
              className="p-2.5 rounded-2xl flex items-center gap-2.5"
              style={{ background: isDark ? '#282A2C' : '#FFFFFF' }}
            >
              <BrandGlyph appId="gemini" size={18} />
              <div className="min-w-0 leading-tight">
                <div className="text-[12px] font-bold">Google AI Ultra</div>
                <div className="text-[10.5px]" style={{ color: textMuted }}>
                  $199.99/月 · 20× 算力
                </div>
              </div>
            </div>
          </div>
        </aside>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-12 px-4 flex items-center justify-between shrink-0">
          <div className={`flex items-center gap-2 ${!drawerOpen ? 'pl-16' : ''}`}>
            {!drawerOpen && (
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10"
              >
                <Menu className="w-4 h-4" />
              </button>
            )}
            <div className="relative" data-no-drag="true">
              <button
                type="button"
                onClick={() => setModelOpen((v) => !v)}
                className="px-2.5 py-1 rounded-xl flex items-center gap-1.5 hover:bg-black/5 dark:hover:bg-white/10 cursor-default"
              >
                <span className="text-[16px] font-medium">Gemini</span>
                <span className="text-[11.5px] px-2 py-0.5 rounded-full font-semibold" style={{ background: bgComposer, color: textMuted }}>
                  {model}
                </span>
                <ChevronDown className="w-3.5 h-3.5 opacity-60" />
              </button>
              {modelOpen && (
                <div
                  className="absolute left-0 top-10 w-56 p-1.5 rounded-2xl border shadow-xl z-30"
                  style={{
                    background: isDark ? '#282A2C' : '#FFFFFF',
                    borderColor: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)',
                  }}
                >
                  {MODELS.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => {
                        setModel(m);
                        setModelOpen(false);
                      }}
                      className="w-full px-3 py-2 rounded-xl text-left text-[12.5px] hover:bg-black/5 dark:hover:bg-white/10"
                    >
                      {m}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span
              className="px-2.5 py-0.5 rounded-full text-[10.5px] font-bold text-white shadow-sm"
              style={{
                background: 'linear-gradient(135deg, #3186FF 0%, #8B5CF6 50%, #EC4899 100%)',
              }}
            >
              ULTRA
            </span>
            <div
              className="w-7 h-7 rounded-full p-[2px]"
              style={{
                background: 'conic-gradient(#4285F4 0 90deg, #34A853 90deg 180deg, #FBBC05 180deg 270deg, #EA4335 270deg)',
              }}
            >
              <div
                className="w-full h-full rounded-full flex items-center justify-center text-[11px] font-bold"
                style={{ background: bgMain }}
              >
                D
              </div>
            </div>
          </div>
        </header>

        {/* Chat Stream */}
        <div ref={scrollRef} className="flex-1 min-h-0 overflow-y-auto px-6 py-3 mac-scroll">
          <div className="max-w-[680px] mx-auto space-y-5">
            {messages.length === 0 && (
              <div className="pt-14 text-center">
                <div
                  className="text-[28px] font-medium bg-clip-text text-transparent"
                  style={{
                    backgroundImage: 'linear-gradient(90deg, #4285F4, #9B72CB, #D96570)',
                  }}
                >
                  你好，段老师
                </div>
                <div className="text-[12.5px] mt-1" style={{ color: textMuted }}>
                  Google AI Ultra 20× 算力与 Deep Research 已开启
                </div>
              </div>
            )}

            {messages.map((m) =>
              m.role === 'user' ? (
                <div key={m.id} className="flex justify-end">
                  <div
                    className="max-w-[78%] px-4 py-2.5 rounded-[20px] rounded-tr-sm text-[13.5px] leading-relaxed"
                    style={{ background: bgComposer }}
                  >
                    {m.content}
                  </div>
                </div>
              ) : (
                <div key={m.id} className="flex items-start gap-3">
                  <BrandGlyph appId="gemini" size={20} className="mt-0.5 shrink-0" />
                  <div className="flex-1 text-[13.5px] leading-[1.7] whitespace-pre-wrap">
                    {m.content || <span className="opacity-50">Gemini Ultra 正在思考…</span>}
                  </div>
                </div>
              ),
            )}
          </div>
        </div>

        {/* Composer */}
        <div className="px-6 pb-4 pt-1 shrink-0">
          <form
            onSubmit={handleSend}
            className="max-w-[680px] mx-auto rounded-[28px] px-4 py-3"
            style={{ background: bgComposer }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="问问 Gemini Ultra…"
              className="w-full bg-transparent outline-none text-[13.5px] pb-2.5 placeholder:opacity-60"
            />
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-1.5 flex-wrap">
                <button type="button" className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10">
                  <Plus className="w-4 h-4" />
                </button>
                {[
                  { label: 'Deep Research', icon: Compass },
                  { label: 'Deep Think', icon: Sparkles },
                  { label: 'Canvas', icon: Gem },
                ].map((chip) => {
                  const active = activeChip === chip.label;
                  return (
                    <button
                      key={chip.label}
                      type="button"
                      onClick={() => setActiveChip(chip.label)}
                      className="px-2.5 py-1 rounded-full text-[11.5px] font-medium flex items-center gap-1 cursor-default"
                      style={{
                        background: active ? 'rgba(49,134,255,0.16)' : 'transparent',
                        color: active ? '#3186FF' : textMuted,
                      }}
                    >
                      <chip.icon className="w-3 h-3" />
                      <span>{chip.label}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="submit"
                disabled={streaming}
                className="w-8 h-8 rounded-full flex items-center justify-center bg-[#3186FF] text-white"
              >
                {input.trim() ? <ArrowUp className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
