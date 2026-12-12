import ExternalLink from './ExternalLink'
import Logo from './Logo'

const link = 'text-left text-sm text-mute transition-colors hover:text-paper'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell grid gap-12 py-16 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3 text-lg font-semibold tracking-tight">
            <Logo className="size-9" />
            Brik AI
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-mute">
            A free AI development agent for Roblox creators, on your desktop and inside Roblox Studio.
          </p>
        </div>
        <nav aria-label="Product" className="flex flex-col items-start gap-3">
          <h2 className="mb-1 text-sm font-semibold">Product</h2>
          <a href="#environments" className={link}>Desktop and plugin</a>
          <a href="#features" className={link}>Features</a>
          <a href="#how-it-works" className={link}>How it works</a>
          <a href="#download" className={link}>Download</a>
        </nav>
        <nav aria-label="Resources" className="flex flex-col items-start gap-3">
          <h2 className="mb-1 text-sm font-semibold">Resources</h2>
          <ExternalLink to="docs" className={link}>Documentation</ExternalLink>
          <ExternalLink to="github" className={link}>GitHub</ExternalLink>
        </nav>
        <nav aria-label="Legal" className="flex flex-col items-start gap-3">
          <h2 className="mb-1 text-sm font-semibold">Legal</h2>
          <ExternalLink to="privacy" className={link}>Privacy</ExternalLink>
          <ExternalLink to="terms" className={link}>Terms</ExternalLink>
        </nav>
      </div>
      <div className="shell flex flex-col gap-2 border-t border-line py-6 text-xs text-mute sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Brik AI</p>
        <p>Brik AI is not affiliated with or endorsed by Roblox Corporation.</p>
      </div>
    </footer>
  )
}
