import { ArrowUp, ChevronDown, FileCode2, Folder, MessageSquare, Plus } from 'lucide-react'
import Logo from '../components/Logo'
import { CodeBlock, coinDiff, resolve } from './code'
import { Approval, TitleBar } from './parts'
import { models, useSession } from './session'

export type DesktopRegion = 'chat' | 'context' | 'script' | 'approval' | 'model'

const tree: [number, string, boolean?, boolean?][] = [
  [0, 'ServerScriptService'], [1, 'CoinService', true, true], [1, 'Leaderstats', true],
  [0, 'ReplicatedStorage'], [1, 'Config', true],
  [0, 'StarterGui'], [1, 'HUD'], [2, 'CoinCounter', true],
]

export default function DesktopApp({ highlight }: { highlight?: DesktopRegion }) {
  const { status, model, setModel } = useSession()
  const ring = (r: DesktopRegion) => (highlight === r ? 'relative z-10 outline outline-1 -outline-offset-1 outline-paper bg-white/[0.04]' : '')

  return (
    <div className="@container overflow-hidden rounded-lg border border-neutral-800 bg-[#080808] text-left shadow-[0_40px_80px_-20px_#000]">
      <TitleBar title="Brik AI — Coin Rush" />
      <div className="grid @2xl:grid-cols-[180px_1fr] @4xl:grid-cols-[190px_1fr_1.05fr]">
        <aside aria-label="Project context" className={`hidden border-r border-line p-3 text-xs @2xl:block ${ring('context')}`}>
          <div className="mb-4 flex items-center gap-2 font-semibold"><Logo className="size-4" /> Coin Rush</div>
          <div className="mb-1 flex items-center gap-2 py-1 text-mute"><Plus size={13} /> New conversation</div>
          <div className="mb-4 flex items-center gap-2 rounded bg-surface px-2 py-1.5"><MessageSquare size={13} /> Fix coin counting</div>
          <p className="mb-2 text-mute">Project context</p>
          <ul className="space-y-0.5">
            {tree.map(([depth, name, script, active]) => (
              <li key={name} className={`flex items-center gap-1.5 rounded py-1 pr-1 ${active ? 'bg-surface text-paper' : 'text-neutral-400'}`} style={{ paddingLeft: 4 + depth * 12 }}>
                {script ? <FileCode2 size={12} className="shrink-0" /> : <Folder size={12} className="shrink-0" />}
                <span className="truncate">{name}</span>
              </li>
            ))}
          </ul>
        </aside>

        <div className={`flex min-w-0 flex-col ${ring('chat')}`}>
          <div className="flex-1 space-y-4 p-4 text-[13px] leading-relaxed">
            <p className="ml-auto w-fit max-w-[85%] rounded-md bg-surface px-3 py-2">Coins are counting two or three times per pickup. Fix it.</p>
            <div className="space-y-2.5 text-neutral-300">
              <p>I read <span className="text-paper">CoinService</span> and <span className="text-paper">Leaderstats</span>.</p>
              <p>A character has several parts, so <code className="font-mono text-xs text-paper">Touched</code> fires more than once before the coin is destroyed. I'll mark each coin as collected on the first touch.</p>
              <p className="flex items-center gap-2 border-l-2 border-paper pl-3 text-xs">
                1 file changed
                <span className="text-mute">{status === 'proposed' ? '+3 −1' : status}</span>
              </p>
            </div>
          </div>
          <div className="p-3">
            <div className="rounded-md border border-neutral-800 p-2.5">
              <p className="text-xs text-mute">Describe what to build or fix</p>
              <div className="mt-3 flex items-center justify-between gap-2">
                <label className={`relative flex min-w-0 items-center rounded ${ring('model')}`}>
                  <span className="sr-only">Model</span>
                  <select value={model} onChange={(e) => setModel(e.target.value)} className="w-full cursor-pointer appearance-none truncate bg-transparent py-1 pr-5 text-xs text-neutral-300">
                    {models.map((m) => <option key={m} className="bg-surface">{m}</option>)}
                  </select>
                  <ChevronDown size={12} className="pointer-events-none absolute right-1" />
                </label>
                <span aria-hidden className="grid size-6 shrink-0 place-items-center rounded bg-neutral-800"><ArrowUp size={14} /></span>
              </div>
            </div>
          </div>
        </div>

        <div className={`flex min-w-0 flex-col border-t border-line @2xl:col-start-2 @4xl:col-start-auto @4xl:border-l @4xl:border-t-0 ${ring('script')}`}>
          <div className="flex items-center gap-2 border-b border-line px-3 py-2 text-xs">
            <FileCode2 size={13} /> CoinService.server.luau
          </div>
          <div className="flex-1"><CodeBlock lines={resolve(coinDiff, status)} /></div>
          <div className={`border-t border-line p-3 ${ring('approval')}`}><Approval /></div>
        </div>
      </div>
    </div>
  )
}
