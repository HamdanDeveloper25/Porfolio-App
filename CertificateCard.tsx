import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import type { Certificate } from '../../data/certificates';

interface Props {
  cert: Certificate;
}

// Certificate image placeholder fallback — renders a beautiful gradient placeholder
function CertificateImage({ cert }: { cert: Certificate }) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div className={`relative w-full h-full bg-gradient-to-br ${cert.color} flex items-center justify-center overflow-hidden`}>
        {/* Decorative pattern */}
        <div className="absolute inset-0 opacity-20">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id={`pattern-${cert.id}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <circle cx="20" cy="20" r="1.5" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#pattern-${cert.id})`} />
          </svg>
        </div>

        {/* Decorative corner brackets */}
        <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-white/40" />
        <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-white/40" />
        <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-white/40" />
        <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-white/40" />

        <div className="relative text-center text-white z-10 p-6">
          <div className="text-6xl mb-3">{cert.badge}</div>
          <div className="text-xs uppercase tracking-widest opacity-80 mb-1">Certificate</div>
          <div className="font-display font-bold text-lg leading-tight line-clamp-2">{cert.name}</div>
        </div>
      </div>
    );
  }

  return (
    <img
      src={cert.image}
      alt={cert.name}
      loading="lazy"
      onError={() => setImgError(true)}
      className="w-full h-full object-cover"
    />
  );
}

export function CertificateCard({ cert }: Props) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    setTilt({
      x: ((y - centerY) / centerY) * -6,
      y: ((x - centerX) / centerX) * 6,
    });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <div
      className="relative w-full max-w-md mx-auto select-none"
      style={{ perspective: '1200px' }}
    >
      <motion.div
        ref={cardRef}
        className="relative w-full h-[440px] sm:h-[480px] cursor-pointer"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => setIsFlipped(!isFlipped)}
        onKeyDown={(e) => { if (e.key === 'Enter') setIsFlipped(!isFlipped); }}
        role="button"
        tabIndex={0}
        aria-label={`${cert.name} from ${cert.issuer}. Click to flip for details.`}
        animate={{ rotateX: tilt.x, rotateY: isFlipped ? 180 + tilt.y : tilt.y }}
        transition={{ type: 'spring', stiffness: 250, damping: 20, mass: 0.8 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
        >
          <div className="h-full glass border-l-4 border-amber-500 flex flex-col relative">
            {/* Gold top bar */}
            <div className="h-1 gold-shimmer absolute top-0 left-0 right-0 z-20" />

            {/* Image area */}
            <div className="h-52 sm:h-56 relative overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900">
              <CertificateImage cert={cert} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              {/* Badge on image */}
              <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white text-xs font-semibold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Verified
              </div>

              {/* Category badge */}
              <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                {cert.category}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 p-5 sm:p-6 flex flex-col">
              <div className="flex items-start gap-3 mb-3">
                <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${cert.color} flex items-center justify-center text-2xl shadow-lg`}>
                  {cert.badge}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display font-bold text-lg sm:text-xl text-[var(--text-primary)] leading-tight mb-1 line-clamp-2">
                    {cert.name}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] font-medium truncate">
                    {cert.issuer}
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed line-clamp-2 flex-1">
                {cert.description}
              </p>

              <div className="flex items-center justify-between pt-3 mt-2 border-t border-[var(--border-color)]">
                <span className="text-xs text-[var(--text-muted)] flex items-center gap-1.5">
                  <span>📅</span> {cert.date}
                </span>
                <span className="text-xs text-cyan-500 font-medium flex items-center gap-1 animate-pulse">
                  Click to flip <span>🔄</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          <div className="h-full glass border-l-4 border-purple-500 p-5 sm:p-6 flex flex-col relative">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500" />

            <div className="text-center mb-4">
              <div className="text-3xl mb-1">🔐</div>
              <h3 className="font-display font-bold text-lg text-[var(--text-primary)]">
                Credential Details
              </h3>
            </div>

            {/* Credential ID */}
            <div className="glass rounded-xl p-3 mb-4">
              <div className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider mb-1">
                Credential ID
              </div>
              <div className="font-mono text-xs font-bold text-[var(--text-primary)] break-all">
                {cert.credentialId}
              </div>
            </div>

            {/* Skills */}
            <div className="flex-1 mb-4">
              <div className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider mb-2">
                Skills Earned
              </div>
              <div className="flex flex-wrap gap-1.5">
                {cert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-1 rounded-md text-[10px] font-semibold bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-[var(--text-primary)] border border-blue-500/20"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-4 p-2 rounded-lg bg-[var(--bg-tertiary)]/50">
              {cert.description}
            </p>

            <button
              onClick={(e) => {
                e.stopPropagation();
                window.open('https://github.com/HamdanDeveloper25', '_blank');
              }}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-medium hover:shadow-lg transition-all"
            >
              Verify Credential
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                <polyline points="15 3 21 3 21 9"/>
                <line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
            </button>

            <div className="text-center mt-2 text-[10px] text-[var(--text-muted)]">
              Click to flip back
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
