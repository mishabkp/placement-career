import { useState, useRef } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  FileText,
  Layers,
  Loader2,
  Search,
  SlidersHorizontal,
  Sparkles,
  Target,
  AlertTriangle,
} from 'lucide-react';
import { Linkedin } from '../../components/icons/StitchIcons';
import { useAuth } from '../../context/AuthContext';
import { apiService, type LinkedinAnalysisResult } from '../../services/api';

type StudioTab = 'audit' | 'rewrites' | 'keywords';

function ScoreRing({ score }: { score: number }) {
  const clamped = Math.max(0, Math.min(100, score));
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;
  const strokeColor =
    clamped >= 80 ? '#00F5D4' : clamped >= 60 ? '#FFE600' : '#FF6B6B';

  return (
    <div className="relative w-28 h-28 flex items-center justify-center shrink-0">
      <svg className="w-28 h-28 -rotate-90" viewBox="0 0 104 104">
        <circle
          cx="52"
          cy="52"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="8"
        />
        <circle
          cx="52"
          cy="52"
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-stat text-2xl font-black text-white leading-none">
          {clamped}
        </span>
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mt-1">
          / 100
        </span>
      </div>
    </div>
  );
}

function getPriorityStyle(priority: string) {
  const p = priority.toLowerCase();
  if (p.includes('critical')) return 'bg-rose-500/15 text-rose-700 border-rose-300';
  if (p.includes('high')) return 'bg-amber-400/25 text-[#6A5F00] dark:text-[#FFE600] border-amber-400/50';
  if (p.includes('quick')) return 'bg-[#00F5D4]/25 text-[#006B5B] border-[#00F5D4]/50';
  return 'bg-slate-100 text-slate-700 border-slate-200';
}

