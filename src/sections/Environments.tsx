import { useState } from 'react'
import Segmented from '../components/Segmented'
import DesktopApp, { type DesktopRegion } from '../showcase/DesktopApp'
import StudioWindow from '../showcase/StudioWindow'
import type { PluginRegion } from '../showcase/StudioPlugin'
import { useSession } from '../showcase/session'

const desktop: [DesktopRegion, string, string][] = [
  ['chat', 'Conversation workspace', 'Talk through a feature or a bug at full width.'],
  ['context', 'Project context', 'See which parts of the hierarchy are in play.'],
  ['script', 'Script previews', 'Read the Luau next to the conversation.'],
  ['approval', 'Approval controls', 'Apply or reject each proposed change.'],
  ['model', 'Model selection', 'Choose a model from your connected providers.'],
]

const plugin: [PluginRegion, string, string][] = [
  ['dock', 'Docked assistant', 'A compact panel beside your work in Studio.'],
  ['chat', 'Context-aware chat', 'Ask about what you have open, without pasting it.'],
  ['script', 'Selected script', 'Shows exactly which script Brik is looking at.'],
  ['actions', 'Quick actions', 'Explain, check for bugs or trace callers in one click.'],
  ['approval', 'Change approval', 'Nothing is written to your script until you apply it.'],
]

export default function Environments() {
  const [view, setView] = useState<'desktop' | 'plugin'>('desktop')
  const [focus, setFocus] = useState<string>()
  const { status } = useSession()
  const rows: [string, string, string][] = view === 'desktop' ? desktop : plugin
  const state = { proposed: 'waiting for approval', applied: 'applied', rejected: 'rejected' }[status]

  return (
    <section id="environments" aria-labelledby="env-title" className="border-t border-line py-24 sm:py-32">
      <div className="shell">
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="env-title" className="display text-[clamp(2.6rem,6.5vw,5.5rem)]">One agent.<br />Two environments.</h2>
          <Segmented
            label="Environment"
            value={view}
            onChange={(v) => { setView(v); setFocus(undefined) }}
            options={[{ value: 'desktop', label: 'Desktop app' }, { value: 'plugin', label: 'Studio plugin' }]}
          />
        </div>

        <div key={view} className="fade-in mt-14">
          {view === 'desktop'
            ? <DesktopApp highlight={focus as DesktopRegion | undefined} />
            : <StudioWindow highlight={focus as PluginRegion | undefined} />}
        </div>

        <ul className="mt-8 grid gap-px border-y border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {rows.map(([id, title, body]) => (
            <li key={`${view}-${id}`} className="bg-ink">
              <button
                type="button"
                aria-pressed={focus === id}
                onMouseEnter={() => setFocus(id)}
                onFocus={() => setFocus(id)}
                onClick={() => setFocus(id)}
                onMouseLeave={() => setFocus(undefined)}
                onBlur={() => setFocus(undefined)}
                className={`block h-full w-full border-t-2 py-5 pr-5 text-left transition-colors ${focus === id ? 'border-paper' : 'border-transparent'}`}
              >
                <span className="block text-sm font-semibold">{title}</span>
                <span className="mt-1.5 block text-sm leading-relaxed text-mute">{body}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-24 grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:items-center">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight">The same agent engine underneath</h3>
            <p className="mt-4 max-w-md leading-relaxed text-mute">
              The desktop app and the plugin are two windows onto one agent. Both work from the same project understanding and the same approval step, so you can pick whichever suits the task.
            </p>
          </div>
          <div className="grid items-stretch text-sm sm:grid-cols-[1fr_48px_1.3fr_48px_1fr]">
            <div className="grid place-items-center rounded-md border border-line p-5 text-center">Desktop app</div>
            <i aria-hidden className="mx-auto h-8 w-px bg-neutral-600 sm:my-auto sm:h-px sm:w-full" />
            <div className="rounded-md bg-paper p-5 text-ink">
              <p className="font-semibold">Brik agent engine</p>
              <p className="mt-2 text-neutral-600">Project structure, Luau scripts, proposed changes</p>
              <p className="mt-4 border-t border-neutral-300 pt-3 text-xs" role="status">Sample change: {state}</p>
            </div>
            <i aria-hidden className="mx-auto h-8 w-px bg-neutral-600 sm:my-auto sm:h-px sm:w-full" />
            <div className="grid place-items-center rounded-md border border-line p-5 text-center">Studio plugin</div>
          </div>
        </div>
      </div>
    </section>
  )
}
