import type { Anuncio } from '../features/anuncios/types'
import { Logo } from '../features/autenticacao/AuthLayout'
import {
  CabecalhoLanding,
  ComoUmaVendaAcontece,
  Fechamento,
  Hero,
  LadosDaVenda,
  Prancha,
  RodapeLanding,
} from '../features/landing/secoes'

/*
 * Versão estática da landing, publicada no GitHub Pages como página do projeto. Não
 * fala com a API: as etiquetas mostram anúncios de exemplo, sinalizados como tal, e os
 * botões levam ao repositório.
 */

const URL_REPOSITORIO = 'https://github.com/joseguifs/obraCircular'
const URL_COMO_RODAR = `${URL_REPOSITORIO}#primeira-configuração`

const CATEGORIAS_EXEMPLO = new Map([
  ['alvenaria', 'Alvenaria'],
  ['revestimentos', 'Pisos e Revestimentos'],
  ['hidraulica', 'Hidráulica'],
])

function exemplo(id: string, titulo: string, categoria: string, preco: string, quantidade: number): Anuncio {
  return {
    id,
    titulo,
    descricao: '',
    categoria_id: categoria,
    vendedor_id: '',
    endereco_id: '',
    preco,
    imagem_url: null,
    imagem_capa_url: null,
    quantidade,
    status: 'ATIVO',
    postado_em: '',
    atualizado_em: '',
    encerrado_em: null,
  }
}

const ANUNCIOS_EXEMPLO = [
  exemplo('exemplo-1', 'Tijolo cerâmico 8 furos', 'alvenaria', '1.20', 350),
  exemplo('exemplo-2', 'Porcelanato 60x60 acetinado', 'revestimentos', '64.90', 18),
  exemplo('exemplo-3', 'Tubo PVC 100 mm para esgoto', 'hidraulica', '38.00', 12),
]

const TECNOLOGIAS: [string, string][] = [
  ['Interface', 'React 19, TypeScript e Vite'],
  ['API', 'FastAPI, SQLAlchemy assíncrono e Alembic'],
  ['Banco de dados', 'PostgreSQL'],
  ['Pagamentos', 'Mercado Pago Checkout Pro, com confirmação por webhook'],
  ['Testes', 'Pytest no backend; Vitest e Testing Library no frontend'],
]

export function ApresentacaoPage() {
  return (
    <div className="landing">
      <CabecalhoLanding
        inicio={
          <a href="#topo" className="app-logo" aria-label="Obra Circular, início">
            <Logo />
          </a>
        }
      >
        <a href={URL_REPOSITORIO} className="landing-botao landing-botao--claro">
          Ver no GitHub
        </a>
      </CabecalhoLanding>

      <main id="topo">
        <Hero
          acoes={
            <>
              <a href={URL_REPOSITORIO} className="landing-botao">
                Ver o projeto no GitHub
              </a>
              <a href={URL_COMO_RODAR} className="landing-botao landing-botao--contorno">
                Como rodar o projeto
              </a>
            </>
          }
          prancha={
            <Prancha
              anuncios={ANUNCIOS_EXEMPLO}
              categoriasPorId={CATEGORIAS_EXEMPLO}
              rotulo="Exemplos de anúncios"
              legenda="Exemplos de como os anúncios aparecem no app."
            />
          }
        />

        <ComoUmaVendaAcontece />

        <LadosDaVenda acaoVender={null} acaoComprar={null} />

        <section className="landing-secao landing-tecnologias" aria-labelledby="landing-tecnologias-titulo">
          <h2 id="landing-tecnologias-titulo">Como foi feito</h2>
          <dl>
            {TECNOLOGIAS.map(([parte, ferramentas]) => (
              <div key={parte}>
                <dt>{parte}</dt>
                <dd>{ferramentas}</dd>
              </div>
            ))}
          </dl>
          <a href={URL_COMO_RODAR} className="landing-link">
            Ver no README como rodar o projeto na sua máquina
          </a>
        </section>

        <Fechamento
          acao={
            <a href={URL_REPOSITORIO} className="landing-botao landing-botao--claro">
              Ver o código no GitHub
            </a>
          }
        />
      </main>

      <RodapeLanding texto="Marketplace de sobras de obra. Projeto acadêmico com código aberto.">
        <a href={URL_REPOSITORIO}>Repositório</a>
        <a href={URL_COMO_RODAR}>Como rodar</a>
      </RodapeLanding>
    </div>
  )
}
