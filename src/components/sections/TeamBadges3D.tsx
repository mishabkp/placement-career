import { useState } from 'react';
import {
  BadgeCheck,
  Code2,
  MessageCircle,
  Phone,
  RotateCw,
  Sparkles,
} from 'lucide-react';
import { TEAM_MEMBERS, type TeamMember } from '../../data/team';

interface MemberProfileDetails {
  badgeId: string;
  accent: string;
  badgeText: string;
  strapColor: string;
  bio: string;
  stack: string[];
  contribution: string;
}

const MEMBER_DETAILS: Record<string, MemberProfileDetails> = {
  'Mishab KP': {
    badgeId: 'PP-01',
    accent: '#FFE600',
    badgeText: '#1A1A1A',
    strapColor: 'from-[#1E1C10] via-[#3A3520] to-[#1E1C10]',
    bio: 'Architected the full-stack React + FastAPI engine, Gemini AI evaluation pipelines, and interactive 3D campus modules.',
    stack: ['React 19', 'TypeScript', 'FastAPI', 'Gemini AI'],
    contribution: 'Full-Stack & AI Core',
  },
  'Shareef KC': {
    badgeId: 'PP-02',
    accent: '#00F5D4',
    badgeText: '#004D43',
    strapColor: 'from-[#062C27] via-[#0A4F46] to-[#062C27]',
    bio: 'Engineered cloud data workflows, placement analytics schemas, and role readiness benchmark datasets across branches.',
    stack: ['Python', 'SQL', 'Cloud', 'Analytics'],
    contribution: 'Data & Cloud Systems',
  },
  'Fina Nargees': {
    badgeId: 'PP-03',
    accent: '#FF6B6B',
    badgeText: '#FFFFFF',
    strapColor: 'from-[#3B1518] via-[#682228] to-[#3B1518]',
    bio: 'Crafted the cohesive design system, Figma prototypes, glassmorphic interfaces, and playful cartoon visual language.',
    stack: ['Figma', 'UI/UX', 'Tailwind', 'Motion'],
    contribution: 'Design & Visual Architecture',
  },
  'Vimal KT': {
    badgeId: 'PP-04',
    accent: '#9B5DE5',
    badgeText: '#FFFFFF',
    strapColor: 'from-[#22143B] via-[#3D226B] to-[#22143B]',
    bio: 'Led feature ideation, gamified learning concepts, UAT testing with 30+ engineering peers, and QA validation.',
    stack: ['Product', 'UAT QA', 'Gamification', 'Research'],
    contribution: 'Innovation & Quality',
  },
};

