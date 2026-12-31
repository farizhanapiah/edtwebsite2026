'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { projects, WORK_CATEGORIES, type WorkCategory, type WorkProject } from '@/lib/work'

type Filter = 'All' | WorkCategory
const FILTERS: Filter[] = ['All', ...WORK_CATEGORIES]

export default function WorkGrid() {
  const [filter, setFilter] = useState<Filter>('All')
  const [playing, setPlaying] = useState<WorkProject | null>(null)

  const visible = projects.filter((p) => filter === 'All' || p.tags.includes(filter))
  const featured = visible.filter((p) => p.featured)
  const rest = visible.filter((p) => !p.featured)

  return (
    <>
      {/* FILTER BAR */}
      <section className="bg-surface border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <div role="group" aria-label="Filter projects" className="flex items-center overflow-x-auto scrollbar-hide">
            {FILTERS.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={filter === c}
                onClick={() => setFilter(c)}
                className={`font-sans text-[12px] font-semibold tracking-widest uppercase px-5 py-4 whitespace-nowrap border-r border-white/10 cursor-pointer transition-colors ${
                  filter === c ? 'text-white bg-edt-blue' : 'text-edt-grey hover:text-white'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">{visible.length} projects shown</p>
        </div>
      </section>

      {/* FEATURED */}
      {featured.length > 0 && (
        <section className="bg-edt-black py-16 border-b border-white/10">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
            <p className="font-sans text-[11px] font-semibold tracking-widest uppercase text-edt-blue mb-8">
              Featured
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {featured.map((p) => (
                <ProjectLink
                  key={p.image}
                  project={p}
                  onPlay={setPlaying}
                  className="group border border-white/10 hover:border-edt-blue transition-colors overflow-hidden block"
                >
                  <div className="window-bar">
                    <div className="window-dot" /><div className="window-dot" /><div className="window-dot" />
                    <span className="ml-2 font-sans text-[10px] font-semibold tracking-widest uppercase text-white/30">
                      {p.client}.exe
                    </span>
                  </div>
                  <div className="aspect-video bg-edt-blue/10 pixel-grid relative overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.image}
                      alt={`${p.client} — ${p.title}`}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <span className="edt-badge mb-4">{p.category}</span>
                    <p className="font-sans text-[11px] font-semibold tracking-widest uppercase text-edt-grey mb-2">
                      {p.client}
                    </p>
                    <h2 className="font-sans text-[17px] font-semibold text-white mb-3 group-hover:text-edt-blue transition-colors">
                      {p.title}
                    </h2>
                    <p className="font-sans text-[14px] font-semibold text-white/90 mb-4">{p.stat}</p>
                    <span className="btn-ghost text-[12px]">{p.href ? 'View Case Study →' : 'Watch Video ▶'}</span>
                  </div>
                </ProjectLink>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PROJECT LIST */}
      {rest.length > 0 && (
        <section className="bg-edt-black py-16">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
            <p className="font-sans text-[11px] font-semibold tracking-widest uppercase text-edt-blue mb-8">
              {filter === 'All' ? 'More Projects' : `More in ${filter}`}
            </p>
            <div className="flex flex-col gap-0 border-t border-white/10">
              {rest.map((p, i) => (
                <ProjectLink
                  key={p.image}
                  project={p}
                  onPlay={setPlaying}
                  className="flex items-start justify-between gap-6 border-b border-white/10 py-6 group hover:bg-surface/50 px-4 -mx-4 transition-colors"
                >
                  <div className="flex items-start gap-6">
                    <span className="font-sans text-[11px] font-semibold tracking-widest text-white/20 pt-1 flex-shrink-0 w-6">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="w-24 h-16 flex-shrink-0 overflow-hidden bg-edt-blue/10 hidden sm:block">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.image}
                        alt={`${p.client} — ${p.title}`}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div>
                      <span className="edt-badge mb-2">{p.category}</span>
                      <h3 className="font-sans text-[15px] font-semibold text-white group-hover:text-edt-blue transition-colors">
                        {p.title}
                      </h3>
                      <p className="font-sans text-[12px] text-edt-grey mt-1">{p.client}</p>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="font-sans text-[12px] text-edt-grey hidden sm:block max-w-[200px]">{p.stat}</p>
                    <span className="btn-ghost text-[11px] mt-2">{p.href ? 'View →' : 'Watch ▶'}</span>
                  </div>
                </ProjectLink>
              ))}
            </div>
          </div>
        </section>
      )}

      {playing && <VideoDialog project={playing} onClose={() => setPlaying(null)} />}
    </>
  )
}

/** Case-study link, or a YouTube link that plays on the page on a plain click. */
function ProjectLink({
  project,
  onPlay,
  className,
  children,
}: {
  project: WorkProject
  onPlay: (p: WorkProject) => void
  className: string
  children: ReactNode
}) {
  if (project.href) {
    return <Link href={project.href} className={className}>{children}</Link>
  }
  const onClick = (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    onPlay(project)
  }
  return (
    <a
      href={`https://www.youtube.com/watch?v=${project.videos[0]}`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={className}
    >
      {children}
    </a>
  )
}

function VideoDialog({ project, onClose }: { project: WorkProject; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [video, setVideo] = useState(project.videos[0])

  // showModal() gives us Esc to close, focus trapping and focus return.
  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = overflow
      dialog?.close()
    }
  }, [])

  return (
    <dialog
      ref={ref}
      aria-label={`${project.client} — ${project.title} video`}
      onClose={(e) => { if (!e.currentTarget.open) onClose() }}
      onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close() }}
      className="m-auto w-[min(1100px,94vw,calc(75vh*16/9))] max-w-none bg-edt-black border border-white/20 p-0 text-white backdrop:bg-black/85"
    >
      <div className="flex items-center justify-between gap-4 border-b border-white/15 pl-4">
        <p className="font-sans text-[13px] font-semibold truncate">
          {project.title} <span className="text-edt-grey font-normal">· {project.client}</span>
        </p>
        <button
          type="button"
          onClick={() => ref.current?.close()}
          className="font-sans text-[12px] font-semibold tracking-widest uppercase px-5 py-4 cursor-pointer hover:bg-edt-blue transition-colors flex-shrink-0"
        >
          Close ✕
        </button>
      </div>
      <div className="aspect-video bg-black">
        <iframe
          key={video}
          src={`https://www.youtube-nocookie.com/embed/${video}?autoplay=1&rel=0&playsinline=1`}
          title={`${project.client} — ${project.title}`}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          className="w-full h-full border-0"
        />
      </div>
      {project.videos.length > 1 && (
        <div className="flex border-t border-white/15">
          {project.videos.map((v, i) => (
            <button
              key={v}
              type="button"
              aria-pressed={v === video}
              onClick={() => setVideo(v)}
              className={`font-sans text-[12px] font-semibold tracking-widest uppercase px-5 py-3 border-r border-white/15 cursor-pointer transition-colors ${
                v === video ? 'bg-edt-blue text-white' : 'text-edt-grey hover:text-white'
              }`}
            >
              Video {i + 1}
            </button>
          ))}
        </div>
      )}
    </dialog>
  )
}