export default function LinkedinPage() {
  const { user, studentBranch } = useAuth();

  const [query, setQuery] = useState(user.linkedin_url || user.name || '');
  const [targetRole, setTargetRole] = useState(
    user.target_role || (studentBranch === 'CSE' ? 'Full Stack Software Engineer' : `${studentBranch} Engineer`)
  );
  const [showOptionalContext, setShowOptionalContext] = useState(false);
  const [currentHeadline, setCurrentHeadline] = useState('');
  const [currentAbout, setCurrentAbout] = useState('');

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<LinkedinAnalysisResult | null>(null);

  const [activeTab, setActiveTab] = useState<StudioTab>('audit');
  const [editableHeadline, setEditableHeadline] = useState('');
  const [checkedTasks, setCheckedTasks] = useState<Record<string, boolean>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyTimerRef = useRef<number | null>(null);

  const copyText = async (text: string, key: string) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Fallback ignored if clipboard permission blocked
    }
  };

  const runAnalysis = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!query.trim()) {
      setErrorMsg('Enter a LinkedIn ID, profile URL, or full name to analyze.');
      return;
    }

    setLoading(true);
    setErrorMsg(null);

    try {
      const data = await apiService.analyzeLinkedin({
        query: query.trim(),
        target_role: targetRole.trim() || 'Software Engineer',
        branch: studentBranch,
        current_headline: currentHeadline.trim(),
        current_about: currentAbout.trim(),
        skills: user.skills || [],
      });

      setResult(data);
      setEditableHeadline(data.headline_options?.[0]?.text || '');
      setCheckedTasks({});
      setActiveTab('audit');
      apiService.trackActivity({
        activity_type: 'linkedin',
        summary: `Analyzed LinkedIn profile for ${targetRole.trim() || 'Software Engineer'} (Score: ${data.readiness_score}/100)`,
        linkedin_score: data.readiness_score,
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unable to analyze LinkedIn profile right now.';
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  const toggleChecklist = (id: string) => {
    setCheckedTasks((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const copyFullReport = () => {
    if (!result) return;
    const report = [
      `LinkedIn Optimization Report — ${result.display_name} (${result.target_role})`,
      `Readiness Score: ${result.readiness_score}/100 (${result.grade})`,
      `Profile: ${result.profile_url}`,
      '',
      `Summary: ${result.summary}`,
      '',
      'Top Optimizations:',
      ...result.what_to_optimize.map(
        (item, i) => `${i + 1}. [${item.section} · ${item.priority}] ${item.issue} -> Fix: ${item.action}`
      ),
      '',
      'Recommended Headlines:',
      ...result.headline_options.map((h) => `- (${h.style}) ${h.text}`),
      '',
      'Optimized About Draft:',
      result.about_draft,
      '',
      `Keywords to Add: ${result.keywords_to_add.join(', ')}`,
    ].join('\n');
    copyText(report, 'full-report');
  };

  const completedChecklistCount = result
    ? result.checklist.filter((c) => checkedTasks[c.id]).length
    : 0;

  return (
    <div className="space-y-6 pb-16 w-full font-sans text-[#1E1C10] dark:text-[#F5F0E1]">
      {/* ─── 1. EXECUTIVE COMMAND HEADER & SEARCH BAR ─── */}
      <section className="relative rounded-3xl bg-[#141820] text-white p-6 sm:p-8 shadow-xl border border-white/10 overflow-hidden">
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#0A66C2]/25 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 left-1/3 w-64 h-64 rounded-full bg-[#FFE600]/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-6">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#0A66C2] flex items-center justify-center shadow-lg shadow-[#0A66C2]/30 shrink-0">
                <Linkedin className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h1 className="font-heading text-xl sm:text-2xl font-black text-white tracking-tight">
                    LinkedIn Profile Analyzer
                  </h1>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[10px] font-bold uppercase tracking-wider text-[#00F5D4]">
                    AI Recruiter Audit
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                  Enter any LinkedIn ID, profile URL, or name to audit recruiter visibility and get exact fixes.
                </p>
              </div>
            </div>

            {result && (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={copyFullReport}
                  className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copiedKey === 'full-report' ? (
                    <Check className="h-3.5 w-3.5 text-[#00F5D4]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copiedKey === 'full-report' ? 'Report Copied' : 'Copy Full Plan'}</span>
                </button>
                <a
                  href={result.profile_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-[#0A66C2] hover:bg-[#004182] text-xs font-bold text-white flex items-center gap-1.5 transition-colors"
                >
                  <span>Open Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </div>

          {/* Main Input Form */}
          <form onSubmit={runAnalysis} className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              {/* LinkedIn ID / URL / Name */}
              <div className="md:col-span-6 relative">
                <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="LinkedIn ID, URL, or Name (e.g. mishab-kp or Mishab KP)"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/10 border border-white/15 text-sm font-medium text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FFE600] focus:bg-white/15 transition-all"
                />
              </div>

              {/* Target Role */}
              <div className="md:col-span-4 relative">
                <Target className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  placeholder="Target role (e.g. Full Stack SDE)"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/10 border border-white/15 text-sm font-medium text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#00F5D4] focus:bg-white/15 transition-all"
                />
              </div>

              {/* Analyze Button */}
              <div className="md:col-span-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-full min-h-[46px] px-5 py-3 rounded-xl bg-[#FFE600] hover:bg-[#DEC800] text-[#141820] font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-60 cursor-pointer shadow-md"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Auditing</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      <span>Analyze</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Optional Deep Context Toggle */}
            <div>
              <button
                type="button"
                onClick={() => setShowOptionalContext((v) => !v)}
                className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-300 hover:text-[#FFE600] transition-colors cursor-pointer"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>Add current headline or About bio (optional — improves accuracy)</span>
                {showOptionalContext ? (
                  <ChevronUp className="h-3.5 w-3.5" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" />
                )}
              </button>

              {showOptionalContext && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                      Current Headline
                    </label>
                    <input
                      type="text"
                      value={currentHeadline}
                      onChange={(e) => setCurrentHeadline(e.target.value)}
                      placeholder="Paste your existing LinkedIn headline..."
                      className="w-full px-3 py-2 rounded-lg bg-[#0D1017] border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#FFE600]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                      Current About / Bio Snippet
                    </label>
                    <input
                      type="text"
                      value={currentAbout}
                      onChange={(e) => setCurrentAbout(e.target.value)}
                      placeholder="Paste a summary of your About section..."
                      className="w-full px-3 py-2 rounded-lg bg-[#0D1017] border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#FFE600]"
                    />
                  </div>
                </div>
              )}
            </div>
          </form>

          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-rose-500/15 border border-rose-400/30 text-xs font-semibold text-rose-200 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0 text-rose-400" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>
      </section>

      {/* ─── 2. INITIAL STATE (BEFORE FIRST AUDIT) ─── */}
      {!result && !loading && (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              step: '01',
              title: 'Profile & URL Audit',
              desc: 'Parses your LinkedIn handle or name, checks custom URL hygiene, and evaluates profile readiness against your target role.',
              icon: Search,
              accent: 'bg-[#0A66C2]/10 text-[#0A66C2]',
            },
            {
              step: '02',
              title: 'Exact Optimization Fixes',
              desc: 'Pinpoints missing recruiter signals across Headline, About, Skills, and Featured projects — zero generic fluff.',
              icon: Layers,
              accent: 'bg-[#FFE600]/30 text-[#6A5F00]',
            },
            {
              step: '03',
              title: 'Copy-Ready Rewrites',
              desc: 'Generates 3 tailored headlines, a structured About bio, and high-signal keywords you can paste straight into LinkedIn.',
              icon: FileText,
              accent: 'bg-[#00F5D4]/25 text-[#006B5B]',
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.step}
                className="bg-white dark:bg-[#141822] rounded-3xl p-6 border border-[#CDC7AA]/40 dark:border-white/10 shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${card.accent}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-stat text-xs font-black text-[#7C775F] dark:text-[#8F8875]">
                    STEP {card.step}
                  </span>
                </div>
                <div>
                  <h2 className="font-heading text-base font-black text-[#1E1C10] dark:text-[#F5F0E1]">
                    {card.title}
                  </h2>
                  <p className="text-xs text-[#4B4731] dark:text-[#C4BDA8] mt-1.5 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </section>
      )}

      {/* ─── 3. LOADING SKELETON ─── */}
      {loading && (
        <div className="bg-white dark:bg-[#141822] rounded-3xl p-10 border border-[#CDC7AA]/40 dark:border-white/10 shadow-sm flex flex-col items-center justify-center text-center space-y-3">
          <Loader2 className="h-8 w-8 animate-spin text-[#0A66C2]" />
          <p className="font-heading text-sm font-black text-[#1E1C10] dark:text-[#F5F0E1]">
            Auditing profile signals for "{query}"...
          </p>
          <p className="text-xs text-[#7C775F] dark:text-[#8F8875]">
            Evaluating keyword match, headline structure, and role alignment for {targetRole}.
          </p>
        </div>
      )}

      {/* ─── 4. ANALYSIS WORKSPACE (2-COLUMN EDITORIAL LAYOUT) ─── */}
      {result && !loading && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT RAIL: SCORECARD + INTERACTIVE CHECKLIST */}
          <div className="lg:col-span-4 space-y-5">
            {/* Dark Scorecard */}
            <div className="rounded-3xl bg-[#141820] text-white p-6 shadow-lg border border-white/10 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/10 text-[10px] font-bold uppercase tracking-wider text-slate-300 mb-2">
                    {result.data_source === 'public_meta' ? 'Public Profile Parsed' : 'AI Profile Audit'}
                  </span>
                  <h2 className="font-heading text-lg font-black text-white truncate">
                    {result.display_name}
                  </h2>
                  <p className="text-xs text-slate-400 font-mono truncate">
                    in/{result.handle}
                  </p>
                  <p className="text-xs font-bold text-[#00F5D4] mt-1 truncate">
                    Target: {result.target_role}
                  </p>
                </div>
                <ScoreRing score={result.readiness_score} />
              </div>

              <div className="px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
                <span className="text-slate-400 font-semibold">Audit Rating</span>
                <span className="font-black text-[#FFE600]">{result.grade}</span>
              </div>

              {/* 5 Section Score Bars */}
              <div className="space-y-3 pt-1">
                {Object.entries(result.section_scores).map(([section, val]) => (
                  <div key={section} className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-bold">
                      <span className="capitalize text-slate-300">{section}</span>
                      <span className="font-stat text-white">{val}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${
                          val >= 80
                            ? 'bg-[#00F5D4]'
                            : val >= 60
                            ? 'bg-[#FFE600]'
                            : 'bg-[#FF6B6B]'
                        }`}
                        style={{ width: `${Math.max(4, Math.min(100, val))}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Checklist */}
            <div className="bg-white dark:bg-[#141822] rounded-3xl p-5 border border-[#CDC7AA]/40 dark:border-white/10 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-heading text-sm font-black text-[#1E1C10] dark:text-[#F5F0E1]">
                  Action Checklist
                </h3>
                <span className="font-stat text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#FAF3DF] dark:bg-[#12151E] text-[#6A5F00] dark:text-[#FFE600]">
                  {completedChecklistCount}/{result.checklist.length} Done
                </span>
              </div>

              <div className="space-y-2">
                {result.checklist.map((item) => {
                  const done = Boolean(checkedTasks[item.id]);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleChecklist(item.id)}
                      className={`w-full text-left p-3 rounded-2xl border transition-all flex items-start gap-2.5 cursor-pointer ${
                        done
                          ? 'bg-[#00F5D4]/10 border-[#006B5B]/30'
                          : 'bg-[#FAF3DF]/50 dark:bg-[#12151E]/50 border-[#CDC7AA]/30 dark:border-white/10 hover:bg-[#FAF3DF] dark:hover:bg-[#181C28]'
                      }`}
                    >
                      <CheckCircle2
                        className={`h-4 w-4 mt-0.5 shrink-0 ${
                          done ? 'text-[#006B5B] dark:text-[#00F5D4]' : 'text-[#CDC7AA]'
                        }`}
                      />
                      <div className="flex-1 min-w-0">
                        <p
                          className={`text-xs font-semibold leading-snug ${
                            done ? 'line-through text-[#7C775F] dark:text-[#8F8875]' : 'text-[#1E1C10] dark:text-[#F5F0E1]'
                          }`}
                        >
                          {item.task}
                        </p>
                        <span
                          className={`inline-block mt-1.5 text-[9.5px] font-bold px-2 py-0.5 rounded-full border ${getPriorityStyle(
                            item.impact
                          )}`}
                        >
                          {item.impact}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT STUDIO: TABBED OPTIMIZATION WORKSPACE */}
          <div className="lg:col-span-8 bg-white dark:bg-[#141822] rounded-3xl p-6 sm:p-7 border border-[#CDC7AA]/40 dark:border-white/10 shadow-sm space-y-6">
            {/* Clean Tab Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#CDC7AA]/30 dark:border-white/10">
              <div className="flex items-center gap-1.5 bg-[#FAF3DF] dark:bg-[#12151E] p-1 rounded-2xl border border-[#CDC7AA]/30 dark:border-white/10">
                {[
                  { id: 'audit' as const, label: 'What to Optimize' },
                  { id: 'rewrites' as const, label: 'Headline & About Rewrites' },
                  { id: 'keywords' as const, label: 'Keywords & Featured' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      activeTab === tab.id
                        ? 'bg-[#141820] text-white shadow-xs'
                        : 'text-[#4B4731] dark:text-[#C4BDA8] hover:text-[#1E1C10] dark:hover:text-[#F5F0E1]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* TAB 1: WHAT TO OPTIMIZE */}
            {activeTab === 'audit' && (
              <div className="space-y-5">
                <div className="p-4 rounded-2xl bg-[#FAF3DF]/80 dark:bg-[#12151E]/80 border border-[#CDC7AA]/40 dark:border-white/10">
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#6A5F00] dark:text-[#FFE600] block mb-1">
                    Recruiter Visibility Diagnosis
                  </span>
                  <p className="text-xs sm:text-sm text-[#1E1C10] dark:text-[#F5F0E1] font-medium leading-relaxed">
                    {result.summary}
                  </p>
                </div>

                <div className="space-y-3">
                  {result.what_to_optimize.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl border border-[#CDC7AA]/40 dark:border-white/10 bg-white dark:bg-[#141822] hover:border-[#1E1C10]/30 transition-colors space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-black text-[#1E1C10] dark:text-[#F5F0E1] uppercase tracking-wide">
                          {item.section}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${getPriorityStyle(
                            item.priority
                          )}`}
                        >
                          {item.priority}
                        </span>
                      </div>
                      <p className="text-xs text-[#7C775F] dark:text-[#8F8875] font-semibold">
                        <strong className="text-[#1E1C10] dark:text-[#F5F0E1]">Gap:</strong> {item.issue}
                      </p>
                      <div className="p-3 rounded-xl bg-[#00F5D4]/10 border border-[#006B5B]/20 text-xs text-[#004D40] font-semibold">
                        <strong>Recommended Fix:</strong> {item.action}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 2: HEADLINE & ABOUT REWRITES */}
            {activeTab === 'rewrites' && (
              <div className="space-y-6">
                {/* Editable Headline Workbench */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading text-sm font-black text-[#1E1C10] dark:text-[#F5F0E1]">
                      Ready-to-Use Headline Studio
                    </h3>
                    <span className="font-stat text-[11px] font-bold text-[#7C775F] dark:text-[#8F8875]">
                      {editableHeadline.length} / 220 chars
                    </span>
                  </div>

                  <div className="rounded-2xl bg-[#141820] p-4 space-y-3">
                    <textarea
                      value={editableHeadline}
                      onChange={(e) => setEditableHeadline(e.target.value)}
                      rows={2}
                      maxLength={220}
                      className="w-full bg-transparent text-white font-mono text-xs sm:text-sm focus:outline-none resize-none leading-relaxed"
                    />
                    <div className="flex items-center justify-between pt-2 border-t border-white/10">
                      <span className="text-[11px] text-slate-400">
                        Click any generated style below to load & customize
                      </span>
                      <button
                        type="button"
                        onClick={() => copyText(editableHeadline, 'headline')}
                        className="px-3.5 py-1.5 rounded-lg bg-[#FFE600] hover:bg-[#DEC800] text-[#141820] text-xs font-black flex items-center gap-1.5 cursor-pointer"
                      >
                        {copiedKey === 'headline' ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                        <span>{copiedKey === 'headline' ? 'Copied' : 'Copy Headline'}</span>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {result.headline_options.map((opt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setEditableHeadline(opt.text)}
                        className={`text-left p-3.5 rounded-2xl border transition-all flex flex-col justify-between gap-2 cursor-pointer ${
                          editableHeadline === opt.text
                            ? 'bg-[#FFE600]/20 border-[#6A5F00]'
                            : 'bg-[#FAF3DF]/50 dark:bg-[#12151E]/50 border-[#CDC7AA]/40 dark:border-white/10 hover:bg-[#FAF3DF] dark:hover:bg-[#181C28]'
                        }`}
                      >
                        <span className="text-[10px] font-black uppercase tracking-wider text-[#0A66C2]">
                          {opt.style}
                        </span>
                        <p className="text-xs text-[#1E1C10] dark:text-[#F5F0E1] font-medium leading-relaxed">
                          {opt.text}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* About Bio Rewrite */}
                <div className="space-y-2.5 pt-2 border-t border-[#CDC7AA]/30 dark:border-white/10">
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading text-sm font-black text-[#1E1C10] dark:text-[#F5F0E1]">
                      Optimized "About" Summary Draft
                    </h3>
                    <button
                      type="button"
                      onClick={() => copyText(result.about_draft, 'about')}
                      className="px-3 py-1.5 rounded-xl bg-[#FAF3DF] dark:bg-[#12151E] hover:bg-[#FFE600] border border-[#CDC7AA]/40 dark:border-white/10 text-xs font-bold text-[#1E1C10] dark:text-[#F5F0E1] flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      {copiedKey === 'about' ? (
                        <Check className="h-3.5 w-3.5 text-[#006B5B] dark:text-[#00F5D4]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copiedKey === 'about' ? 'Copied' : 'Copy Bio'}</span>
                    </button>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#FAF3DF]/70 dark:bg-[#12151E]/70 border border-[#CDC7AA]/40 dark:border-white/10 text-xs sm:text-sm text-[#1E1C10] dark:text-[#F5F0E1] leading-relaxed whitespace-pre-line font-medium">
                    {result.about_draft}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: KEYWORDS & FEATURED */}
            {activeTab === 'keywords' && (
              <div className="space-y-6">
                {/* Missing Keywords */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-heading text-sm font-black text-[#1E1C10] dark:text-[#F5F0E1]">
                        High-Signal Keywords to Add
                      </h3>
                      <p className="text-xs text-[#7C775F] dark:text-[#8F8875]">
                        Add these exact terms to your Skills, Headline, and Experience bullets for {result.target_role}.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyText(result.keywords_to_add.join(', '), 'keywords')}
                      className="px-3 py-1.5 rounded-xl bg-[#FAF3DF] dark:bg-[#12151E] hover:bg-[#FFE600] border border-[#CDC7AA]/40 dark:border-white/10 text-xs font-bold text-[#1E1C10] dark:text-[#F5F0E1] flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                    >
                      {copiedKey === 'keywords' ? (
                        <Check className="h-3.5 w-3.5 text-[#006B5B] dark:text-[#00F5D4]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copiedKey === 'keywords' ? 'Copied' : 'Copy All'}</span>
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {result.keywords_to_add.map((kw) => (
                      <span
                        key={kw}
                        className="px-3 py-1.5 rounded-full bg-[#0A66C2]/10 border border-[#0A66C2]/25 text-xs font-bold text-[#0A66C2]"
                      >
                        + {kw}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Featured Section Plan */}
                <div className="space-y-3 pt-4 border-t border-[#CDC7AA]/30 dark:border-white/10">
                  <h3 className="font-heading text-sm font-black text-[#1E1C10] dark:text-[#F5F0E1]">
                    What to Pin in LinkedIn "Featured" Section
                  </h3>
                  <div className="space-y-2.5">
                    {result.featured_ideas.map((idea, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-2xl bg-[#FAF3DF]/60 dark:bg-[#12151E]/60 border border-[#CDC7AA]/40 dark:border-white/10 flex items-start gap-3"
                      >
                        <span className="w-6 h-6 rounded-lg bg-[#141820] text-[#FFE600] font-stat text-xs font-black flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <p className="text-xs sm:text-sm text-[#1E1C10] dark:text-[#F5F0E1] font-medium leading-relaxed">
                          {idea}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
