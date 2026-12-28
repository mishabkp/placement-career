export type RapidFireCategory = 'ALL' | 'IT' | 'CORE' | 'HR';

export interface RapidFireCard {
  id: string;
  category: Exclude<RapidFireCategory, 'ALL'>;
  context: string;
  statement: string;
  isGood: boolean; // true = Green Flag (Right Swipe), false = Red Flag (Left Swipe)
  explanation: string;
}

export const RAPID_FIRE_CARDS: RapidFireCard[] = [
  {
    id: 'rf-1',
    category: 'HR',
    context: 'Resume Bullet',
    statement: 'Reduced API response time by 42% using Redis caching across 12k daily users.',
    isGood: true,
    explanation: 'Green Flag! Quantified impact + specific technology + clear outcome.',
  },
  {
    id: 'rf-2',
    category: 'HR',
    context: 'Interview Answer',
    statement: 'My biggest weakness? I honestly don’t have any weaknesses, I just work too hard.',
    isGood: false,
    explanation: 'Red Flag! Sounds rehearsed and lacks self-awareness. Share a real gap and how you improve it.',
  },
  {
    id: 'rf-3',
    category: 'IT',
    context: 'Resume Bullet',
    statement: 'Worked on a web project using HTML, CSS, JavaScript and helped the team.',
    isGood: false,
    explanation: 'Red Flag! Too vague — specify what you built, your role, and measurable results.',
  },
  {
    id: 'rf-4',
    category: 'IT',
    context: 'System Design',
    statement: 'Add database indexes on columns frequently used in WHERE and JOIN clauses.',
    isGood: true,
    explanation: 'Green Flag! Indexing hot query keys dramatically speeds up read lookups.',
  },
  {
    id: 'rf-5',
    category: 'CORE',
    context: 'ECE · VLSI',
    statement: 'Use a 2-flip-flop synchronizer when passing a single control signal across async clock domains.',
    isGood: true,
    explanation: 'Green Flag! Classic CDC best practice to reduce metastability risk.',
  },
  {
    id: 'rf-6',
    category: 'CORE',
    context: 'EEE · Power',
    statement: 'Leave power factor uncorrected in an industrial plant to save capacitor costs.',
    isGood: false,
    explanation: 'Red Flag! Poor power factor raises current, losses, and utility penalty charges.',
  },
  {
    id: 'rf-7',
    category: 'CORE',
    context: 'Mechanical · Design',
    statement: 'For ductile materials under multi-axial loading, apply Von Mises yield criterion.',
    isGood: true,
    explanation: 'Green Flag! Von Mises accurately predicts yielding in ductile metals.',
  },
  {
    id: 'rf-8',
    category: 'CORE',
    context: 'Civil · Structural',
    statement: 'Ignore curing time for concrete slabs to finish construction a week early.',
    isGood: false,
    explanation: 'Red Flag! Proper curing is vital for strength, hydration, and crack prevention.',
  },
  {
    id: 'rf-9',
    category: 'IT',
    context: 'Git Hygiene',
    statement: 'Commit API keys and database passwords directly to a public GitHub repo.',
    isGood: false,
    explanation: 'Red Flag! Always store secrets in `.env` files and keep them in `.gitignore`.',
  },
  {
    id: 'rf-10',
    category: 'HR',
    context: 'Behavioral Round',
    statement: 'Structure conflict stories using Situation, Task, Action, and measurable Result (STAR).',
    isGood: true,
    explanation: 'Green Flag! STAR keeps interview answers crisp, structured, and easy to grade.',
  },
  {
    id: 'rf-11',
    category: 'IT',
    context: 'DSA Practice',
    statement: 'State brute-force complexity first, then optimize step-by-step while thinking aloud.',
    isGood: true,
    explanation: 'Green Flag! Interviewers grade your problem-solving communication, not silent memorization.',
  },
  {
    id: 'rf-12',
    category: 'HR',
    context: 'Resume Formatting',
    statement: 'Use 4 bright neon fonts, progress bars for skills, and a 3-page fresher resume.',
    isGood: false,
    explanation: 'Red Flag! ATS parsers struggle with graphics and recruiters prefer a clean 1-page layout.',
  },
  {
    id: 'rf-13',
    category: 'CORE',
    context: 'ECE · Embedded',
    statement: 'Mark shared variables modified inside an ISR (Interrupt Service Routine) as `volatile`.',
    isGood: true,
    explanation: 'Green Flag! Prevents the compiler from optimizing away reads of hardware/ISR-changed data.',
  },
  {
    id: 'rf-14',
    category: 'CORE',
    context: 'Mechanical · QA',
    statement: 'Skip GD&T callouts on manufacturing drawings because machinists will guess tolerances.',
    isGood: false,
    explanation: 'Red Flag! Clear GD&T prevents assembly failures and costly rework.',
  },
  {
    id: 'rf-15',
    category: 'HR',
    context: 'Closing Questions',
    statement: 'Ask: "What does a great first 90 days look like for a fresher in this team?"',
    isGood: true,
    explanation: 'Green Flag! Shows genuine curiosity, ownership, and role readiness.',
  },
  {
    id: 'rf-16',
    category: 'IT',
    context: 'Backend Security',
    statement: 'Build SQL queries via string concatenation directly from user input.',
    isGood: false,
    explanation: 'Red Flag! Classic SQL injection vulnerability — always use parameterized queries.',
  },
];
