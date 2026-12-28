import { useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Award,
  Check,
  Copy,
  Download,
  ExternalLink,
  Share2,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface RoadmapCertificateSectionProps {
  trackTitle: string;
  branch: string;
  progressPercent: number;
  completedSubtasks: number;
  totalSubtasks: number;
}

function makeCertificateId(name: string, track: string): string {
  const seed = `${name}-${track}`;
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 999999;
  }
  const padded = String(Math.abs(hash) + 100000).slice(0, 6);
  return `PP-2026-${padded}`;
}

export function RoadmapCertificateSection({
  trackTitle,
  branch,
  progressPercent,
  completedSubtasks,
  totalSubtasks,
}: RoadmapCertificateSectionProps) {
  const { user } = useAuth();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [studentName, setStudentName] = useState(user?.name || '');
  const [collegeName, setCollegeName] = useState(
    (user as { college?: string } | null)?.college || 'MGM College of Engineering, Valanchery'
  );
  const [selectedBranch, setSelectedBranch] = useState(branch || 'CSE');
  const [customTrack, setCustomTrack] = useState(trackTitle || 'Career Readiness Roadmap');
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const displayName = studentName.trim() || 'Your Name Here';
  const displayCollege = collegeName.trim() || 'Engineering Institution';
  const displayTrack = customTrack.trim() || trackTitle;
  const issueDate = useMemo(
    () =>
      new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }),
    []
  );
  const certId = useMemo(
    () => makeCertificateId(displayName, displayTrack),
    [displayName, displayTrack]
  );

  const renderCertificateToCanvas = (): HTMLCanvasElement | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const W = 1600;
    const H = 1130;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    // 1. Warm Cream Paper Background
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, '#FFFDF7');
    bgGrad.addColorStop(0.5, '#FFF8E7');
    bgGrad.addColorStop(1, '#F6EBD0');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // 2. Subtle Luxury Radial Glows
    const glow1 = ctx.createRadialGradient(260, 180, 20, 260, 180, 520);
    glow1.addColorStop(0, 'rgba(212, 163, 106, 0.22)');
    glow1.addColorStop(1, 'rgba(212, 163, 106, 0)');
    ctx.fillStyle = glow1;
    ctx.fillRect(0, 0, W, H);

    const glow2 = ctx.createRadialGradient(W - 240, H - 180, 20, W - 240, H - 180, 500);
    glow2.addColorStop(0, 'rgba(0, 191, 165, 0.14)');
    glow2.addColorStop(1, 'rgba(0, 191, 165, 0)');
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, W, H);

    // 3. Outer Espresso Frame + Inner Caramel Gold Hairline Border
    ctx.strokeStyle = '#221611';
    ctx.lineWidth = 18;
    ctx.strokeRect(42, 42, W - 84, H - 84);

    ctx.strokeStyle = '#D4A36A';
    ctx.lineWidth = 4;
    ctx.strokeRect(68, 68, W - 136, H - 136);

    ctx.strokeStyle = 'rgba(34, 22, 17, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(82, 82, W - 164, H - 164);

    // Corner Ornaments
    const corners = [
      [82, 82],
      [W - 82, 82],
      [82, H - 82],
      [W - 82, H - 82],
    ];
    ctx.fillStyle = '#D4A36A';
    corners.forEach(([x, y]) => {
      ctx.beginPath();
      ctx.arc(x, y, 9, 0, Math.PI * 2);
      ctx.fill();
    });

    // 4. Top Brand Pill
    ctx.fillStyle = '#221611';
    ctx.beginPath();
    ctx.roundRect(W / 2 - 190, 128, 380, 54, 27);
    ctx.fill();

    ctx.fillStyle = '#FFE600';
    ctx.font = '800 22px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('PLACEMENT PAL  ·  AI CAREER ENGINE', W / 2, 155);

    // 5. Title
    ctx.fillStyle = '#221611';
    ctx.font = '900 78px Georgia, serif';
    ctx.fillText('Certificate of Completion', W / 2, 275);

    ctx.fillStyle = '#8D462B';
    ctx.font = '700 24px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText('CAREER ROADMAP MASTERY AWARD', W / 2, 332);

    // Decorative Divider
    ctx.strokeStyle = '#D4A36A';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 190, 368);
    ctx.lineTo(W / 2 + 190, 368);
    ctx.stroke();

    // 6. Recipient Intro & Name
    ctx.fillStyle = '#5C5042';
    ctx.font = '500 28px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText('This proudly certifies that', W / 2, 438);

    ctx.fillStyle = '#1E1410';
    ctx.font = 'italic 800 84px Georgia, serif';
    ctx.fillText(displayName, W / 2, 535);

    // Name underline
    const nameWidth = Math.min(920, Math.max(420, ctx.measureText(displayName).width + 80));
    ctx.strokeStyle = '#D4A36A';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(W / 2 - nameWidth / 2, 580);
    ctx.lineTo(W / 2 + nameWidth / 2, 580);
    ctx.stroke();

    // 7. Body Text
    ctx.fillStyle = '#4A3F35';
    ctx.font = '500 28px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText(`from ${displayCollege} (${selectedBranch})`, W / 2, 636);

    ctx.fillStyle = '#4A3F35';
    ctx.font = '500 26px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText('has successfully completed the structured Career Roadmap track in', W / 2, 690);

    // Track Highlight Ribbon
    ctx.fillStyle = 'rgba(212, 163, 106, 0.22)';
    const trackW = Math.min(1080, Math.max(480, displayTrack.length * 22 + 100));
    ctx.beginPath();
    ctx.roundRect(W / 2 - trackW / 2, 725, trackW, 74, 18);
    ctx.fill();
    ctx.strokeStyle = '#D4A36A';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#221611';
    ctx.font = '800 34px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText(displayTrack, W / 2, 762);

    ctx.fillStyle = '#6A5B4B';
    ctx.font = '600 21px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText(
      `Readiness Milestone: ${Math.max(progressPercent, 100)}% Track Certified  ·  Certificate ID: ${certId}`,
      W / 2,
      835
    );

    // 8. Bottom Signatures & Gold Seal
    // Left Signature
    ctx.strokeStyle = '#221611';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(200, 955);
    ctx.lineTo(520, 955);
    ctx.stroke();

    ctx.fillStyle = '#221611';
    ctx.font = '700 24px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText('Placement Pal AI Engine', 360, 990);
    ctx.fillStyle = '#7A6B5B';
    ctx.font = '500 18px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText('Verified Program Issuer', 360, 1020);

    // Center Embossed Gold Seal
    const sealX = W / 2;
    const sealY = 965;
    ctx.fillStyle = '#221611';
    ctx.beginPath();
    ctx.arc(sealX, sealY, 68, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#FFE600';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(sealX, sealY, 56, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#FFE600';
    ctx.font = '900 20px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText('VERIFIED', sealX, sealY - 8);
    ctx.fillStyle = '#EBDCC5';
    ctx.font = '700 15px "JetBrains Mono", monospace';
    ctx.fillText('2026', sealX, sealY + 18);

    // Right Date
    ctx.strokeStyle = '#221611';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(W - 520, 955);
    ctx.lineTo(W - 200, 955);
    ctx.stroke();

    ctx.fillStyle = '#221611';
    ctx.font = '700 24px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText(issueDate, W - 360, 990);
    ctx.fillStyle = '#7A6B5B';
    ctx.font = '500 18px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText('Date of Issue', W - 360, 1020);

    return canvas;
  };

  const handleDownloadPng = () => {
    const canvas = renderCertificateToCanvas();
    if (!canvas) return;

    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    const safeName = displayName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    a.href = url;
    a.download = `placement-pal-certificate-${safeName}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);

    confetti({
      particleCount: 85,
      spread: 75,
      origin: { y: 0.65 },
      colors: ['#FFE600', '#00F5D4', '#D4A36A', '#9B5DE5'],
    });
  };

  const linkedinCaption = `Excited to share that I have completed the "${displayTrack}" Career Roadmap on Placement Pal! (${selectedBranch} · ${displayCollege}) 🚀\n\nCertificate ID: ${certId}\n#PlacementPal #CareerRoadmap #Engineering #Placements`;

  const handlePostLinkedIn = async () => {
    try {
      await navigator.clipboard.writeText(linkedinCaption);
      setCopiedCaption(true);
      setTimeout(() => setCopiedCaption(false), 3500);
    } catch {
      // Clipboard may be restricted; still open LinkedIn share dialog
    }
    const shareUrl = `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(
      linkedinCaption
    )}`;
    window.open(shareUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyCaption = async () => {
    try {
      await navigator.clipboard.writeText(linkedinCaption);
      setCopiedCaption(true);
      setTimeout(() => setCopiedCaption(false), 2500);
    } catch {
      // Ignore silently
    }
  };

  return (
    <section
      id="roadmap-certificate"
      className="mt-10 rounded-[2.25rem] border border-[#d4a36a]/35 bg-gradient-to-br from-[#221611] via-[#2c1d16] to-[#160e0a] text-[#ebdcc5] p-6 sm:p-9 lg:p-11 shadow-[0_28px_80px_-20px_rgba(12,7,5,0.65)] relative overflow-hidden"
    >
      {/* Hidden high-res PNG render canvas */}
      <canvas ref={canvasRef} className="hidden" aria-hidden="true" />

      {/* Ambient Caramel Glow */}
      <div className="pointer-events-none absolute -top-24 -left-16 w-72 h-72 rounded-full bg-[#d4a36a]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-16 w-80 h-80 rounded-full bg-[#00F5D4]/10 blur-3xl" />

      {/* Header */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#ebdcc5]/15">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFE600]/15 border border-[#FFE600]/35 text-[#FFE600] text-[10px] font-black uppercase tracking-[0.2em]">
            <Award className="h-3.5 w-3.5" />
            <span>Download Certificate</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-black text-white tracking-tight">
            Claim Your Roadmap Certificate
          </h2>
          <p className="text-xs sm:text-sm text-[#ebdcc5]/70 max-w-xl">
            Enter your name and details below to generate a high-resolution PNG certificate and share it directly on LinkedIn.
          </p>
        </div>

        <div className="shrink-0 px-4 py-2 rounded-2xl bg-black/30 border border-[#ebdcc5]/15 text-center sm:text-right">
          <span className="block text-[10px] uppercase tracking-wider text-[#d4a36a] font-bold">
            Roadmap Progress
          </span>
          <span className="font-heading text-xl font-black text-[#FFE600]">
            {progressPercent}% ({completedSubtasks}/{totalSubtasks})
          </span>
        </div>
      </div>

      {/* Main 2-Column Layout: Form + Live Certificate Preview */}
      <div className="relative z-10 grid grid-cols-1 xl:grid-cols-12 gap-7 pt-7 items-center">
        {/* Left Inputs & Action Buttons */}
        <div className="xl:col-span-5 space-y-4">
          <div className="space-y-1.5">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#d4a36a]">
              Full Name (Printed on Certificate)
            </label>
            <input
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="e.g. Arjun Menon"
              className="w-full px-4 py-2.5 rounded-xl bg-white/[0.06] border border-[#ebdcc5]/20 text-sm text-white placeholder-[#ebdcc5]/35 focus:outline-none focus:border-[#FFE600] focus:ring-2 focus:ring-[#FFE600]/20"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2 space-y-1.5">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#d4a36a]">
                College Name
              </label>
              <input
                type="text"
                value={collegeName}
                onChange={(e) => setCollegeName(e.target.value)}
                placeholder="MGM College of Engineering"
                className="w-full px-4 py-2.5 rounded-xl bg-white/[0.06] border border-[#ebdcc5]/20 text-sm text-white placeholder-[#ebdcc5]/35 focus:outline-none focus:border-[#FFE600]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#d4a36a]">
                Branch
              </label>
              <select
                value={selectedBranch}
                onChange={(e) => setSelectedBranch(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-[#1b110d] border border-[#ebdcc5]/20 text-sm text-white focus:outline-none focus:border-[#FFE600]"
              >
                {['CSE', 'IT', 'ECE', 'EEE', 'MECH', 'CIVIL'].map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#d4a36a]">
              Completed Track Title
            </label>
            <input
              type="text"
              value={customTrack}
              onChange={(e) => setCustomTrack(e.target.value)}
              placeholder={trackTitle}
              className="w-full px-4 py-2.5 rounded-xl bg-white/[0.06] border border-[#ebdcc5]/20 text-sm text-white placeholder-[#ebdcc5]/35 focus:outline-none focus:border-[#FFE600]"
            />
          </div>

          {/* Primary Actions: Download PNG + Post on LinkedIn */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={handleDownloadPng}
              className="flex-1 py-3 px-5 rounded-full bg-[#FFE600] hover:bg-[#DEC800] text-[#1A1A1A] font-black text-xs sm:text-sm shadow-lg flex items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer"
            >
              {downloaded ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>PNG Downloaded!</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  <span>Download PNG</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handlePostLinkedIn}
              className="flex-1 py-3 px-5 rounded-full bg-[#0A66C2] hover:bg-[#004182] text-white font-bold text-xs sm:text-sm shadow-lg flex items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer"
            >
              <Share2 className="h-4 w-4" />
              <span>Post on LinkedIn</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-80" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopyCaption}
            className="w-full py-2 px-4 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-[#ebdcc5]/15 text-[11px] font-semibold text-[#ebdcc5]/85 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            {copiedCaption ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#00F5D4]" />
                <span className="text-[#00F5D4]">LinkedIn caption copied! Attach the PNG &amp; post.</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#d4a36a]" />
                <span>Copy ready-made LinkedIn caption</span>
              </>
            )}
          </button>
        </div>

        {/* Right Live Visual Certificate Preview */}
        <div className="xl:col-span-7">
          <div className="relative rounded-2xl bg-gradient-to-br from-[#FFFDF7] via-[#FFF8E7] to-[#F6EBD0] text-[#221611] p-5 sm:p-8 border-[6px] border-[#221611] shadow-[0_24px_60px_rgba(0,0,0,0.5)] overflow-hidden aspect-[16/11.3] flex flex-col justify-between text-center">
            {/* Inner Gold Frame */}
            <div className="pointer-events-none absolute inset-2.5 border-2 border-[#d4a36a] rounded-lg" />

            {/* Top Brand Badge */}
            <div className="relative z-10 flex flex-col items-center gap-1.5 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#221611] text-[#FFE600] text-[9px] sm:text-[10px] font-extrabold uppercase tracking-[0.18em]">
                <Sparkles className="h-3 w-3" />
                Placement Pal · AI Career Engine
              </span>
              <h3
                className="text-xl sm:text-3xl font-black text-[#221611] leading-tight mt-1"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                Certificate of Completion
              </h3>
              <span className="text-[9px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#8D462B]">
                Career Roadmap Mastery Award
              </span>
            </div>

            {/* Middle Recipient */}
            <div className="relative z-10 space-y-1.5 my-auto py-2">
              <p className="text-[10px] sm:text-xs text-[#6A5B4B] font-medium">
                This proudly certifies that
              </p>
              <div
                className="text-2xl sm:text-4xl font-bold italic text-[#1E1410] border-b-2 border-[#d4a36a] inline-block px-5 pb-1 max-w-full truncate"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                {displayName}
              </div>
              <p className="text-[10px] sm:text-xs text-[#5C5042] font-medium pt-1">
                {displayCollege} ({selectedBranch})
              </p>
              <div className="pt-1.5">
                <span className="inline-block px-3.5 py-1.5 rounded-xl bg-[#d4a36a]/20 border border-[#d4a36a] text-[#221611] font-extrabold text-[11px] sm:text-sm">
                  {displayTrack}
                </span>
              </div>
            </div>

            {/* Bottom Signatures & Seal */}
            <div className="relative z-10 flex items-end justify-between gap-2 px-2 pb-1 text-[9px] sm:text-[10px]">
              <div className="w-24 sm:w-36 border-t border-[#221611] pt-1">
                <div className="font-bold text-[#221611]">Placement Pal AI</div>
                <div className="text-[#7A6B5B]">Verified Issuer</div>
              </div>

              <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-[#221611] border-2 border-[#FFE600] flex flex-col items-center justify-center shrink-0 shadow-md">
                <span className="text-[7px] sm:text-[8px] font-black text-[#FFE600] tracking-wider">
                  VERIFIED
                </span>
                <span className="text-[7px] font-mono text-[#ebdcc5]">2026</span>
              </div>

              <div className="w-24 sm:w-36 border-t border-[#221611] pt-1">
                <div className="font-bold text-[#221611]">{issueDate}</div>
                <div className="text-[#7A6B5B] font-mono">{certId}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
