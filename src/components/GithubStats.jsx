// ─────────────────────────────────────────────────────────────
//  src/components/GithubStats.jsx
//  Stats GitHub récupérées en direct via l'API publique (sans
//  token). Repli propre si l'API échoue ou est limitée en quota.
// ─────────────────────────────────────────────────────────────
import { useState, useEffect } from 'react';

const GITHUB_USER = 'idriss678';

export default function GithubStats() {
  // 'loading' | 'ok' | 'error'
  const [status, setStatus] = useState('loading');
  const [stats,  setStats]  = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USER}`),
          fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100`),
        ]);
        if (!userRes.ok || !reposRes.ok) throw new Error('github api error');

        const user  = await userRes.json();
        const repos = await reposRes.json();

        const stars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);

        const langCount = {};
        repos.forEach((r) => {
          if (r.language) langCount[r.language] = (langCount[r.language] || 0) + 1;
        });
        const topLang = Object.entries(langCount).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '—';

        if (!cancelled) {
          setStats({ repos: user.public_repos, followers: user.followers, stars, topLang });
          setStatus('ok');
        }
      } catch {
        if (!cancelled) setStatus('error');
      }
    }

    load();
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="hcard" style={{ gridColumn: '1/4' }}>
      <h3>Stats GitHub en direct</h3>

      {status === 'loading' && (
        <div className="gh-loading">Chargement des stats…</div>
      )}

      {status === 'error' && (
        <div className="gh-error">
          Stats indisponibles pour le moment —{' '}
          <a href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noreferrer">
            voir le profil sur GitHub
          </a>
        </div>
      )}

      {status === 'ok' && stats && (
        <div className="stat-chips">
          <div className="chip">
            <div className="cv">{stats.repos}</div>
            <div className="cl">Repos publics</div>
          </div>
          <div className="chip">
            <div className="cv">{stats.stars}</div>
            <div className="cl">Étoiles</div>
          </div>
          <div className="chip">
            <div className="cv">{stats.followers}</div>
            <div className="cl">Followers</div>
          </div>
          <div className="chip">
            <div className="cv">{stats.topLang}</div>
            <div className="cl">Langage principal</div>
          </div>
        </div>
      )}
    </div>
  );
}
