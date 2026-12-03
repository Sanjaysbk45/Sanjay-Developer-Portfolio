import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  Code,
  FolderGit2,
  GitFork,
  Github,
  RefreshCw,
  Star,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useGitHubData } from '../hooks/useGitHubData';
import { SectionHeader } from './SectionHeader';

const LANG_COLORS: Record<string, string> = {
  JavaScript: 'bg-amber-400',
  TypeScript: 'bg-blue-400',
  HTML: 'bg-orange-500',
  CSS: 'bg-cyan-400',
  Python: 'bg-emerald-400',
  Java: 'bg-rose-400',
};

function formatRelativeDate(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function formatEventLabel(type: string) {
  switch (type) {
    case 'PushEvent':
      return 'Pushed commits to';
    case 'CreateEvent':
      return 'Created repository/branch in';
    case 'PullRequestEvent':
      return 'Opened pull request in';
    case 'WatchEvent':
      return 'Starred';
    default:
      return `${type.replace('Event', '')} in`;
  }
}

export function GitHubSection() {
  const { user, repos, events, languages, source, loading } = useGitHubData(
    PROFILE.githubUsername
  );
  const [filter, setFilter] = useState<'all' | 'featured'>('all');

  const visibleRepos =
    filter === 'featured'
      ? repos.filter((r) => ['Nichelink', 'freelance-flow'].includes(r.name))
      : repos.filter((r) => r.name !== PROFILE.githubUsername);

  return (
    <section id="github" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="GitHub Integration"
          title="Open-source repositories & live GitHub telemetry"
          description="Connected directly to the GitHub REST API for @Sanjaysbk45 — displaying real public repositories, languages, and profile metrics."
        />

        {/* Profile Overview & Language Breakdown */}
        <div className="grid gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4 }}
            className="glass-panel rounded-2xl p-6 lg:col-span-5"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src={user.avatar_url}
                  alt={user.login}
                  className="h-14 w-14 rounded-full border border-white/15 bg-slate-900 object-cover"
                />
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {user.name?.trim() || PROFILE.fullName}
                  </h3>
                  <p className="font-mono text-xs text-cyan-300">@{user.login}</p>
                </div>
              </div>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] ${
                  source === 'live'
                    ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
                    : 'border-slate-600/50 bg-slate-800/70 text-slate-300'
                }`}
              >
                <RefreshCw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} />
                {loading ? 'Syncing' : source === 'live' ? 'Live API' : 'Verified Cache'}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <div className="font-display text-xl font-bold text-white">
                  {user.public_repos}
                </div>
                <div className="mt-0.5 text-xs text-slate-400">Public Repos</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <div className="font-display text-xl font-bold text-white">
                  {user.followers}
                </div>
                <div className="mt-0.5 text-xs text-slate-400">Followers</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <div className="font-display text-xl font-bold text-white">
                  {user.following}
                </div>
                <div className="mt-0.5 text-xs text-slate-400">Following</div>
              </div>
            </div>

            <a
              href={user.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-cyan-400/45 hover:bg-cyan-400/10"
            >
              <Github className="h-4 w-4 text-cyan-300" />
              Visit GitHub Profile
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>

          {/* Languages & Contribution Activity */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="glass-panel flex flex-col justify-between rounded-2xl p-6 lg:col-span-7"
          >
            <div>
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-2 font-display text-base font-semibold text-white">
                  <Code className="h-4 w-4 text-cyan-400" />
                  Repository Languages
                </h3>
                <span className="font-mono text-xs text-slate-400">
                  Measured by repository bytes
                </span>
              </div>

              {/* Stacked Progress Bar */}
              <div className="mt-4 flex h-3 w-full overflow-hidden rounded-full bg-slate-900">
                {languages.map((lang) => (
                  <div
                    key={lang.name}
                    style={{ width: `${Math.max(lang.percentage, 2)}%` }}
                    className={`${LANG_COLORS[lang.name] || 'bg-violet-400'} transition-all`}
                    title={`${lang.name}: ${lang.percentage}%`}
                  />
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-4">
                {languages.map((lang) => (
                  <div key={lang.name} className="flex items-center gap-2 text-xs">
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        LANG_COLORS[lang.name] || 'bg-violet-400'
                      }`}
                    />
                    <span className="font-medium text-slate-200">{lang.name}</span>
                    <span className="font-mono text-slate-400">{lang.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Public Activity */}
            <div className="mt-6 border-t border-white/10 pt-5">
              <div className="mb-3 flex items-center justify-between">
                <h4 className="flex items-center gap-2 font-display text-sm font-semibold text-white">
                  <Activity className="h-4 w-4 text-blue-400" />
                  Recent Public Activity
                </h4>
                <span className="font-mono text-[11px] text-slate-400">
                  GitHub Events API
                </span>
              </div>

              {events.length > 0 ? (
                <ul className="space-y-2">
                  {events.slice(0, 3).map((ev) => (
                    <li
                      key={ev.id}
                      className="flex items-center justify-between gap-2 rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2 text-xs"
                    >
                      <span className="truncate text-slate-300">
                        {formatEventLabel(ev.type)}{' '}
                        <span className="font-mono text-cyan-300">{ev.repo.name}</span>
                      </span>
                      <span className="shrink-0 font-mono text-[11px] text-slate-500">
                        {formatRelativeDate(ev.created_at)}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2.5 text-xs text-slate-400">
                  GitHub&apos;s public events endpoint only retains the last 90 days of public
                  activity. Explore all commits and repositories directly on{' '}
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-300 underline decoration-cyan-400/40 underline-offset-2"
                  >
                    github.com/{PROFILE.githubUsername}
                  </a>
                  .
                </p>
              )}
            </div>
          </motion.div>
        </div>

        {/* Repositories Filter & Grid */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-white">
            <FolderGit2 className="h-5 w-5 text-cyan-400" />
            Public Repositories ({visibleRepos.length})
          </h3>

          <div className="inline-flex rounded-xl border border-white/10 bg-slate-900/80 p-1">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                filter === 'all'
                  ? 'bg-cyan-400/15 text-cyan-200'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              All Public Repos
            </button>
            <button
              type="button"
              onClick={() => setFilter('featured')}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                filter === 'featured'
                  ? 'bg-cyan-400/15 text-cyan-200'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Featured Flagships
            </button>
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleRepos.map((repo, idx) => (
            <motion.a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="glass-panel glass-panel-hover group flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="font-display text-base font-semibold text-white transition group-hover:text-cyan-300">
                    {repo.name}
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
                </div>

                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
                  {repo.description ||
                    (repo.language
                      ? `${repo.language} project repository hosted on GitHub.`
                      : 'Repository hosted on GitHub.')}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-3 text-xs text-slate-400">
                <div className="flex items-center gap-3">
                  {repo.language && (
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          LANG_COLORS[repo.language] || 'bg-slate-400'
                        }`}
                      />
                      {repo.language}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3.5 w-3.5" />
                    {repo.stargazers_count}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="h-3.5 w-3.5" />
                    {repo.forks_count}
                  </span>
                </div>

                <span className="font-mono text-[11px] text-slate-500">
                  {formatRelativeDate(repo.pushed_at || repo.updated_at)}
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
