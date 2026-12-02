import { motion } from 'motion/react'
import { Briefcase, Code2, FileDown, GraduationCap, Languages, MapPin, Sparkles } from 'lucide-react'
import { PROFILE } from '../data/profile'

export function AboutEducationSection() {
  return (
    <section
      id="sobre-mi"
      className="mx-auto flex min-h-[calc(100svh-73px)] max-w-6xl scroll-mt-[73px] flex-col justify-center px-4 py-4 sm:px-6 lg:px-8 lg:py-5"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
        className="mb-4"
      >
        <span className="font-mono text-xs font-medium uppercase tracking-[0.24em] text-indigo-400">
          01 / Perfil & Estudios
        </span>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
          Sobre mí y formación
        </h2>
      </motion.div>

      <div className="grid gap-4 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.15, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#11131C]/80 p-4 backdrop-blur-sm sm:p-5 lg:col-span-5"
        >
          <div>
            <div className="flex items-center gap-3">
              {PROFILE.avatarUrl ? (
                <div
                  onContextMenu={(e) => e.preventDefault()}
                  className="relative h-14 w-14 shrink-0 select-none"
                >
                  <img
                    src={PROFILE.avatarUrl}
                    alt=""
                    width={56}
                    height={56}
                    loading="eager"
                    decoding="sync"
                    fetchPriority="high"
                    draggable={false}
                    className="pointer-events-none h-14 w-14 rounded-2xl border border-white/15 bg-[#181B28] object-cover text-transparent"
                  />
                  <span
                    title="Buscando prácticas"
                    className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full border-2 border-[#11131C] bg-emerald-400"
                  />
                </div>
              ) : (
                <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-indigo-400/30 bg-gradient-to-br from-indigo-500/25 via-[#181B28] to-amber-500/20 shadow-inner">
                  <span className="font-serif text-xl italic text-white">
                    {PROFILE.initials}
                  </span>
                  <span
                    title="Activo"
                    className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full border-2 border-[#11131C] bg-emerald-400"
                  />
                </div>
              )}

              <div>
                <h3 className="text-lg font-bold text-white">{PROFILE.fullName}</h3>
                <p className="text-xs font-medium text-amber-300/90 sm:text-sm">
                  {PROFILE.role}
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-zinc-400">
                  <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                  {PROFILE.location}
                </p>
              </div>
            </div>

            <p className="mt-3 text-xs leading-snug text-zinc-300 sm:text-[13px]">
              {PROFILE.bio}
            </p>

            <div className="mt-2.5 flex items-center gap-2 rounded-2xl border border-white/8 bg-white/[0.03] px-3 py-1.5 text-xs text-zinc-300">
              <Languages className="h-3.5 w-3.5 shrink-0 text-indigo-400" />
              <span>{PROFILE.languages}</span>
            </div>

            <div className="mt-2.5 space-y-1.5 border-t border-white/10 pt-2.5">
              <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                <Briefcase className="h-3.5 w-3.5 text-amber-400" />
                Experiencia laboral
              </p>
              {PROFILE.experience.map((exp) => (
                <div
                  key={`${exp.company}-${exp.period}`}
                  className="rounded-2xl border border-white/8 bg-white/[0.03] p-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-white">
                      {exp.title}
                    </span>
                    <span className="font-mono text-[10px] text-amber-300">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] font-medium text-indigo-300">
                    {exp.company}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-zinc-400">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-2">
              <div className="rounded-2xl border border-white/8 bg-white/[0.025] p-2">
                <Code2 className="h-3.5 w-3.5 text-indigo-400" />
                <p className="mt-0.5 text-xs font-semibold text-white">
                  Código limpio
                </p>
                <p className="text-[11px] text-zinc-400">
                  TypeScript & modular
                </p>
              </div>
              <div className="rounded-2xl border border-white/8 bg-white/[0.025] p-2">
                <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                <p className="mt-0.5 text-xs font-semibold text-white">
                  Aprendizaje ágil
                </p>
                <p className="text-[11px] text-zinc-400">
                  Orientado a producto
                </p>
              </div>
            </div>
          </div>

          <div className="mt-3 border-t border-white/10 pt-2.5">
            <a
              href={PROFILE.cvUrl}
              download={PROFILE.cvDownloadName}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-2 text-xs font-semibold text-[#090A0F] transition hover:bg-zinc-200 sm:text-sm"
            >
              <FileDown className="h-4 w-4" />
              Descargar CV completo (PDF)
            </a>
          </div>
        </motion.div>

        <div className="flex flex-col justify-between gap-3 lg:col-span-7">
          {PROFILE.education.map((edu, idx) => (
            <motion.div
              key={edu.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 1.05,
                delay: 0.15 + idx * 0.18,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-1 flex-col justify-center rounded-3xl border border-white/10 bg-[#11131C]/80 p-4 backdrop-blur-sm transition-colors duration-300 hover:border-indigo-400/35"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/15 text-indigo-300">
                    <GraduationCap className="h-3.5 w-3.5" />
                  </div>
                  <span className="text-xs font-medium text-zinc-400">
                    {edu.institution}
                  </span>
                </div>
                <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-amber-300">
                  {edu.period}
                </span>
              </div>

              <h3 className="mt-2 text-base font-semibold text-white sm:text-lg">
                {edu.title}
              </h3>
              <p className="mt-1 text-xs leading-snug text-zinc-400 sm:text-[13px]">
                {edu.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
