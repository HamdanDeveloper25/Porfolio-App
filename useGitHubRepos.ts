import { useState, useEffect } from 'react';
import { fallbackRepos, Repo } from '../data/fallbackRepos';

const GITHUB_USERNAME = 'HamdanDeveloper25';
const CACHE_KEY = 'gh-repos-cache';
const CACHE_TTL = 1000 * 60 * 30; // 30 minutes

interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

interface GitHubState {
  repos: Repo[];
  user: GitHubUser | null;
  loading: boolean;
  error: string | null;
  usingFallback: boolean;
}

export function useGitHubRepos() {
  const [state, setState] = useState<GitHubState>({
    repos: [],
    user: null,
    loading: true,
    error: null,
    usingFallback: false,
  });

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      // Check cache first
      try {
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
          const { data, timestamp } = JSON.parse(cached);
          if (Date.now() - timestamp < CACHE_TTL) {
            if (!cancelled) {
              setState({
                repos: data.repos,
                user: data.user,
                loading: false,
                error: null,
                usingFallback: false,
              });
              return;
            }
          }
        }
      } catch (e) {
        // ignore cache errors
      }

      try {
        const [reposRes, userRes] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=12&type=owner`),
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
        ]);

        if (!reposRes.ok || !userRes.ok) {
          throw new Error(`GitHub API returned ${reposRes.status}`);
        }

        const reposData: Repo[] = await reposRes.json();
        const userData: GitHubUser = await userRes.json();

        // Filter out forks and archived
        const filteredRepos = reposData.filter(r => !r.fork && !r.archived);

        // Cache
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({
            data: { repos: filteredRepos, user: userData },
            timestamp: Date.now(),
          }));
        } catch (e) { /* ignore */ }

        if (!cancelled) {
          setState({
            repos: filteredRepos,
            user: userData,
            loading: false,
            error: null,
            usingFallback: false,
          });
        }
      } catch (err) {
        console.warn('GitHub API fetch failed, using fallback:', err);
        if (!cancelled) {
          setState({
            repos: fallbackRepos,
            user: null,
            loading: false,
            error: err instanceof Error ? err.message : 'Failed to fetch GitHub data',
            usingFallback: true,
          });
        }
      }
    }

    fetchData();
    return () => { cancelled = true; };
  }, []);

  return state;
}

export { GITHUB_USERNAME };
