import { Check, KeyRound } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import LuauSample from './features/LuauSample'
import ProjectMap from './features/ProjectMap'

function Copy({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h3>
      <p className="mt-3 max-w-md leading-relaxed text-mute">{children}</p>
    </>
  )
}

function Permission() {
  const [ok, setOk] = useState(false)
  return (
    <div className="bg-paper text-ink">
      <div className="shell grid min-w-0 gap-10 py-20 lg:grid-cols-2 lg:items-center">
        <div>
          <h3 className="display text-[clamp(2.1rem,5vw,4.5rem)] [overflow-wrap:anywhere]">Changes with permission</h3>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-neutral-600">Review generated code and approve modifications before they're applied.</p>
        </div>
        <div className="min-w-0">
          <div className="overflow-x-auto font-mono text-xs leading-8 sm:text-sm">
            <p className={`whitespace-pre px-3 transition-all ${ok ? 'h-0 overflow-hidden opacity-0' : 'text-neutral-500 line-through'}`}>humanoid.WalkSpeed = 100</p>
            <p className={`whitespace-pre px-3 transition-colors ${ok ? 'bg-neutral-100' : 'bg-ink text-paper'}`}>humanoid.WalkSpeed = Config.SprintSpeed</p>
          </div>
          <button type="button" aria-pressed={ok} onClick={() => setOk(!ok)} className={`btn mt-6 w-full sm:w-auto ${ok ? 'border border-neutral-300' : '!bg-ink text-paper hover:!bg-neutral-800'}`}>
            {ok ? <><Check size={16} /> Applied. Reset</> : 'Apply change'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="border-t border-line">
      <div className="shell py-24 sm:py-32">
        <h2 id="features-title" className="display max-w-4xl text-[clamp(2.6rem,6.5vw,5.5rem)]">Made for the way Roblox games are built.</h2>
      </div>

      <div className="border-t border-line">
        <div className="shell grid lg:grid-cols-[7fr_5fr]">
          <article className="min-w-0 py-14 lg:border-r lg:border-line lg:pr-14">
            <Copy title="Understands your game">Brik examines your project structure and understands how its scripts and components work together.</Copy>
            <ProjectMap />
          </article>
          <article className="min-w-0 border-t border-line py-14 lg:border-t-0 lg:pl-14">
            <Copy title="Built for Luau">An agent designed around Roblox development, not generic code completion.</Copy>
            <LuauSample />
          </article>
        </div>
      </div>

      <article><Permission /></article>

      <div className="shell grid lg:grid-cols-[5fr_7fr]">
        <article className="py-14 lg:border-r lg:border-line lg:pr-14">
          <Copy title="Your models. Your keys.">Connect your preferred AI provider using your own API keys.</Copy>
          <ol className="mt-10 text-sm">
            <li className="flex items-center gap-3 rounded-md border border-neutral-700 px-4 py-3">
              <KeyRound size={16} className="shrink-0" /> Your API key
              <span className="ml-auto font-mono text-mute" aria-label="hidden">••••••••••••</span>
            </li>
            <li aria-hidden className="ml-6 h-7 w-px bg-neutral-600" />
            <li className="rounded-md border border-neutral-700 px-4 py-3">Your AI provider</li>
            <li aria-hidden className="ml-6 h-7 w-px bg-neutral-600" />
            <li className="rounded-md border border-neutral-700 px-4 py-3">The model you choose</li>
          </ol>
        </article>

        <article className="border-t border-line py-14 lg:border-t-0 lg:pl-14">
          <Copy title="Works where you work">Access Brik through its desktop workspace or directly inside Roblox Studio.</Copy>
          <div aria-hidden className="group relative mt-10 h-64 text-xs text-mute">
            <div className="absolute left-0 top-0 h-52 w-[78%] rounded-md border border-neutral-700 bg-ink transition-colors group-hover:border-neutral-500">
              <p className="border-b border-line px-3 py-2">Desktop workspace</p>
              <div className="grid h-[calc(100%-33px)] grid-cols-[1fr_2fr_2fr] divide-x divide-line"><i /><i /><i /></div>
            </div>
            <div className="absolute bottom-0 right-0 h-48 w-[42%] rounded-md border border-neutral-400 bg-surface shadow-[0_20px_50px_#000] transition-transform duration-300 group-hover:-translate-y-2">
              <p className="border-b border-neutral-700 px-3 py-2 text-paper">Studio plugin</p>
              <div className="space-y-2 p-3"><i className="block h-2 w-3/4 bg-neutral-700" /><i className="block h-2 w-1/2 bg-neutral-700" /><i className="mt-16 block h-7 rounded bg-paper" /></div>
            </div>
          </div>
        </article>
      </div>

      <article className="border-t border-line">
        <div className="shell grid gap-10 py-20 md:grid-cols-[auto_1fr] md:items-center md:gap-20">
          <p className="display text-[clamp(9rem,24vw,19rem)] leading-[.8]" aria-label="Zero dollars to Brik">$0</p>
          <div>
            <Copy title="Free by design">No Brik subscription required for AI usage. Users pay their chosen AI provider directly.</Copy>
            <dl className="mt-8 max-w-md text-sm">
              <div className="flex justify-between gap-4 border-t border-line py-3"><dt className="text-mute">Brik subscription</dt><dd>None</dd></div>
              <div className="flex justify-between gap-4 border-y border-line py-3"><dt className="text-mute">AI usage</dt><dd className="text-right">Billed by your provider</dd></div>
            </dl>
          </div>
        </div>
      </article>
    </section>
  )
}
