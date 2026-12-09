import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import {
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  FolderGit2,
  Plus,
} from 'lucide-react'
import { PROJECTS } from '../data/projects'
import { GitHubIcon } from './Icons'

export function ProjectsSection() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null)

  const toggleProject = (id: string) => {
    setSelectedProjectId((current) => (current === id ? null : id))
  }

  const nextNumber = String(PROJECTS.length + 1).padStart(2, '0')

  return (
    <section
      id="proyectos"
      className="mx-auto flex min-h-[calc(100svh-73px)] max-w-6xl scroll-mt-[73px] flex-col justify-center px-4 py-6 sm:px-6 lg:px-8 lg:py-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="font-mono text-xs font-medium uppercase tracking-[0.24em] text-indigo-400">
          03 / Proyectos
        </span>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
          Aplicaciones en producción
        </h2>
      </motion.div>

      <div className="mt-5 grid items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project, idx) => {
          const isExpanded = selectedProjectId === project.id
          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 1.1,
                delay: 0.12 + idx * 0.16,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`group overflow-hidden rounded-[2rem] border backdrop-blur-sm transition-[border-color,background-color,box-shadow] duration-500 ${
                isExpanded
                  ? 'border-indigo-400/50 bg-[#121520]/90 shadow-[0_24px_60px_rgba(79,70,229,0.16)]'
                  : 'border-white/10 bg-[#11131C]/80 hover:border-white/25'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleProject(project.id)}
                aria-expanded={isExpanded}
                className="block w-full text-left focus:outline-none"
              >
                <div className="relative h-[195px] overflow-hidden bg-[#191C28] sm:h-[215px]">
                  <img
                    src={project.image}
                    alt={`Vista previa de ${project.title}`}
                    className="h-full w-full object-cover object-center text-transparent transition duration-1000 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11131C] via-[#11131C]/20 to-transparent" />

                  <div className="absolute left-4 top-3.5 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-[#090A0F]/80 px-3 py-1 text-xs font-medium text-emerald-300 backdrop-blur-md">
                      <span className="animate-pulse-dot h-2 w-2 rounded-full bg-emerald-400" />
                      En vivo
                    </span>
                    <span className="rounded-full border border-white/15 bg-[#090A0F]/80 px-3 py-1 font-mono text-xs text-zinc-200 backdrop-blur-md">
                      {project.year}
                    </span>
                  </div>

                  <div className="absolute bottom-3 right-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#090A0F]/85 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition group-hover:border-indigo-400/50">
                    <span>{isExpanded ? 'Ocultar' : 'Ver opciones'}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-300 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </div>

                <div className="p-5">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-amber-300">
                    {project.category}
                  </span>

                  <h3 className="mt-1.5 text-xl font-bold text-white sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-300 sm:text-[13px]">
                    {project.summary}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden border-t border-white/10 bg-[#0D0F18]"
                  >
                    <div className="space-y-5 p-6">
                      <div>
                        <p className="text-sm leading-relaxed text-zinc-300">
                          {project.description}
                        </p>
                        <ul className="mt-4 space-y-2">
                          {project.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs leading-relaxed text-zinc-300"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-col gap-3 sm:flex-row">
                        <motion.a
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 text-xs font-semibold text-[#090A0F] shadow-lg transition hover:bg-zinc-200 sm:text-sm"
                        >
                          <ExternalLink className="h-4 w-4" />
                          Abrir web en vivo
                        </motion.a>

                        <motion.a
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3 text-xs font-semibold text-white transition hover:border-white/30 hover:bg-white/10 sm:text-sm"
                        >
                          <GitHubIcon className="h-4 w-4" />
                          Ver código en GitHub
                        </motion.a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          )
        })}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.05, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-4 rounded-[2rem] border border-dashed border-white/15 bg-[#0E1018]/55 px-5 py-3.5 backdrop-blur-sm sm:flex-row sm:items-center md:col-span-2 lg:col-span-3"
        >
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-zinc-400">
              <FolderGit2 className="h-4 w-4" />
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[10px] text-indigo-300">
                <Plus className="h-3 w-3" />
                Próximamente · Proyecto #{nextNumber}
              </span>
              <h3 className="mt-1.5 text-base font-semibold text-white">
                Nuevas aplicaciones en desarrollo
              </h3>
              <p className="mt-0.5 max-w-2xl text-xs text-zinc-400">
                Sigo ampliando este portfolio con nuevos proyectos web orientados a APIs externas, tiempo real y utilidades prácticas.
              </p>
            </div>
          </div>

          <div className="shrink-0 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-2.5 font-mono text-xs text-zinc-400">
            <p className="text-zinc-300">// Próximos lanzamientos</p>
            <p className="mt-0.5">• Panel con métricas y APIs en vivo</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
