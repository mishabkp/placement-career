const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://placement-pal.onrender.com/api/v1';

// ── Token helpers ─────────────────────────────────────────────────────────────
export const getToken = (): string | null => localStorage.getItem('pp_token');
export const setToken = (t: string)       => localStorage.setItem('pp_token', t);
export const clearToken = ()              => localStorage.removeItem('pp_token');

const authHeaders = () => ({
  'Content-Type': 'application/json',
  ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
});

async function fetchAuthWithRetry(url: string, init: RequestInit): Promise<Response> {
  try {
    return await fetch(url, init);
  } catch {
    // Render free-tier backend may be cold-starting; retry once after 2s
    await new Promise((resolve) => setTimeout(resolve, 2000));
    try {
      return await fetch(url, init);
    } catch {
      throw new Error('Server is waking up or unreachable. Please wait a few seconds and try again.');
    }
  }
}

// ── Auth Interfaces ───────────────────────────────────────────────────────────
export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: 'student' | 'faculty';
  college: string;
  branch: string;
  department: string;
  target_role: string;
  github_username: string;
  linkedin_url: string;
  skills: string[];
}

export interface AuthResponse {
  access_token: string;
  user: AuthUser;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export interface ChatResponse {
  reply: string;
  suggestions: string[];
}

export interface ResumeParseResult {
  filename: string;
  pages: number;
  word_count: number;
  ats_score: number;
  detected_sections: string[];
  detected_skills: string[];
  preview_text: string;
  full_text: string;
  status: string;
}

export interface ResumeAnalysisResult {
  overall_score: number;
  section_scores: {
    experience: number;
    education: number;
    skills: number;
    projects: number;
    formatting: number;
  };
  strengths: string[];
  improvements: string[];
  ats_keywords_missing: string[];
  summary: string;
}

export interface SkillGapRoadmapItem {
  week: string;
  focus: string;
  resources: string[];
}

export interface SkillGapAnalysisResult {
  match_percentage: number;
  missing_skills: string[];
  priority_skills: string[];
  existing_relevant_skills: string[];
  estimated_weeks: number;
  roadmap: SkillGapRoadmapItem[];
  placement_tip: string;
}

export interface GithubAnalysisResult {
  username: string;
  github_data: {
    name: string | null;
    bio: string | null;
    public_repos: number;
    followers: number;
    following: number;
    avatar_url: string;
    html_url: string;
    top_languages: string[];
    total_stars: number;
  };
  ai_analysis: {
    profile_score: number;
    strengths: string[];
    improvements: string[];
    primary_languages: string[];
    placement_readiness: string;
    recommended_actions: string[];
  };
}

export interface CodeEvalResultItem {
  test_case_id: number;
  actual_output: string;
  passed: boolean;
  error?: string | null;
}

export interface CodeEvalResponse {
  compilation_error?: string | null;
  results?: CodeEvalResultItem[];
  output?: string;
  error?: string | null;
  console_output?: string;
}

export interface LinkedinOptimizationItem {
  section: string;
  priority: 'Critical' | 'High' | 'Medium' | 'Quick Win' | string;
  issue: string;
  action: string;
}

export interface LinkedinHeadlineOption {
  style: string;
  text: string;
}

export interface LinkedinChecklistItem {
  id: string;
  task: string;
  impact: string;
}

export interface LinkedinAnalysisResult {
  display_name: string;
  handle: string;
  profile_url: string;
  target_role: string;
  data_source: 'public_meta' | 'ai_audit';
  readiness_score: number;
  grade: string;
  summary: string;
  section_scores: {
    headline: number;
    keywords: number;
    about: number;
    featured: number;
    skills: number;
  };
  what_to_optimize: LinkedinOptimizationItem[];
  headline_options: LinkedinHeadlineOption[];
  about_draft: string;
  keywords_to_add: string[];
  featured_ideas: string[];
  checklist: LinkedinChecklistItem[];
}

export const apiService = {
  /** Health check */
  async checkHealth(): Promise<boolean> {
    try {
      const res = await fetch(`${API_BASE_URL}/health/`, { method: 'GET' });
      return res.ok;
    } catch {
      return false;
    }
  },

  // ── Auth ────────────────────────────────────────────────────────────────────

  /** Register new user */
  async register(name: string, email: string, password: string, role: 'student' | 'faculty' = 'student', college = '', branch = 'CSE'): Promise<AuthResponse> {
    const res = await fetchAuthWithRetry(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, role, college, branch }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || 'Registration failed');
    }
    return res.json();
  },

  /** Login user */
  async login(email: string, password: string, role?: 'student' | 'faculty'): Promise<AuthResponse> {
    const res = await fetchAuthWithRetry(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, ...(role ? { role } : {}) }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || 'Invalid email or password');
    }
    return res.json();
  },

  /** Get current logged-in user */
  async getMe(): Promise<AuthUser> {
    const res = await fetch(`${API_BASE_URL}/auth/me`, {
      method: 'GET',
      headers: authHeaders(),
    });
    if (!res.ok) throw new Error('Not authenticated');
    return res.json();
  },

  /** Update profile */
  async updateProfile(data: Partial<AuthUser>): Promise<AuthUser> {
    const res = await fetch(`${API_BASE_URL}/auth/profile`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Profile update failed');
    return res.json();
  },

  // ── AI Chat ─────────────────────────────────────────────────────────────────

  async chat(
    message: string,
    history: ChatMessage[] = [],
    context: 'interview' | 'resume' | 'career' | 'learning' = 'interview',
    branch?: string,
  ): Promise<ChatResponse> {
    const res = await fetch(`${API_BASE_URL}/ai/chat`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ message, history, context, ...(branch ? { branch } : {}) }),
    });
    if (!res.ok) throw new Error(`AI Chat failed: ${res.statusText}`);
    return res.json();
  },

  async evaluateCode(payload: {
    language: 'cpp' | 'java' | 'python' | 'javascript';
    code: string;
    function_name: string;
    test_cases?: Array<{ id: number; input: string; expected_output: string }>;
    custom_input?: string;
  }): Promise<CodeEvalResponse> {
    const res = await fetch(`${API_BASE_URL}/ai/evaluate-code`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Code evaluation failed: ${res.statusText}`);
    return res.json();
  },

  // ── Resume ──────────────────────────────────────────────────────────────────

  async parseResume(file: File): Promise<ResumeParseResult> {
    const formData = new FormData();
    formData.append('file', file);
    const token = getToken();
    const res = await fetch(`${API_BASE_URL}/resume/parse`, {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: formData,
    });
    if (!res.ok) throw new Error(`Resume parsing failed: ${res.statusText}`);
    return res.json();
  },

  async analyzeResume(resumeText: string, targetRole = 'Software Engineer'): Promise<ResumeAnalysisResult> {
    const res = await fetch(`${API_BASE_URL}/resume/analyze`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ resume_text: resumeText, target_role: targetRole }),
    });
    if (!res.ok) throw new Error(`Resume analysis failed: ${res.statusText}`);
    return res.json();
  },

  // ── Skill Gap ───────────────────────────────────────────────────────────────

  async analyzeSkillGap(currentSkills: string[], targetRole: string, experienceLevel = 'fresher'): Promise<SkillGapAnalysisResult> {
    const res = await fetch(`${API_BASE_URL}/skill-gap/analyze`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ current_skills: currentSkills, target_role: targetRole, experience_level: experienceLevel }),
    });
    if (!res.ok) throw new Error(`Skill gap analysis failed: ${res.statusText}`);
    return res.json();
  },

  // ── GitHub ──────────────────────────────────────────────────────────────────

  async analyzeGithub(username: string): Promise<GithubAnalysisResult> {
    const res = await fetch(`${API_BASE_URL}/github/analyze`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ username }),
    });
    if (!res.ok) throw new Error(`GitHub analysis failed: ${res.statusText}`);
    return res.json();
  },

  // ── LinkedIn ────────────────────────────────────────────────────────────────

  async analyzeLinkedin(payload: {
    query: string;
    target_role?: string;
    branch?: string;
    current_headline?: string;
    current_about?: string;
    skills?: string[];
  }): Promise<LinkedinAnalysisResult> {
    const res = await fetch(`${API_BASE_URL}/linkedin/analyze`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      return res.json();
    }

    // If remote Render backend hasn't deployed /linkedin/analyze yet (404/405), use live /ai/chat Gemini endpoint
    if (res.status === 404 || res.status === 405) {
      const cleaned = payload.query.trim();
      const urlMatch = cleaned.match(/linkedin\.com\/in\/([A-Za-z0-9\-_%]+)/i);
      const slug = urlMatch
        ? urlMatch[1]
        : !cleaned.includes(' ')
        ? cleaned.replace(/^in\//i, '').replace(/^@/, '')
        : cleaned.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      const displayName = urlMatch || !cleaned.includes(' ')
        ? slug.split(/[-_]+/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join(' ')
        : cleaned;
      const profileUrl =
        urlMatch || !cleaned.includes(' ')
          ? `https://www.linkedin.com/in/${slug}`
          : `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(cleaned)}`;
      const targetRole = payload.target_role || 'Software Engineer';

      const aiPrompt = `Return ONLY valid raw JSON (no markdown fences, no extra prose) auditing a LinkedIn profile.
Input: "${cleaned}"
Display Name: "${displayName}"
Handle: "${slug}"
Target Role: "${targetRole}"
Branch: "${payload.branch || 'CSE'}"
Current Headline: "${payload.current_headline || 'Not provided'}"
Current About: "${payload.current_about || 'Not provided'}"
Skills: "${(payload.skills || []).join(', ') || 'Not specified'}"

JSON schema:
{
  "display_name": "${displayName}",
  "handle": "${slug}",
  "profile_url": "${profileUrl}",
  "target_role": "${targetRole}",
  "data_source": "ai_audit",
  "readiness_score": <integer 0-100>,
  "grade": "<Needs Optimization | Good | Strong | Recruiter Ready>",
  "summary": "<2-sentence realistic audit summary>",
  "section_scores": { "headline": <0-100>, "keywords": <0-100>, "about": <0-100>, "featured": <0-100>, "skills": <0-100> },
  "what_to_optimize": [
    { "section": "<Headline|About|Featured|Skills|URL>", "priority": "<Critical|High|Medium>", "issue": "<specific gap>", "action": "<exact concrete fix>" }
  ],
  "headline_options": [
    { "style": "Recruiter Search", "text": "<under 220 chars>" },
    { "style": "Project Builder", "text": "<under 220 chars>" },
    { "style": "Concise Executive", "text": "<under 220 chars>" }
  ],
  "about_draft": "<2-3 short paragraphs tailored to ${displayName} for ${targetRole}>",
  "keywords_to_add": ["<kw1>", "<kw2>", "<kw3>", "<kw4>", "<kw5>", "<kw6>"],
  "featured_ideas": ["<idea1>", "<idea2>", "<idea3>"],
  "checklist": [
    { "id": "url", "task": "<actionable task>", "impact": "Quick Win" },
    { "id": "headline", "task": "<actionable task>", "impact": "Critical" },
    { "id": "about", "task": "<actionable task>", "impact": "High" },
    { "id": "featured", "task": "<actionable task>", "impact": "High" },
    { "id": "skills", "task": "<actionable task>", "impact": "Medium" }
  ]
}`;

      const chatRes = await this.chat(aiPrompt, [], 'career', payload.branch);
      const cleanedJson = chatRes.reply.replace(/^```(?:json)?/i, '').replace(/```$/i, '').trim();
      const jsonMatch = cleanedJson.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error('Could not parse AI LinkedIn audit response.');
      return JSON.parse(jsonMatch[0]) as LinkedinAnalysisResult;
    }

    const errBody = await res.json().catch(() => ({}));
    throw new Error(errBody.detail || `LinkedIn analysis failed: ${res.statusText}`);
  },

  // ── Student Activity Tracking ────────────────────────────────────────────────
  async trackActivity(payload: {
    activity_type: 'coding' | 'resume' | 'skill_gap' | 'interview' | 'learning' | 'github' | 'linkedin';
    summary: string;
    coding_solved_count?: number;
    coding_score?: number;
    ats_score?: number;
    skill_match?: number;
    github_score?: number;
    linkedin_score?: number;
  }): Promise<void> {
    if (!getToken()) return;
    try {
      await fetch(`${API_BASE_URL}/activity/track`, {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify(payload),
      });
    } catch {
      // Non-blocking: never break student UX if tracking fails
    }
  },

  // ── Admin / Faculty Dashboard ────────────────────────────────────────────────
  async getAdminDashboard(): Promise<AdminDashboardResponse> {
    const res = await fetch(`${API_BASE_URL}/admin/dashboard`, {
      headers: authHeaders(),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || 'Failed to load admin dashboard');
    }
    return res.json();
  },

  async getStudentActivity(studentId: number): Promise<StudentActivityLogResponse> {
    const res = await fetch(`${API_BASE_URL}/admin/students/${studentId}/activity`, {
      headers: authHeaders(),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || 'Failed to load student activity');
    }
    return res.json();
  },
};

export interface AdminStudentRecord {
  id: number;
  name: string;
  email: string;
  college: string;
  branch: string;
  target_role: string;
  skills: string[];
  login_count: number;
  last_login_at: string | null;
  last_active_at: string | null;
  created_at: string | null;
  coding_solved_count: number;
  coding_score: number;
  resume_analyzed: boolean;
  latest_ats_score: number | null;
  skill_gap_analyzed: boolean;
  latest_skill_match: number | null;
  interview_sessions: number;
  learning_sessions: number;
  github_analyzed: boolean;
  github_score: number | null;
  linkedin_analyzed: boolean;
  linkedin_score: number | null;
}

export interface AdminDashboardResponse {
  summary: {
    total_registered_students: number;
    logged_in_students: number;
    active_last_7_days: number;
    total_coding_solved: number;
    total_resumes_analyzed: number;
    total_skill_gaps_analyzed: number;
    total_interviews_done: number;
  };
  students: AdminStudentRecord[];
}

export interface StudentActivityLogItem {
  id: number;
  activity_type: string;
  summary: string;
  created_at: string | null;
}

export interface StudentActivityLogResponse {
  student_id: number;
  name: string;
  email: string;
  logs: StudentActivityLogItem[];
}
