import React, { useState, useEffect, useMemo, useRef } from 'react';
import { PageHeader } from '../../components/shared/PageHeader';
import { useAuth } from '../../context/AuthContext';
import { Badge } from '../../components/ui/Badge';
import { apiService, type ChatMessage } from '../../services/api';
import {
  BookOpen,
  Sparkles,
  Send,
  RotateCcw,
  Loader2,
  AlertCircle,
} from 'lucide-react';

interface ChatEntry {
  sender: 'ai' | 'user';
  text: string;
  time: string;
  isError?: boolean;
}

const BRANCH_STARTER_PROMPTS: Record<string, string[]> = {
  CSE: [
    'Explain Event Loop in Node.js simply',
    'How does JWT authentication work?',
    'Compare B-Tree indexing vs Hash indexing in SQL',
    'When should I choose Monolith over Microservices?',
  ],
  ECE: [
    'Explain Priority Inversion in FreeRTOS',
    'How do 2-FF synchronizers prevent metastability?',
    'Compare I2C vs SPI bus protocols',
    'Explain Setup Time and Hold Time violations',
  ],
  MECH: [
    'Explain Maximum Material Condition (MMC) in GD&T',
    'When is Von Mises yield criterion used in FEA?',
    'How does Adaptive Clearing help in CNC machining?',
    'Worst-Case vs RSS tolerance stack-up',
  ],
  EEE: [
    'Explain Field-Oriented Control (FOC) in EV motors',
    'How does a DC-DC Buck-Boost converter work?',
    'Passive vs Active cell balancing in BMS',
    'Why are SiC MOSFETs preferred over IGBTs in EVs?',
  ],
  CIVIL: [
    'Compare Limit State vs Working Stress Method (IS 456)',
    'How does clash detection work in BIM Navisworks?',
    'Explain one-way vs two-way slab load distribution',
    'What is ductile detailing per IS 13920?',
  ],
};

const DEFAULT_FOLLOWUPS = [
  'Explain with a simple analogy',
  'Show a practical example',
  'How is this tested in placements?',
];

