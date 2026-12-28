import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Check,
  ChevronDown,
  Download,
  Flame,
  Globe,
  RefreshCw,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import {
  COPY,
  LANGUAGES,
  LANG_STORAGE_KEY,
  detectInitialLang,
  getLangMeta,
  type Lang,
} from './content';
import { downloadProtestPoster } from './poster';

interface BurstParticle {
  id: number;
  text: string;
  dx: number;
  rot: number;
}

const BASE_COUNTER = 1024;
const STORAGE_KEY = 'duanyd_dario_clicks_v2';

function LanguageDropdown({
  lang,
  onSelect,
  variant,
}: {
  lang: Lang;
  onSelect: (next: Lang) => void;
  variant: 'dark' | 'light';
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const current = getLangMeta(lang);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const isDark = variant === 'dark';

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
          isDark
            ? 'border-zinc-700 bg-zinc-900 text-zinc-100 hover:border-zinc-400 hover:bg-zinc-800'
            : 'border-[#d4ccb9] bg-[#ebe6db] text-[#191918] hover:bg-[#e1dacb]'
        }`}
      >
        <Globe className="h-3.5 w-3.5 shrink-0" />
        <span>{current.nativeName}</span>
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          role="listbox"
          className={`absolute end-0 z-50 mt-2 w-44 overflow-hidden rounded-xl border py-1.5 shadow-2xl ${
            isDark
              ? 'border-zinc-700 bg-[#141417] text-zinc-100'
              : 'border-[#d4ccb9] bg-[#f9f7f2] text-[#191918]'
          }`}
        >
          {LANGUAGES.map((item) => {
            const active = item.code === lang;
            return (
              <button
                key={item.code}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  onSelect(item.code);
                  setOpen(false);
                }}
                className={`flex w-full cursor-pointer items-center justify-between px-3.5 py-2 text-start text-xs transition ${
                  active
                    ? isDark
                      ? 'bg-[#ff3b30]/15 font-bold text-[#ff6961]'
                      : 'bg-[#191918] font-bold text-[#f4f1ea]'
                    : isDark
                      ? 'hover:bg-zinc-800'
                      : 'hover:bg-[#ebe6db]'
                }`}
              >
                <span>{item.nativeName}</span>
                <span className="flex items-center gap-1.5">
                  <span className="font-mono-code text-[10px] opacity-60">{item.shortLabel}</span>
                  {active && <Check className="h-3.5 w-3.5" />}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function App() {
  const [lang, setLang] = useState<Lang>(() => detectInitialLang());
  const t = COPY[lang];
  const langMeta = getLangMeta(lang);

  // Act I interactive protest state
  const [userClicks, setUserClicks] = useState<number>(() => {
    try {
      const saved = Number(window.localStorage.getItem(STORAGE_KEY) || '0');
      return Number.isFinite(saved) && saved >= 0 ? saved : 0;
    } catch {
      return 0;
    }
  });
  const [roastIndex, setRoastIndex] = useState<number>(0);
  const [shaking, setShaking] = useState<boolean>(false);
  const [bursts, setBursts] = useState<BurstParticle[]>([]);
  const [posterJustSaved, setPosterJustSaved] = useState<boolean>(false);
  const burstSeq = useRef<number>(1);

  // Act II interactive quota simulator state
  const [quotaStatus, setQuotaStatus] = useState<'idle' | 'exhausted' | 'banned'>('idle');
  const [countdownSec, setCountdownSec] = useState<number>(4 * 3600 + 59 * 60 + 58);

  // Act II interactive appeal console state
  const [selectedReason, setSelectedReason] = useState<number>(0);
  const [appealLoading, setAppealLoading] = useState<boolean>(false);
  const [appealCount, setAppealCount] = useState<number>(0);
  const [appealReply, setAppealReply] = useState<string | null>(null);
  const [stampKey, setStampKey] = useState<number>(0);

  // Sync <html lang>, dir, and title
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = langMeta.dir;
    document.title = t.pageTitle;
  }, [lang, langMeta.dir, t.pageTitle]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, String(userClicks));
    } catch {
      // ignore storage failure
    }
  }, [userClicks]);

  useEffect(() => {
    if (quotaStatus !== 'exhausted') return;
    const timer = window.setInterval(() => {
      setCountdownSec((s) => (s > 0 ? s - 1 : 4 * 3600 + 59 * 60 + 59));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [quotaStatus]);

  const totalClicks = BASE_COUNTER + userClicks;
  const activeRoast = t.roasts[roastIndex % t.roasts.length];

  const currentMilestone = useMemo(() => {
    let badge: string | null = null;
    for (const m of t.milestones) {
      if (userClicks >= m.count) badge = m.badge;
    }
    return badge;
  }, [t.milestones, userClicks]);

  const handleSelectLang = (next: Lang) => {
    setLang(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
    if (appealReply) {
      setAppealReply(
        appealCount >= 5
          ? COPY[next].appealLimitReply
          : COPY[next].appealReplies[(Math.max(1, appealCount) - 1) % COPY[next].appealReplies.length],
      );
    }
  };

  const handleVentClick = () => {
    setUserClicks((c) => c + 1);
    setRoastIndex((i) => (i + 1) % t.roasts.length);

    setShaking(false);
    window.requestAnimationFrame(() => setShaking(true));
    window.setTimeout(() => setShaking(false), 260);

    const id = burstSeq.current++;
    const word = t.burstWords[id % t.burstWords.length];
    const dx = Math.round((Math.random() - 0.5) * 140);
    const rot = Math.round((Math.random() - 0.5) * 18);
    setBursts((prev) => [...prev.slice(-10), { id, text: word, dx, rot }]);
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((item) => item.id !== id));
    }, 820);
  };

  const handleDownloadPoster = () => {
    downloadProtestPoster(lang, totalClicks, activeRoast);
    setPosterJustSaved(true);
    window.setTimeout(() => setPosterJustSaved(false), 2000);
  };

  const handleAppealSubmit = () => {
    if (appealLoading) return;
    setAppealLoading(true);
    window.setTimeout(() => {
      const nextCount = appealCount + 1;
      setAppealCount(nextCount);
      setStampKey((k) => k + 1);
      if (nextCount >= 5) {
        setAppealReply(t.appealLimitReply);
      } else {
        setAppealReply(t.appealReplies[(nextCount - 1) % t.appealReplies.length]);
      }
      setAppealLoading(false);
    }, 320);
  };

  const formatCountdown = (sec: number) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${h}:${pad(m)}:${pad(s)}`;
  };

  const sessionPercent = quotaStatus === 'idle' ? 94 : 100;
  const weeklyPercent = quotaStatus === 'idle' ? 97 : 100;

  return (
    <div id="top" dir={langMeta.dir} className="min-h-screen w-full overflow-x-hidden">
      {/* ==================== ACT I: BLACK/RED BRUTALIST PROTEST ==================== */}
      <div className="brutalist-grid-bg relative bg-[#09090b] text-[#f5f5f4]">
        {/* Sticky Top Bar */}
        <header className="sticky top-0 z-40 border-b border-zinc-800/90 bg-[#09090b]/88 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <a
                href="#top"
                dir="ltr"
                className="font-mono-code text-xs font-bold tracking-[0.18em] text-zinc-100 sm:text-sm"
              >
                DUANYD.COM
              </a>
              <span className="hidden h-3.5 w-px bg-zinc-700 sm:inline-block" />
              <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/35 bg-red-500/10 px-2.5 py-0.5 font-mono-code text-[11px] font-bold text-[#ff453a]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff3b30] shadow-[0_0_8px_#ff3b30]" />
                {t.navLive}
              </span>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <a
                href="#act-two"
                className="hidden items-center gap-1.5 rounded-lg border border-zinc-700/80 bg-zinc-900/80 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-[#d97757] hover:text-[#f4f1ea] sm:inline-flex"
              >
                {t.navJumpSatire}
              </a>
              <LanguageDropdown lang={lang} onSelect={handleSelectLang} variant="dark" />
            </div>
          </div>
        </header>

        {/* Running Protest Ticker */}
        <div dir="ltr" className="overflow-hidden border-b border-zinc-800 bg-[#111114] py-2">
          <div className="animate-marquee flex items-center gap-8 font-mono-code text-[11px] font-bold tracking-[0.14em] text-zinc-400 uppercase">
            {[...t.ticker, ...t.ticker].map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
                <span className={idx % 3 === 0 ? 'text-[#ff3b30]' : idx % 3 === 1 ? 'text-[#d97757]' : ''}>
                  {item}
                </span>
                <span className="text-zinc-700">//</span>
              </span>
            ))}
          </div>
        </div>

        {/* Hero Section */}
        <section className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-18 sm:pb-24">
          <div className="mb-5 flex flex-wrap items-center gap-3 font-mono-code text-xs tracking-[0.14em] text-zinc-400 uppercase">
            <span>{t.heroEyebrow}</span>
            <span className="text-zinc-700">•</span>
            <span dir="ltr" className="text-[#d97757]">
              HTTP 403 / NO REFUND
            </span>
          </div>

          <h1
            dir="ltr"
            className={`font-display text-[clamp(3rem,9.6vw,7.4rem)] leading-[0.9] font-black tracking-[-0.045em] uppercase ${
              langMeta.dir === 'rtl' ? 'text-right' : 'text-left'
            } ${shaking ? 'animate-micro-shake' : ''}`}
          >
            <span className="block">
              FUCK <span className="text-[#d97757]">ANTHROPIC</span>.
            </span>
            <span className="mt-1 block">
              FUCK <span className="text-[#ff3b30]">DARIO</span>.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            {t.heroSub}
          </p>

          {/* Interactive Vent Console */}
          <div className="mt-10 rounded-2xl border border-[#3f2219] bg-[#131010]/95 p-5 shadow-[0_20px_70px_-24px_rgba(255,59,48,0.35)] sm:p-7">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-3.5">
                <div className="relative">
                  <button
                    type="button"
                    onClick={handleVentClick}
                    className="group relative inline-flex cursor-pointer items-center gap-2.5 rounded-xl bg-[#ff3b30] px-6 py-3.5 text-base font-black tracking-tight text-white shadow-[0_0_28px_rgba(255,59,48,0.45)] transition hover:bg-[#e82c21] active:scale-95 sm:px-7 sm:py-4 sm:text-lg"
                  >
                    <Flame className="h-5 w-5 transition-transform group-hover:scale-110" />
                    <span>{t.ventButton}</span>
                  </button>

                  {/* Floating Burst Particles */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 overflow-visible">
                    {bursts.map((p) => (
                      <span
                        key={p.id}
                        className="animate-float-burst font-mono-code absolute top-0 left-1/2 whitespace-nowrap text-xs font-extrabold text-[#ff6961] drop-shadow"
                        style={
                          {
                            '--dx': `${p.dx}px`,
                            '--rot': `${p.rot}deg`,
                          } as React.CSSProperties
                        }
                      >
                        {p.text}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-zinc-800 bg-black/50 px-4 py-2.5">
                  <div className="font-mono-code text-[10px] tracking-widest text-zinc-500 uppercase">
                    {t.ventCountLabel}
                  </div>
                  <div className="font-mono-code text-xl font-bold text-white tabular-nums sm:text-2xl">
                    {totalClicks.toLocaleString()}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleDownloadPoster}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900/90 px-4 py-3 text-sm font-semibold text-zinc-200 transition hover:border-zinc-500 hover:bg-zinc-800"
                >
                  <Download className="h-4 w-4 text-[#d97757]" />
                  <span>{posterJustSaved ? t.posterSaved : t.posterButton}</span>
                </button>
              </div>

              {currentMilestone && (
                <div className="inline-flex items-center gap-2 self-start rounded-full border border-red-500/40 bg-red-500/12 px-3.5 py-1.5 font-mono-code text-xs font-bold text-red-300 lg:self-center">
                  <AlertTriangle className="h-3.5 w-3.5 text-[#ff3b30]" />
                  {currentMilestone}
                </div>
              )}
            </div>

            <div className="mt-5 flex items-start gap-3 border-t border-zinc-800/80 pt-4">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#d97757]" />
              <p className="font-mono-code text-sm leading-relaxed text-[#fca5a5] sm:text-[15px]">
                {activeRoast}
              </p>
            </div>
          </div>

          {/* Four Counts of Indictment */}
          <div className="mt-16">
            <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-display text-2xl font-black tracking-tight text-white sm:text-3xl">
                  {t.indictmentHeading}
                </h2>
                <p className="mt-1 text-sm text-zinc-400">{t.indictmentSub}</p>
              </div>
              <a
                href="#act-two"
                className="inline-flex items-center gap-1.5 font-mono-code text-xs font-bold text-[#d97757] hover:underline"
              >
                {t.navJumpSatire}
              </a>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {t.indictments.map((item) => (
                <article
                  key={item.num}
                  className="group flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#121215]/95 p-6 transition hover:border-[#ff3b30]/50 hover:bg-[#161417]"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span className="font-mono-code text-xs font-bold tracking-wider text-[#ff3b30]">
                        {item.num} / {item.tag}
                      </span>
                      <span className="rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-0.5 font-mono-code text-[11px] text-zinc-400">
                        {item.stat}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold leading-snug text-white sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                      {item.desc}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ==================== DRAMATIC TRANSITION BAND ==================== */}
      <div id="act-two" className="relative bg-[#09090b]">
        <div className="hazard-stripe h-3 w-full opacity-90" />
        <div className="bg-gradient-to-b from-[#121215] via-[#1f1b17] to-[#f4f1ea] px-4 py-14 text-center sm:px-6 sm:py-18">
          <div className="mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-3 py-1 font-mono-code text-[11px] font-bold tracking-[0.16em] text-[#d97757] uppercase">
              <ArrowDown className="h-3.5 w-3.5" />
              {t.transitionLabel}
            </span>
            <h2 className="mt-4 font-serif-editorial text-2xl font-medium tracking-tight text-[#f4f1ea] drop-shadow sm:text-4xl">
              {t.transitionTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-200/90 sm:text-base">
              {t.transitionSub}
            </p>
          </div>
        </div>
      </div>

      {/* ==================== ACT II: 1:1 ANTHROPIC WARM-PAPER CORPORATE SATIRE ==================== */}
      <div className="bg-[#f4f1ea] text-[#191918]">
        {/* Fake Official Safety Announcement Ribbon */}
        <div className="bg-[#191918] text-[#f4f1ea]">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-xs sm:px-6">
            <span className="flex items-center gap-2">
              <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-[#d97757]" />
              <span>{t.satireBannerText}</span>
            </span>
            <span dir="ltr" className="font-mono-code rounded bg-white/10 px-2 py-0.5 text-[11px] text-[#f3b69f]">
              {t.satireBannerCode}
            </span>
          </div>
        </div>

        {/* Fake Elegant Navigation Bar */}
        <div className="border-b border-[#ddd6c7]">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#191918] text-[#d97757]">
                <Sparkles className="h-4 w-4" />
              </span>
              <span dir="ltr" className="text-sm font-bold tracking-[0.18em] text-[#191918]">
                ANTI-THROPIC
              </span>
            </div>
            <div className="hidden items-center gap-6 text-xs font-medium text-[#6b675e] md:flex">
              {t.satireNav.map((item, idx) => {
                const anchors = ['#satire-hero', '#satire-quota', '#satire-appeal', '#satire-dict'];
                return (
                  <a key={item} href={anchors[idx]} className="transition hover:text-[#191918]">
                    {item}
                  </a>
                );
              })}
            </div>
            <LanguageDropdown lang={lang} onSelect={handleSelectLang} variant="light" />
          </div>
        </div>

        {/* Satire Editorial Hero */}
        <section id="satire-hero" className="mx-auto max-w-6xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-24">
          <div className="max-w-3xl">
            <div className="font-mono-code text-xs font-bold tracking-[0.12em] text-[#c6613f] uppercase">
              {t.satireEyebrow}
            </div>
            <h2 className="mt-4 font-serif-editorial text-[clamp(2.2rem,5.4vw,4.1rem)] leading-[1.08] font-medium tracking-[-0.02em] text-[#141413]">
              {t.satireHeroLine1}
              <br />
              {t.satireHeroLine2}
            </h2>
            <p dir="ltr" className={`mt-3 font-serif-editorial text-lg italic text-[#9c4c30] sm:text-xl ${langMeta.dir === 'rtl' ? 'text-right' : 'text-left'}`}>
              {t.satireHeroSubEn}
            </p>
            <p className="mt-5 text-base leading-relaxed text-[#4f4c45] sm:text-[17px]">
              {t.satireLead}
            </p>
          </div>

          {/* Two Interactive Satire Toys Side by Side */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Toy 1: Fake $200 Quota Monitor */}
            <div
              id="satire-quota"
              className="flex flex-col justify-between rounded-2xl border border-[#d8d0c0] bg-[#ebe6db] p-6 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif-editorial text-2xl font-medium text-[#191918]">
                    {t.quotaTitle}
                  </h3>
                  <span className="rounded-full bg-[#191918] px-2.5 py-1 text-[11px] font-semibold text-[#f4f1ea]">
                    {t.quotaBadge}
                  </span>
                </div>

                {/* Progress Bars */}
                <div className="mt-6 space-y-5">
                  <div>
                    <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-[#3f3d37]">
                      <span>{t.quotaSessionLabel}</span>
                      <span
                        className={`font-mono-code ${
                          sessionPercent === 100 ? 'text-[#b91c1c]' : 'text-[#9c4c30]'
                        }`}
                      >
                        {sessionPercent}%
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#d9d2c3]">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          sessionPercent === 100 ? 'bg-[#b91c1c]' : 'bg-[#c6613f]'
                        }`}
                        style={{ width: `${sessionPercent}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-[#3f3d37]">
                      <span>{t.quotaWeeklyLabel}</span>
                      <span
                        className={`font-mono-code ${
                          weeklyPercent === 100 ? 'text-[#b91c1c]' : 'text-[#9c4c30]'
                        }`}
                      >
                        {weeklyPercent}%
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#d9d2c3]">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          weeklyPercent === 100 ? 'bg-[#b91c1c]' : 'bg-[#191918]'
                        }`}
                        style={{ width: `${weeklyPercent}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Status Callout */}
                <div
                  className={`mt-5 rounded-xl border p-4 text-sm leading-relaxed ${
                    quotaStatus === 'idle'
                      ? 'border-[#d4ccb9] bg-[#f4f1ea] text-[#4f4c45]'
                      : 'border-[#d98a7c] bg-[#f9eae6] text-[#8f2516]'
                  }`}
                >
                  {quotaStatus === 'idle' && <p className="m-0">{t.quotaDefaultNote}</p>}
                  {quotaStatus === 'exhausted' && (
                    <div>
                      <div dir="ltr" className="font-mono-code mb-1 inline-block text-base font-bold text-[#b91c1c]">
                        COOLDOWN {formatCountdown(countdownSec)}
                      </div>
                      <p className="m-0">{t.quotaHitNote}</p>
                    </div>
                  )}
                  {quotaStatus === 'banned' && (
                    <div>
                      <div dir="ltr" className="font-mono-code mb-1 inline-block text-xs font-bold uppercase text-[#b91c1c]">
                        HTTP 403 · ACCOUNT PERMANENTLY DISABLED
                      </div>
                      <p className="m-0">{t.quotaUpgradeNote}</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setQuotaStatus('exhausted');
                    setCountdownSec(4 * 3600 + 59 * 60 + 58);
                  }}
                  className="cursor-pointer rounded-xl bg-[#191918] px-4 py-2.5 text-sm font-semibold text-[#f4f1ea] transition hover:bg-[#33322e] active:scale-[0.98]"
                >
                  {t.quotaPromptBtn}
                </button>
                <button
                  type="button"
                  onClick={() => setQuotaStatus('banned')}
                  className="cursor-pointer rounded-xl border border-[#c6613f] bg-transparent px-4 py-2.5 text-sm font-semibold text-[#9c4c30] transition hover:bg-[#c6613f] hover:text-white active:scale-[0.98]"
                >
                  {t.quotaUpgradeBtn}
                </button>
                {quotaStatus !== 'idle' && (
                  <button
                    type="button"
                    onClick={() => setQuotaStatus('idle')}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-xl px-3 py-2 text-xs font-medium text-[#6b675e] hover:text-[#191918]"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    {t.quotaResetBtn}
                  </button>
                )}
              </div>
            </div>

            {/* Toy 2: Instant-Reject Appeal Desk */}
            <div
              id="satire-appeal"
              className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#d8d0c0] bg-[#ebe6db] p-6 sm:p-7"
            >
              <div>
                <h3 className="font-serif-editorial text-2xl font-medium text-[#191918]">
                  {t.appealTitle}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6b675e] sm:text-sm">
                  {t.appealSubtitle}
                </p>

                <div className="mt-5">
                  <div className="mb-2 text-xs font-semibold text-[#3f3d37]">{t.appealLabel}</div>
                  <div className="space-y-2">
                    {t.appealReasons.map((reason, idx) => (
                      <button
                        key={reason}
                        type="button"
                        onClick={() => setSelectedReason(idx)}
                        className={`w-full cursor-pointer rounded-xl border px-3.5 py-2.5 text-start text-xs leading-snug transition sm:text-sm ${
                          selectedReason === idx
                            ? 'border-[#191918] bg-[#191918] font-medium text-[#f4f1ea]'
                            : 'border-[#d4ccb9] bg-[#f4f1ea] text-[#3f3d37] hover:border-[#a89f8d]'
                        }`}
                      >
                        {reason}
                      </button>
                    ))}
                  </div>
                </div>

                {appealReply && (
                  <div className="relative mt-5 rounded-xl border border-[#d98a7c] bg-[#f9eae6] p-4">
                    <div
                      key={stampKey}
                      className="animate-stamp font-mono-code mb-2 inline-block rounded border-2 border-[#b91c1c] px-2 py-0.5 text-[11px] font-black tracking-wider text-[#b91c1c]"
                    >
                      {t.appealStamp}
                    </div>
                    <p className="m-0 text-xs leading-relaxed text-[#7c2315] sm:text-sm">
                      {appealReply}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleAppealSubmit}
                  disabled={appealLoading}
                  className="cursor-pointer rounded-xl bg-[#c6613f] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#b05232] active:scale-[0.98] disabled:opacity-60"
                >
                  {appealLoading ? t.appealReviewing : t.appealSubmit}
                </button>
                {appealCount > 0 && (
                  <span className="font-mono-code text-xs font-semibold text-[#7a7467]">
                    {t.appealCounterLabel}: {appealCount}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Dario-to-Human Translator Table */}
          <div id="satire-dict" className="mt-16">
            <div className="font-mono-code text-xs font-bold tracking-[0.12em] text-[#c6613f] uppercase">
              {t.dictEyebrow}
            </div>
            <h3 className="mt-2 font-serif-editorial text-2xl font-medium text-[#141413] sm:text-3xl">
              {t.dictTitle}
            </h3>

            <div className="mt-6 overflow-hidden rounded-2xl border border-[#d8d0c0] bg-[#f9f7f2]">
              <div className="hidden grid-cols-2 border-b border-[#ddd6c7] bg-[#ebe6db] px-6 py-3 text-xs font-bold tracking-wider text-[#6b675e] uppercase md:grid">
                <div>{t.dictColPr}</div>
                <div>{t.dictColTruth}</div>
              </div>
              <div className="divide-y divide-[#e3dccf]">
                {t.dictionary.map((row, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 gap-2 px-5 py-4 md:grid-cols-2 md:gap-8 md:px-6 md:py-5"
                  >
                    <div className="font-serif-editorial text-base text-[#4f4c45] italic">
                      {row.pr}
                    </div>
                    <div className="text-sm font-semibold leading-relaxed text-[#191918] sm:text-[15px]">
                      {row.truth}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Closing Editorial Footer */}
        <footer className="border-t border-[#d8d0c0] bg-[#ebe6db]">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 px-4 py-10 sm:flex-row sm:items-center sm:px-6">
            <div>
              <div dir="ltr" className="font-mono-code text-xs font-bold tracking-[0.16em] text-[#9c4c30]">
                DUANYD.COM · FUCK ANTHROPIC · FUCK DARIO
              </div>
              <p className="mt-2 text-sm text-[#4f4c45]">{t.footerQuote}</p>
            </div>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#191918] px-4 py-2.5 text-xs font-semibold text-[#f4f1ea] transition hover:bg-[#33322e]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              {t.footerBackTop}
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
