import { profile } from '../data/profile'

const facts = [
  { label: 'Year level', value: '2nd year' },
  { label: 'School', value: profile.school },
  { label: 'Track', value: profile.track },
]

export default function About() {
  return (
    <section id="about" className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight">About me</h2>
          <p className="mt-4 max-w-prose leading-relaxed text-muted">
            I’m a second year college student at {profile.school}, taking the {profile.track} track.
            I’m learning how to design and build for the web, from a motorcycle maintenance tracker
            in USERDES to HTML, CSS, JavaScript, Tailwind and Bootstrap in WEBPROG.
          </p>
          <p className="mt-4 max-w-prose leading-relaxed text-muted">
            I don’t always understand something the first time. I keep going until it makes sense,
            and this portfolio is part of that.
          </p>
        </div>
        <dl className="grid content-start gap-4">
          {facts.map(({ label, value }) => (
            <div key={label} className="rounded-2xl border border-line bg-surface px-5 py-4">
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="mt-1 font-display text-xl font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
