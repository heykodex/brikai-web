import { Check, FileCode2, KeyRound } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

const steps = [
  { name: 'Connect', body: 'Install Brik and connect your preferred AI provider.' },
  { name: 'Describe', body: 'Tell Brik what you want to create or fix in your Roblox game.' },
  { name: 'Build', body: 'Review the proposed changes and apply them directly in Studio.' },
]

function Visual({ step }: { step: number }) {
  if (step === 0) {
    return (
      <div className="w-full max-w-sm text-sm">
        <p className="text-mute">AI provider</p>
        <p className="mt-2 rounded-md border border-neutral-700 px-4 py-3">Your provider</p>
        <p className="mt-5 text-mute">API key</p>
        <p className="mt-2 flex items-center gap-3 rounded-md border border-neutral-700 px-4 py-3"><KeyRound size={15} /><span className="font-mono">••••••••••••••••</span></p>
        <p className="mt-5 rounded-md bg-paper py-3 text-center font-semibold text-ink">Connect</p>
      </div>
    )
  }
  if (step === 1) {
    return (
      <p className="max-w-md text-[clamp(1.6rem,3.2vw,2.5rem)] font-semibold leading-tight tracking-tight">
        “Add a sprint button that drains stamina and refills when I stop.”<span aria-hidden className="slot" />
      </p>
    )
  }
  return (
    <ul className="w-full max-w-sm text-sm">
      {['StaminaServer', 'SprintController', 'StaminaBar'].map((f) => (
        <li key={f} className="flex items-center gap-3 border-b border-line py-4"><FileCode2 size={15} /> {f}<span className="ml-auto flex items-center gap-1.5 text-mute"><Check size={14} /> Reviewed</span></li>
      ))}
      <li className="mt-6 rounded-md bg-paper py-3 text-center font-semibold text-ink">Apply in Studio</li>
    </ul>
  )
}

export default function HowItWorks() {
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.step))),
      { rootMargin: '-48% 0px -48% 0px' },
    )
    refs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="how-it-works" aria-labelledby="how-title" className="border-t border-line py-24 sm:py-32">
      <div className="shell">
        <h2 id="how-title" className="display text-[clamp(2.6rem,6.5vw,5.5rem)]">How it works</h2>
        <div className="mt-12 grid min-w-0 gap-16 lg:grid-cols-2">
          <ol className="min-w-0">
            {steps.map((s, i) => (
              <li key={s.name} ref={(el) => { refs.current[i] = el }} data-step={i} aria-current={active === i ? 'step' : undefined}
                className={`relative border-l-2 pl-7 transition-colors duration-500 lg:flex lg:min-h-[52vh] lg:flex-col lg:justify-center ${i <= active ? 'lg:border-paper' : 'lg:border-line'} border-paper pb-14 last:pb-0 lg:pb-0`}>
                <h3 className={`display text-[2.6rem] transition-colors min-[400px]:text-5xl sm:text-7xl ${active === i ? '' : 'lg:text-neutral-600'}`}>
                  <span className="mr-4 align-top font-mono text-base tracking-normal">0{i + 1}</span>{s.name}
                </h3>
                <p className="mt-4 max-w-sm text-lg leading-relaxed text-mute">{s.body}</p>
                <div className="mt-8 flex min-h-60 min-w-0 items-center rounded-lg border border-line p-5 lg:hidden"><Visual step={i} /></div>
              </li>
            ))}
          </ol>
          <div className="hidden lg:block">
            <div className="sticky top-[20vh] grid h-[60vh] max-h-[520px] min-h-[380px] place-items-center rounded-lg border border-line bg-[#080808] p-10">
              <div key={active} className="fade-in flex w-full justify-center"><Visual step={active} /></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
