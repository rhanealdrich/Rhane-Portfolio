import { useState, useMemo } from 'react'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'

const categories = ['All', ...new Set(projects.map((p) => p.category))]

export default function Projects() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)

  // Interactive feature 1: category filter + search, memoized with useMemo.
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return projects.filter((p) => {
      const inCategory = category === 'All' || p.category === category
      const inSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      return inCategory && inSearch
    })
  }, [category, query])

  return (
    <section className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="font-display text-4xl font-extrabold tracking-tight">Projects</h1>
      <p className="mt-3 max-w-prose text-muted">
        Work from my USERDES and WEBPROG classes. Select a project to see what I did and learned.
      </p>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                category === c ? 'border-accent bg-accent text-accent-ink' : 'border-line hover:border-accent'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="block">
          <span className="sr-only">Search projects</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or tech"
            className="w-full rounded-full border border-line bg-surface px-4 py-2 text-sm sm:w-64"
          />
        </label>
      </div>

      {visible.length === 0 ? (
        <p className="mt-10 text-muted">No projects match. Clear the search or pick another category.</p>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={setSelected} />
          ))}
        </div>
      )}

      {/* Interactive feature 2: details modal */}
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
