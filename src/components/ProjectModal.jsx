import { useEffect, useRef } from 'react'

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const { title, course, category, description, details, tags, link } = project

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 sm:items-center"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-line bg-surface p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-muted">
              {course} · {category}
            </p>
            <h2 id="modal-title" className="mt-1 font-display text-2xl font-extrabold">
              {title}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line hover:border-accent"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <p className="mt-4 leading-relaxed">{description}</p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
          {details.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
        <ul className="mt-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li key={tag} className="rounded-full bg-bg px-3 py-1 text-xs font-medium">
              {tag}
            </li>
          ))}
        </ul>
        {link && (
          <a href={link} target="_blank" rel="noreferrer" className="mt-6 inline-block rounded-full bg-accent px-5 py-2.5 font-semibold text-accent-ink">
            Open project
          </a>
        )}
      </div>
    </div>
  )
}
