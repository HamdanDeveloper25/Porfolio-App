import { useState } from 'react';
import { motion } from 'framer-motion';
import { useGitHubRepos, GITHUB_USERNAME } from '../../hooks/useGitHubRepos';
import { useInView } from '../../hooks/useInView';

// Language color mapping
const langColors: Record<string, string> = {
  JavaScript: '#F7DF1E',
  TypeScript: '#3178C6',
  Python: '#3776AB',
  Java: '#B07219',
  'C#': '#178600',
  C: '#555555',
  'C++': '#f34b7d',
  HTML: '#E34F26',
  CSS: '#563D7C',
  Go: '#00ADD8',
  Rust: '#DEA584',
  Ruby: '#701516',
  PHP: '#4F5D95',
  Swift: '#F05138',
  Kotlin: '#A97BFF',
  Dart: '#00B4AB',
  GDScript: '#355570',
  Shell: '#89e051',
  Vue: '#41B883',
  Svelte: '#FF3E00',
  Jupyter: '#DA5B0B',
};

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (days < 1) return 'today';
  if (days < 7) return `${days}d ago`;
  if (days < 30) return `${Math.floor(days / 7)}w ago`;
  if (days < 365) return `${Math.floor(days / 30)}mo ago`;
  return `${Math.floor(days / 365)}y ago`;
}

function getEmojiForName(name: string, lang: string | null): string {
  const lower = name.toLowerCase();
  if (lower.includes('game') || lower.includes('unity') || lower.includes('godot')) return '🎮';
  if (lower.includes('ai') || lower.includes('ml') || lower.includes('gpt') || lower.includes('llm')) return '🧠';
  if (lower.includes('web') || lower.includes('portfolio') || lower.includes('site')) return '🌐';
  if (lower.includes('api') || lower.includes('server') || lower.includes('backend')) return '🔌';
  if (lower.includes('bot') || lower.includes('chat')) return '🤖';
  if (lower.includes('app') || lower.includes('dashboard')) return '📱';
  if (lower.includes('tool') || lower.includes('cli')) return '🛠️';
  if (lang === 'Python') return '🐍';
  if (lang === 'Java') return '☕';
  if (lang === 'TypeScript' || lang === 'JavaScript') return '⚛️';
  if (lang === 'C#') return '🎯';
  return '📦';
}

function SkeletonCard() {
  return (
    <div className="glass rounded-2xl p-6 h-52 animate-pulse">
      <div className="flex items-start justify-between mb-4">
        <div className="h-6 w-2/3 bg-[var(--bg-tertiary)] rounded" />
        <div className="h-5 w-5 rounded-full bg-[var(--bg-tertiary)]" />
      </div>
      <div className="space-y-2 mb-6">
        <div className="h-3 w-full bg-[var(--bg-tertiary)] rounded" />
        <div className="h-3 w-4/5 bg-[var(--bg-tertiary)] rounded" />
      </div>
      <div className="flex gap-4 mt-auto pt-4 border-t border-[var(--border-color)]">
        <div className="h-4 w-16 bg-[var(--bg-tertiary)] rounded" />
        <div className="h-4 w-12 bg-[var(--bg-tertiary)] rounded" />
      </div>
    </div>
  );
}

