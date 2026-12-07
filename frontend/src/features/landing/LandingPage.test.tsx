import { cleanup, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, expect, it, vi } from 'vitest'
import { LandingPage } from './LandingPage'

const categoria = {
  id: '0cdf91cd-132f-4e64-bfd9-aac74442f1fd',
  nome: 'Alvenaria',
  descricao: null,
  status: 'ATIVA',
}

function anuncio(numero: number) {
  return {
    id: `9b9dbe1c-c0df-414d-b82f-b5fe97b284b${numero}`,
    titulo: `Tijolo cerâmico lote ${numero}`,
    descricao: 'Sobra de obra em bom estado.',
    categoria_id: categoria.id,
    vendedor_id: 'e6d754a7-1fc4-490f-b98c-66140c9a32ac',
    endereco_id: '6e2d754a-71fc-490f-b98c-66140c9a32ac',
    preco: '1.20',
    imagem_url: null,
    imagem_capa_url: null,
    quantidade: 300,
    status: 'ATIVO',
    postado_em: '2026-12-01T12:00:00Z',
    atualizado_em: '2026-12-01T12:00:00Z',
    encerrado_em: null,
  }
}

function respostaJson(body: unknown) {
  return { ok: true, status: 200, json: async () => body }
}

/** Responde pela URL: a ordem das chamadas de anúncios e categorias não importa. */
function stubApi(anuncios: unknown[], total = anuncios.length) {
  const fetchMock = vi.fn((url: string) =>
    Promise.resolve(
      url.includes('/categories')
        ? respostaJson({ items: [categoria], total: 1, offset: 0, limit: 100 })
        : respostaJson({ items: anuncios, total, offset: 0, limit: 6 }),
    ),
  )
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function renderLanding() {
  return render(
    <MemoryRouter>
      <LandingPage />
    </MemoryRouter>,
  )
}

it('mostra anúncios reais como etiquetas e na seção à venda agora', async () => {
  const fetchMock = stubApi([1, 2, 3, 4].map(anuncio), 18)

  renderLanding()

  const etiquetas = await screen.findByRole('list', { name: 'Alguns materiais à venda' })
  expect(within(etiquetas).getAllByRole('listitem')).toHaveLength(3)
  expect(await screen.findByText('18 anúncios publicados por quem tinha material sobrando.')).toBeInTheDocument()
  expect(screen.getAllByRole('link', { name: 'Ver anúncio Tijolo cerâmico lote 4' })[0]).toHaveAttribute(
    'href',
    '/anuncios/9b9dbe1c-c0df-414d-b82f-b5fe97b284b4',
  )
  expect(screen.getByRole('link', { name: 'Entrar para ver todos os 18 anúncios' })).toHaveAttribute('href', '/home')
  expect(fetchMock).toHaveBeenCalledWith(expect.stringContaining('/ads?status=ATIVO&limit=6'), expect.anything())
})

it('convida a anunciar quando ainda não há anúncios', async () => {
  stubApi([])

  renderLanding()

  expect(
    await screen.findByText('Ainda não há materiais anunciados. Crie sua conta e publique o primeiro.'),
  ).toBeInTheDocument()
  expect(screen.queryByRole('list', { name: 'Alguns materiais à venda' })).not.toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Anunciar um material' })).toHaveAttribute('href', '/cadastro')
})
