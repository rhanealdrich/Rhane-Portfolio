export default function ProjectCard({ project, onOpen }) {
  const { title, category, course, description, tags } = project
  return (
    <article className="flex flex-col rounded-2xl border border-line bg-surface p-5">
      <p className="text-sm text-muted">
        {course} · {category}
      </p>
      <h3 className="mt-2 font-display text-xl font-semibold">{title}</h3>
      <p className="mt-2 flex-1 leading-relaxed text-muted">{description}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <li key={tag} className="rounded-full bg-bg px-3 py-1 text-xs font-medium">
            {tag}
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="mt-5 self-start rounded-full border border-line px-4 py-2 text-sm font-semibold transition hover:border-accent hover:text-accent"
      >
        View details
      </button>
    </article>
  )
}
