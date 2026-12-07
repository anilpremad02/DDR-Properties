import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import AOS from 'aos'
import { projectList, projectUrl } from '../data/projects'
import SmartImg from '../components/SmartImg'

const tabs = ['all', 'Residential', 'Villa']


export function ProjectCard({ project }) {
  return (
    <Link to={projectUrl(project)} className="group relative block overflow-hidden rounded-[14px]">
      <SmartImg src={project.image} fallback={project.imageFallback} alt={project.name} loading="lazy" className="h-[260px] w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-[320px]" />
      <div className="absolute bottom-0 w-full bg-linear-to-t from-black/85 via-black/20 to-transparent p-[18px] text-white">
        <h5 className="mb-1.5 text-base font-semibold sm:text-lg">{project.name}</h5>
        <p className="mb-2.5 text-[13px] opacity-90 sm:text-sm">{project.short}</p>
        <span className="inline-flex items-center gap-1.5 text-sm font-medium">View Details <i className="bi bi-arrow-right transition-transform group-hover:translate-x-1" /></span>
      </div>
    </Link>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('all')
  const list = projectList.filter((p) => filter === 'all' || p.category === filter)

  useEffect(() => { AOS.refresh() }, [filter])

  return (
    <section id="projects" className="py-12">
      <div className="mx-auto w-full max-w-[1320px] px-4">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold sm:text-[32px]">Our Top Project</h2>

          <ul className="flex gap-3.5" role="tablist">
            {tabs.map((t) => (
              <li key={t}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={filter === t}
                  onClick={() => setFilter(t)}
                  className={`cursor-pointer border-b-2 pb-0.5 text-sm font-medium transition-colors sm:text-base ${filter === t ? 'border-[#0d6efd] text-[#0d6efd]' : 'border-transparent text-[#444] hover:text-[#0d6efd]'}`}
                >
                  {t === 'all' ? 'All' : t}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" data-aos="fade-up" data-aos-duration="1000">
          {list.map((p) => <ProjectCard key={p.id} project={p} />)}
        </div>

        {list.length === 0 && <p className="py-8 text-center text-[#555]">No projects in this category yet.</p>}
      </div>
    </section>
  )
}
