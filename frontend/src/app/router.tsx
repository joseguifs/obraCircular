import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate, useSearchParams } from 'react-router'
import { AdminAnunciosPage } from '../features/admin/AdminAnunciosPage'
import { AdminContestacoesPage } from '../features/admin/AdminContestacoesPage'
import { AdminLayout } from '../features/admin/AdminLayout'
import { AdminResumoPage } from '../features/admin/AdminResumoPage'
import { AdminUsuariosPage } from '../features/admin/AdminUsuariosPage'
import { AdminRepassesPage } from '../features/admin/AdminRepassesPage'
import { EsqueciSenhaPage } from '../features/autenticacao/EsqueciSenhaPage'
import { LoginPage } from '../features/autenticacao/LoginPage'
import { RedefinirSenhaPage } from '../features/autenticacao/RedefinirSenhaPage'
import { AnuncioDetalhePage } from '../features/anuncios/AnuncioDetalhePage'
import { AnuncioPublicadoPage } from '../features/anuncios/AnuncioPublicadoPage'
import { MeusAnunciosPage } from '../features/anuncios/MeusAnunciosPage'
import { PublicarAnuncioPage } from '../features/anuncios/PublicarAnuncioPage'
import { CategoriasPage } from '../features/categorias/CategoriasPage'
import type { Sessao } from '../features/autenticacao/types'
import { useAuth } from '../features/autenticacao/useAuth'
import { EnderecosPage } from '../features/enderecos/EnderecosPage'
import { HomePage } from '../features/home/HomePage'
import { ContaMercadoPagoPage } from '../features/pagamentos/ContaMercadoPagoPage'
import { ContestacaoPage } from '../features/pagamentos/ContestacaoPage'
import { ContestacaoTestePage } from '../features/pagamentos/ContestacaoTestePage'
import { PagamentoRetornoPage } from '../features/pagamentos/PagamentoRetornoPage'
import { PedidosPage } from '../features/pagamentos/PedidosPage'
import { VendasPage } from '../features/pagamentos/VendasPage'
import { NotFoundPage } from '../features/not-found/NotFoundPage'
import { MinhasPerguntasPage } from '../features/perguntas/MinhasPerguntasPage'
import { CadastroUsuarioPage } from '../features/usuarios/CadastroUsuarioPage'
import type { Usuario } from '../features/usuarios/types'
import { PerfilPage } from '../features/usuarios/PerfilPage'
import { MarketplaceLayout } from '../layouts/MarketplaceLayout'
import { AdminRoute } from '../routes/AdminRoute'
import { ProtectedRoute } from '../routes/ProtectedRoute'
import { PublicOnlyRoute } from '../routes/PublicOnlyRoute'

/** Estado de navegação aceito pela rota /login. */
interface EstadoLogin {
  origem?: string
  emailCadastrado?: string
}

export function AppRouter() {
  return (
    <>
      <AtualizarTitulo />
      <Routes>
        <Route element={<PublicOnlyRoute />}>
          <Route path="/login" element={<LoginRoute />} />
          <Route path="/cadastro" element={<CadastroRoute />} />
          <Route path="/esqueci-senha" element={<EsqueciSenhaRoute />} />
        </Route>

        {/* Fora do PublicOnlyRoute: o link do e-mail deve abrir mesmo com uma sessão ativa. */}
        <Route path="/redefinir-senha" element={<RedefinirSenhaRoute />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<MarketplaceLayout />}>
            <Route index element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/perfil" element={<PerfilPage />} />
            <Route path="/perfil/enderecos" element={<EnderecosPage />} />
            <Route path="/perfil/mercado-pago" element={<ContaMercadoPagoPage />} />
            <Route path="/pagamento/retorno" element={<PagamentoRetornoPage />} />
            <Route path="/pedidos" element={<PedidosPage />} />
            <Route path="/vendas" element={<VendasPage />} />
            <Route path="/pedidos/:pedidoId" element={<PagamentoRetornoPage />} />
            <Route path="/pedidos/:pedidoId/contestacoes" element={<ContestacaoPage />} />
            {import.meta.env.DEV && <Route path="/testes/contestacao" element={<ContestacaoTestePage />} />}
            <Route path="/anuncios/novo" element={<PublicarAnuncioPage />} />
            <Route path="/anuncios/meus" element={<MeusAnunciosPage />} />
            <Route path="/anuncios/:anuncioId/publicado" element={<AnuncioPublicadoPage />} />
            <Route path="/anuncios/:anuncioId" element={<AnuncioDetalhePage />} />
            <Route path="/perguntas" element={<MinhasPerguntasPage />} />
            <Route path="/categorias" element={<Navigate to="/admin/categorias" replace />} />

            <Route element={<AdminRoute />}>
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminResumoPage />} />
                <Route path="anuncios" element={<AdminAnunciosPage />} />
                <Route path="contestacoes" element={<AdminContestacoesPage />} />
                <Route path="usuarios" element={<AdminUsuariosPage />} />
                <Route path="categorias" element={<CategoriasPage />} />
                <Route path="repasses" element={<AdminRepassesPage />} />
              </Route>
            </Route>
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}

