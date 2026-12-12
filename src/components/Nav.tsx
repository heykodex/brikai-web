import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import ExternalLink from './ExternalLink'
import Logo from './Logo'

const item = 'block py-3 text-left text-sm text-mute transition-colors hover:text-paper md:py-0'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/85 backdrop-blur-md">
      <nav aria-label="Primary" className="shell flex h-16 items-center justify-between">
        <a href="#main" className="flex items-center gap-2.5 font-semibold tracking-tight" onClick={close}>
          <Logo />
          Brik AI
        </a>

        <button type="button" className="-mr-2 p-2 md:hidden" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>

        <div
          id="nav-links"
          className={`${open ? 'block' : 'hidden'} absolute inset-x-0 top-16 border-b border-line bg-ink px-5 pb-5 md:static md:flex md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0`}
        >
          <a href="#features" className={item} onClick={close}>Features</a>
          <a href="#how-it-works" className={item} onClick={close}>How it works</a>
          <ExternalLink to="docs" className={item}>Documentation</ExternalLink>
          <ExternalLink to="github" className={item}>GitHub</ExternalLink>
          <a href="#download" className="btn btn-solid mt-3 !h-9 !px-4 !text-sm md:mt-0" onClick={close}>Download</a>
        </div>
      </nav>
    </header>
  )
}
