import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { findProject, projectList } from '../data/projects'
import { useInquiry } from '../context/InquiryContext'
import PillButton from '../components/PillButton'
import SmartImg from '../components/SmartImg'
import Amenities from '../sections/Amenities'
import Gallery from '../sections/Gallery'
import InquiryCta from '../sections/InquiryCta'
import { ProjectCard } from '../sections/Projects'
import NotFound from './NotFound'


function VideoBox({ project }) {
  const [playing, setPlaying] = useState(false)

  return (
    <div className="relative w-full overflow-hidden rounded-[14px] sm:w-[300px]">
      {!playing ? (
        <>
          <img
            src={project.videoThumb}
            alt="Property Video"
            onClick={() => setPlaying(true)}
            className="block h-auto w-full cursor-pointer rounded-[20px] object-cover transition-transform duration-300 hover:-translate-y-1.5"
          />
          <button
            type="button"
            aria-label="Play video"
            onClick={() => setPlaying(true)}
            className="absolute inset-0 m-auto grid h-[70px] w-[70px] cursor-pointer place-items-center rounded-full bg-[#0d6efd] text-[28px] text-white"
          >
            ▶
          </button>
        </>
      ) : (
        <video controls autoPlay preload="metadata" className="block w-full rounded-[20px]">
          <source src={project.video} type="video/mp4" />
          Your browser does not support HTML5 video.
        </video>
      )}
    </div>
  )
}

export default function ProjectDetails() {
  
  const { id, slug } = useParams()
  const project = findProject(id) || (slug ? findProject(slug) : null)
  const { openInquiry } = useInquiry()

  if (!project) return <NotFound />

  const others = projectList.filter((p) => p.id !== project.id)

  return (
    <>
      <title>{`${project.name} | Dream Dwell Realty`}</title>

      <section
        className="relative flex min-h-[440px] items-center py-12"
        style={{
          backgroundImage: `url(${project.image}), url(${project.imageFallback})`,
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 z-[1] bg-black/55" />

        <div className="relative z-[2] mx-auto w-full max-w-[1320px] px-4">
          <div className="grid items-center md:grid-cols-[7fr_5fr]">
            <div className="order-2 md:order-1" data-aos="zoom-in" data-aos-duration="1000">
              <h1 className="mb-6 text-3xl font-bold text-white sm:text-[40px] md:text-5xl">{project.name}</h1>
              <PillButton onClick={() => openInquiry(project.id)}>Inquiry Now</PillButton>
            </div>

            <div className="order-1 flex justify-center md:order-2" data-aos="zoom-in" data-aos-duration="1000">
              <div className="mb-5 flex flex-row justify-center gap-[5px] md:mb-0 md:flex-col md:items-end md:gap-5">
                {['jda-2', 'rera-2', 'prime-2'].map((n) => (
                  <div key={n} className="transition-transform duration-300 hover:-translate-y-1.5">
                    <img src={`/${n}.png`} alt="" className="w-[100px] md:w-auto" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      
      <section className="bg-white py-12 md:text-left text-center">
        <div className="mx-auto w-full max-w-[1320px] px-4">
          <div className="grid items-center gap-y-6 md:grid-cols-2">
            <div className="order-2 md:order-1" data-aos="fade-up-right">
              <h3 className="mb-3 text-[1.75rem] font-bold">Property Description</h3>
              <p className="mb-4 text-sm text-[#6c757d]">{project.description}</p>

              <ul className="text-left text-black">
                {Object.entries(project.details).map(([label, value]) => (
                  <li key={label} className="relative mb-2.5 pl-[22px] text-sm before:absolute before:left-0 before:top-2 before:h-2 before:w-2 before:rounded-full before:bg-[#0d6efd] before:content-['']">
                    <strong className="text-[#096CBB]">{label}: </strong>{value}
                  </li>
                ))}
              </ul>
            </div>

            <div className="order-1 flex items-center justify-center md:order-2" data-aos="fade-down">
              <VideoBox project={project} />
            </div>
          </div>
        </div>
      </section>


      <section className="bg-[#F2F2F2] py-12">
        <div className="mx-auto w-full max-w-[1320px] px-4">
          <div className="grid items-center gap-y-6 lg:grid-cols-2">
            <div data-aos="fade-right">
              <SmartImg
                src={project.plan}
                fallback={project.planFallback}
                alt={`${project.name} plan`}
                loading="lazy"
                className="w-full max-w-full rounded-[20px] transition-transform duration-300 hover:-translate-y-1.5"
              />
            </div>

            <div className="lg:pl-3">
              <h2 className="mb-5 text-[28px] font-bold sm:text-4xl">{project.planTitle}</h2>
              <p className="text-[15px] leading-[1.8] text-[#555]">{project.planText}</p>

              <div className="mt-6 flex flex-wrap gap-4">
                <a
                  href={project.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-md bg-[#212529] px-5 py-3 text-sm font-normal uppercase text-white transition hover:bg-black"
                >
                  {project.name} <i className="bi bi-download text-sm" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      
      <Amenities aos={{ 'data-aos': 'fade-right', 'data-aos-offset': '300', 'data-aos-easing': 'ease-in-sine' }} wrapAos={false} />

      <Gallery images={project.gallery} columns={2} />

      <InquiryCta rightAos={false} />

      
      <section className="py-12">
        <div className="mx-auto w-full max-w-[1320px] px-4">
          <div className="mb-6 flex items-center justify-between gap-3">
            <h2 className="text-2xl font-bold sm:text-[32px]">Other Projects</h2>
            <Link to="/#projects" className="text-sm font-medium text-[#0d6efd] hover:underline">View all</Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => <ProjectCard key={p.id} project={p} />)}
          </div>
        </div>
      </section>
    </>
  )
}
