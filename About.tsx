import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../../hooks/useInView';
import { personalInfo, stats, learningBadges } from '../../data/portfolio';

function CountUp({ end, duration = 2, suffix = '' }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const { ref, isInView } = useInView(0.3);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const increment = end / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function About() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="space-y-16"
        >
          {/* Section header */}
          <motion.div variants={itemVariants} className="text-center max-w-3xl mx-auto">
            <span className="inline-block text-sm font-mono text-blue-500 mb-4 tracking-widest">
              <span className="section-line" />
              01 / ABOUT ME
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl mb-6 text-[var(--text-primary)]">
              A Young Developer with{' '}
              <span className="gradient-text">Big Ambitions</span>
            </h2>
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
              {personalInfo.bio}
            </p>
          </motion.div>

          {/* Stats grid */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-2 md:grid-cols-5 gap-4"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                whileHover={{ y: -4, scale: 1.02 }}
                className="glass rounded-2xl p-6 text-center lift-on-hover"
              >
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="font-display font-extrabold text-3xl sm:text-4xl gradient-text mb-1">
                  {stat.value.includes('+') ? (
                    <>
                      <CountUp end={parseInt(stat.value)} suffix="+" />
                    </>
                  ) : (
                    <CountUp end={parseInt(stat.value)} />
                  )}
                </div>
                <div className="text-sm text-[var(--text-secondary)] font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Two column layout */}
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Currently learning */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="font-display font-bold text-2xl flex items-center gap-3 text-[var(--text-primary)]">
                <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 text-white">
                  📚
                </span>
                Currently Learning
              </h3>
              <div className="flex flex-wrap gap-3">
                {learningBadges.map((badge) => (
                  <motion.div
                    key={badge.name}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="glass rounded-xl px-4 py-3 flex items-center gap-3 cursor-default"
                  >
                    <span className="text-xl">{badge.icon}</span>
                    <span className="text-sm font-medium text-[var(--text-primary)]">
                      {badge.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Current focus */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="font-display font-bold text-2xl flex items-center gap-3 text-[var(--text-primary)]">
                <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                  🎯
                </span>
                Current Focus
              </h3>
              <ul className="space-y-3">
                {[
                  'Building engaging games with Unity , Python & C#',
                  'Developing full-stack web & mobile applications',
                  'Contributing to open-source projects',
                  'Exploring AI/ML integration in apps',
                ].map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <span className="mt-1 flex-shrink-0 w-5 h-5 rounded-md bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-xs">
                      ✓
                    </span>
                    <span className="text-[var(--text-secondary)]">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Quick facts */}
          <motion.div
            variants={itemVariants}
            className="glass rounded-2xl p-8 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-3xl" />
            <div className="relative grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-2xl">📧</div>
                <div>
                  <div className="text-xs text-[var(--text-muted)] uppercase tracking-wider mb-1">Email</div>
                  <a href={`mailto:${personalInfo.email}`} className="text-sm font-medium text-[var(--text-primary)] hover:text-blue-500 transition-colors break-all">
                    {personalInfo.email}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-2xl">🐙</div>
                <div>
                  <div className="text-xs text-[var(--text-muted)] uppercase tracking-wider mb-1">GitHub</div>
                  <a href={personalInfo.githubUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-[var(--text-primary)] hover:text-purple-500 transition-colors">
                    {personalInfo.github}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4 sm:col-span-2 lg:col-span-1">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center text-2xl">📍</div>
                <div>
                  <div className="text-xs text-[var(--text-muted)] uppercase tracking-wider mb-1">Location</div>
                  <div className="text-sm font-medium text-[var(--text-primary)]">
                    {personalInfo.location}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
