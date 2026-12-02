import { useState, useEffect } from 'react'
import { ArrowUpRight, FileDown } from 'lucide-react'
import { PROFILE } from '../data/profile'
import { GitHubIcon } from './Icons'

interface NavbarProps {
  activeSection?: string
  onScrollTo: (id: string) => void
}

const NAV_ITEMS = [
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'stack', label: 'Tecnologías' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'contacto', label: 'Contacto' },
] as const

export function Navbar({ activeSection = '', onScrollTo }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'border-b border-white/8 bg-[#08090F]/92 shadow-[0_12px_35px_rgba(0,0,0,0.4)] backdrop-blur-xl'
          : 'border-b border-transparent bg-[#08090F]/75 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          onContextMenu={(e) => e.preventDefault()}
          className="group flex items-center gap-3 text-left transition-opacity duration-300 hover:opacity-90"
        >
          <div className="flex h-10 w-10 select-none items-center justify-center overflow-hidden rounded-xl border border-indigo-400/30 bg-gradient-to-br from-indigo-500/20 to-amber-500/15 font-mono text-sm font-semibold text-white shadow-inner">
            {PROFILE.avatarUrl ? (
              <img
                src={PROFILE.avatarUrl}
                alt=""
                width={40}
                height={40}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                draggable={false}
                className="pointer-events-none h-10 w-10 object-cover text-transparent"
              />
            ) : (
              PROFILE.initials
            )}
          </div>
          <div>
            <span className="block text-sm font-semibold tracking-tight text-white">
              {PROFILE.name}
            </span>
            <span className="block font-mono text-[11px] text-zinc-400">
              {PROFILE.githubHandle}
            </span>
          </div>
        </button>

        <nav className="hidden items-center gap-7 text-sm font-medium text-zinc-400 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onScrollTo(item.id)}
                className={`relative py-1 transition-colors duration-300 ${
                  active ? 'text-white' : 'hover:text-white'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-indigo-400" />
                )}
              </button>
            )
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.cvUrl}
            download={PROFILE.cvDownloadName}
            title="Descargar currículum en PDF"
            className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-white/25 hover:bg-white/10 hover:text-white sm:inline-flex"
          >
            <FileDown className="h-3.5 w-3.5 text-amber-300" />
            CV
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Perfil de GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:border-white/25 hover:bg-white/10 hover:text-white"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <button
            onClick={() => onScrollTo('proyectos')}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#090A0F] transition hover:bg-zinc-200 sm:text-sm"
          >
            Ver proyectos
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </header>
  )
}
