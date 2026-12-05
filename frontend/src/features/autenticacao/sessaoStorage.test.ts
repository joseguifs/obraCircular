import { afterEach, describe, expect, it } from 'vitest'
import type { Usuario } from '../usuarios/types'
import {
  atualizarUsuarioDaSessao,
  obterSessaoArmazenada,
  removerSessaoArmazenada,
  salvarSessaoArmazenada,
} from './sessaoStorage'

const usuario: Usuario = {
  id: 'u1',
  nome: 'Ana Souza',
  email: 'ana@exemplo.com',
  telefone: null,
  status: 'ATIVO',
  administrador: true,
  criado_em: '2026-11-01T10:00:00Z',
  atualizado_em: '2026-11-01T10:00:00Z',
}

describe('atualizarUsuarioDaSessao', () => {
  afterEach(() => removerSessaoArmazenada())

  it('mantém campos que só vêm no login, como administrador', () => {
    salvarSessaoArmazenada({ accessToken: 'a', refreshToken: 'r', expiraEm: 9e12, usuario })

    // /users/{id} devolve o usuário sem o campo `administrador`.
    const { administrador: _omitido, ...doPerfil } = usuario
    atualizarUsuarioDaSessao({ ...doPerfil, nome: 'Ana S. Lima' })

    const sessao = obterSessaoArmazenada()
    expect(sessao?.usuario.nome).toBe('Ana S. Lima')
    expect(sessao?.usuario.administrador).toBe(true)
  })

  it('ignora usuário diferente do da sessão', () => {
    salvarSessaoArmazenada({ accessToken: 'a', refreshToken: 'r', expiraEm: 9e12, usuario })
    atualizarUsuarioDaSessao({ ...usuario, id: 'outro', nome: 'Intruso' })
    expect(obterSessaoArmazenada()?.usuario.nome).toBe('Ana Souza')
  })
})