function renderFormattedText(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={i} className="font-bold text-[#1E1C10] dark:text-[#F5F0E1] dark:text-[#F5F0E1]">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={i} className="px-1.5 py-0.5 rounded bg-white/80 dark:bg-[#141822]/80 border border-[#CDC7AA]/40 dark:border-white/10 text-[11px] font-mono">
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

export default function LearningPage() {
  const { studentBranch } = useAuth();
  const branchKey = BRANCH_STARTER_PROMPTS[studentBranch] ? studentBranch : 'CSE';
  const starterPrompts = useMemo(
    () => BRANCH_STARTER_PROMPTS[branchKey] || BRANCH_STARTER_PROMPTS.CSE,
    [branchKey]
  );

  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<ChatEntry[]>([]);
  const [followUpSuggestions, setFollowUpSuggestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [lastFailedQuery, setLastFailedQuery] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const nowTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  // Reset conversation cleanly when student switches branch
  useEffect(() => {
    setMessages([]);
    setFollowUpSuggestions([]);
    setLastFailedQuery(null);
    setChatInput('');
  }, [branchKey]);

  // Keep latest message in view
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleResetChat = () => {
    if (isLoading) return;
    setMessages([]);
    setFollowUpSuggestions([]);
    setLastFailedQuery(null);
    setChatInput('');
  };

  const askGemini = async (query: string, appendUserBubble = true) => {
    const trimmed = query.trim();
    if (!trimmed || isLoading) return;

    setChatInput('');
    setLastFailedQuery(null);

    const history: ChatMessage[] = messages
      .filter((m) => !m.isError)
      .slice(-6)
      .map((m) => ({
        role: m.sender === 'user' ? 'user' : 'model',
        content: m.text,
      }));

    if (appendUserBubble) {
      setMessages((prev) => [
        ...prev.filter((m) => !m.isError),
        { sender: 'user', text: trimmed, time: nowTime() },
      ]);
    } else {
      setMessages((prev) => prev.filter((m) => !m.isError));
    }

    setIsLoading(true);
    try {
      const res = await apiService.chat(trimmed, history, 'learning', branchKey);
      apiService.trackActivity({
        activity_type: 'learning',
        summary: `Learning Assistant session: "${trimmed.slice(0, 80)}"`,
      });
      setMessages((prev) => [
        ...prev,
        { sender: 'ai', text: res.reply, time: nowTime() },
      ]);
      setFollowUpSuggestions(
        res.suggestions && res.suggestions.length > 0 ? res.suggestions : DEFAULT_FOLLOWUPS
      );
    } catch (err) {
      console.error('Learning assistant AI error:', err);
      setLastFailedQuery(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: 'Could not reach the AI service right now. If the server was sleeping, please tap Retry in a few seconds.',
          time: nowTime(),
          isError: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    askGemini(chatInput);
  };

  return (
    <div className="space-y-6 pb-12 w-full font-sans text-[#1E1C10] dark:text-[#F5F0E1]">
      <PageHeader
        title="AI Learning Assistant"
        description="Ask any engineering concept, coding doubt, or placement question and get clear, branch-tailored answers."
        icon={<BookOpen className="h-6 w-6 text-[#726600] dark:text-[#FFE600] dark:text-[#FFE600]" />}
        badge={<Badge variant="default">{branchKey} Track</Badge>}
        actions={
          messages.length > 0 && (
            <button
              type="button"
              onClick={handleResetChat}
              disabled={isLoading}
              className="px-4 py-2 bg-white dark:bg-[#141822] border border-[#CDC7AA]/60 dark:border-white/10 text-[#1E1C10] dark:text-[#F5F0E1] font-bold text-xs rounded-full shadow-xs hover:bg-[#FAF3DF] dark:hover:bg-[#181C28] transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              New Chat
            </button>
          )
        }
      />

      {/* Single Clean Minimal AI Chat Card */}
      <div className="bg-white dark:bg-[#141822] rounded-3xl border border-[#CDC7AA]/60 dark:border-white/10 shadow-xs flex flex-col min-h-[540px] max-h-[72vh] overflow-hidden">
        {/* Compact Top Bar */}
        <div className="px-6 py-4 border-b border-[#CDC7AA]/30 dark:border-white/10 bg-[#FAF3DF]/40 dark:bg-[#12151E]/40 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#6A5F00] dark:text-[#FFE600]" />
            <span className="text-xs sm:text-sm font-bold text-[#1E1C10] dark:text-[#F5F0E1]">
              {branchKey} Study Tutor
            </span>
          </div>
          <span className="text-[11px] font-semibold text-[#7C775F] dark:text-[#8F8875] dark:text-[#8F8875]">
            Powered by Gemini AI
          </span>
        </div>

        {/* Conversation Area */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center max-w-xl mx-auto py-8 space-y-5">
              <div className="w-12 h-12 rounded-2xl bg-[#FAF3DF] dark:bg-[#12151E] border border-[#CDC7AA]/50 dark:border-white/10 flex items-center justify-center text-[#6A5F00] dark:text-[#FFE600]">
                <Sparkles className="w-6 h-6" />
              </div>

              <div className="space-y-1.5">
                <h2 className="text-lg sm:text-xl font-black text-[#1E1C10] dark:text-[#F5F0E1] font-heading">
                  What would you like to learn today?
                </h2>
                <p className="text-xs sm:text-sm text-[#4B4731] dark:text-[#C4BDA8] dark:text-[#C4BDA8]">
                  Ask any doubt in <strong>{branchKey}</strong> concepts, problem-solving, or interview prep — or pick a starter topic below.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full pt-2">
                {starterPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => askGemini(prompt)}
                    disabled={isLoading}
                    className="p-3.5 rounded-2xl bg-[#FAF3DF]/60 dark:bg-[#12151E]/60 hover:bg-[#FAF3DF] dark:hover:bg-[#181C28] border border-[#CDC7AA]/50 dark:border-white/10 text-left text-xs font-bold text-[#1E1C10] dark:text-[#F5F0E1] transition-all cursor-pointer disabled:opacity-50"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div className="flex items-center gap-1.5 text-[10px] text-[#7C775F] dark:text-[#8F8875] mb-1 font-semibold">
                    <span>{m.sender === 'user' ? 'You' : 'AI Assistant'}</span>
                    <span>•</span>
                    <span>{m.time}</span>
                  </div>
                  <div
                    className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed max-w-2xl whitespace-pre-line ${
                      m.sender === 'user'
                        ? 'bg-[#FFE600] text-[#1E1C10] font-semibold rounded-tr-xs'
                        : m.isError
                        ? 'bg-[#FFF5F5] text-[#991B1B] border border-[#FCA5A5] rounded-tl-xs flex items-center gap-2.5'
                        : 'bg-[#FAF3DF] dark:bg-[#12151E] text-[#1E1C10] dark:text-[#F5F0E1] border border-[#CDC7AA]/50 dark:border-white/10 rounded-tl-xs'
                    }`}
                  >
                    {m.isError && <AlertCircle className="w-4 h-4 shrink-0" />}
                    <span>{m.sender === 'ai' && !m.isError ? renderFormattedText(m.text) : m.text}</span>
                    {m.isError && lastFailedQuery && (
                      <button
                        type="button"
                        onClick={() => askGemini(lastFailedQuery, false)}
                        className="ml-2 px-3 py-1 rounded-full bg-white dark:bg-[#141822] border border-[#FCA5A5] text-[#991B1B] text-[11px] font-bold hover:bg-[#FEE2E2] cursor-pointer shrink-0"
                      >
                        Retry
                      </button>
                    )}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex flex-col items-start">
                  <span className="text-[10px] text-[#7C775F] dark:text-[#8F8875] mb-1 font-semibold">
                    AI Assistant
                  </span>
                  <div className="px-4 py-3 rounded-2xl rounded-tl-xs bg-[#FAF3DF] dark:bg-[#12151E] border border-[#CDC7AA]/50 dark:border-white/10 text-xs text-[#4B4731] dark:text-[#C4BDA8] flex items-center gap-2">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-[#6A5F00] dark:text-[#FFE600] dark:text-[#FFE600]" />
                    <span>Thinking...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>

        {/* Bottom Composer & Follow-Up Suggestions */}
        <div className="p-4 sm:p-5 border-t border-[#CDC7AA]/30 dark:border-white/10 bg-white dark:bg-[#141822] space-y-3">
          {messages.length > 0 && followUpSuggestions.length > 0 && !isLoading && (
            <div className="flex flex-wrap gap-1.5">
              {followUpSuggestions.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => askGemini(prompt)}
                  className="px-3 py-1 rounded-full bg-[#FAF3DF] dark:bg-[#12151E] hover:bg-[#EEE8D4] dark:hover:bg-[#252B3D] text-[#4B4731] dark:text-[#C4BDA8] hover:text-[#1E1C10] dark:hover:text-[#F5F0E1] text-[11px] font-bold transition-colors border border-[#CDC7AA]/40 dark:border-white/10 cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              disabled={isLoading}
              placeholder={`Ask any ${branchKey} concept, code doubt, or interview question...`}
              className="flex-1 px-4 py-3 bg-[#FAF3DF]/70 dark:bg-[#12151E]/70 border border-[#CDC7AA]/50 dark:border-white/10 rounded-full text-xs sm:text-sm text-[#1E1C10] dark:text-[#F5F0E1] placeholder-[#7C775F] focus:outline-none focus:border-[#6A5F00] transition-colors font-medium disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={!chatInput.trim() || isLoading}
              className="w-11 h-11 rounded-full bg-[#FFE600] text-[#1E1C10] flex items-center justify-center hover:brightness-105 active:scale-95 transition-all shadow-xs shrink-0 cursor-pointer disabled:opacity-40"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
