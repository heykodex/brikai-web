import { useState, type ReactNode } from 'react'
import { links, type LinkKey } from '../config/links'

interface Props {
  to: LinkKey
  children: ReactNode
  className?: string
}

export default function ExternalLink({ to, children, className = '' }: Props) {
  const [asked, setAsked] = useState(false)
  const href = links[to]

  if (href) {
    return (
      <a href={href} className={className} rel="noreferrer">
        {children}
      </a>
    )
  }

  return (
    <button
      type="button"
      className={className}
      data-placeholder={to}
      title={`Placeholder: set links.${to} in src/config/links.ts`}
      onClick={() => {
        setAsked(true)
        window.setTimeout(() => setAsked(false), 2400)
      }}
    >
      <span aria-live="polite">{asked ? 'Link not published yet' : children}</span>
    </button>
  )
}
