import { useState, useEffect } from 'react'
import { profile } from '../data/profile'

// Bonus: live data from the public GitHub API (loading, error and empty states).
export default function GitHubRepos() {
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadRepos() {
      try {
        setLoading(true)
        setError('')
        const res = await fetch(
          `https://api.github.com/users/${profile.githubUser}/repos?sort=updated&per_page=6`,
          { signal: controller.signal },
        )
        if (!res.ok) throw new Error(`GitHub returned status ${res.status}`)
        setRepos(await res.json())
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    loadRepos()
    return () => controller.abort()
  }, [])

  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="font-display text-3xl font-extrabold tracking-tight">Latest on GitHub</h2>
        <p className="mt-2 text-muted">Pulled live from github.com/{profile.githubUser}</p>

        {loading && <p className="mt-8 text-muted" role="status">Loading repositories…</p>}

        {error && (
          <p className="mt-8 rounded-2xl border border-line bg-surface p-4" role="alert">
            Couldn’t load repositories ({error}). Refresh the page to try again, or visit{' '}
            <a className="text-accent underline" href={profile.github}>my GitHub profile</a>.
          </p>
        )}

        {!loading && !error && repos.length === 0 && (
          <p className="mt-8 text-muted">No public repositories yet. New projects will show up here.</p>
        )}

        {!loading && !error && repos.length > 0 && (
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {repos.map((repo) => (
              <li key={repo.id} className="rounded-2xl border border-line bg-surface p-5">
                <a href={repo.html_url} target="_blank" rel="noreferrer" className="font-display text-lg font-semibold hover:text-accent">
                  {repo.name}
                </a>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {repo.description || 'No description yet.'}
                </p>
                <p className="mt-3 text-xs text-muted">{repo.language || 'Mixed'}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
