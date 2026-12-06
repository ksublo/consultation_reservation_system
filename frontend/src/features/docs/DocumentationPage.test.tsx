import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import type { TFunction } from '../../i18n'
import DocumentationPage from './DocumentationPage'

const translate = ((key: string) => key) as TFunction

describe('DocumentationPage structured evidence', () => {
  afterEach(cleanup)

  it.each(['cs', 'en'] as const)(
    'opens every documentation tab in %s with working section links',
    (language) => {
      render(<DocumentationPage language={language} t={translate} />)

      const tabs = screen.getAllByRole('tab')
      expect(tabs).toHaveLength(13)
      for (const tab of tabs) {
        fireEvent.click(tab)
        expect(tab.getAttribute('aria-selected')).toBe('true')
        expect(screen.getAllByRole('heading', { level: 1 }).length).toBeGreaterThan(0)
        for (const link of screen.queryAllByRole('link', { hidden: true })) {
          const href = link.getAttribute('href')
          if (href?.startsWith('#')) {
            expect(document.getElementById(href.slice(1)), href).not.toBeNull()
          }
        }
      }
    },
  )

  it('opens the C10 operational evidence in both languages', () => {
    const page = render(<DocumentationPage language="cs" t={translate} />)

    fireEvent.click(screen.getByRole('tab', { name: 'C10' }))
    expect(
      screen.getByRole('heading', { level: 1, name: 'C10 · Provozní situace a logy' }),
    ).toBeTruthy()
    expect(screen.getByText(/Baseline vrátila nesprávné 403/)).toBeTruthy()

    page.rerender(<DocumentationPage language="en" t={translate} />)
    expect(
      screen.getByRole('heading', { level: 1, name: 'C10 · Operational situations and logs' }),
    ).toBeTruthy()
    expect(screen.getByText(/The baseline returned an incorrect empty 403/)).toBeTruthy()
  })

  it('opens the prepared C11 validation plan in both languages', () => {
    const page = render(<DocumentationPage language="cs" t={translate} />)

    fireEvent.click(screen.getByRole('tab', { name: 'C11' }))
    expect(
      screen.getByRole('heading', { level: 1, name: 'C11 · Plán validace produktu' }),
    ).toBeTruthy()
    expect(screen.getByText(/metoda B byla provedena a je zaznamenána v C12/)).toBeTruthy()
    expect(screen.getAllByText(/Pozorované uživatelské úlohy/).length).toBeGreaterThan(0)
    expect(screen.queryByText(/PASS:/)).toBeNull()

    page.rerender(<DocumentationPage language="en" t={translate} />)
    expect(
      screen.getByRole('heading', { level: 1, name: 'C11 · Product validation plan' }),
    ).toBeTruthy()
    expect(screen.getByText(/method B was executed and is recorded in C12/)).toBeTruthy()
    expect(screen.getAllByText(/Observed user tasks/).length).toBeGreaterThan(0)
  })

  it('opens the completed C12 execution record in both languages', () => {
    const page = render(<DocumentationPage language="cs" t={translate} />)

    fireEvent.click(screen.getByRole('tab', { name: 'C12' }))
    expect(screen.getByRole('heading', { level: 1, name: 'C12 · Provedení validace' })).toBeTruthy()
    expect(
      screen.getByText(
        /Testování aplikace proběhlo lokálně; databázový readback proběhl v PostgreSQL/,
      ),
    ).toBeTruthy()
    expect(screen.getAllByText(/PENDING/).length).toBeGreaterThan(0)
    expect(screen.getByRole('heading', { level: 2, name: 'Praktická sonda B' })).toBeTruthy()

    page.rerender(<DocumentationPage language="en" t={translate} />)
    expect(
      screen.getByRole('heading', { level: 1, name: 'C12 · Validation execution' }),
    ).toBeTruthy()
    expect(screen.getByText(/Application testing was performed locally/)).toBeTruthy()
    expect(screen.getAllByText(/OFFLINE, PENDING/).length).toBeGreaterThan(0)
    expect(screen.getByRole('heading', { level: 2, name: 'Practical probe B' })).toBeTruthy()
  })

  it('opens the final submission index in both languages', () => {
    const page = render(<DocumentationPage language="cs" t={translate} />)

    fireEvent.click(screen.getByRole('tab', { name: 'FINAL' }))
    expect(
      screen.getByRole('heading', { level: 1, name: 'Závěrečné odevzdání · Consultify' }),
    ).toBeTruthy()
    expect(
      screen.getByRole('heading', { level: 2, name: 'Index existujících výstupů C01–C12' }),
    ).toBeTruthy()
    expect(screen.getAllByText(/PENDING/).length).toBeGreaterThan(0)

    page.rerender(<DocumentationPage language="en" t={translate} />)
    fireEvent.click(screen.getByRole('tab', { name: 'FINAL' }))
    expect(
      screen.getByRole('heading', { level: 1, name: 'Final submission · Consultify' }),
    ).toBeTruthy()
    expect(
      screen.getByRole('heading', { level: 2, name: 'Index of existing C01–C12 deliverables' }),
    ).toBeTruthy()
    expect(
      screen.getByText(/Release decision: CONDITIONAL for the current working tree/),
    ).toBeTruthy()
  })
})
