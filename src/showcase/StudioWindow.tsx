import { Box, ChevronDown, FileCode2, Folder, MousePointer2, Move, Play, RotateCw, Scaling } from 'lucide-react'
import { CodeBlock, coinDiff, resolve } from './code'
import { TitleBar } from './parts'
import { useSession } from './session'
import StudioPlugin, { type PluginRegion } from './StudioPlugin'

const explorer: [number, string, 'folder' | 'script' | 'part'][] = [
  [0, 'Workspace', 'folder'], [1, 'Baseplate', 'part'], [1, 'Coins', 'folder'],
  [0, 'ReplicatedStorage', 'folder'], [1, 'Config', 'script'],
  [0, 'ServerScriptService', 'folder'], [1, 'CoinService', 'script'], [1, 'Leaderstats', 'script'],
  [0, 'StarterGui', 'folder'],
]

export default function StudioWindow({ highlight }: { highlight?: PluginRegion }) {
  const { status } = useSession()
  // The editor shows the real script: the old version until the change is approved.
  const source = resolve(coinDiff, status === 'applied' ? 'applied' : 'rejected')

  return (
    <div className="@container overflow-hidden rounded-lg border border-neutral-800 bg-[#080808] text-left">
      <TitleBar title="Coin Rush — Roblox Studio" />
      <div className="hidden items-center gap-4 border-b border-line px-3 py-2 text-mute @2xl:flex" aria-hidden>
        <MousePointer2 size={14} /><Move size={14} /><Scaling size={14} /><RotateCw size={14} />
        <span className="h-4 w-px bg-line" /><Play size={14} />
      </div>
      <div className="grid @2xl:grid-cols-[1fr_270px] @4xl:grid-cols-[180px_1fr_290px]">
        <aside aria-label="Explorer" className="hidden border-r border-line p-3 text-xs @4xl:block">
          <p className="mb-2 font-semibold">Explorer</p>
          <ul>
            {explorer.map(([depth, name, type]) => (
              <li key={name} className={`flex items-center gap-1.5 rounded py-1 ${name === 'CoinService' ? 'bg-surface' : 'text-neutral-400'}`} style={{ paddingLeft: depth * 12 + 2 }}>
                {type === 'folder' ? <><ChevronDown size={10} /><Folder size={12} /></> : type === 'script' ? <FileCode2 size={12} className="ml-4" /> : <Box size={12} className="ml-4" />}
                <span className="truncate">{name}</span>
              </li>
            ))}
          </ul>
        </aside>
        <div className="hidden min-w-0 @2xl:block">
          <div className="flex border-b border-line text-xs">
            <span className="border-r border-line bg-surface px-3 py-2">CoinService</span>
          </div>
          <CodeBlock lines={source} />
        </div>
        <StudioPlugin highlight={highlight} className="border-line @2xl:border-l" />
      </div>
    </div>
  )
}
