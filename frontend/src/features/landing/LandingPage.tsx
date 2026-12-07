import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router'
import { listarAnuncios } from '../anuncios/anuncioApi'
import type { Anuncio } from '../anuncios/types'
import { Logo } from '../autenticacao/AuthLayout'
import { listarCategoriasAtivas } from '../categorias/categoriaApi'
import type { Categoria } from '../categorias/types'
import {
  CabecalhoLanding,
  ComoUmaVendaAcontece,
  Fechamento,
  Hero,
  LadosDaVenda,
  Prancha,
  RodapeLanding,
  SecaoMateriais,
  type LinkAnuncio,
} from './secoes'

/** Anúncios mostrados na seção "à venda agora"; os três primeiros também viram etiquetas no topo. */
const LIMITE_ANUNCIOS = 6
const ETIQUETAS_NO_TOPO = 3

type EstadoAnuncios =
  | { fase: 'carregando' }
  | { fase: 'erro' }
  | { fase: 'pronto'; itens: Anuncio[]; total: number }

/** Os anúncios passam pelo login e, depois de entrar, voltam ao anúncio escolhido. */
const linkAnuncio: LinkAnuncio = (anuncio, conteudo) => (
  <Link to={`/anuncios/${anuncio.id}`} aria-label={`Ver anúncio ${anuncio.titulo}`}>
    {conteudo}
  </Link>
)

/**
 * Página de apresentação do app para quem ainda não entrou. Mostra anúncios reais (a
 * listagem é pública) e leva para o cadastro.
 */
export function LandingPage() {
  const [estado, setEstado] = useState<EstadoAnuncios>({ fase: 'carregando' })
  const [categorias, setCategorias] = useState<Categoria[]>([])

  useEffect(() => {
    let ativo = true
    listarAnuncios({ status: 'ATIVO', limit: LIMITE_ANUNCIOS })
      .then((resposta) => {
        if (ativo) setEstado({ fase: 'pronto', itens: resposta.items, total: resposta.total })
      })
      .catch(() => {
        if (ativo) setEstado({ fase: 'erro' })
      })
    listarCategoriasAtivas()
      .then((lista) => {
        if (ativo) setCategorias(lista)
      })
      .catch(() => undefined)
    return () => {
      ativo = false
    }
  }, [])

  const categoriasPorId = useMemo(
    () => new Map(categorias.map((categoria) => [categoria.id, categoria.nome])),
    [categorias],
  )
  const anuncios = estado.fase === 'pronto' ? estado.itens : []

  return (
    <div className="landing">
      <CabecalhoLanding
        inicio={
          <Link to="/" className="app-logo" aria-label="Obra Circular, início">
            <Logo />
          </Link>
        }
      >
        <Link to="/login" className="landing-entrar">
          Entrar
        </Link>
        <Link to="/cadastro" className="landing-botao landing-botao--claro">
          Criar conta
        </Link>
      </CabecalhoLanding>

      <main>
        <Hero
          acoes={
            <>
              <Link to="/cadastro" className="landing-botao">
                Criar conta
              </Link>
              <a href="#materiais" className="landing-botao landing-botao--contorno">
                Ver materiais à venda
              </a>
            </>
          }
          prancha={
            <Prancha
              anuncios={anuncios.slice(0, ETIQUETAS_NO_TOPO)}
              categoriasPorId={categoriasPorId}
              rotulo="Alguns materiais à venda"
              linkAnuncio={linkAnuncio}
            />
          }
        />

        <ComoUmaVendaAcontece />

        <LadosDaVenda
          acaoVender={
            <Link to="/cadastro" className="landing-link">
              Criar conta para anunciar
            </Link>
          }
          acaoComprar={
            <a href="#materiais" className="landing-link">
              Ver o que está à venda
            </a>
          }
        />

        <SecaoMateriais
          titulo="À venda agora"
          resumo={resumoAnuncios(estado)}
          anuncios={anuncios}
          categoriasPorId={categoriasPorId}
          linkAnuncio={linkAnuncio}
        >
          {estado.fase === 'erro' && (
            <p className="landing-aviso">
              Não foi possível carregar os anúncios agora. Entre na sua conta para ver todos os
              materiais à venda.
            </p>
          )}
          {estado.fase === 'pronto' && anuncios.length === 0 && (
            <div className="landing-aviso">
              <p>Ainda não há materiais anunciados. Crie sua conta e publique o primeiro.</p>
              <Link to="/cadastro" className="landing-botao">
                Anunciar um material
              </Link>
            </div>
          )}
          {estado.fase === 'pronto' && estado.total > anuncios.length && (
            <Link to="/home" className="landing-link landing-ver-todos">
              Entrar para ver todos os {estado.total} anúncios
            </Link>
          )}
        </SecaoMateriais>

        <Fechamento
          acao={
            <Link to="/cadastro" className="landing-botao landing-botao--claro">
              Criar conta
            </Link>
          }
        />
      </main>

      <RodapeLanding texto="Marketplace de sobras de obra. Pagamentos processados pelo Mercado Pago.">
        <Link to="/login">Entrar</Link>
        <Link to="/cadastro">Criar conta</Link>
      </RodapeLanding>
    </div>
  )
}

function resumoAnuncios(estado: EstadoAnuncios): string {
  if (estado.fase === 'carregando') return 'Carregando anúncios…'
  if (estado.fase === 'erro' || estado.total === 0) return ''
  return `${estado.total} ${estado.total === 1 ? 'anúncio publicado' : 'anúncios publicados'} por quem tinha material sobrando.`
}
