import { motion } from 'motion/react'
import { Cloud, Database, Layout } from 'lucide-react'
import { PROFILE } from '../data/profile'

const CATEGORY_ICONS = [Layout, Database, Cloud]

export function TechStackSection() {
  return (
    <section
      id="stack"
      className="flex min-h-[calc(100svh-73px)] scroll-mt-[73px] flex-col justify-center py-10 lg:py-14"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="font-mono text-xs font-medium uppercase tracking-[0.24em] text-indigo-400">
            02 / Stack Tecnológico
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Tecnologías con las que construyo
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PROFILE.stack.map((group, idx) => {
            const Icon = CATEGORY_ICONS[idx % CATEGORY_ICONS.length]
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 1.05,
                  delay: 0.12 + idx * 0.16,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col rounded-3xl border border-white/10 bg-[#11131C]/80 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-white/20"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-amber-300">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="mt-5 text-lg font-semibold text-white">
                  {group.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  {group.subtitle}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-zinc-200 transition-colors duration-300 hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
