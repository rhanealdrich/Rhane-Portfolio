import { skillGroups } from '../data/skills'

function SkillGroup({ title, items }) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <h3 className="font-display text-lg font-semibold">{title}</h3>
      <ul className="mt-4 flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item} className="rounded-full border border-line px-3 py-1 text-sm">
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="font-display text-3xl font-extrabold tracking-tight">Skills and tech stack</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {skillGroups.map(({ id, title, items }) => (
            <SkillGroup key={id} title={title} items={items} />
          ))}
        </div>
      </div>
    </section>
  )
}
