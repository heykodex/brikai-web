import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '../App'
import { links } from '../config/links'
import { coinDiff, resolve } from '../showcase/code'

describe('coin diff', () => {
  it('shows both sides while proposed', () => {
    expect(resolve(coinDiff, 'proposed')).toEqual(coinDiff)
  })
  it('resolves to the new script when applied', () => {
    const text = resolve(coinDiff, 'applied').map((l) => l.text).join('\n')
    expect(text).toContain('collected = true')
    expect(text).not.toContain('if not player then return end')
  })
  it('keeps the old script when rejected', () => {
    const text = resolve(coinDiff, 'rejected').map((l) => l.text).join('\n')
    expect(text).toContain('if not player then return end')
    expect(text).not.toContain('collected')
  })
})

describe('landing page', () => {
  it('renders the required headlines and a single h1', () => {
    render(<App />)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Your next game starts here.')
    expect(screen.getByRole('heading', { name: /One agent\.\s*Two environments\./ })).toBeInTheDocument()
    expect(screen.getByText('FREE · BRING YOUR OWN API KEY')).toBeInTheDocument()
  })

  it('shares one approval state between the desktop app and the plugin', () => {
    render(<App />)
    fireEvent.click(screen.getAllByRole('button', { name: 'Apply change' })[0])
    // hero desktop, hero plugin and the showcase desktop all update together
    expect(screen.getAllByText('Applied to CoinService')).toHaveLength(3)
    expect(screen.getByText('Sample change: applied')).toBeInTheDocument()
  })

  it('switches the showcase to the Studio plugin', () => {
    render(<App />)
    const group = screen.getByRole('group', { name: 'Environment' })
    fireEvent.click(within(group).getByRole('button', { name: 'Studio plugin' }))
    expect(screen.getByText('Coin Rush — Roblox Studio')).toBeInTheDocument()
  })

  it('never renders an invented URL for an unset link', () => {
    const { container } = render(<App />)
    expect(Object.values(links).every((v) => v === null)).toBe(true)
    const hrefs = [...container.querySelectorAll('a')].map((a) => a.getAttribute('href'))
    expect(hrefs.every((h) => h?.startsWith('#'))).toBe(true)
    fireEvent.click(screen.getByRole('button', { name: 'Start building with Brik' }))
    expect(screen.getByRole('button', { name: 'Link not published yet' })).toBeInTheDocument()
  })

  it('points every in-page link at an element that exists', () => {
    const { container } = render(<App />)
    for (const a of container.querySelectorAll('a[href^="#"]')) {
      expect(container.querySelector(a.getAttribute('href')!), a.getAttribute('href')!).not.toBeNull()
    }
  })
})
