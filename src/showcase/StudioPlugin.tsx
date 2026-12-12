import { ArrowUp, FileCode2 } from 'lucide-react'
import Logo from '../components/Logo'
import { Approval } from './parts'
import { actions, useSession, type Action } from './session'

export type PluginRegion = 'dock' | 'chat' | 'script' | 'actions' | 'approval'

export default function StudioPlugin({ highlight, className = '' }: { highlight?: PluginRegion; className?: string }) {
  const { status, asked, ask } = useSession()
  const ring = (r: PluginRegion) => (highlight === r ? 'relative z-10 outline outline-1 -outline-offset-1 outline-paper bg-white/[0.05]' : '')

  return (
    <div className={`flex flex-col bg-[#0b0b0b] text-left text-xs ${ring('dock')} ${className}`}>
      <div className="flex h-9 shrink-0 items-center gap-2 border-b border-line px-3 font-semibold">
        <Logo className="size-4" /> Brik AI
        <span className="ml-auto font-normal text-mute">Studio plugin</span>
      </div>
      <div className={`border-b border-line p-3 ${ring('script')}`}>
        <p className="text-mute">Selected script</p>
        <p className="mt-1 flex items-center gap-2 text-[13px]"><FileCode2 size={14} /> CoinService</p>
        <p className="mt-1 text-mute">Script in ServerScriptService</p>
      </div>
      <div className={`flex flex-wrap gap-1.5 border-b border-line p-3 ${ring('actions')}`}>
        {(Object.keys(actions) as Action[]).map((a) => (
          <button key={a} type="button" aria-pressed={asked === a} onClick={() => ask(a)} className={`rounded border px-2.5 py-1.5 transition-colors ${asked === a ? 'border-paper' : 'border-neutral-800 hover:border-neutral-500'}`}>
            {a}
          </button>
        ))}
      </div>
      <div className={`min-h-44 flex-1 space-y-3 p-3 leading-relaxed ${ring('chat')}`}>
        <p className="ml-auto w-fit max-w-[90%] rounded-md bg-surface px-2.5 py-1.5">{asked ?? 'Fix the double counting'}</p>
        <p key={asked} className="fade-in text-neutral-300" aria-live="polite">
          {asked ? actions[asked] : 'This script awards a coin on every Touched event. I prepared a one-time pickup guard.'}
        </p>
      </div>
      <div className={`border-t border-line p-3 ${ring('approval')}`}>
        {status === 'proposed' && <p className="mb-2 text-mute">CoinService: 3 lines added, 1 removed</p>}
        <Approval compact />
      </div>
      <div className="m-3 mt-0 flex items-center justify-between rounded-md border border-neutral-800 p-2 text-mute">
        Ask about this script <ArrowUp size={13} aria-hidden />
      </div>
    </div>
  )
}
