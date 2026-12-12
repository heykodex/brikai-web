import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'

export type ChangeStatus = 'proposed' | 'applied' | 'rejected'

export const models = ['Provider A · large model', 'Provider A · fast model', 'Provider B · large model']

export const actions = {
  Explain: 'CoinService tags every coin through CollectionService, then listens for Touched and adds one to leaderstats.Coins.',
  'Find bugs': 'Touched fires once per body part, so one pickup can count several times before Destroy runs.',
  'Trace callers': 'Leaderstats creates the Coins value. HUD.CoinCounter reads it and updates the label.',
} as const

export type Action = keyof typeof actions

interface Session {
  status: ChangeStatus
  setStatus: (s: ChangeStatus) => void
  model: string
  setModel: (m: string) => void
  asked: Action | null
  ask: (a: Action) => void
}

const Ctx = createContext<Session | null>(null)

/** One session drives every preview on the page, as one engine drives both apps. */
export function SessionProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<ChangeStatus>('proposed')
  const [model, setModel] = useState(models[0])
  const [asked, ask] = useState<Action | null>(null)
  const value = useMemo(() => ({ status, setStatus, model, setModel, asked, ask }), [status, model, asked])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useSession() {
  const s = useContext(Ctx)
  if (!s) throw new Error('useSession must be used inside SessionProvider')
  return s
}