export function GitHubProjects() {
  const { repos, user, loading, error, usingFallback } = useGitHubRepos();
  const { ref, isInView } = useInView(0.05);
  const [filter, setFilter] = useState<'all' | 'starred'>('all');

  const displayedRepos = filter === 'starred'
    ? [...repos].sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 6)
    : repos;

  return (
    <section id="projects" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="space-y-12"
        >
          {/* Section header */}
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block text-sm font-mono text-cyan-500 mb-4 tracking-widest">
              <span className="section-line" />
              03 / OPEN SOURCE
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl mb-6 text-[var(--text-primary)]">
              Live from{' '}
              <span className="gradient-text">GitHub</span>
            </h2>
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
              These repositories are fetched live directly from my GitHub profile.
              Explore my latest projects, experiments, and open-source contributions.
            </p>
          </div>

          {/* Stats bar */}
          {user && !usingFallback && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass rounded-2xl p-4 sm:p-6 flex flex-wrap items-center justify-center gap-6 sm:gap-10"
            >
              <a
                href={user.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group"
              >
                <img
                  src={user.avatar_url}
                  alt={user.login}
                  className="w-12 h-12 rounded-full border-2 border-blue-500 group-hover:scale-110 transition-transform"
                />
                <div>
                  <div className="font-display font-bold text-[var(--text-primary)] group-hover:text-blue-500 transition-colors">
                    @{user.login}
                  </div>
                  <div className="text-xs text-[var(--text-muted)]">View profile →</div>
                </div>
              </a>
              <div className="h-10 w-px bg-[var(--border-color)] hidden sm:block" />
              <div className="text-center">
                <div className="font-display font-extrabold text-2xl gradient-text">{user.public_repos}+</div>
                <div className="text-xs text-[var(--text-muted)] uppercase tracking-wider">Public Repos</div>
              </div>
              <div className="text-center">
                <div className="font-display font-extrabold text-2xl gradient-text">
                  {repos.reduce((sum, r) => sum + r.stargazers_count, 0).toLocaleString()}+
                </div>
                <div className="text-xs text-[var(--text-muted)] uppercase tracking-wider">Total Stars</div>
              </div>
              <div className="text-center">
                <div className="font-display font-extrabold text-2xl gradient-text">{user.followers}+</div>
                <div className="text-xs text-[var(--text-muted)] uppercase tracking-wider">Followers</div>
              </div>
            </motion.div>
          )}

          {/* Fallback notice */}
          {usingFallback && (
            <div className="glass rounded-xl p-4 flex items-center gap-3 border border-amber-500/30 bg-amber-500/5">
              <span className="text-xl">⚠️</span>
              <div className="flex-1">
                <p className="text-sm font-medium text-amber-600 dark:text-amber-400">
                  Showing sample projects
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  GitHub API is temporarily unavailable (rate-limited or offline). Check back soon for live data.
                </p>
              </div>
            </div>
          )}

          {/* Filters */}
          <div className="flex justify-center gap-3 flex-wrap">
            <button
              onClick={() => setFilter('all')}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
                filter === 'all'
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/25'
                  : 'glass text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <span>📁</span> Most Recent
            </button>
            <button
              onClick={() => setFilter('starred')}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
                filter === 'starred'
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/25'
                  : 'glass text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <span>⭐</span> Most Starred
            </button>
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl text-sm font-medium glass text-[var(--text-secondary)] hover:text-blue-500 transition-all flex items-center gap-2"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              View All on GitHub
            </a>
          </div>

          {/* Contribution calendar */}
          {!usingFallback && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-xl">📊</span>
                  <h3 className="font-display font-bold text-lg text-[var(--text-primary)]">
                    Contribution Activity
                  </h3>
                </div>
                <a
                  href={`https://github.com/${GITHUB_USERNAME}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[var(--text-muted)] hover:text-blue-500 transition-colors"
                >
                  View on GitHub →
                </a>
              </div>
              <div className="overflow-x-auto">
                <img
                  src={`https://ghchart.rshah.org/3B82F6/${GITHUB_USERNAME}`}
                  alt={`${GITHUB_USERNAME}'s GitHub contribution chart`}
                  className="w-full min-w-[600px]"
                  loading="lazy"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
              </div>
              <p className="text-xs text-[var(--text-muted)] mt-3 text-center">
                Coding consistency over the last year — green squares represent days with commits.
              </p>
            </motion.div>
          )}

          {/* Repos grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {loading ? (
              Array.from({ length: 9 }).map((_, i) => <SkeletonCard key={i} />)
            ) : (
              displayedRepos.map((repo, i) => (
                <motion.a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                  whileHover={{ y: -6 }}
                  className="glass rounded-2xl p-5 sm:p-6 flex flex-col lift-on-hover group relative overflow-hidden"
                >
                  {/* Hover gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/5 group-hover:to-purple-500/5 transition-colors pointer-events-none" />

                  <div className="relative flex-1 flex flex-col">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-xl flex-shrink-0">
                          {getEmojiForName(repo.name, repo.language)}
                        </span>
                        <h3 className="font-display font-bold text-base text-[var(--text-primary)] group-hover:gradient-text transition-all truncate">
                          {repo.name}
                        </h3>
                      </div>
                      <svg
                        className="w-4 h-4 text-[var(--text-muted)] flex-shrink-0 group-hover:text-blue-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all"
                        viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                      >
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                        <polyline points="15 3 21 3 21 9"/>
                        <line x1="10" y1="14" x2="21" y2="3"/>
                      </svg>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-3 mb-4 flex-1">
                      {repo.description || 'No description provided.'}
                    </p>

                    {/* Topics */}
                    {repo.topics && repo.topics.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-3">
                        {repo.topics.slice(0, 3).map(topic => (
                          <span key={topic} className="px-2 py-0.5 rounded-md text-[10px] font-mono font-medium bg-blue-500/10 text-blue-600 dark:text-blue-400">
                            {topic}
                          </span>
                        ))}
                        {repo.topics.length > 3 && (
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-medium bg-[var(--bg-tertiary)] text-[var(--text-muted)]">
                            +{repo.topics.length - 3}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Footer meta */}
                    <div className="flex items-center gap-4 pt-3 mt-auto border-t border-[var(--border-color)] text-xs text-[var(--text-muted)]">
                      {repo.language && (
                        <span className="flex items-center gap-1.5">
                          <span
                            className="w-3 h-3 rounded-full border border-white/20 dark:border-black/20"
                            style={{ backgroundColor: langColors[repo.language] || '#888' }}
                          />
                          <span className="font-medium text-[var(--text-secondary)]">{repo.language}</span>
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                        </svg>
                        {repo.stargazers_count.toLocaleString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="6" cy="3" r="2"/><circle cx="6" cy="21" r="2"/><circle cx="18" cy="12" r="2"/>
                          <path d="M6 5v14M6 12h10"/>
                        </svg>
                        {repo.forks_count}
                      </span>
                      <span className="ml-auto font-mono text-[10px]">
                        {formatDate(repo.updated_at)}
                      </span>
                    </div>
                  </div>
                </motion.a>
              ))
            )}
          </div>

          {error && !usingFallback && (
            <div className="text-center text-sm text-red-500">
              Error loading repos: {error}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
