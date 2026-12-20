import { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Users,
  Activity,
  Code2,
  FileCheck,
  Search,
  Download,
  RefreshCw,
  Eye,
  X,
  Clock,
  GraduationCap,
} from 'lucide-react';
import {
  apiService,
  type AdminDashboardResponse,
  type AdminStudentRecord,
  type StudentActivityLogItem,
} from '../../services/api';

function formatRelativeTime(iso: string | null): string {
  if (!iso) return 'Never';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return 'Never';
  const diffMs = Date.now() - date.getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString();
}

const ACTIVITY_LABELS: Record<string, string> = {
  login: 'Login',
  coding: 'Coding',
  resume: 'Resume',
  skill_gap: 'Skill Gap',
  interview: 'Interview',
  learning: 'Learning',
  github: 'GitHub',
  linkedin: 'LinkedIn',
};

export default function FacultyPortalPage() {
  const [data, setData] = useState<AdminDashboardResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [branchFilter, setBranchFilter] = useState('All');
  const [loginFilter, setLoginFilter] = useState<'logged_in' | 'all'>('logged_in');

  // Student activity detail modal
  const [selectedStudent, setSelectedStudent] = useState<AdminStudentRecord | null>(null);
  const [activityLogs, setActivityLogs] = useState<StudentActivityLogItem[]>([]);
  const [logsLoading, setLogsLoading] = useState(false);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiService.getAdminDashboard();
      setData(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load admin data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const handleOpenActivity = async (student: AdminStudentRecord) => {
    setSelectedStudent(student);
    setActivityLogs([]);
    setLogsLoading(true);
    try {
      const res = await apiService.getStudentActivity(student.id);
      setActivityLogs(res.logs);
    } catch {
      setActivityLogs([]);
    } finally {
      setLogsLoading(false);
    }
  };

  const filteredStudents = useMemo(() => {
    if (!data) return [];
    const q = searchQuery.trim().toLowerCase();
    return data.students.filter((s) => {
      if (loginFilter === 'logged_in' && s.login_count <= 0) return false;
      if (branchFilter !== 'All' && s.branch !== branchFilter) return false;
      if (q) {
        const matches =
          s.name.toLowerCase().includes(q) ||
          s.email.toLowerCase().includes(q) ||
          s.college.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });
  }, [data, searchQuery, branchFilter, loginFilter]);

  const handleExportCsv = () => {
    if (!filteredStudents.length) return;
    const headers =
      'Name,Email,Branch,College,Login Count,Last Login,Coding Solved,ATS Score,Skill Match %,Interviews,Learning Sessions\n';
    const rows = filteredStudents
      .map((s) =>
        [
          `"${s.name}"`,
          `"${s.email}"`,
          `"${s.branch}"`,
          `"${s.college}"`,
          s.login_count,
          `"${s.last_login_at ? new Date(s.last_login_at).toLocaleString() : 'Never'}"`,
          s.coding_solved_count,
          s.latest_ats_score ?? '-',
          s.latest_skill_match ?? '-',
          s.interview_sessions,
          s.learning_sessions,
        ].join(',')
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Student_Activity_${branchFilter}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const summary = data?.summary;

  return (
    <div className="space-y-6 animate-fade-in text-[#1E1C10] dark:text-[#F5F0E1]">
      {/* ─── HEADER ─── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#CDC7AA]/40 dark:border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF3DF] dark:bg-[#12151E] border border-[#CDC7AA]/50 dark:border-white/10 text-[11px] font-bold text-[#726600] dark:text-[#FFE600] uppercase tracking-wider mb-2">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Admin Portal</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E1C10] dark:text-[#F5F0E1] tracking-tight">
            Student Activity & Login Monitor
          </h1>
          <p className="text-xs sm:text-sm text-[#4B4731] dark:text-[#C4BDA8] mt-1">
            Real-time database view of student logins and platform work.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={loadDashboard}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF3DF] dark:bg-[#12151E] hover:bg-[#EEE8D4] dark:hover:bg-[#252B3D] border border-[#CDC7AA]/60 dark:border-white/10 text-xs font-bold text-[#1E1C10] dark:text-[#F5F0E1] transition-all disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-[#726600] dark:text-[#FFE600] ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
          <button
            onClick={handleExportCsv}
            disabled={!filteredStudents.length}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFE600] hover:bg-[#F2DA00] text-xs font-bold text-[#1E1C10] shadow-sm transition-all disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5 text-[#726600] dark:text-[#FFE600]" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* ─── ERROR BANNER ─── */}
      {error && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700 flex items-center justify-between">
          <span>{error}</span>
          <button onClick={loadDashboard} className="underline font-bold">
            Retry
          </button>
        </div>
      )}

      {/* ─── 4 MINIMAL REAL KPI CARDS ─── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-[#FAF3DF] dark:bg-[#12151E] border border-[#CDC7AA]/50 dark:border-white/10 space-y-1">
          <div className="flex items-center justify-between text-[#4B4731] dark:text-[#C4BDA8]">
            <span className="text-[11px] font-bold uppercase tracking-wider">Logged-In Students</span>
            <Users className="w-4 h-4 text-[#726600] dark:text-[#FFE600]" />
          </div>
          <div className="text-2xl sm:text-3xl font-black font-mono text-[#1E1C10] dark:text-[#F5F0E1]">
            {summary ? summary.logged_in_students : '—'}
          </div>
          <div className="text-[11px] text-[#726600] dark:text-[#FFE600] font-semibold">
            of {summary ? summary.total_registered_students : '—'} registered
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-[#FAF3DF] dark:bg-[#12151E] border border-[#CDC7AA]/50 dark:border-white/10 space-y-1">
          <div className="flex items-center justify-between text-[#4B4731] dark:text-[#C4BDA8]">
            <span className="text-[11px] font-bold uppercase tracking-wider">Active (7 Days)</span>
            <Activity className="w-4 h-4 text-[#726600] dark:text-[#FFE600]" />
          </div>
          <div className="text-2xl sm:text-3xl font-black font-mono text-[#1E1C10] dark:text-[#F5F0E1]">
            {summary ? summary.active_last_7_days : '—'}
          </div>
          <div className="text-[11px] text-[#4B4731] dark:text-[#C4BDA8] font-medium">Students active this week</div>
        </div>

        <div className="p-5 rounded-3xl bg-[#FAF3DF] dark:bg-[#12151E] border border-[#CDC7AA]/50 dark:border-white/10 space-y-1">
          <div className="flex items-center justify-between text-[#4B4731] dark:text-[#C4BDA8]">
            <span className="text-[11px] font-bold uppercase tracking-wider">Resumes & Skill Gaps</span>
            <FileCheck className="w-4 h-4 text-[#726600] dark:text-[#FFE600]" />
          </div>
          <div className="text-2xl sm:text-3xl font-black font-mono text-[#1E1C10] dark:text-[#F5F0E1]">
            {summary ? summary.total_resumes_analyzed : '—'}
          </div>
          <div className="text-[11px] text-[#4B4731] dark:text-[#C4BDA8] font-medium">
            {summary ? `${summary.total_skill_gaps_analyzed} skill gap checks` : 'Analyzed'}
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-[#FAF3DF] dark:bg-[#12151E] border border-[#CDC7AA]/50 dark:border-white/10 space-y-1">
          <div className="flex items-center justify-between text-[#4B4731] dark:text-[#C4BDA8]">
            <span className="text-[11px] font-bold uppercase tracking-wider">Coding & Interviews</span>
            <Code2 className="w-4 h-4 text-[#726600] dark:text-[#FFE600]" />
          </div>
          <div className="text-2xl sm:text-3xl font-black font-mono text-[#726600] dark:text-[#FFE600]">
            {summary ? summary.total_coding_solved : '—'}
          </div>
          <div className="text-[11px] text-[#4B4731] dark:text-[#C4BDA8] font-medium">
            {summary ? `${summary.total_interviews_done} AI interviews done` : 'Problems solved'}
          </div>
        </div>
      </div>

      {/* ─── FILTERS & STUDENT TABLE ─── */}
      <div className="rounded-3xl bg-[#FAF3DF] dark:bg-[#12151E] border border-[#CDC7AA]/50 dark:border-white/10 overflow-hidden shadow-sm">
        <div className="p-4 border-b border-[#CDC7AA]/40 dark:border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="text-xs font-bold text-[#4B4731] dark:text-[#C4BDA8]">
            Showing <span className="text-[#1E1C10] dark:text-[#F5F0E1]">{filteredStudents.length}</span> students
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Search */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#4B4731] dark:text-[#C4BDA8] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name or email..."
                className="pl-8 pr-3 py-1.5 rounded-xl bg-[#FFF9E9] dark:bg-[#0B0D12] border border-[#CDC7AA] dark:border-white/15 text-xs text-[#1E1C10] dark:text-[#F5F0E1] focus:outline-none focus:border-[#726600] w-52"
              />
            </div>

            {/* Branch */}
            <select
              value={branchFilter}
              onChange={(e) => setBranchFilter(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-[#FFF9E9] dark:bg-[#0B0D12] border border-[#CDC7AA] dark:border-white/15 text-xs font-semibold text-[#1E1C10] dark:text-[#F5F0E1] focus:outline-none"
            >
              <option value="All">All Branches</option>
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
              <option value="EEE">EEE</option>
              <option value="MECH">MECH</option>
              <option value="CIVIL">CIVIL</option>
            </select>

            {/* Login Filter */}
            <select
              value={loginFilter}
              onChange={(e) => setLoginFilter(e.target.value as 'logged_in' | 'all')}
              className="px-3 py-1.5 rounded-xl bg-[#FFF9E9] dark:bg-[#0B0D12] border border-[#CDC7AA] dark:border-white/15 text-xs font-semibold text-[#1E1C10] dark:text-[#F5F0E1] focus:outline-none"
            >
              <option value="logged_in">Logged In Only</option>
              <option value="all">All Registered</option>
            </select>
          </div>
        </div>

        {loading && !data ? (
          <div className="p-10 text-center text-xs font-semibold text-[#4B4731] dark:text-[#C4BDA8]">
            Loading real student data...
          </div>
        ) : filteredStudents.length === 0 ? (
          <div className="p-10 text-center space-y-1">
            <div className="text-sm font-bold text-[#1E1C10] dark:text-[#F5F0E1]">No matching students found</div>
            <p className="text-xs text-[#4B4731] dark:text-[#C4BDA8]">
              {loginFilter === 'logged_in'
                ? 'No students have logged in matching these filters yet.'
                : 'No registered students match these filters.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#EEE8D4]/60 text-[#4B4731] dark:text-[#C4BDA8] font-bold border-b border-[#CDC7AA]/40 dark:border-white/10 uppercase text-[10px] tracking-wider">
                  <th className="py-3 px-4">Student</th>
                  <th className="py-3 px-3">Branch</th>
                  <th className="py-3 px-3">Logins</th>
                  <th className="py-3 px-3">Coding</th>
                  <th className="py-3 px-3">Resume / Skill Gap</th>
                  <th className="py-3 px-3">AI Practice</th>
                  <th className="py-3 px-4 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#CDC7AA]/30 dark:divide-white/10 font-medium">
                {filteredStudents.map((std) => (
                  <tr key={std.id} className="hover:bg-white/50 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-bold text-[#1E1C10] dark:text-[#F5F0E1]">{std.name || 'Unnamed'}</div>
                      <div className="text-[11px] text-[#4B4731] dark:text-[#C4BDA8]">{std.email}</div>
                    </td>

                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded bg-[#EEE8D4] dark:bg-[#1E2332] text-[#726600] dark:text-[#FFE600] font-bold text-[10px]">
                        {std.branch}
                      </span>
                    </td>

                    <td className="py-3 px-3">
                      <div className="font-mono font-bold text-[#1E1C10] dark:text-[#F5F0E1]">
                        {std.login_count} {std.login_count === 1 ? 'login' : 'logins'}
                      </div>
                      <div className="text-[10px] text-[#4B4731] dark:text-[#C4BDA8]">
                        {formatRelativeTime(std.last_login_at)}
                      </div>
                    </td>

                    <td className="py-3 px-3">
                      <span className="font-mono font-bold text-[#1E1C10] dark:text-[#F5F0E1]">
                        {std.coding_solved_count} solved
                      </span>
                      {std.coding_score > 0 && (
                        <div className="text-[10px] text-[#726600] dark:text-[#FFE600] font-mono">
                          {std.coding_score} XP
                        </div>
                      )}
                    </td>

                    <td className="py-3 px-3 space-y-0.5">
                      <div className="text-[11px]">
                        ATS:{' '}
                        <span className="font-mono font-bold text-[#726600] dark:text-[#FFE600]">
                          {std.latest_ats_score !== null ? `${std.latest_ats_score}/100` : '—'}
                        </span>
                      </div>
                      <div className="text-[11px]">
                        Skill Match:{' '}
                        <span className="font-mono font-bold text-teal-800">
                          {std.latest_skill_match !== null ? `${std.latest_skill_match}%` : '—'}
                        </span>
                      </div>
                    </td>

                    <td className="py-3 px-3">
                      <div className="flex flex-wrap gap-1 text-[10px] font-semibold">
                        <span className="px-2 py-0.5 rounded-full bg-white dark:bg-[#141822] border border-[#CDC7AA]/50 dark:border-white/10">
                          {std.interview_sessions} interviews
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-white dark:bg-[#141822] border border-[#CDC7AA]/50 dark:border-white/10">
                          {std.learning_sessions} learning
                        </span>
                        {std.github_analyzed && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                            GitHub{std.github_score !== null ? ` ${std.github_score}` : ''}
                          </span>
                        )}
                        {std.linkedin_analyzed && (
                          <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
                            LinkedIn{std.linkedin_score !== null ? ` ${std.linkedin_score}` : ''}
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => handleOpenActivity(std)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white dark:bg-[#141822] hover:bg-[#FFE600] border border-[#CDC7AA]/60 dark:border-white/10 text-[11px] font-bold text-[#1E1C10] dark:text-[#F5F0E1] transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ─── STUDENT ACTIVITY MODAL ─── */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="max-w-lg w-full rounded-3xl bg-[#FFF9E9] dark:bg-[#0B0D12] border border-[#CDC7AA] dark:border-white/15 p-6 space-y-4 shadow-2xl max-h-[85vh] flex flex-col">
            <div className="flex items-start justify-between pb-3 border-b border-[#CDC7AA]/40 dark:border-white/10">
              <div>
                <h3 className="text-base font-extrabold text-[#1E1C10] dark:text-[#F5F0E1]">{selectedStudent.name}</h3>
                <p className="text-xs text-[#4B4731] dark:text-[#C4BDA8]">
                  {selectedStudent.email} • {selectedStudent.branch}
                  {selectedStudent.college ? ` • ${selectedStudent.college}` : ''}
                </p>
              </div>
              <button
                onClick={() => setSelectedStudent(null)}
                className="w-7 h-7 rounded-full bg-[#EEE8D4] dark:bg-[#1E2332] text-[#1E1C10] dark:text-[#F5F0E1] flex items-center justify-center hover:bg-[#CDC7AA]/60"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="p-2.5 rounded-2xl bg-[#FAF3DF] dark:bg-[#12151E] border border-[#CDC7AA]/40 dark:border-white/10">
                <div className="font-mono font-black text-base text-[#1E1C10] dark:text-[#F5F0E1]">
                  {selectedStudent.login_count}
                </div>
                <div className="text-[10px] text-[#4B4731] dark:text-[#C4BDA8] font-semibold">Logins</div>
              </div>
              <div className="p-2.5 rounded-2xl bg-[#FAF3DF] dark:bg-[#12151E] border border-[#CDC7AA]/40 dark:border-white/10">
                <div className="font-mono font-black text-base text-[#1E1C10] dark:text-[#F5F0E1]">
                  {selectedStudent.coding_solved_count}
                </div>
                <div className="text-[10px] text-[#4B4731] dark:text-[#C4BDA8] font-semibold">Coding Solved</div>
              </div>
              <div className="p-2.5 rounded-2xl bg-[#FAF3DF] dark:bg-[#12151E] border border-[#CDC7AA]/40 dark:border-white/10">
                <div className="font-mono font-black text-base text-[#726600] dark:text-[#FFE600]">
                  {selectedStudent.latest_ats_score !== null
                    ? `${selectedStudent.latest_ats_score}/100`
                    : '—'}
                </div>
                <div className="text-[10px] text-[#4B4731] dark:text-[#C4BDA8] font-semibold">ATS Score</div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#4B4731] dark:text-[#C4BDA8]">
                Recent Activity History
              </div>

              {logsLoading ? (
                <div className="py-8 text-center text-xs text-[#4B4731] dark:text-[#C4BDA8]">Loading activity...</div>
              ) : activityLogs.length === 0 ? (
                <div className="py-8 text-center text-xs text-[#4B4731] dark:text-[#C4BDA8]">
                  No activity recorded yet.
                </div>
              ) : (
                activityLogs.map((log) => (
                  <div
                    key={log.id}
                    className="p-3 rounded-2xl bg-[#FAF3DF] dark:bg-[#12151E] border border-[#CDC7AA]/40 dark:border-white/10 flex items-start justify-between gap-3 text-xs"
                  >
                    <div className="space-y-0.5">
                      <span className="inline-block px-2 py-0.5 rounded-full bg-[#FFE600]/50 text-[#726600] text-[10px] font-bold">
                        {ACTIVITY_LABELS[log.activity_type] || log.activity_type}
                      </span>
                      <p className="text-[#1E1C10] dark:text-[#F5F0E1] font-medium">{log.summary}</p>
                    </div>
                    <div className="text-[10px] text-[#4B4731] dark:text-[#C4BDA8] whitespace-nowrap flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{formatRelativeTime(log.created_at)}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