function TeamFlipBadge({ member, index }: { member: TeamMember; index: number }) {
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [imgError, setImgError] = useState(false);

  const meta = MEMBER_DETAILS[member.name] ?? {
    badgeId: `PP-0${index + 1}`,
    accent: '#FFE600',
    badgeText: '#1A1A1A',
    strapColor: 'from-[#1E1C10] via-[#3A3520] to-[#1E1C10]',
    bio: 'Core engineering team member at Placement Pal.',
    stack: ['Engineering', 'Placement Pal'],
    contribution: 'Core Builder',
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 16,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  const phoneClean = member.phone.replace(/[^0-9]/g, '');

  return (
    <div className="flex flex-col items-center group">
      {/* Hanging Lanyard Strap + Metallic Clip */}
      <div className="flex flex-col items-center select-none pointer-events-none">
        <div
          className={`w-7 h-7 bg-gradient-to-b ${meta.strapColor} rounded-t-sm shadow-inner border-x border-white/15 flex items-center justify-center`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#FFE600]/80" />
        </div>
        <div className="w-9 h-3.5 rounded-md bg-gradient-to-b from-neutral-300 via-neutral-400 to-neutral-500 border border-neutral-600/40 shadow-sm flex items-center justify-center -mt-0.5 z-10">
          <div className="w-4 h-1 rounded-full bg-neutral-700/70" />
        </div>
      </div>

      {/* 3D Interactive Tilt + Flip Stage */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => setFlipped((f) => !f)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setFlipped((f) => !f);
          }
        }}
        role="button"
        tabIndex={0}
        aria-label={`${member.name} ID badge — click to ${flipped ? 'show front' : 'flip and inspect details'}`}
        className="relative w-full h-[395px] cursor-pointer -mt-1 focus:outline-none"
        style={{ perspective: '1300px' }}
      >
        <div
          className="relative w-full h-full transition-transform duration-500 ease-out"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateX(${tilt.rx}deg) rotateY(${
              (flipped ? 180 : 0) + tilt.ry
            }deg)`,
          }}
        >
          {/* ══════════════ FRONT FACE: CRISP ID BADGE ══════════════ */}
          <div
            className={`absolute inset-0 rounded-[2rem] bg-white dark:bg-[#141822] border-2 border-[#CDC7AA]/55 dark:border-white/15 shadow-[0_20px_55px_-18px_rgba(30,28,16,0.28)] dark:shadow-[0_24px_60px_-18px_rgba(0,0,0,0.75)] p-5 flex flex-col justify-between overflow-hidden ${
              flipped ? 'pointer-events-none' : 'pointer-events-auto'
            }`}
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
            }}
          >
            {/* Dynamic cursor specular sheen */}
            <div
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: `radial-gradient(circle 190px at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.28), transparent 70%)`,
              }}
            />

            {/* Top Slot Cutout & Badge Header */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold tracking-widest text-[#7C775F] dark:text-[#8F8875]">
                {meta.badgeId}
              </span>
              {/* Physical Lanyard Punch Slot */}
              <div className="w-10 h-2 rounded-full bg-[#EFE8D5] dark:bg-[#0B0D12] border border-[#CDC7AA]/60 dark:border-white/15 shadow-inner" />
              <span
                className="w-2.5 h-2.5 rounded-full shadow-xs"
                style={{ backgroundColor: meta.accent }}
              />
            </div>

            {/* Portrait & Identity */}
            <div className="relative z-10 flex flex-col items-center text-center my-auto">
              <div
                className="relative w-28 h-28 rounded-3xl p-1 shadow-md mb-4 transition-transform duration-300 group-hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, ${meta.accent}, #FAF3DF 55%, #00F5D4)`,
                }}
              >
                <div className="w-full h-full rounded-[1.25rem] bg-[#FAF3DF] dark:bg-[#1A1F2E] overflow-hidden flex items-center justify-center relative">
                  <span className="font-heading text-3xl font-black text-[#1E1C10] dark:text-[#F5F0E1]">
                    {member.initial}
                  </span>
                  {!imgError && (
                    <img
                      src={member.image}
                      alt={member.name}
                      onError={() => setImgError(true)}
                      className="absolute inset-0 w-full h-full object-cover object-top"
                    />
                  )}
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <h3 className="font-heading text-lg font-black text-[#1E1C10] dark:text-[#F5F0E1]">
                  {member.name}
                </h3>
                <BadgeCheck className="h-4 w-4 text-[#00BFA5]" />
              </div>

              <span
                className="mt-1.5 px-3 py-1 rounded-full text-[11px] font-bold shadow-xs"
                style={{
                  backgroundColor: meta.accent,
                  color: meta.badgeText,
                }}
              >
                {member.role}
              </span>

              <p className="text-[11px] text-[#7C775F] dark:text-[#8F8875] font-semibold mt-2.5">
                {member.dept}
              </p>
            </div>

            {/* Bottom Direct Connect + Flip Row */}
            <div
              className="relative z-20 pt-3 border-t border-[#CDC7AA]/30 dark:border-white/10 flex items-center justify-between gap-2"
              onClick={(e) => e.stopPropagation()}
              onMouseDown={(e) => e.stopPropagation()}
              onPointerDown={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-1.5">
                <a
                  href={`https://wa.me/${phoneClean}`}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`WhatsApp ${member.name}`}
                  title={`WhatsApp ${member.name}`}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-[11px] font-bold shadow-xs transition-transform active:scale-95"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={`tel:${member.phone}`}
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`Call ${member.name}`}
                  title={`Call ${member.name}`}
                  className="p-1.5 rounded-full bg-[#FAF3DF] dark:bg-white/10 hover:bg-[#FFE600] text-[#1E1C10] dark:text-[#F5F0E1] hover:text-[#1A1A1A] border border-[#CDC7AA]/40 dark:border-white/15 transition-colors"
                >
                  <Phone className="h-3.5 w-3.5" />
                </a>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setFlipped(true);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#FAF3DF] dark:bg-white/10 hover:bg-[#FFE600]/30 text-[11px] font-bold text-[#6A5F00] dark:text-[#FFE600] cursor-pointer transition-colors"
              >
                <RotateCw className="h-3 w-3" />
                <span>Flip</span>
              </button>
            </div>
          </div>

          {/* ══════════════ BACK FACE: SPECS, STACK & CONTACT ══════════════ */}
          <div
            className={`absolute inset-0 rounded-[2rem] bg-[#161820] text-[#FAF3EB] border-2 p-5 flex flex-col justify-between overflow-hidden shadow-[0_24px_65px_-16px_rgba(0,0,0,0.7)] ${
              flipped ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
            style={{
              borderColor: `${meta.accent}55`,
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            {/* Accent Corner Glow */}
            <div
              className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full blur-2xl opacity-25"
              style={{ backgroundColor: meta.accent }}
            />

            {/* Back Top Bar */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-[#CDC7AA]">
                <Code2 className="h-3.5 w-3.5" style={{ color: meta.accent }} />
                <span>{meta.contribution}</span>
              </div>
              <span className="font-mono text-[10px] font-bold opacity-60">{meta.badgeId}</span>
            </div>

            {/* Bio & Stack */}
            <div className="relative z-10 space-y-4 my-auto text-left">
              <div>
                <h4 className="font-heading text-base font-black text-white">
                  {member.name}
                </h4>
                <p className="text-[11px] font-semibold mt-0.5" style={{ color: meta.accent }}>
                  {member.role}
                </p>
              </div>

              <p className="text-xs text-[#D5C3B3] leading-relaxed font-normal">
                {meta.bio}
              </p>

              <div className="space-y-1.5">
                <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#9A9484]">
                  <Sparkles className="h-3 w-3" style={{ color: meta.accent }} />
                  <span>Core Stack</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {meta.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full bg-white/[0.07] border border-white/10 text-[10px] font-semibold text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Direct Contact Actions + Flip Front */}
            <div
              className="relative z-20 pt-3 border-t border-white/10 flex items-center justify-between gap-2"
              onClick={(e) => e.stopPropagation()}
              onMouseDown={(e) => e.stopPropagation()}
              onPointerDown={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-2">
                <a
                  href={`https://wa.me/${phoneClean}`}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-[11px] font-bold transition-transform active:scale-95 shadow-sm"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={`tel:${member.phone}`}
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`Call ${member.name}`}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors border border-white/10"
                >
                  <Phone className="h-3.5 w-3.5" />
                </a>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setFlipped(false);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[10px] font-bold text-[#FFE600] cursor-pointer transition-colors"
              >
                <RotateCw className="h-3 w-3" />
                <span>Front</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TeamBadges3D() {
  return (
    <section className="py-16 px-4 sm:px-8 lg:px-12 xl:px-16 max-w-[1600px] mx-auto w-full">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="px-4 py-1.5 rounded-full bg-[#FAF3DF] dark:bg-[#12151E] text-[#6A5F00] dark:text-[#FFE600] font-black text-xs border border-[#CDC7AA]/40 dark:border-white/10 inline-block mb-3">
          MEET THE BUILDERS
        </span>
        <h2 className="font-heading text-3xl sm:text-4xl font-black text-[#1E1C10] dark:text-[#F5F0E1] tracking-tight">
          Core Development Team
        </h2>
        <p className="text-xs sm:text-sm text-[#4B4731] dark:text-[#C4BDA8] font-medium mt-1.5">
          Hover to tilt in 3D, and click any ID badge to flip and inspect stack &amp; contributions.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
        {TEAM_MEMBERS.map((member, index) => (
          <TeamFlipBadge key={member.name} member={member} index={index} />
        ))}
      </div>
    </section>
  );
}
