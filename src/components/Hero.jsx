import { Link } from 'react-router-dom'
import { profile } from '../data/profile'

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 md:grid-cols-[1.1fr_0.9fr] md:py-20">
      <div>
        <p className="text-sm font-medium text-muted">
          {profile.role} at {profile.school}
        </p>
        <h1 className="mt-3 font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
          {profile.name}
        </h1>
        <p className="mt-4 text-lg text-accent">{profile.track} track</p>
        <blockquote className="mt-6 max-w-lg border-l-4 border-accent pl-4 text-xl leading-snug">
          “{profile.tagline}”
        </blockquote>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/projects" className="rounded-full bg-accent px-6 py-3 font-semibold text-accent-ink transition hover:opacity-90">
            See my projects
          </Link>
          <Link to="/contact" className="rounded-full border border-line px-6 py-3 font-semibold transition hover:border-accent hover:text-accent">
            Contact me
          </Link>
        </div>
      </div>

      <div className="mx-auto w-full max-w-sm">
        <img
          src={`${import.meta.env.BASE_URL}profile.jpg`}
          alt="Portrait of Rhane Aldrich Alaysa standing on a city street at night"
          width="933"
          height="1400"
          className="lamp aspect-[4/5] w-full rounded-3xl border border-line object-cover object-[50%_65%] shadow-xl"
        />
      </div>
    </section>
  )
}
