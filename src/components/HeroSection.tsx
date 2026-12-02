import { motion } from 'motion/react'
import { ArrowDown, Code2, FileDown, Sparkles, Terminal } from 'lucide-react'
import { PROFILE } from '../data/profile'
import { PROJECTS } from '../data/projects'

interface HeroSectionProps {
  onScrollTo: (id: string) => void
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]

export function HeroSection({ onScrollTo }: HeroSectionProps) {
  const featured = PROJECTS[PROJECTS.length - 1]

  return (
    <section className="relative flex min-h-[calc(100svh-73px)] items-center overflow-hidden">
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.16, 0.26, 0.16] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 left-1/4 h-[440px] w-[440px] rounded-full bg-indigo-600/25 blur-[140px]"
      />
      <motion.div
        animate={{ scale: [1.05, 1, 1.05], opacity: [0.12, 0.22, 0.12] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-0 right-1/5 h-[360px] w-[360px] rounded-full bg-amber-500/20 blur-[130px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-16">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.15, ease: EASE_OUT_EXPO }}
            className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300"
          >
            <span className="animate-pulse-dot h-2 w-2 rounded-full bg-emerald-400" />
            {PROFILE.availability}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.35, delay: 0.22, ease: EASE_OUT_EXPO }}
            className="mt-7 text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4rem] lg:leading-[1.06]"
          >
            {PROFILE.name}
            <span className="font-serif mt-2 block text-4xl font-normal italic text-amber-300/95 sm:text-5xl lg:text-[3.5rem]">
              {PROFILE.role}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, delay: 0.48, ease: EASE_OUT_EXPO }}
            className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            {PROFILE.bio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.25, delay: 0.72, ease: EASE_OUT_EXPO }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <motion.button
              whileTap={{ scale: 0.985 }}
              onClick={() => onScrollTo('proyectos')}
              className="group inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#090A0F] shadow-[0_12px_32px_rgba(255,255,255,0.14)] transition-colors duration-300 hover:bg-zinc-200"
            >
              Explorar proyectos
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </motion.button>

            <motion.a
              whileTap={{ scale: 0.985 }}
              href={PROFILE.cvUrl}
              download={PROFILE.cvDownloadName}
              className="inline-flex items-center gap-2 rounded-full border border-amber-300/35 bg-amber-400/10 px-6 py-3.5 text-sm font-semibold text-amber-200 backdrop-blur-sm transition-colors duration-300 hover:border-amber-300/60 hover:bg-amber-400/20"
            >
              <FileDown className="h-4 w-4" />
              Descargar CV
            </motion.a>

            <motion.button
              whileTap={{ scale: 0.985 }}
              onClick={() => onScrollTo('sobre-mi')}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-medium text-zinc-200 backdrop-blur-sm transition-colors duration-300 hover:border-white/30 hover:bg-white/10"
            >
              Sobre mí y estudios
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.35, delay: 0.95, ease: EASE_OUT_EXPO }}
            className="mt-11 flex flex-wrap items-center gap-6 text-xs text-zinc-400"
          >
            <div className="flex items-center gap-2">
              <Code2 className="h-4 w-4 text-indigo-400" />
              <span>Full-Stack: React · TypeScript · Node.js · PostgreSQL</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-amber-400" />
              <span>Despliegue real en la nube</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.45, delay: 0.45, ease: EASE_OUT_EXPO }}
          className="lg:col-span-5"
        >
          <div className="overflow-hidden rounded-3xl border border-white/12 bg-[#11131C]/90 shadow-[0_30px_70px_rgba(0,0,0,0.55)] backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-5 py-3.5">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
              </div>
              <span className="flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
                <Terminal className="h-3.5 w-3.5 text-indigo-400" />
                developer-profile.ts
              </span>
            </div>

            <div className="space-y-4 p-6 font-mono text-xs leading-relaxed">
              <div>
                <span className="text-indigo-400">const</span>{' '}
                <span className="text-amber-300">ruben</span> = {'{'}
                <div className="pl-4 text-zinc-300">
                  <div>
                    rol: <span className="text-emerald-300">"{PROFILE.role}"</span>,
                  </div>
                  <div>
                    ubicacion: <span className="text-emerald-300">"Jerez de la Frontera"</span>,
                  </div>
                  <div>
                    formacion: <span className="text-emerald-300">"Grado Superior DAW"</span>,
                  </div>
                  <div>
                    objetivo: <span className="text-emerald-300">"Prácticas de empresa"</span>,
                  </div>
                  <div>
                    proyectosPublicados:{' '}
                    <span className="text-indigo-300">{PROJECTS.length}</span>,
                  </div>
                  <div>
                    stackPrincipal: [
                    <span className="text-emerald-300">"React"</span>,{' '}
                    <span className="text-emerald-300">"TypeScript"</span>,{' '}
                    <span className="text-emerald-300">"Node.js"</span>,{' '}
                    <span className="text-emerald-300">"PostgreSQL"</span>],
                  </div>
                </div>
                {'}'}
              </div>

              {featured && (
                <button
                  type="button"
                  onClick={() => onScrollTo('proyectos')}
                  className="group flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-left transition hover:border-indigo-400/40 hover:bg-white/[0.07]"
                >
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest text-zinc-400">
                      Último proyecto desplegado
                    </span>
                    <span className="mt-1 block font-sans text-sm font-semibold text-white">
                      {featured.title}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    LIVE
                  </span>
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
