import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  AudioLines,
  ChevronDown,
  Copy,
  FolderOpen,
  Globe,
  Layers,
  PanelLeft,
  Plus,
  Search,
  Sparkles,
  SquarePen,
  ThumbsUp,
} from 'lucide-react';
import { BrandGlyph } from '../components/AppIcons';
import { runAIRequest } from '../lib/aiClient';
import type { AppearanceMode } from '../types/os';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  thinking?: string;
}

const MODELS = [
  { id: 'GPT-5 Pro', desc: '最强推理深度 · Pro 专属无限次' },
  { id: 'o3-pro', desc: '高难度科学/数学多步验证' },
  { id: 'GPT-5', desc: '旗舰全能日常模型' },
  { id: 'GPT-4.5', desc: '自然语言写作与教研沟通' },
];

const THREADS = [
  {
    id: 't1',
    group: '今天',
    title: 'Unit 1 错题薄弱点归类',
    prompt: '把 7.5 班 Unit 1 错题按薄弱知识点归纳，并给出 3 道分层微练习。',
    thinking: '已深度思考 14 秒 · 推理链完整校验',
    reply:
      '已完成 7.5 班 Unit 1 薄弱点梳理，高频失分集中在以下三项：\n\n1. 一般现在时第三人称单数（12 人次）：主语为 he / she / 人名时漏加 -s/-es。\n2. 人称代词宾格与物主代词混用（9 人次）：介词后误用主格。\n3. 拼写规范（7 人次）：句首首字母大小写及名词复数细节。\n\n建议微练习已按基础巩固、能力提升、拓展表达三档排好，可直接用于课堂 5 分钟小测。',
  },
  {
    id: 't2',
    group: '今天',
    title: '七年级英语情境对话设计',
    prompt: '结合人教版七年级上册 Unit 2，设计一组课堂 3 分钟情景对话任务。',
    thinking: '已思考 9 秒',
    reply:
      '已为您生成「家庭相册介绍」主题 3 分钟双人任务卡，含 4 个核心句型支架、同伴互评清单与分层加分提示。',
  },
  {
    id: 't3',
    group: '昨天',
    title: '高级职称教研课题中期框架',
    prompt: '围绕「AI 辅助初中英语精准分层作业」整理课题中期报告目录。',
    thinking: '已思考 12 秒',
    reply:
      '中期报告建议围绕「基线诊断数据 → 分层纠错闭环 → 跨考试追踪效果（一错再错率下降幅度）→ 典型个案成长档案」四章展开，数据与佐证材料可直接对应班级档案。',
  },
];

