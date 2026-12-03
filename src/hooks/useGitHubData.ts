import { useEffect, useState } from 'react';
import { SnapshotRepo, VERIFIED_GITHUB_SNAPSHOT } from '../data/portfolioData';

export interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

export interface GitHubEvent {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
}

export interface LanguageStat {
  name: string;
  bytes: number;
  percentage: number;
}

interface GitHubState {
  user: GitHubUser;
  repos: SnapshotRepo[];
  events: GitHubEvent[];
  languages: LanguageStat[];
  source: 'live' | 'snapshot';
  loading: boolean;
}

export function useGitHubData(username: string): GitHubState {
  const [state, setState] = useState<GitHubState>({
    user: VERIFIED_GITHUB_SNAPSHOT.user,
    repos: VERIFIED_GITHUB_SNAPSHOT.repos,
    events: [],
    languages: VERIFIED_GITHUB_SNAPSHOT.languages,
    source: 'snapshot',
    loading: true,
  });

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    async function load() {
      try {
        const [userRes, reposRes, eventsRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`, { signal: controller.signal }),
          fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`, {
            signal: controller.signal,
          }),
          fetch(`https://api.github.com/users/${username}/events/public?per_page=15`, {
            signal: controller.signal,
          }),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error('GitHub API rate limit or unavailable');
        }

        const userData: GitHubUser = await userRes.json();
        const reposData: SnapshotRepo[] = await reposRes.json();
        const eventsData: GitHubEvent[] = eventsRes.ok ? await eventsRes.json() : [];

        // Fetch per-repo language bytes for non-empty code repos (limited to top 6 by size/recency)
        const codeRepos = reposData.filter((r) => r.language).slice(0, 6);
        const langResponses = await Promise.all(
          codeRepos.map((repo) =>
            fetch(`https://api.github.com/repos/${username}/${repo.name}/languages`, {
              signal: controller.signal,
            })
              .then((res) => (res.ok ? res.json() : {}))
              .catch(() => ({}))
          )
        );

        const totals: Record<string, number> = {};
        for (const map of langResponses) {
          for (const [lang, bytes] of Object.entries(map as Record<string, number>)) {
            totals[lang] = (totals[lang] || 0) + bytes;
          }
        }

        const totalBytes = Object.values(totals).reduce((sum, b) => sum + b, 0);
        const languages: LanguageStat[] =
          totalBytes > 0
            ? Object.entries(totals)
                .sort((a, b) => b[1] - a[1])
                .map(([name, bytes]) => ({
                  name,
                  bytes,
                  percentage: Number(((bytes / totalBytes) * 100).toFixed(1)),
                }))
            : VERIFIED_GITHUB_SNAPSHOT.languages;

        if (!cancelled) {
          setState({
            user: userData,
            repos: reposData,
            events: Array.isArray(eventsData) ? eventsData : [],
            languages,
            source: 'live',
            loading: false,
          });
        }
      } catch {
        if (!cancelled) {
          setState((prev) => ({
            ...prev,
            source: 'snapshot',
            loading: false,
          }));
        }
      }
    }

    load();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [username]);

  return state;
}
