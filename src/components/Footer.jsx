import { profile } from '../data/profile'

const socials = [
  { id: 'github', label: 'GitHub', href: profile.github },
  { id: 'linkedin', label: 'LinkedIn', href: profile.linkedin },
  { id: 'email', label: 'Email', href: `mailto:${profile.email}` },
]

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-8 sm:flex-row sm:items-center">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {profile.name}. Built with React, Vite and Tailwind CSS.
        </p>
        <ul className="flex gap-5 text-sm font-medium">
          {socials.map(({ id, label, href }) => (
            <li key={id}>
              <a href={href} target={id === 'email' ? undefined : '_blank'} rel="noreferrer" className="hover:text-accent">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
