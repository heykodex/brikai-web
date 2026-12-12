import { useState } from 'react'
import Segmented from '../components/Segmented'
import DesktopApp from '../showcase/DesktopApp'
import StudioPlugin from '../showcase/StudioPlugin'

export default function Hero() {
  const [view, setView] = useState<'desktop' | 'plugin'>('desktop')

  return (
    <section aria-labelledby="hero-title" className="relative">
      <div className="shell pt-14 sm:pt-20">
        <p className="rise flex items-center gap-2.5 text-xs font-medium tracking-wide text-mute">
          <i aria-hidden className="h-3 w-1 rounded-[1px] bg-paper" />
          FREE · BRING YOUR OWN API KEY
        </p>
        <h1 id="hero-title" className="display rise mt-6 text-[clamp(3.4rem,11.4vw,9.25rem)]">
          Your next game <br className="hidden sm:block" />
          starts here.
        </h1>
        <div className="rise mt-9 flex flex-col gap-8 border-t border-line pt-8 [animation-delay:.12s] lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-xl text-lg leading-relaxed text-mute">
            An AI development agent that understands Roblox Studio. Build systems, write Luau, debug scripts and bring your ideas to life.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="#download" className="btn btn-solid">Get Brik AI</a>
            <a href="#features" className="btn btn-ghost">Explore features</a>
          </div>
        </div>
      </div>

      <div className="rise relative mt-14 pb-24 [animation-delay:.25s] sm:mt-20">
        {/* one soft light from above, behind the software */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-24 h-[420px] bg-[radial-gradient(ellipse_55%_60%_at_50%_45%,rgba(255,255,255,.11),transparent_70%)]" />
        <div className="relative mx-auto w-full max-w-[90rem] px-3 sm:px-5">
          <Segmented
            label="Preview"
            value={view}
            onChange={setView}
            className="mb-4 xl:!hidden"
            options={[{ value: 'desktop', label: 'Desktop app' }, { value: 'plugin', label: 'Studio plugin' }]}
          />
          <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_310px] xl:items-start xl:gap-4">
            <div className={view === 'desktop' ? '' : 'hidden xl:block'}>
              <DesktopApp />
            </div>
            <div className={`mx-auto max-w-sm xl:-mt-6 xl:block xl:max-w-none ${view === 'plugin' ? '' : 'hidden'}`}>
              <StudioPlugin className="overflow-hidden rounded-lg border border-neutral-700 shadow-[0_40px_90px_-10px_#000]" />
            </div>
          </div>
          <p className="mt-5 text-center text-xs text-mute">Interactive preview with a sample project. Try applying the change.</p>
        </div>
      </div>
    </section>
  )
}
