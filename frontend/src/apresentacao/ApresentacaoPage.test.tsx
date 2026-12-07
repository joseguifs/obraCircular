import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { ApresentacaoPage } from './ApresentacaoPage'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

it('funciona como página estática, sem roteador e sem chamar a API', () => {
  const fetchMock = vi.fn()
  vi.stubGlobal('fetch', fetchMock)

  render(<ApresentacaoPage />)

  expect(
    screen.getByRole('heading', { level: 1, name: 'A sobra da sua obra é o material de outra.' }),
  ).toBeInTheDocument()
  const exemplos = screen.getByRole('list', { name: 'Exemplos de anúncios' })
  expect(within(exemplos).getAllByRole('listitem')).toHaveLength(3)
  expect(screen.getByText('Exemplos de como os anúncios aparecem no app.')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Ver o projeto no GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/joseguifs/obraCircular',
  )
  expect(fetchMock).not.toHaveBeenCalled()
})
