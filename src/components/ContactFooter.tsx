import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowUp, Check, Copy, FileDown, Mail } from 'lucide-react'
import { PROFILE } from '../data/profile'
import { GitHubIcon } from './Icons'

export function ContactFooter() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contactEmail)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {
      window.location.href = `mailto:${PROFILE.contactEmail}`
    }
  }

  return (
    <footer
      id="contacto"
      className="flex min-h-[calc(100svh-73px)] scroll-mt-[73px] flex-col justify-between pt-10 pb-8"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between px-4 sm:px-6 lg:px-8">
        <div className="my-auto py-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[2rem] border border-white/12 bg-gradient-to-br from-[#141725] via-[#10121C] to-[#0D0F16] p-8 sm:p-12"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-indigo-500/15 blur-[90px]" />

          <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <span className="font-mono text-xs font-medium uppercase tracking-[0.24em] text-indigo-400">
                04 / Contacto
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                ¿Buscáis un perfil en prácticas de DAW?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                Estoy buscando empresa para realizar las prácticas y finalizar el Grado Superior de DAW en Jerez de la Frontera o en remoto. Si buscas ganas, buena base técnica y proyectos reales ya desplegados, hablemos.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href={`mailto:${PROFILE.contactEmail}`}
                className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-white px-6 py-3.5 text-sm font-semibold text-[#090A0F] transition hover:bg-zinc-200"
              >
                <Mail className="h-4 w-4" />
                Enviar correo
              </a>

              <a
                href={PROFILE.cvUrl}
                download={PROFILE.cvDownloadName}
                className="inline-flex items-center justify-center gap-2.5 rounded-2xl border border-amber-300/35 bg-amber-400/10 px-6 py-3.5 text-sm font-semibold text-amber-200 transition hover:border-amber-300/60 hover:bg-amber-400/20"
              >
                <FileDown className="h-4 w-4" />
                Descargar CV (PDF)
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2.5 rounded-2xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-medium text-zinc-200 transition hover:border-white/30 hover:bg-white/10"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    Correo copiado
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copiar correo de contacto
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · Desarrollador de Aplicaciones Web.
          </p>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-zinc-300 transition hover:border-white/25 hover:text-white"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-zinc-300 transition hover:border-white/25 hover:text-white"
            >
              Subir
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
