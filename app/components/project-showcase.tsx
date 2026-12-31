'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight, ChevronLeft, ChevronRight, Github } from 'lucide-react'
import { SHOWCASE } from '../data'

export function ProjectShowcase() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [canScroll, setCanScroll] = useState({ prev: false, next: true })

  const updateScrollState = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const max = track.scrollWidth - track.clientWidth
    setCanScroll({ prev: track.scrollLeft > 4, next: track.scrollLeft < max - 4 })
  }, [])

  useEffect(() => {
    updateScrollState()
    window.addEventListener('resize', updateScrollState)
    return () => window.removeEventListener('resize', updateScrollState)
  }, [updateScrollState])

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current
    if (!track) return
    const card = track.firstElementChild as HTMLElement | null
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0
    const step = card ? card.offsetWidth + gap : track.clientWidth * 0.8
    track.scrollBy({ left: step * direction, behavior: 'smooth' })
  }

  return (
    <section aria-labelledby="showcase-title">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Réalisations</p>
          <h2 id="showcase-title" className="text-2xl font-medium tracking-tight">
            Les derniers projets, à l’écran.
          </h2>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="mr-1 hidden text-xs text-[var(--muted)] sm:inline">0{SHOWCASE.length} projets</span>
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={!canScroll.prev}
            aria-label="Projet précédent"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] text-[var(--foreground)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[var(--line)] disabled:hover:text-[var(--foreground)]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={!canScroll.next}
            aria-label="Projet suivant"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] text-[var(--foreground)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[var(--line)] disabled:hover:text-[var(--foreground)]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={updateScrollState}
        tabIndex={0}
        role="region"
        aria-label="Réalisations récentes, faites défiler horizontalement"
        className="-mx-1 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {SHOWCASE.map((item) => (
          <article
            key={item.id}
            className="group flex w-[86%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] transition duration-300 hover:border-[var(--accent)] sm:w-[68%] lg:w-[56%]"
          >
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={-1}
              aria-hidden="true"
              className="relative block aspect-[3/2] overflow-hidden border-b border-[var(--line)] bg-[var(--background)]"
            >
              <Image
                src={item.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 56vw, (min-width: 640px) 68vw, 86vw"
                className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
              />
            </a>
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide text-[var(--accent)]">
                  {item.tag}
                </span>
                <span className="font-mono text-[11px] text-[var(--muted)]">{item.year}</span>
              </div>
              <h3 className="mt-4 text-xl font-medium tracking-tight sm:text-2xl">
                <a href={item.link} target="_blank" rel="noopener noreferrer" className="transition hover:text-[var(--accent)]">
                  {item.name}
                </a>
              </h3>
              <p className="mb-5 mt-2 text-sm leading-6 text-[var(--muted)]">{item.description}</p>
              <div className="mt-auto flex items-center gap-5 border-t border-[var(--line)] pt-4 text-xs">
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[var(--foreground)] transition hover:text-[var(--accent)]"
                >
                  Voir le site <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={item.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--muted)] transition hover:text-[var(--accent)]"
                >
                  <Github className="h-3.5 w-3.5" /> Code source
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
