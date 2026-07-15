import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../../data/portfolio';

const roles = [
  'Game Developer',
  'Web Developer',
  'AI Enthusiast',
  'Problem Solver',
];

const floatingIcons = [
  { emoji: '⚛️', label: 'React', delay: 0.2 },
  { emoji: '🐍', label: 'Python', delay: 0.4 },
  { emoji: '💻', label: 'Web', delay: 0.6 },
  { emoji: '🎮', label: 'Unity', delay: 0.8 },
  { emoji: '⚡', label: 'JavaScript', delay: 1.0 },
];

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const typingSpeed = isDeleting ? 50 : 100;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayedText.length < currentRole.length) {
          setDisplayedText(currentRole.slice(0, displayedText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayedText.length > 0) {
          setDisplayedText(currentRole.slice(0, displayedText.length - 1));
        } else {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, roleIndex]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16">
      {/* Background elements */}
      <div className="absolute inset-0 bg-grid" />
      <div className="hero-glow w-[500px] h-[500px] bg-blue-500/20 top-[-100px] left-[-100px]" />
      <div className="hero-glow w-[600px] h-[600px] bg-cyan-500/15 bottom-[-200px] right-[-150px]" />
      <div className="hero-glow w-[400px] h-[400px] bg-cyan-500/10 top-[40%] left-[40%]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-5 gap-12 items-center">
          {/* Text content */}
          <div className="lg:col-span-3 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-[var(--text-secondary)]">Available for collaborations</span>
            </motion.div>

            <div>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-lg text-[var(--text-secondary)] mb-3"
              >
                Hi there, I'm
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl leading-tight"
              >
                <span className="text-[var(--text-primary)]">{personalInfo.name.split(' ')[0]}</span>{' '}
                <span className="gradient-text">{personalInfo.name.split(' ')[1]}</span>
              </motion.h1>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="h-12 flex items-center"
            >
              <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[var(--text-secondary)]">
                I'm a{' '}
                <span className="text-[var(--text-primary)]">{displayedText}</span>
                <span className="typewriter-cursor" />
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg text-[var(--text-secondary)] max-w-2xl leading-relaxed"
            >
              {personalInfo.tagline}. A passionate young developer crafting innovative games,
              full-stack web applications, and exploring the frontiers of artificial intelligence.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <button
                onClick={() => scrollTo('projects')}
                className="btn-primary"
              >
                <span>View My Work</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
                </svg>
              </button>
              <button
                onClick={() => scrollTo('certifications')}
                className="btn-secondary"
              >
                <span>🏆</span>
                <span>My Certifications</span>
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex items-center gap-6 pt-6"
            >
              <div className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
                <span className="text-amber-500">★</span>
                <span>Certified Professional</span>
              </div>
              <div className="w-px h-6 bg-[var(--border-color)]" />
              <div className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
                <span>🚀</span>
                <span>25+  Full-Stack Projects</span>
              </div>
            </motion.div>
          </div>

          {/* Profile image area */}
          <div className="lg:col-span-2 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              {/* Decorative rings */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-blue-500/30 animate-spin" style={{ animationDuration: '30s' }} />
              <div className="absolute -inset-4 rounded-full border border-purple-500/20 animate-spin" style={{ animationDuration: '25s', animationDirection: 'reverse' }} />

              {/* Main profile container */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden glow-blue animate-float">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-cyan-500 to-cyan-600" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-full h-full rounded-full overflow-hidden">
                    <img src="124281165.jpg" alt="Profile" className="w-full h-full object-cover" />
                  </div>
                </div>
                {/* Geometric decorative elements */}
                <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-white/40" />
                <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-white/40" />
              </div>

              {/* Vertical tech badges */}
              <div className="absolute left-[-132px] top-1/2 hidden -translate-y-1/2 lg:flex flex-col items-center gap-4">
                {floatingIcons.map((icon) => (
                  <motion.div
                    key={icon.label}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
                    transition={{ delay: 0.7 + icon.delay, duration: 0.5, repeat: Infinity, repeatDelay: 3, ease: 'easeInOut' }}
                    className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-sm font-medium text-[var(--text-primary)] shadow-lg backdrop-blur-md"
                  >
                    <span className="text-lg">{icon.emoji}</span>
                    <span>{icon.label}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--text-muted)]"
        >
          <span className="text-xs uppercase tracking-widest">About Me</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-5 h-8 rounded-full border-2 border-[var(--text-muted)] flex justify-center pt-1"
          >
            <div className="w-1 h-2 rounded-full bg-[var(--text-muted)]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
