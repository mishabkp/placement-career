import { useState, useEffect, useRef } from 'react';
import {
  SmartToy,
  AutoAwesome,
  Verified,
  CheckCircle2,
  TrendingUp,
  Github,
} from '../../components/icons/StitchIcons';
import {
  Star,
  ExternalLink,
  RefreshCw,
  AlertCircle,
  FolderGit2,
  Flame,
  FileCode2,
  Loader2,
  Search,
  Sparkles,
  Copy,
  Check,
  Lightbulb,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { apiService, type GithubAnalysisResult } from '../../services/api';

export default function GithubPage() {
  const { user } = useAuth();
  const [usernameInput, setUsernameInput] = useState(user.github_username || 'octocat');
  const [activeUsername, setActiveUsername] = useState(user.github_username || 'octocat');
  const [syncing, setSyncing] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [analysisData, setAnalysisData] = useState<GithubAnalysisResult | null>(null);
  const [aiToolMode, setAiToolMode] = useState<'bio' | 'readme' | null>(null);
  const [aiToolOutput, setAiToolOutput] = useState<string>('');
  const [aiToolLoading, setAiToolLoading] = useState(false);
  const [copiedOutput, setCopiedOutput] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = (msg: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToastMessage(msg);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 3000);
  };

  const runGithubAnalysis = async (userToQuery: string) => {
    if (!userToQuery.trim()) return;
    setSyncing(true);
    setAiToolOutput('');
    setAiToolMode(null);
    try {
      const data = await apiService.analyzeGithub(userToQuery.trim());
      setAnalysisData(data);
      setActiveUsername(data.username || userToQuery.trim());
      apiService.trackActivity({
        activity_type: 'github',
        summary: `Analyzed GitHub @${data.username || userToQuery.trim()} (Score: ${data.ai_analysis?.profile_score ?? 0}/100)`,
        github_score: data.ai_analysis?.profile_score,
      });
      showToast(`GitHub profile @${data.username || userToQuery} analyzed by Gemini AI!`);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to fetch GitHub profile';
      showToast(`Error: ${msg}`);
    } finally {
      setSyncing(false);
    }
  };

  const handleGenerateAiToolkit = async (mode: 'bio' | 'readme') => {
    if (aiToolLoading) return;
    setAiToolMode(mode);
    setAiToolLoading(true);
    setCopiedOutput(false);

    const langList = (analysisData?.github_data?.top_languages || []).join(', ') || 'General Software';
    const actionsText = (analysisData?.ai_analysis?.recommended_actions || []).join('; ');
    const prompt =
      mode === 'readme'
        ? `Create a clean, recruiter-ready GitHub Project README.md template tailored for @${activeUsername} (tech stack: ${langList}, ${analysisData?.github_data?.public_repos ?? 0} public repos). Include sections: Project Overview, Tech Stack, Architecture/Features, Setup Steps, and Live Demo placeholder. Return clean markdown text only.`
        : `Give 4 practical, concise GitHub profile tips & a ready-to-use GitHub Profile Bio for @${activeUsername} (tech stack: ${langList}, current AI recruiter notes: ${actionsText || 'needs stronger portfolio presentation'}). Cover: 1) Ready-to-copy 1-line Bio, 2) Which repos to pin & why, 3) Quick commit/profile polish tip. Keep under 160 words.`;

    try {
      const res = await apiService.chat(prompt, [], 'career');
      setAiToolOutput(res.reply);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to generate AI suggestions';
      setAiToolOutput('');
      setAiToolMode(null);
      showToast(`Error: ${msg}`);
    } finally {
      setAiToolLoading(false);
    }
  };

  const handleCopyOutput = async () => {
    if (!aiToolOutput) return;
    try {
      await navigator.clipboard.writeText(aiToolOutput);
      setCopiedOutput(true);
      showToast('Copied to clipboard!');
      window.setTimeout(() => setCopiedOutput(false), 2000);
    } catch {
      showToast('Unable to copy automatically — please copy from the box.');
    }
  };

  useEffect(() => {
    // Run initial analysis with user's github username if provided
    runGithubAnalysis(user.github_username || 'octocat');
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    runGithubAnalysis(usernameInput);
  };

  // Derive real stats from backend response (show 0 / placeholder until loaded)
  const gh = analysisData?.github_data;
  const ai = analysisData?.ai_analysis;
  const profileScore = ai?.profile_score ?? 0;
  const repoCount = gh?.public_repos ?? 0;
  const followerCount = gh?.followers ?? 0;
  const followingCount = gh?.following ?? 0;
  const topLanguages = gh?.top_languages ?? [];
  const totalStars = gh?.total_stars ?? 0;

  return (
    <div className="space-y-8 pb-16 w-full font-sans text-[#1E1C10] dark:text-[#F5F0E1]">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1A1A1A] text-[#FFE600] px-5 py-3 rounded-2xl shadow-2xl border border-[#FFE600]/40 flex items-center gap-3 animate-bounce">
          <SmartToy className="h-5 w-5 text-[#FFE600]" />
          <span className="text-xs font-bold text-white">{toastMessage}</span>
        </div>
      )}

      {/* ─── Top Bar: Title, Search, and Sync Action ─── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start md:items-center gap-3.5">
          <div className="w-14 h-14 rounded-2xl bg-[#FFE600] flex items-center justify-center shadow-md border border-[#CDC7AA]/40 dark:border-white/10 transition-transform hover:scale-105">
            <Github className="h-8 w-8 text-[#1A1A1A]" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-heading text-2xl sm:text-3xl font-black text-[#1E1C10] dark:text-[#F5F0E1] tracking-tight">
                GitHub Profile Analyzer
              </h1>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE600] text-[#1A1A1A] font-bold text-xs shadow-sm border border-[#CDC7AA]/30 dark:border-white/10">
                <span>AI Code Audit</span>
                <span>🐙</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#4B4731] dark:text-[#C4BDA8] font-medium mt-0.5">
              Live GitHub API integration & Gemini AI recruiter profile grading.
            </p>
          </div>
        </div>

        {/* Username Search Bar & Re-sync */}
        <form onSubmit={handleSearch} className="flex items-center gap-2 self-start md:self-auto flex-wrap">
          <div className="relative">
            <input
              type="text"
              value={usernameInput}
              onChange={(e) => setUsernameInput(e.target.value)}
              placeholder="Enter GitHub handle..."
              className="bg-white dark:bg-[#141822] border border-[#CDC7AA]/50 dark:border-white/10 rounded-full px-4 py-2 pl-8 text-xs font-bold text-[#1E1C10] dark:text-[#F5F0E1] focus:outline-none focus:border-[#6A5F00] shadow-sm w-44 sm:w-52"
            />
            <Search className="h-3.5 w-3.5 text-[#7C775F] dark:text-[#8F8875] absolute left-2.5 top-2.5" />
          </div>

          <button
            type="submit"
            disabled={syncing}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFE600] text-[#1E1C10] font-bold text-xs shadow-sm hover:brightness-105 transition-all active:scale-95 border border-[#CDC7AA]/40 dark:border-white/10 disabled:opacity-50 cursor-pointer"
          >
            {syncing ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[#1E1C10] dark:text-[#F5F0E1]" />
                <span>Auditing...</span>
              </>
            ) : (
              <>
                <RefreshCw className="h-3.5 w-3.5 text-[#1E1C10] dark:text-[#F5F0E1]" />
                <span>Audit Profile</span>
              </>
            )}
          </button>

          <a
            href={`https://github.com/${activeUsername}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white dark:bg-[#141822] text-[#1A1A1A] font-bold text-xs shadow-sm hover:bg-[#FAF3DF] dark:hover:bg-[#181C28] transition-all active:scale-95 border border-[#CDC7AA]/40 dark:border-white/10"
          >
            <span>View Profile</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </form>
      </div>

      {/* ─── Profile Bento Ribbon ─── */}
      <div className="w-full bg-white dark:bg-[#141822] rounded-3xl p-6 sm:p-7 shadow-sm border border-[#CDC7AA]/40 dark:border-white/10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 transition-all hover:shadow-md">
        <div className="flex items-center gap-4">
          <div className="relative">
            {gh?.avatar_url ? (
              <img
                src={gh.avatar_url}
                alt={activeUsername}
                className="w-18 h-18 sm:w-20 sm:h-20 rounded-3xl object-cover shadow-inner border border-[#CDC7AA]/40 dark:border-white/10"
              />
            ) : (
              <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-3xl bg-[#FFE600] text-[#1A1A1A] flex items-center justify-center font-heading text-3xl font-black shadow-inner border border-[#CDC7AA]/40 dark:border-white/10">
                {activeUsername[0]?.toUpperCase() || 'G'}
              </div>
            )}
            <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#00F5D4] flex items-center justify-center text-[#1A1A1A] shadow-sm">
              <CheckCircle2 className="h-4 w-4 text-[#006B5B] dark:text-[#00F5D4]" />
            </span>
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="font-heading text-xl sm:text-2xl font-black text-[#1E1C10] dark:text-[#F5F0E1]">
                {gh?.name || activeUsername}
              </h2>
              <span className="px-3 py-0.5 rounded-full bg-[#FAF3DF] dark:bg-[#12151E] text-[#006B5B] dark:text-[#00F5D4] font-bold text-xs border border-[#CDC7AA]/30 dark:border-white/10">
                @{activeUsername}
              </span>
              <span className="px-3 py-0.5 rounded-full bg-[#FFE600]/30 text-[#6A5F00] font-bold text-xs">
                {user.track || 'Tier-1 SDE Track'}
              </span>
            </div>
            <p className="text-xs text-[#4B4731] dark:text-[#C4BDA8] font-medium mt-1">
              {gh?.bio || 'Software Engineer • Open Source Contributor • Placement Ready'}
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-xs font-semibold text-[#7C775F] dark:text-[#8F8875]">
              <span><strong>{followerCount}</strong> Followers</span>
              <span><strong>{followingCount}</strong> Following</span>
              <span><strong>{repoCount}</strong> Repositories</span>
              <span>Top Skills: {topLanguages.join(', ')}</span>
            </div>
          </div>
        </div>

        {/* Quick Stats Chip Cluster */}
        <div className="flex items-center gap-3 self-stretch lg:self-auto justify-end">
          <div className="px-5 py-3 rounded-2xl bg-[#FAF3DF] dark:bg-[#12151E] flex flex-col items-center justify-center border border-[#CDC7AA]/30 dark:border-white/10">
            <span className="font-heading text-xl font-black text-[#6A5F00] dark:text-[#FFE600]">{totalStars}</span>
            <span className="text-[11px] font-bold text-[#7C775F] dark:text-[#8F8875]">Repo Stars</span>
          </div>
          <div className="px-5 py-3 rounded-2xl bg-[#FAF3DF] dark:bg-[#12151E] flex flex-col items-center justify-center border border-[#CDC7AA]/30 dark:border-white/10">
            <span className="font-heading text-xl font-black text-[#006B5B] dark:text-[#00F5D4]">{profileScore}%</span>
            <span className="text-[11px] font-bold text-[#7C775F] dark:text-[#8F8875]">Recruiter Score</span>
          </div>
        </div>
      </div>

      {/* ─── Core Metric Cards (4-Column Bento) ─── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card 1: Profile Strength */}
        <div className="bg-white dark:bg-[#141822] rounded-3xl p-6 shadow-sm border border-[#CDC7AA]/40 dark:border-white/10 flex flex-col justify-between hover:shadow-md transition-all">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#7C775F] dark:text-[#8F8875]">
                AI Recruiter Score
              </span>
              <AutoAwesome className="h-4 w-4 text-[#6A5F00] dark:text-[#FFE600]" />
            </div>
            <div className="my-2">
              <div className="flex items-baseline gap-1">
                <span className="font-heading text-4xl font-black text-[#1E1C10] dark:text-[#F5F0E1]">{profileScore}</span>
                <span className="text-xs font-bold text-[#7C775F] dark:text-[#8F8875]">/ 100</span>
              </div>
              <div className="w-full h-3 rounded-full bg-[#FAF3DF] dark:bg-[#12151E] mt-2 overflow-hidden">
                <div
                  className="h-full bg-[#FFE600] rounded-full transition-all duration-1000"
                  style={{ width: `${Math.min(100, profileScore)}%` }}
                />
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between text-xs font-bold pt-2 border-t border-[#CDC7AA]/20 dark:border-white/10">
            <span className="text-[#006B5B] dark:text-[#00F5D4] flex items-center gap-1">
              <Verified className="h-3.5 w-3.5" />
              {profileScore >= 75 ? 'Placement Ready' : 'In Progress'}
            </span>
            <span className="text-[#7C775F] dark:text-[#8F8875]">Tier-1 Target</span>
          </div>
        </div>

        {/* Card 2: Public Repos */}
        <div className="bg-white dark:bg-[#141822] rounded-3xl p-6 shadow-sm border border-[#CDC7AA]/40 dark:border-white/10 flex flex-col justify-between hover:shadow-md transition-all">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#7C775F] dark:text-[#8F8875]">
                Public Repos
              </span>
              <FolderGit2 className="h-4 w-4 text-[#006B5B] dark:text-[#00F5D4]" />
            </div>
            <div className="my-2">
              <div className="flex items-baseline gap-1">
                <span className="font-heading text-4xl font-black text-[#1E1C10] dark:text-[#F5F0E1]">{repoCount}</span>
                <span className="text-xs font-bold text-[#7C775F] dark:text-[#8F8875]">repositories</span>
              </div>
              <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                {topLanguages.slice(0, 3).map((l) => (
                  <span key={l} className="px-2.5 py-0.5 rounded-full bg-[#26FEDC] text-[#007261] font-bold text-[10px]">
                    {l}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="text-xs font-bold text-[#7C775F] dark:text-[#8F8875] pt-2 border-t border-[#CDC7AA]/20 dark:border-white/10 flex items-center gap-1">
            <Star className="h-3.5 w-3.5 text-[#6A5F00] dark:text-[#FFE600]" /> {totalStars} stars earned
          </div>
        </div>

        {/* Card 3: Community Impact */}
        <div className="bg-white dark:bg-[#141822] rounded-3xl p-6 shadow-sm border border-[#CDC7AA]/40 dark:border-white/10 flex flex-col justify-between hover:shadow-md transition-all">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#7C775F] dark:text-[#8F8875]">
                Network / Followers
              </span>
              <Flame className="h-4 w-4 text-[#FF6B6B]" />
            </div>
            <div className="my-2">
              <div className="flex items-baseline gap-1">
                <span className="font-heading text-4xl font-black text-[#1E1C10] dark:text-[#F5F0E1]">{followerCount}</span>
                <span className="text-xs font-bold text-[#7C775F] dark:text-[#8F8875]">followers</span>
              </div>
              <div className="flex items-center gap-1 text-[#006B5B] dark:text-[#00F5D4] font-bold text-xs mt-2">
                <TrendingUp className="h-4 w-4" />
                <span>Active Developer Profile</span>
              </div>
            </div>
          </div>
          <div className="text-xs font-bold text-[#7C775F] dark:text-[#8F8875] pt-2 border-t border-[#CDC7AA]/20 dark:border-white/10">
            Open Source Standing
          </div>
        </div>

        {/* Card 4: Readiness Verdict */}
        <div className="bg-white dark:bg-[#141822] rounded-3xl p-6 shadow-sm border border-[#CDC7AA]/40 dark:border-white/10 flex flex-col justify-between hover:shadow-md transition-all">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#7C775F] dark:text-[#8F8875]">
                Placement Status
              </span>
              <FileCode2 className="h-4 w-4 text-[#6A5F00] dark:text-[#FFE600]" />
            </div>
            <div className="my-2">
              <div className="flex items-baseline gap-1">
                <span className="font-heading text-xl font-black text-[#1E1C10] dark:text-[#F5F0E1]">
                  {profileScore >= 75 ? 'Strong Candidate' : 'Developing'}
                </span>
              </div>
              <p className="text-[11px] text-[#4B4731] dark:text-[#C4BDA8] mt-2 line-clamp-2">
                {ai?.placement_readiness || 'Profile shows positive technical signals for campus recruiters.'}
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between text-xs font-bold pt-2 border-t border-[#CDC7AA]/20 dark:border-white/10">
            <span className="text-[#006B5B] dark:text-[#00F5D4] flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5" /> Verified by Gemini
            </span>
          </div>
        </div>
      </div>

      {/* ─── AI Recruiter Insights: Strengths & Improvements ─── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-[#141822] rounded-3xl p-6 sm:p-7 shadow-sm border border-[#CDC7AA]/40 dark:border-white/10 space-y-3">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-[#16A34A]" />
            <h3 className="font-heading text-lg font-black text-[#1E1C10] dark:text-[#F5F0E1]">
              Key Profile Strengths
            </h3>
          </div>
          <ul className="space-y-2 text-xs text-[#4B4731] dark:text-[#C4BDA8]">
            {(ai?.strengths || [
              'Clear repository organization with modern frameworks',
              'Consistent commit patterns demonstrating technical discipline',
              'Relevant tech stack alignment with current placement benchmarks',
            ]).map((s, idx) => (
              <li key={idx} className="flex items-start gap-2 bg-[#D4EDDA]/30 p-2.5 rounded-xl border border-[#28A745]/20">
                <span className="text-[#16A34A] font-bold mt-0.5">•</span>
                <span className="font-medium text-[#1E1C10] dark:text-[#F5F0E1]">{s}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white dark:bg-[#141822] rounded-3xl p-6 sm:p-7 shadow-sm border border-[#CDC7AA]/40 dark:border-white/10 space-y-3">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-[#B45309]" />
            <h3 className="font-heading text-lg font-black text-[#1E1C10] dark:text-[#F5F0E1]">
              Recommended Recruiter Optimizations
            </h3>
          </div>
          <ul className="space-y-2 text-xs text-[#4B4731] dark:text-[#C4BDA8]">
            {(ai?.improvements || [
              'Add system architecture diagrams and live demo links to flagship repos',
              'Document setup guides and API request/response samples in READMEs',
              'Increase unit test coverage badges (Jest/PyTest) in core repositories',
            ]).map((imp, idx) => (
              <li key={idx} className="flex items-start gap-2 bg-[#FFF3CD]/40 p-2.5 rounded-xl border border-[#FFC107]/30">
                <span className="text-[#B45309] font-bold mt-0.5">•</span>
                <span className="font-medium text-[#1E1C10] dark:text-[#F5F0E1]">{imp}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ─── AI Recruiter Action Plan & Real GitHub Toolkit ─── */}
      <div className="bg-[#FAF3DF] dark:bg-[#12151E] p-6 sm:p-7 rounded-3xl border border-[#CDC7AA]/60 dark:border-white/10 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#FFE600] flex items-center justify-center text-[#1A1A1A] shrink-0 border border-[#CDC7AA]/40 dark:border-white/10 shadow-xs">
              <Sparkles className="h-5 w-5 text-[#6A5F00] dark:text-[#FFE600]" />
            </div>
            <div>
              <span className="text-[11px] font-extrabold text-[#6A5F00] dark:text-[#FFE600] uppercase tracking-wider">
                Gemini AI Action Plan & GitHub Toolkit
              </span>
              <h3 className="font-heading text-lg font-black text-[#1E1C10] dark:text-[#F5F0E1]">
                Next Steps for @{activeUsername}
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleGenerateAiToolkit('bio')}
              disabled={aiToolLoading}
              className="px-4 py-2 rounded-full bg-white dark:bg-[#141822] text-[#1E1C10] dark:text-[#F5F0E1] border border-[#CDC7AA]/60 dark:border-white/10 font-bold text-xs hover:bg-[#EEE8D4] dark:hover:bg-[#252B3D] transition-all cursor-pointer disabled:opacity-50 flex items-center gap-1.5"
            >
              {aiToolLoading && aiToolMode === 'bio' ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Lightbulb className="h-3.5 w-3.5 text-[#6A5F00] dark:text-[#FFE600]" />
              )}
              <span>AI Bio & Pinning Tips</span>
            </button>

            <button
              type="button"
              onClick={() => handleGenerateAiToolkit('readme')}
              disabled={aiToolLoading}
              className="px-4 py-2 rounded-full bg-[#1A1A1A] text-white font-bold text-xs hover:bg-black transition-all cursor-pointer disabled:opacity-50 flex items-center gap-1.5 shadow-xs"
            >
              {aiToolLoading && aiToolMode === 'readme' ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Sparkles className="h-3.5 w-3.5 text-[#FFE600]" />
              )}
              <span>Generate Real README.md</span>
            </button>
          </div>
        </div>

        {/* All 3 AI Recommended Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {(ai?.recommended_actions && ai.recommended_actions.length > 0
            ? ai.recommended_actions
            : [
                'Pin your top 4 original projects with live demo URLs on your GitHub profile.',
                'Add clear READMEs with tech stack, setup instructions, and screenshots.',
                'Keep commit history consistent and showcase your strongest language.',
              ]
          ).map((action, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-[#141822] p-4 rounded-2xl border border-[#CDC7AA]/50 dark:border-white/10 space-y-1.5"
            >
              <span className="inline-block text-[10px] font-black text-[#6A5F00] bg-[#FFE600]/40 px-2 py-0.5 rounded-full">
                Action 0{idx + 1}
              </span>
              <p className="text-xs text-[#1E1C10] dark:text-[#F5F0E1] font-medium leading-relaxed">{action}</p>
            </div>
          ))}
        </div>

        {/* Quick Recruiter Checklist Strip */}
        <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-[#4B4731] dark:text-[#C4BDA8]">
          <span className="font-bold text-[#1E1C10] dark:text-[#F5F0E1]">Recruiter Tips:</span>
          {[
            'Pin 4–6 flagship repos',
            'Include live demo links',
            'Write clean setup steps in README',
            'Keep profile bio specific to target role',
          ].map((tip) => (
            <span
              key={tip}
              className="px-2.5 py-1 rounded-full bg-white/80 dark:bg-[#141822]/80 border border-[#CDC7AA]/40 dark:border-white/10 font-semibold"
            >
              ✓ {tip}
            </span>
          ))}
        </div>

        {/* Live Gemini Generated Output Box */}
        {(aiToolLoading || aiToolOutput) && (
          <div className="bg-white dark:bg-[#141822] rounded-2xl border border-[#CDC7AA]/60 dark:border-white/10 p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-[#CDC7AA]/30 dark:border-white/10 pb-2.5">
              <span className="text-xs font-bold text-[#1E1C10] dark:text-[#F5F0E1] flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-[#6A5F00] dark:text-[#FFE600]" />
                {aiToolMode === 'readme'
                  ? `AI-Generated README.md Template for @${activeUsername}`
                  : `AI Profile Bio & Pinning Tips for @${activeUsername}`}
              </span>
              {aiToolOutput && !aiToolLoading && (
                <button
                  type="button"
                  onClick={handleCopyOutput}
                  className="px-3 py-1 rounded-full bg-[#FAF3DF] dark:bg-[#12151E] hover:bg-[#EEE8D4] dark:hover:bg-[#252B3D] text-[#1E1C10] dark:text-[#F5F0E1] text-[11px] font-bold flex items-center gap-1 border border-[#CDC7AA]/50 dark:border-white/10 cursor-pointer"
                >
                  {copiedOutput ? (
                    <>
                      <Check className="h-3 w-3 text-[#006B5B] dark:text-[#00F5D4]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </button>
              )}
            </div>

            {aiToolLoading ? (
              <div className="flex items-center gap-2 text-xs text-[#4B4731] dark:text-[#C4BDA8] py-4">
                <Loader2 className="h-4 w-4 animate-spin text-[#6A5F00] dark:text-[#FFE600]" />
                <span>Generating with Gemini AI...</span>
              </div>
            ) : (
              <pre className="text-xs text-[#1E1C10] dark:text-[#F5F0E1] whitespace-pre-wrap font-mono bg-[#FAF3DF]/50 dark:bg-[#12151E]/50 p-4 rounded-xl border border-[#CDC7AA]/30 dark:border-white/10 overflow-x-auto max-h-80 leading-relaxed">
                {aiToolOutput}
              </pre>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
