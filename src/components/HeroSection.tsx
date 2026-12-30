import { Link } from 'react-router-dom'
import { lazy, memo } from 'react'

import LogoLoop from './ui/LogoLoop'
import type { LogoItem } from './ui/LogoLoop'
import SuspenseLoader from './ui/SuspenseLoader'
import useIsMobileDevice from '../hooks/useIsMobileDevice'
import splineIcon from '../assets/spline-icon.svg'

function IndonesiaFlag() {
  return (
    <svg
      aria-hidden="true"
      className="ml-1 inline-block h-[0.6em] w-[0.9em] shrink-0 align-middle -translate-y-[0.06em]"
      width="18"
      height="12"
      viewBox="0 0 18 12"
      focusable="false"
    >
      <defs>
        <clipPath id="indonesia-flag-clip">
          <rect width="18" height="12" rx="2" />
        </clipPath>
      </defs>
      <g clipPath="url(#indonesia-flag-clip)">
        <rect width="18" height="6" fill="#CE1126" />
        <rect y="6" width="18" height="6" fill="#FFFFFF" />
      </g>
      <rect x="0.5" y="0.5" width="17" height="11" rx="1.5" fill="none" stroke="rgba(128,128,128,0.25)" />
    </svg>
  )
}

const techStackLogos: LogoItem[] = [
  {
    node: (
      <span className="inline-flex items-center gap-2">
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML5" className="h-5 w-5" draggable={false} />
        <span className="text-sm font-medium text-primary/70">HTML5</span>
      </span>
    ),
  },
  {
    node: (
      <span className="inline-flex items-center gap-2">
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS3" className="h-5 w-5" draggable={false} />
        <span className="text-sm font-medium text-primary/70">CSS3</span>
      </span>
    ),
  },
  {
    node: (
      <span className="inline-flex items-center gap-2">
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" className="h-5 w-5" draggable={false} />
        <span className="text-sm font-medium text-primary/70">React</span>
      </span>
    ),
  },
  {
    node: (
      <span className="inline-flex items-center gap-2">
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" alt="TypeScript" className="h-5 w-5" draggable={false} />
        <span className="text-sm font-medium text-primary/70">TypeScript</span>
      </span>
    ),
  },
  {
    node: (
      <span className="inline-flex items-center gap-2">
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" alt="Tailwind" className="h-5 w-5" draggable={false} />
        <span className="text-sm font-medium text-primary/70">Tailwind</span>
      </span>
    ),
  },
  {
    node: (
      <span className="inline-flex items-center gap-2">
        <img src="https://d3nu5unxfaytln.cloudfront.net/prod/image-storage/assets/technologies/0dff1ae0-692a-11ef-bb17-b5004ee5bd7baafe2c3c-92a3-4cbb-abda-f3f16f4685d0Three.js.png" alt="Three.js" className="h-5 w-5 invert dark:invert-0" draggable={false} />
        <span className="text-sm font-medium text-primary/70">Three.js</span>
      </span>
    ),
  },
  {
    node: (
      <span className="inline-flex items-center gap-2">
        <img src={splineIcon} alt="Spline" className="h-5 w-5" draggable={false} />
        <span className="text-sm font-medium text-primary/70">Spline</span>
      </span>
    ),
  },
  {
    node: (
      <span className="inline-flex items-center gap-2">
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" className="h-5 w-5" draggable={false} />
        <span className="text-sm font-medium text-primary/70">JavaScript</span>
      </span>
    ),
  },
  {
    node: (
      <span className="inline-flex items-center gap-2">
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js" className="h-5 w-5" draggable={false} />
        <span className="text-sm font-medium text-primary/70">Node.js</span>
      </span>
    ),
  },
  {
    node: (
      <span className="inline-flex items-center gap-2">
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" alt="Next.js" className="h-5 w-5 invert dark:invert-0" draggable={false} />
        <span className="text-sm font-medium text-primary/70">Next.js</span>
      </span>
    ),
  },
]

const TetocatShowcase = lazy(() => import('./3DTeto'))

const HeroSection = memo(function HeroSection() {
  const isMobile = useIsMobileDevice()

  return (
    <div className="mt-10 flex flex-1 flex-col gap-6 px-1 lg:mt-14 lg:flex-row lg:items-stretch lg:gap-7 lg:px-0">
      <section className="z-10 flex max-w-xl flex-col gap-6 lg:gap-7">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary/50">Welcome!</p>

        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-primary/55">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Available for collaborations
        </div>

        <div className="space-y-4 lg:space-y-5">
          <h1 className="text-3xl font-semibold leading-[1.15] tracking-tight text-primary md:text-5xl md:leading-[1.1] lg:text-6xl">
            Web / App Developer from Indonesia <IndonesiaFlag />
          </h1>
          <p className="text-sm leading-relaxed text-primary/70 md:text-lg">
            Wsg! I'm MaJa / Bumi, I am a dev from Indonesia that is interested in Software Development Focused on Real Applications.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <Link
            className="group inline-flex cursor-pointer items-center justify-center gap-3 rounded-full bg-primary px-6 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-surface transition hover:shadow-neon-cta focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
            to="/work"
          >
            View My Work
            <span className="transition group-hover:translate-x-1">→</span>
          </Link>
          <Link
            className="inline-flex cursor-pointer items-center justify-center gap-3 rounded-full border border-primary/30 bg-primary/10 px-6 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-primary transition hover:bg-primary/20"
            to="/contact"
          >
            Shoot me an email!
          </Link>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-primary/10 bg-primary/5 p-5 backdrop-blur">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-primary/10">
            <svg className="h-6 w-6 text-primary/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z" />
            </svg>
          </div>
          <div>
            <p className="text-2xl font-bold tracking-tight text-primary">2+ <span className="text-base font-semibold text-primary/50">years</span></p>
            <p className="text-xs uppercase tracking-[0.25em] text-primary/40">Building web &amp; mobile apps</p>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-primary/10 bg-primary/5 p-4 backdrop-blur">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-primary/40">Tech Stack</p>
          <LogoLoop
            logos={techStackLogos}
            speed={50}
            direction="left"
            logoHeight={20}
            gap={36}
            pauseOnHover
            fadeOut
            ariaLabel="Tech stack logos"
            className="[--logoloop-fadeColorAuto:rgb(var(--color-surface))] tech-stack-loop"
          />
        </div>
      </section>

      {!isMobile && (
        <SuspenseLoader>
          <TetocatShowcase />
        </SuspenseLoader>
      )}
    </div>
  )
})

export default HeroSection
