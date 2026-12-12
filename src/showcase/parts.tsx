import { Check, RotateCcw, X } from 'lucide-react'
import { useSession } from './session'

export function Approval({ compact = false }: { compact?: boolean }) {
  const { status, setStatus } = useSession()

  if (status !== 'proposed') {
    return (
      <div className="fade-in flex min-h-9 items-center justify-between gap-2 text-xs">
        <span role="status" className="flex items-center gap-1.5">
          {status === 'applied' ? <Check size={14} /> : <X size={14} />}
          {status === 'applied' ? 'Applied to CoinService' : 'Change rejected'}
        </span>
        <button type="button" onClick={() => setStatus('proposed')} className="flex items-center gap-1.5 rounded px-2 py-1.5 text-mute hover:text-paper">
          <RotateCcw size={12} /> Reset preview
        </button>
      </div>
    )
  }

  return (
    <div className="flex min-h-9 items-center justify-end gap-2 text-xs">
      {!compact && <span className="mr-auto text-mute">Waiting for your approval</span>}
      <button type="button" onClick={() => setStatus('rejected')} className={`h-9 rounded border border-neutral-700 px-3 hover:border-paper ${compact ? 'flex-1' : ''}`}>
        Reject
      </button>
      <button type="button" onClick={() => setStatus('applied')} className={`h-9 rounded bg-paper px-3 font-semibold text-ink hover:bg-neutral-300 ${compact ? 'flex-1' : ''}`}>
        Apply change
      </button>
    </div>
  )
}

export function TitleBar({ title }: { title: string }) {
  return (
    <div className="flex h-9 shrink-0 items-center gap-3 border-b border-line bg-[#0d0d0d] px-3 text-xs text-mute">
      <span aria-hidden className="flex gap-1.5">
        {[0, 1, 2].map((i) => <i key={i} className="size-2.5 rounded-full bg-neutral-700" />)}
      </span>
      <span className="truncate">{title}</span>
    </div>
  )
}
