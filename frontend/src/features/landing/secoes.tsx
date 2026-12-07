import type { ReactNode } from 'react'
import {
  corPlaceholder,
  imagemCapa,
  siglaCategoria,
  textoQuantidade,
} from '../anuncios/apresentacaoAnuncio'
import type { Anuncio } from '../anuncios/types'
import { Logo } from '../autenticacao/AuthLayout'
import { formatarMoeda } from '../../lib/formatarTempo'

/*
 * Seções da página de apresentação. Elas não dependem do roteador: quem as usa passa
 * os links prontos. Assim a mesma página serve ao app (links internos, anúncios da API)
 * e à versão estática publicada no GitHub Pages (links externos, anúncios de exemplo).
 */

/** Envolve o conteúdo de um anúncio num link; sem ele, o anúncio é só exibido. */
export type LinkAnuncio = (anuncio: Anuncio, conteudo: ReactNode) => ReactNode

export function CabecalhoLanding({ inicio, children }: { inicio: ReactNode; children: ReactNode }) {
  return (
    <header className="app-header">
      <div className="app-header-bar landing-cabecalho">
        {inicio}
        <nav className="landing-cabecalho-acoes" aria-label="Acesso">
          {children}
        </nav>
      </div>
    </header>
  )
}

export function Hero({ acoes, prancha }: { acoes: ReactNode; prancha: ReactNode }) {
  return (
    <section className="landing-hero" aria-labelledby="landing-titulo">
      <div className="landing-hero-texto">
        <h1 id="landing-titulo">A sobra da sua obra é o material de outra.</h1>
        <p className="landing-hero-sub">
          Compre e venda materiais de construção que sobraram, perto de você. O pagamento
          passa pelo Mercado Pago e o vendedor só recebe depois que o comprador confere o
          material.
        </p>
        <div className="landing-hero-acoes">{acoes}</div>
      </div>
      {prancha}
    </section>
  )
}

interface PranchaProps {
  anuncios: Anuncio[]
  categoriasPorId: Map<string, string>
  rotulo: string
  /** Texto pequeno no rodapé da prancha, por exemplo para avisar que são exemplos. */
  legenda?: string
  linkAnuncio?: LinkAnuncio
}

/**
 * Prancha de planta com etiquetas de lote penduradas, uma por anúncio. Sem anúncios
 * (ou enquanto carregam), fica só o desenho técnico da marca.
 */
export function Prancha({ anuncios, categoriasPorId, rotulo, legenda, linkAnuncio }: PranchaProps) {
  return (
    <div className="landing-prancha" data-com-etiquetas={anuncios.length > 0 || undefined}>
      <DesenhoMarca />
      {anuncios.length > 0 && (
        <ul className="landing-etiquetas" aria-label={rotulo}>
          {anuncios.map((anuncio) => {
            const categoria = categoriasPorId.get(anuncio.categoria_id)
            const conteudo = (
              <>
                <span className="landing-etiqueta-sigla" aria-hidden="true">
                  {categoria ? siglaCategoria(categoria) : '✱'}
                </span>
                <span className="landing-etiqueta-corpo">
                  {categoria && <span className="landing-etiqueta-categoria">{categoria}</span>}
                  <span className="landing-etiqueta-titulo">{anuncio.titulo}</span>
                  <span className="landing-etiqueta-preco">
                    {formatarMoeda(anuncio.preco)} <small>por unidade</small>
                  </span>
                  <span className="landing-etiqueta-quantidade">{textoQuantidade(anuncio.quantidade)}</span>
                </span>
              </>
            )
            return (
              <li key={anuncio.id} className="landing-etiqueta">
                {linkAnuncio ? linkAnuncio(anuncio, conteudo) : <div>{conteudo}</div>}
              </li>
            )
          })}
        </ul>
      )}
      {legenda && <p className="landing-prancha-legenda">{legenda}</p>}
    </div>
  )
}

/** A marca (tijolos dentro da seta circular) desenhada em traço de planta, com cotas. */
function DesenhoMarca() {
  return (
    <svg className="landing-desenho" viewBox="0 0 320 320" aria-hidden="true">
      <g className="landing-desenho-cota">
        <path d="M54 292h212M54 286v12M266 286v12" />
        <path d="M296 54v212M290 54h12M290 266h12" />
      </g>
      <g className="landing-desenho-traco">
        <path d="M262 124A106 106 0 1 0 266 190" />
        <path d="M272 66v60h-60" />
        <rect x="132" y="118" width="56" height="38" rx="5" />
        <rect x="100" y="164" width="56" height="38" rx="5" />
        <rect x="164" y="164" width="56" height="38" rx="5" />
      </g>
    </svg>
  )
}