export const ChatGPTApp: React.FC<{ appearance: AppearanceMode }> = ({ appearance }) => {
  const isDark = appearance === 'dark';
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedModel, setSelectedModel] = useState(MODELS[0].id);
  const [modelMenuOpen, setModelMenuOpen] = useState(false);
  const [activeThreadId, setActiveThreadId] = useState(THREADS[0].id);
  const [proModalOpen, setProModalOpen] = useState(false);
  const [tools, setTools] = useState<{ search: boolean; deepResearch: boolean; canvas: boolean }>({
    search: false,
    deepResearch: true,
    canvas: false,
  });
  const [thinkingExpanded, setThinkingExpanded] = useState(true);
  const [messagesByThread, setMessagesByThread] = useState<Record<string, ChatMessage[]>>(() => {
    const init: Record<string, ChatMessage[]> = {};
    for (const t of THREADS) {
      init[t.id] = [
        { id: `${t.id}-u`, role: 'user', content: t.prompt },
        { id: `${t.id}-a`, role: 'assistant', content: t.reply, thinking: t.thinking },
      ];
    }
    return init;
  });
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const cancelRef = useRef<(() => void) | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => () => cancelRef.current?.(), []);

  const currentMessages = messagesByThread[activeThreadId] || [];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [currentMessages.length, isStreaming]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const prompt = input.trim();
    if (!prompt || isStreaming) return;
    setInput('');
    const userId = `u-${Date.now()}`;
    const asstId = `a-${Date.now()}`;
    const targetThread = activeThreadId;

    setMessagesByThread((prev) => ({
      ...prev,
      [targetThread]: [
        ...(prev[targetThread] || []),
        { id: userId, role: 'user', content: prompt },
        { id: asstId, role: 'assistant', content: '', thinking: `正在使用 ${selectedModel} 深度思考…` },
      ],
    }));

    setIsStreaming(true);
    cancelRef.current = runAIRequest(
      { appId: 'chatgpt', model: selectedModel, prompt },
      {
        onThinking: (statusText) => {
          setMessagesByThread((prev) => ({
            ...prev,
            [targetThread]: (prev[targetThread] || []).map((m) =>
              m.id === asstId ? { ...m, thinking: statusText } : m,
            ),
          }));
        },
        onToken: (partial) => {
          setMessagesByThread((prev) => ({
            ...prev,
            [targetThread]: (prev[targetThread] || []).map((m) =>
              m.id === asstId ? { ...m, content: partial } : m,
            ),
          }));
        },
        onDone: (finalText) => {
          setMessagesByThread((prev) => ({
            ...prev,
            [targetThread]: (prev[targetThread] || []).map((m) =>
              m.id === asstId
                ? { ...m, content: finalText, thinking: `已思考 6 秒 · ${selectedModel}` }
                : m,
            ),
          }));
          setIsStreaming(false);
        },
      },
    );
  };

  const bgMain = isDark ? '#212121' : '#FFFFFF';
  const bgSide = isDark ? '#171717' : '#F9F9F9';
  const bgBubble = isDark ? '#2F2F2F' : '#F4F4F4';
  const borderCol = isDark ? 'rgba(255,255,255,0.09)' : 'rgba(0,0,0,0.08)';
  const textMain = isDark ? '#ECECEC' : '#0D0D0D';
  const textMuted = isDark ? '#9B9B9B' : '#5D5D5D';

  return (
    <div className="flex flex-1 min-h-0 text-[13.5px]" style={{ background: bgMain, color: textMain }}>
      {/* Left Sidebar (Traffic lights live cleanly in pt-10 top zone) */}
      {sidebarOpen && (
        <aside
          className="w-[224px] shrink-0 flex flex-col pt-10 pb-2.5 px-2.5 border-r select-none"
          style={{ background: bgSide, borderColor: borderCol }}
        >
          <div className="flex items-center justify-between px-1.5 mb-2">
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/10"
              title="收起边栏"
            >
              <PanelLeft className="w-4 h-4" style={{ color: textMuted }} />
            </button>
            <button
              type="button"
              onClick={() => {
                const nid = `new-${Date.now()}`;
                setMessagesByThread((p) => ({ ...p, [nid]: [] }));
                setActiveThreadId(nid);
              }}
              className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/10"
              title="新聊天"
            >
              <SquarePen className="w-4 h-4" style={{ color: textMuted }} />
            </button>
          </div>

          <div className="space-y-0.5 text-[12.5px]">
            {[
              { icon: SquarePen, label: '新聊天' },
              { icon: Search, label: '搜索聊天' },
              { icon: Layers, label: '资料库' },
              { icon: Sparkles, label: 'Sora' },
              { icon: Globe, label: '探索 GPT' },
              { icon: FolderOpen, label: '项目' },
            ].map((nav) => (
              <div
                key={nav.label}
                className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 cursor-default"
              >
                <nav.icon className="w-3.5 h-3.5 opacity-75" />
                <span>{nav.label}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex-1 min-h-0 overflow-y-auto mac-scroll space-y-3 px-1">
            {['今天', '昨天'].map((grp) => (
              <div key={grp}>
                <div className="px-2 py-1 text-[11px] font-medium" style={{ color: textMuted }}>
                  {grp}
                </div>
                <div className="space-y-0.5">
                  {THREADS.filter((t) => t.group === grp).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setActiveThreadId(t.id)}
                      className="w-full text-left px-2 py-1.5 rounded-lg text-[12.5px] truncate transition-colors cursor-default"
                      style={{
                        background:
                          activeThreadId === t.id
                            ? isDark
                              ? '#2A2A2A'
                              : '#ECECEC'
                            : 'transparent',
                        fontWeight: activeThreadId === t.id ? 600 : 400,
                      }}
                    >
                      {t.title}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom ChatGPT Pro Account Card */}
          <div className="relative pt-2 border-t" style={{ borderColor: borderCol }}>
            <button
              type="button"
              onClick={() => setProModalOpen((v) => !v)}
              className="w-full px-2 py-1.5 rounded-xl flex items-center justify-between hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-default"
            >
              <span className="flex items-center gap-2 min-w-0">
                <span className="w-7 h-7 rounded-full bg-emerald-600 text-white text-[12px] font-bold flex items-center justify-center shrink-0">
                  D
                </span>
                <span className="text-left min-w-0 leading-tight">
                  <span className="block text-[12.5px] font-semibold truncate">段老师</span>
                  <span className="block text-[10.5px]" style={{ color: textMuted }}>
                    $200/月 · 已生效
                  </span>
                </span>
              </span>
              <span
                className="px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide"
                style={{
                  background: isDark ? '#FFFFFF' : '#0D0D0D',
                  color: isDark ? '#0D0D0D' : '#FFFFFF',
                }}
              >
                PRO
              </span>
            </button>

            {proModalOpen && (
              <div
                className="absolute bottom-14 left-1 right-1 p-3 rounded-xl border shadow-xl text-[11.5px] z-30"
                style={{
                  background: isDark ? '#2A2A2A' : '#FFFFFF',
                  borderColor: borderCol,
                }}
              >
                <div className="font-bold flex items-center justify-between">
                  <span>ChatGPT Pro</span>
                  <span className="text-emerald-500">最高会员</span>
                </div>
                <div className="mt-1 opacity-75">GPT-5 Pro · o3-pro · 深度思考无限次</div>
              </div>
            )}
          </div>
        </aside>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="h-11 px-4 flex items-center justify-between shrink-0">
          <div className={`flex items-center gap-2 ${!sidebarOpen ? 'pl-16' : ''}`}>
            {!sidebarOpen && (
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/10"
              >
                <PanelLeft className="w-4 h-4" style={{ color: textMuted }} />
              </button>
            )}

            <div className="relative" data-no-drag="true">
              <button
                type="button"
                onClick={() => setModelMenuOpen((v) => !v)}
                className="px-2.5 py-1.5 rounded-xl flex items-center gap-1.5 font-semibold text-[14.5px] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-default"
              >
                <span>ChatGPT</span>
                <span style={{ color: textMuted }} className="font-normal">
                  {selectedModel.replace('GPT-', '')}
                </span>
                <ChevronDown className="w-3.5 h-3.5 opacity-60" />
              </button>

              {modelMenuOpen && (
                <div
                  className="absolute left-0 top-10 w-64 p-1.5 rounded-2xl border shadow-2xl z-30"
                  style={{
                    background: isDark ? '#2A2A2A' : '#FFFFFF',
                    borderColor: borderCol,
                  }}
                >
                  {MODELS.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setSelectedModel(m.id);
                        setModelMenuOpen(false);
                      }}
                      className="w-full px-3 py-2 rounded-xl text-left hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-between cursor-default"
                    >
                      <div>
                        <div className="text-[13px] font-semibold">{m.id}</div>
                        <div className="text-[11px]" style={{ color: textMuted }}>
                          {m.desc}
                        </div>
                      </div>
                      {selectedModel === m.id && (
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span
              className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold border"
              style={{
                borderColor: borderCol,
                background: bgBubble,
              }}
            >
              Pro · $200/月
            </span>
          </div>
        </header>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 min-h-0 overflow-y-auto px-6 py-3 mac-scroll">
          <div className="max-w-[680px] mx-auto space-y-6">
            {currentMessages.length === 0 && (
              <div className="pt-16 text-center">
                <div className="w-10 h-10 mx-auto rounded-full flex items-center justify-center mb-3" style={{ background: bgBubble }}>
                  <BrandGlyph appId="chatgpt" size={22} />
                </div>
                <div className="text-[22px] font-semibold tracking-tight">今天有什么可以帮您？</div>
                <div className="mt-1 text-[12.5px]" style={{ color: textMuted }}>
                  {selectedModel} · ChatGPT Pro 无限额度通道已就绪
                </div>
              </div>
            )}

            {currentMessages.map((msg) =>
              msg.role === 'user' ? (
                <div key={msg.id} className="flex justify-end">
                  <div
                    className="max-w-[78%] px-4 py-2.5 rounded-[20px] text-[13.5px] leading-relaxed whitespace-pre-wrap"
                    style={{ background: bgBubble }}
                  >
                    {msg.content}
                  </div>
                </div>
              ) : (
                <div key={msg.id} className="flex items-start gap-3.5">
                  <div
                    className="w-7 h-7 rounded-full border flex items-center justify-center shrink-0 mt-0.5"
                    style={{ borderColor: borderCol }}
                  >
                    <BrandGlyph appId="chatgpt" size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    {msg.thinking && (
                      <button
                        type="button"
                        onClick={() => setThinkingExpanded((v) => !v)}
                        className="mb-2 px-2.5 py-1 rounded-lg text-[11.5px] font-medium inline-flex items-center gap-1.5 border cursor-default"
                        style={{ borderColor: borderCol, color: textMuted }}
                      >
                        <Sparkles className="w-3 h-3 text-emerald-500" />
                        <span>{msg.thinking}</span>
                      </button>
                    )}
                    {thinkingExpanded && (
                      <div className="text-[13.5px] leading-[1.68] whitespace-pre-wrap">
                        {msg.content || <span className="opacity-50">正在生成回复…</span>}
                      </div>
                    )}
                    {msg.content && (
                      <div className="mt-2.5 flex items-center gap-2 opacity-60">
                        <Copy className="w-3.5 h-3.5 cursor-pointer hover:opacity-100" />
                        <ThumbsUp className="w-3.5 h-3.5 cursor-pointer hover:opacity-100" />
                      </div>
                    )}
                  </div>
                </div>
              ),
            )}
          </div>
        </div>

        {/* Bottom Capsule Composer */}
        <div className="px-6 pb-4 pt-1 shrink-0">
          <form
            onSubmit={handleSend}
            className="max-w-[680px] mx-auto rounded-[26px] border px-3.5 pt-2.5 pb-2.5 transition-shadow"
            style={{
              background: isDark ? '#2F2F2F' : '#FFFFFF',
              borderColor: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`向 ${selectedModel} 提问…`}
              className="w-full bg-transparent outline-none text-[13.5px] px-1 pb-2.5 placeholder:opacity-55"
            />
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 flex-wrap">
                <button
                  type="button"
                  className="w-7 h-7 rounded-full border flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10"
                  style={{ borderColor: borderCol }}
                  title="添加文件"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
                {[
                  { key: 'search' as const, label: '搜索' },
                  { key: 'deepResearch' as const, label: '深度研究' },
                  { key: 'canvas' as const, label: '画布' },
                ].map((chip) => {
                  const active = tools[chip.key];
                  return (
                    <button
                      key={chip.key}
                      type="button"
                      onClick={() => setTools((t) => ({ ...t, [chip.key]: !t[chip.key] }))}
                      className="px-2.5 py-1 rounded-full text-[11.5px] font-medium border transition-colors cursor-default"
                      style={{
                        borderColor: active ? '#0EA5E9' : borderCol,
                        background: active ? 'rgba(14,165,233,0.12)' : 'transparent',
                        color: active ? '#0284C7' : textMuted,
                      }}
                    >
                      {chip.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="submit"
                disabled={isStreaming}
                className="w-8 h-8 rounded-full flex items-center justify-center transition-opacity shrink-0"
                style={{
                  background: isDark ? '#FFFFFF' : '#0D0D0D',
                  color: isDark ? '#0D0D0D' : '#FFFFFF',
                }}
                title={input.trim() ? '发送' : '语音模式'}
              >
                {input.trim() ? <ArrowUp className="w-4 h-4" /> : <AudioLines className="w-4 h-4" />}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