function LoginRoute() {
  const { iniciarSessao } = useAuth()
  const navegar = useNavigate()
  const localizacao = useLocation()
  const estado = localizacao.state as EstadoLogin | null

  function concluirLogin(sessao: Sessao) {
    iniciarSessao(sessao)
    navegar(estado?.origem ?? '/home', { replace: true })
  }

  return (
    <LoginPage
      emailInicial={estado?.emailCadastrado}
      aviso={
        estado?.emailCadastrado
          ? 'Conta criada com sucesso! Entre com seu e-mail e senha para continuar.'
          : undefined
      }
      aoAutenticar={concluirLogin}
      aoCadastrar={() => navegar('/cadastro')}
      aoRecuperarSenha={() => navegar('/esqueci-senha')}
    />
  )
}

function CadastroRoute() {
  const navegar = useNavigate()

  function concluirCadastro(usuario: Usuario) {
    const estado: EstadoLogin = { emailCadastrado: usuario.email }
    // replace: voltar no navegador não deve reabrir o formulário já enviado.
    navegar('/login', { replace: true, state: estado })
  }

  return (
    <CadastroUsuarioPage aoEntrar={() => navegar('/login')} aoCadastrar={concluirCadastro} />
  )
}

function EsqueciSenhaRoute() {
  const navegar = useNavigate()
  return <EsqueciSenhaPage aoVoltarParaLogin={() => navegar('/login')} />
}

function RedefinirSenhaRoute() {
  const navegar = useNavigate()
  const [parametros] = useSearchParams()
  return (
    <RedefinirSenhaPage
      token={parametros.get('token')}
      aoIrParaLogin={() => navegar('/login', { replace: true })}
      aoSolicitarNovoLink={() => navegar('/esqueci-senha', { replace: true })}
    />
  )
}

/** Título da aba por rota: vence o primeiro padrão que casar (do mais específico ao geral). */
const TITULOS: ReadonlyArray<readonly [string | RegExp, string]> = [
  ['/login', 'Entrar'],
  ['/cadastro', 'Crie sua conta'],
  ['/esqueci-senha', 'Recuperar senha'],
  ['/redefinir-senha', 'Redefinir senha'],
  ['/', 'Início'],
  ['/home', 'Início'],
  ['/perfil', 'Meu perfil'],
  ['/perfil/enderecos', 'Meus endereços'],
  ['/perfil/mercado-pago', 'Mercado Pago'],
  ['/admin', 'Administração'],
  ['/admin/anuncios', 'Anúncios · Administração'],
  ['/admin/usuarios', 'Usuários · Administração'],
  ['/admin/contestacoes', 'Contestações · Administração'],
  ['/admin/repasses', 'Repasses · Administração'],
  ['/admin/categorias', 'Categorias · Administração'],
  ['/categorias', 'Categorias · Administração'],
  ['/pagamento/retorno', 'Pagamento'],
  ['/pedidos', 'Meus pedidos'],
  ['/vendas', 'Minhas vendas'],
  ['/perguntas', 'Perguntas'],
  ['/testes/contestacao', 'Testar contestação'],
  [/^\/pedidos\/[^/]+\/contestacoes$/, 'Contestação do pedido'],
  [/^\/pedidos\//, 'Pedido'],
  ['/anuncios/novo', 'Publicar anúncio'],
  ['/anuncios/meus', 'Meus anúncios'],
  [/^\/anuncios\/[^/]+\/publicado$/, 'Anúncio publicado'],
  // A página de detalhe troca pelo título do anúncio assim que ele carrega.
  [/^\/anuncios\/[^/]+$/, 'Anúncio'],
]

function tituloDaRota(pathname: string): string {
  const encontrado = TITULOS.find(([padrao]) =>
    typeof padrao === 'string' ? padrao === pathname : padrao.test(pathname),
  )
  return encontrado?.[1] ?? 'Página não encontrada'
}

function AtualizarTitulo() {
  const { pathname } = useLocation()

  useEffect(() => {
    document.title = `${tituloDaRota(pathname)} | Obra Circular`
  }, [pathname])

  return null
}
