import { useState } from 'react'
import { Luau } from '../../showcase/code'

const services = {
  Players: 'Who is in the server, and which character belongs to whom.',
  CollectionService: 'Finds objects by tag, including ones added later.',
  TweenService: 'Animates properties smoothly over time.',
}
type Service = keyof typeof services

export default function LuauSample() {
  const [pick, setPick] = useState<Service>('CollectionService')
  return (
    <div className="mt-10">
      <div className="font-mono text-[13px] leading-relaxed text-neutral-400">
        {(Object.keys(services) as Service[]).map((s) => (
          <button key={s} type="button" aria-pressed={pick === s} onMouseEnter={() => setPick(s)} onFocus={() => setPick(s)} onClick={() => setPick(s)}
            className={`block w-full border-l-2 py-3 pl-4 text-left transition-colors [overflow-wrap:anywhere] ${pick === s ? 'border-paper' : 'border-line text-neutral-500'}`}>
            <Luau text={`local ${s} = game:GetService("${s}")`} />
          </button>
        ))}
      </div>
      <p className="mt-6 min-h-16 border-t border-line pt-4 text-sm text-mute" aria-live="polite">{services[pick]}</p>
    </div>
  )
}