export function ComoUmaVendaAcontece() {
  return (
    <section className="landing-secao landing-caminho" aria-labelledby="landing-caminho-titulo">
      <h2 id="landing-caminho-titulo">Como uma venda acontece</h2>
      <ol className="landing-etapas">
        <li>
          <h3>Anúncio</h3>
          <p>O vendedor publica o material com fotos, preço por unidade e a quantidade que sobrou.</p>
        </li>
        <li>
          <h3>Pagamento</h3>
          <p>O comprador paga no Mercado Pago e a quantidade comprada fica reservada para ele.</p>
        </li>
        <li>
          <h3>Entrega ou retirada</h3>
          <p>O comprador confere o material e só então passa o PIN de entrega ao vendedor.</p>
        </li>
        <li>
          <h3>Prazo para contestar</h3>
          <p>Durante 7 dias, o comprador pode contestar se algo veio diferente do anunciado.</p>
        </li>
        <li>
          <h3>Repasse</h3>
          <p>Passado o prazo sem contestação, o valor da venda é repassado ao vendedor.</p>
        </li>
      </ol>
    </section>
  )
}

export function LadosDaVenda({ acaoVender, acaoComprar }: { acaoVender: ReactNode; acaoComprar: ReactNode }) {
  return (
    <section className="landing-secao landing-lados" aria-label="Para quem vende e para quem compra">
      <div className="landing-lado">
        <h2>Sobrou material na sua obra?</h2>
        <ul>
          <li>Anuncie em poucos minutos, com fotos e a quantidade exata que sobrou.</li>
          <li>Responda às perguntas dos compradores na própria página do anúncio.</li>
          <li>Conecte sua conta do Mercado Pago para receber o repasse.</li>
          <li>Pague um destaque se quiser aparecer no topo da página inicial.</li>
        </ul>
        {acaoVender}
      </div>
      <div className="landing-lado">
        <h2>Procurando material?</h2>
        <ul>
          <li>Busque por material, marca ou cidade e encontre sobras perto da sua obra.</li>
          <li>Tire dúvidas com o vendedor antes de comprar.</li>
          <li>Pague pelo Mercado Pago, sem passar seus dados ao vendedor.</li>
          <li>Combine a entrega ou a retirada e libere o PIN só com o material na mão.</li>
        </ul>
        {acaoComprar}
      </div>
    </section>
  )
}

interface SecaoMateriaisProps {
  titulo: string
  resumo: string
  anuncios: Anuncio[]
  categoriasPorId: Map<string, string>
  linkAnuncio?: LinkAnuncio
  /** Avisos (erro, lista vazia) e o link para ver mais, abaixo do cabeçalho. */
  children?: ReactNode
}

export function SecaoMateriais({
  titulo,
  resumo,
  anuncios,
  categoriasPorId,
  linkAnuncio,
  children,
}: SecaoMateriaisProps) {
  return (
    <section id="materiais" className="landing-secao landing-materiais" aria-labelledby="landing-materiais-titulo">
      <header className="landing-materiais-cabecalho">
        <h2 id="landing-materiais-titulo">{titulo}</h2>
        <p aria-live="polite">{resumo}</p>
      </header>

      {anuncios.length > 0 && (
        <ul className="landing-grade">
          {anuncios.map((anuncio) => (
            <CartaoMaterial
              key={anuncio.id}
              anuncio={anuncio}
              categoria={categoriasPorId.get(anuncio.categoria_id)}
              linkAnuncio={linkAnuncio}
            />
          ))}
        </ul>
      )}
      {children}
    </section>
  )
}

function CartaoMaterial({
  anuncio,
  categoria,
  linkAnuncio,
}: {
  anuncio: Anuncio
  categoria?: string
  linkAnuncio?: LinkAnuncio
}) {
  const capa = imagemCapa(anuncio)
  const conteudo = (
    <>
      <span className="landing-cartao-foto" style={{ background: corPlaceholder(anuncio.id) }}>
        {capa ? <img src={capa} alt="" loading="lazy" /> : <span>Sem foto ainda</span>}
      </span>
      <span className="landing-cartao-info">
        {categoria && <span className="landing-cartao-categoria">{categoria}</span>}
        <span className="landing-cartao-titulo">{anuncio.titulo}</span>
        <span className="landing-cartao-preco">
          {formatarMoeda(anuncio.preco)} <small>por unidade</small>
        </span>
        <span className="landing-cartao-quantidade">{textoQuantidade(anuncio.quantidade)}</span>
      </span>
    </>
  )
  return (
    <li className="landing-cartao">
      {linkAnuncio ? linkAnuncio(anuncio, conteudo) : <div>{conteudo}</div>}
    </li>
  )
}

export function Fechamento({ acao }: { acao: ReactNode }) {
  return (
    <section className="landing-fechamento" aria-labelledby="landing-fechamento-titulo">
      <div>
        <h2 id="landing-fechamento-titulo">Antes de jogar fora, anuncie.</h2>
        <p>Cada material revendido deixa de virar entulho e chega mais barato a outra obra.</p>
      </div>
      {acao}
    </section>
  )
}

export function RodapeLanding({ texto, children }: { texto: string; children: ReactNode }) {
  return (
    <footer className="landing-rodape">
      <Logo />
      <p>{texto}</p>
      <nav aria-label="Links do rodapé">{children}</nav>
    </footer>
  )
}
