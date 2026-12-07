import type { ListResponse } from '../../lib/api'
import type { ContestacaoMotivo, ContestacaoStatus, Reembolso } from '../pagamentos/types'
import type { Anuncio } from '../anuncios/types'
import type { Usuario } from '../usuarios/types'

export type UsuarioStatus = Usuario['status']
export type AnuncioStatus = Anuncio['status']

export type { ContestacaoStatus }
export type DecisaoContestacao = 'ACEITA' | 'RECUSADA'
export interface ContestacaoAdmin {
  id: string
  pedido_id: string
  anuncio_titulo: string
  comprador_nome: string
  vendedor_nome: string
  motivo: ContestacaoMotivo
  descricao: string
  status: ContestacaoStatus
  criado_em: string
  resolucao: string | null
  resolvida_por: string | null
  resolvida_em: string | null
  reembolso_status: Reembolso['status'] | null
  reembolso_externo_id: string | null
}
export type ListaContestacoesAdmin = ListResponse<ContestacaoAdmin>

export interface ContagemPorStatus {
  total: number
  por_status: Record<string, number>
}

export interface ResumoAdmin {
  usuarios: ContagemPorStatus
  anuncios: ContagemPorStatus
  categorias: ContagemPorStatus
  administradores: number
}

export interface UsuarioAdmin extends Usuario {
  administrador: boolean
  deletado_em: string | null
}

export interface AnuncioAdmin {
  id: string
  titulo: string
  descricao: string
  preco: string
  quantidade: number
  status: AnuncioStatus
  categoria_id: string
  categoria_nome: string
  vendedor_id: string
  vendedor_nome: string
  vendedor_email: string
  imagem_capa_url: string | null
  postado_em: string
  atualizado_em: string
  encerrado_em: string | null
  deletado_em: string | null
}

/** Campos que a moderação pode corrigir; só os alterados são enviados. */
export interface AjusteAnuncioAdmin {
  titulo?: string
  descricao?: string
  categoria_id?: string
  preco?: string
  quantidade?: number
}

export type ListaUsuariosAdmin = ListResponse<UsuarioAdmin>
export type ListaAnunciosAdmin = ListResponse<AnuncioAdmin>

export interface FiltrosUsuariosAdmin {
  status: '' | UsuarioStatus
  busca: string
  incluirExcluidos: boolean
  offset: number
  limit: number
}

export interface FiltrosAnunciosAdmin {
  status: '' | AnuncioStatus
  busca: string
  incluirExcluidos: boolean
  offset: number
  limit: number
}
