import { Fragment } from 'react'
import type { ChangeStatus } from './session'

export type Line = { text: string; kind?: 'add' | 'del' }

/** The sample change shown across the site: a double-counting coin pickup. */
export const coinDiff: Line[] = [
  { text: 'local function bindCoin(coin: BasePart)' },
  { text: '  local collected = false', kind: 'add' },
  { text: '' },
  { text: '  coin.Touched:Connect(function(hit)' },
  { text: '    local player = Players:GetPlayerFromCharacter(hit.Parent)' },
  { text: '    if not player then return end', kind: 'del' },
  { text: '    if not player or collected then return end', kind: 'add' },
  { text: '    collected = true', kind: 'add' },
  { text: '' },
  { text: '    player.leaderstats.Coins.Value += 1' },
  { text: '    coin:Destroy()' },
  { text: '  end)' },
  { text: 'end' },
]

export function resolve(lines: Line[], status: ChangeStatus): Line[] {
  if (status === 'proposed') return lines
  const drop = status === 'applied' ? 'del' : 'add'
  return lines.filter((l) => l.kind !== drop).map((l) => ({ text: l.text }))
}

const token = /(--.*$|"[^"]*"|\b(?:local|function|if|not|or|and|then|return|end|false|true|for|in|do)\b|\b\d+\b)/g

export function Luau({ text }: { text: string }) {
  return (
    <>
      {text.split(token).map((part, i) => {
        if (i % 2 === 0) return <Fragment key={i}>{part}</Fragment>
        const cls = part.startsWith('--') ? 'text-neutral-500' : part.startsWith('"') ? 'text-neutral-400' : 'font-semibold text-paper'
        return <span key={i} className={cls}>{part}</span>
      })}
    </>
  )
}

export function CodeBlock({ lines, wrap = false }: { lines: Line[]; wrap?: boolean }) {
  return (
    <pre className="overflow-x-auto py-2 font-mono text-[11px] leading-[1.75] text-neutral-300">
      <code className="block min-w-max">
        {lines.map((l, i) => (
          <span
            key={`${i}${l.text}`}
            className={`flex pr-3 ${wrap ? 'whitespace-pre-wrap' : 'whitespace-pre'} ${
              l.kind === 'add' ? 'bg-white/12 text-paper' : l.kind === 'del' ? 'bg-white/[0.03] opacity-55' : ''
            }`}
          >
            <span aria-hidden className="w-9 shrink-0 select-none pr-2 text-right text-neutral-600">{i + 1}</span>
            <span aria-hidden className="w-4 shrink-0 select-none">{l.kind === 'add' ? '+' : l.kind === 'del' ? '−' : ''}</span>
            {l.kind && <span className="sr-only">{l.kind === 'add' ? 'Added: ' : 'Removed: '}</span>}
            <span><Luau text={l.text} /></span>
          </span>
        ))}
      </code>
    </pre>
  )
}
