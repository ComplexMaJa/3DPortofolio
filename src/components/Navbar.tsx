import { Link } from 'react-router-dom'
import { memo } from 'react'

import GooeyNav from './ui/GooeyNav'
import ThemeToggle from './ui/ThemeToggle'
import tetoyukkur from "../assets/teto_yukkur.webp"

export type NavLink = {
  label: string
  href: string
}

interface NavbarProps {
  links: NavLink[]
}

const Navbar = memo(function Navbar({ links }: NavbarProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-y-2 md:flex-nowrap md:gap-4">
      <Link className="group order-1 inline-flex min-h-10 items-center gap-3 md:min-h-11" to="/" aria-label="Navigate to home">
        <div className="grid h-10 w-10 place-content-center overflow-hidden rounded-full bg-primary/10 transition group-hover:bg-primary/20">
          <img
            src={tetoyukkur}
            alt="MJ Logo"
            className="h-10 w-10 object-cover"
            loading="eager"
            decoding="async"
            width="40"
            height="40"
          />
        </div>
        <span className="text-sm uppercase tracking-[0.35em] text-primary/50 group-hover:text-primary">
          Portfolio
        </span>
      </Link>

      <div className="order-3 flex min-h-10 w-full items-center justify-center md:order-2 md:min-h-11 md:w-auto">
        <GooeyNav items={links} />
      </div>

      <div className="order-2 flex min-h-10 min-w-10 items-center justify-end md:order-3 md:min-h-11">
        <ThemeToggle />
      </div>
    </header>
  )
})

export default Navbar
