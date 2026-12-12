import { useState } from 'react'

const nodes = {
  Config: { x: 50, y: 12, path: 'ReplicatedStorage', links: ['CoinService', 'Leaderstats'], note: 'Shared settings that both server scripts require.' },
  CoinService: { x: 18, y: 50, path: 'ServerScriptService', links: ['Config', 'Leaderstats'], note: 'Adds to the Coins value that Leaderstats creates.' },
  Leaderstats: { x: 82, y: 50, path: 'ServerScriptService', links: ['Config', 'CoinService', 'CoinCounter'], note: 'Creates the Coins value for each player.' },
  CoinCounter: { x: 50, y: 88, path: 'StarterGui.HUD', links: ['Leaderstats'], note: 'Watches Coins and updates the on-screen label.' },
}
type Name = keyof typeof nodes
const edges: [Name, Name][] = [['Config', 'CoinService'], ['Config', 'Leaderstats'], ['CoinService', 'Leaderstats'], ['Leaderstats', 'CoinCounter']]

export default function ProjectMap() {
  const [active, setActive] = useState<Name>('Leaderstats')
  return (
    <div className="mt-10">
      <div className="relative h-72">
        <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
          {edges.map(([a, b]) => {
            const on = a === active || b === active
            return <line key={a + b} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} stroke={on ? '#fff' : '#333'} strokeWidth={on ? 1.5 : 1} vectorEffect="non-scaling-stroke" style={{ transition: 'stroke .2s' }} />
          })}
        </svg>
        {(Object.keys(nodes) as Name[]).map((n) => {
          const linked = n === active || nodes[active].links.includes(n)
          return (
            <button
              key={n}
              type="button"
              aria-pressed={active === n}
              onMouseEnter={() => setActive(n)}
              onFocus={() => setActive(n)}
              onClick={() => setActive(n)}
              style={{ left: `${nodes[n].x}%`, top: `${nodes[n].y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded border px-3 py-2 font-mono text-xs transition-colors ${
                active === n ? 'border-paper bg-paper text-ink' : linked ? 'border-neutral-500 bg-ink' : 'border-line bg-ink text-mute'
              }`}
            >
              {n}
            </button>
          )
        })}
      </div>
      <p className="mt-6 min-h-16 border-t border-line pt-4 text-sm text-mute" aria-live="polite">
        <span className="font-mono text-xs text-paper">{nodes[active].path}</span><br />
        {nodes[active].note}
      </p>
    </div>
  )
}
