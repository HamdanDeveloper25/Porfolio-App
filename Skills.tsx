import { motion } from 'framer-motion';
import { useInView } from '../../hooks/useInView';
import { mainSkills, skillCategories } from '../../data/portfolio';

function SkillBar({ name, level, icon, color, delay }: { name: string; level: number; icon: string; color: string; delay: number }) {
  const { ref, isInView } = useInView(0.2);

  return (
    <div ref={ref} className="glass rounded-2xl p-5 lift-on-hover">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{icon}</span>
          <span className="font-display font-semibold text-[var(--text-primary)]">{name}</span>
        </div>
        <span className="font-mono text-sm font-bold" style={{ color }}>
          {level}%
        </span>
      </div>
      <div className="h-2 rounded-full bg-[var(--bg-tertiary)] overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}dd)` }}
        />
      </div>
    </div>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function Skills() {
  const { ref, isInView } = useInView(0.05);

  return (
    <section id="skills" className="relative py-24 lg:py-32 bg-[var(--bg-secondary)]">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="space-y-16"
        >
          {/* Section header */}
          <motion.div variants={itemVariants} className="text-center max-w-3xl mx-auto">
            <span className="inline-block text-sm font-mono text-purple-500 mb-4 tracking-widest">
              <span className="section-line" />
              02 / TECH STACK
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl mb-6 text-[var(--text-primary)]">
              Skills &{' '}
              <span className="gradient-text">Technologies</span>
            </h2>
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
              A versatile toolkit spanning game development, full-stack web, and artificial intelligence.
              I'm constantly expanding my skill set with cutting-edge technologies.
            </p>
          </motion.div>

          {/* Core skills with progress bars */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {mainSkills.map((skill, i) => (
              <SkillBar key={skill.name} {...skill} delay={i * 0.1} />
            ))}
          </div>

          {/* Categorized skills */}
          <div className="grid md:grid-cols-2 gap-6">
            {skillCategories.map((category) => (
              <motion.div
                key={category.title}
                variants={itemVariants}
                className="glass rounded-2xl p-6 relative overflow-hidden group"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${category.color} opacity-10 rounded-full blur-3xl group-hover:opacity-20 transition-opacity`} />
                <div className="relative">
                  <div className="flex items-center gap-3 mb-5">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center text-2xl shadow-lg`}>
                      {category.emoji}
                    </div>
                    <h3 className="font-display font-bold text-xl text-[var(--text-primary)]">
                      {category.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <motion.span
                        key={item}
                        whileHover={{ scale: 1.05, y: -2 }}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-white transition-colors cursor-default`}
                        onMouseEnter={(e) => {
                          const target = e.currentTarget;
                          const gradMap: Record<string, string> = {
                            'Game Development': 'from-purple-500 to-pink-500',
                            'Web Development': 'from-blue-500 to-cyan-500',
                            'AI & Machine Learning': 'from-cyan-500 to-teal-500',
                            'Tools & Workflow': 'from-amber-500 to-orange-500',
                          };
                          target.className = `px-3 py-1.5 rounded-lg text-sm font-medium text-white bg-gradient-to-r ${gradMap[category.title]} cursor-default shadow-md`;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.className = `px-3 py-1.5 rounded-lg text-sm font-medium border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-white transition-colors cursor-default`;
                        }}
                      >
                        {item}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
