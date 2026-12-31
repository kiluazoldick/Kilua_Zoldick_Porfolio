'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { VENTURES, PROJECTS } from '../data'
import { useLocale } from '../i18n'
import { ProjectShowcase } from '../components/project-showcase'

export default function TravauxPage() {
  const { t } = useLocale()
  return (
    <main className="space-y-20 pb-16">
      <header className="max-w-3xl border-b border-[var(--line)] pb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent)]">{t('work')}</p>
        <h1 className="mt-4 text-4xl font-medium tracking-[-0.05em] sm:text-6xl">Des produits utiles, pensés pour durer.</h1>
        <p className="mt-6 text-base leading-7 text-[var(--muted)]">
          Une sélection de produits que je fonde, crée ou accompagne — avec une attention particulière au contexte africain, à la clarté et à l’impact business.
        </p>
      </header>

      <ProjectShowcase />

      <section>
        <div className="mb-5">
          <p className="mb-2 text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Ventures</p>
          <h2 className="text-2xl font-medium tracking-tight">Ce que je construis</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {VENTURES.map((item, index) => (
            <a
              key={item.id}
              href={item.link}
              target="_blank"
              rel="noreferrer"
              className={`group rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 transition hover:-translate-y-1 hover:border-[var(--accent)] ${index < 2 ? 'sm:col-span-2' : ''} ${index === 0 ? 'sm:p-8' : ''}`}
            >
              <div className="flex justify-between">
                <span className="text-xs uppercase tracking-wide text-[var(--accent)]">{item.tag}</span>
                <ArrowUpRight className="h-4 w-4 text-[var(--muted)] group-hover:text-[var(--accent)]" />
              </div>
              <p className={`${index < 2 ? 'mt-12' : 'mt-16'} text-sm text-[var(--muted)]`}>{item.role}</p>
              <h3 className={`mt-2 font-medium ${index === 0 ? 'text-2xl sm:text-3xl' : index === 1 ? 'text-xl sm:text-2xl' : 'text-xl'}`}>{item.name}</h3>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--muted)]">{item.description}</p>
            </a>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-5 text-2xl font-medium">{t('projects')}</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {PROJECTS.map((project) => (
            <a
              key={project.id}
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-[var(--line)] p-5 transition hover:border-[var(--accent)]"
            >
              <p className="text-xs text-[var(--accent)]">Projet digital</p>
              <h3 className="mt-10 text-xl font-medium">{project.name}</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{project.description}</p>
            </a>
          ))}
        </div>
      </section>

      <Link href="/" className="inline-block text-sm text-[var(--accent)]">← {t('home')}</Link>
    </main>
  )
}
