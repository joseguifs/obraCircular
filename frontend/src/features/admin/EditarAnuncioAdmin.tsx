import { useEffect, useState, type FormEvent } from 'react'
import { mensagemApiErro } from '../../lib/api'
import { listarCategoriasAtivas } from '../categorias/categoriaApi'
import type { Categoria } from '../categorias/types'
import { atualizarAnuncioAdmin } from './adminApi'
import type { AjusteAnuncioAdmin, AnuncioAdmin } from './types'

interface EditarAnuncioAdminProps {
  anuncio: AnuncioAdmin
  aoSalvar: () => void
  aoCancelar: () => void
}

/**
 * Formulário da moderação para corrigir os dados de um anúncio. Envia só os campos
 * alterados, para não sobrescrever o que o vendedor mudou enquanto o admin editava.
 */
export function EditarAnuncioAdmin({ anuncio, aoSalvar, aoCancelar }: EditarAnuncioAdminProps) {
  const [titulo, setTitulo] = useState(anuncio.titulo)
  const [descricao, setDescricao] = useState(anuncio.descricao)
  const [categoriaId, setCategoriaId] = useState(anuncio.categoria_id)
  const [preco, setPreco] = useState(anuncio.preco)
  const [quantidade, setQuantidade] = useState(String(anuncio.quantidade))
  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [salvando, setSalvando] = useState(false)
  const [erro, setErro] = useState('')

  useEffect(() => {
    let ativo = true
    listarCategoriasAtivas()
      .then((lista) => ativo && setCategorias(lista))
      .catch(() => ativo && setErro('Não foi possível carregar as categorias.'))
    return () => {
      ativo = false
    }
  }, [])

  // A categoria atual pode ter sido inativada; ela continua visível para não sumir do select.
  const opcoesCategoria = categorias.some((categoria) => categoria.id === anuncio.categoria_id)
    ? categorias
    : [{ id: anuncio.categoria_id, nome: `${anuncio.categoria_nome} (atual)` }, ...categorias]

  function montarAjuste(): AjusteAnuncioAdmin | string {
    const ajuste: AjusteAnuncioAdmin = {}
    const tituloLimpo = titulo.trim()
    const descricaoLimpa = descricao.trim()
    const precoNormalizado = preco.trim().replace(',', '.')
    const quantidadeNumero = Number(quantidade)

    if (tituloLimpo.length < 3) return 'O título precisa ter ao menos 3 caracteres.'
    if (descricaoLimpa.length < 10) return 'A descrição precisa ter ao menos 10 caracteres.'
    if (!/^\d+(\.\d{1,2})?$/.test(precoNormalizado)) return 'Informe um preço válido, como 99.90.'
    if (!Number.isInteger(quantidadeNumero) || quantidadeNumero < 0) {
      return 'A quantidade precisa ser um número inteiro maior ou igual a zero.'
    }

    if (tituloLimpo !== anuncio.titulo) ajuste.titulo = tituloLimpo
    if (descricaoLimpa !== anuncio.descricao) ajuste.descricao = descricaoLimpa
    if (categoriaId !== anuncio.categoria_id) ajuste.categoria_id = categoriaId
    if (Number(precoNormalizado) !== Number(anuncio.preco)) ajuste.preco = precoNormalizado
    if (quantidadeNumero !== anuncio.quantidade) ajuste.quantidade = quantidadeNumero
    return ajuste
  }

  async function salvar(evento: FormEvent) {
    evento.preventDefault()
    const ajuste = montarAjuste()
    if (typeof ajuste === 'string') {
      setErro(ajuste)
      return
    }
    if (Object.keys(ajuste).length === 0) {
      aoCancelar()
      return
    }

    setSalvando(true)
    setErro('')
    try {
      await atualizarAnuncioAdmin(anuncio.id, ajuste)
      aoSalvar()
    } catch (falha) {
      setErro(mensagemApiErro(falha, 'Não foi possível salvar o anúncio.'))
      setSalvando(false)
    }
  }

  return (
    <form className="admin-edicao" aria-label={`Editar ${anuncio.titulo}`} onSubmit={salvar}>
      {erro && (
        <div className="publish-alert" role="alert">
          {erro}
        </div>
      )}
      <label className="publish-field">
        <span>Título</span>
        <input value={titulo} maxLength={150} onChange={(e) => setTitulo(e.target.value)} />
      </label>
      <label className="publish-field">
        <span>Descrição</span>
        <textarea value={descricao} rows={4} onChange={(e) => setDescricao(e.target.value)} />
      </label>
      <div className="admin-edicao-grade">
        <label className="publish-field">
          <span>Categoria</span>
          <select value={categoriaId} onChange={(e) => setCategoriaId(e.target.value)}>
            {opcoesCategoria.map((categoria) => (
              <option key={categoria.id} value={categoria.id}>
                {categoria.nome}
              </option>
            ))}
          </select>
        </label>
        <label className="publish-field">
          <span>Preço (R$)</span>
          <input inputMode="decimal" value={preco} onChange={(e) => setPreco(e.target.value)} />
        </label>
        <label className="publish-field">
          <span>Quantidade</span>
          <input
            type="number"
            min={0}
            step={1}
            value={quantidade}
            onChange={(e) => setQuantidade(e.target.value)}
          />
        </label>
      </div>
      <div className="admin-actions">
        <button type="submit" className="publish-button" disabled={salvando}>
          {salvando ? 'Salvando…' : 'Salvar alterações'}
        </button>
        <button type="button" className="secondary-button" disabled={salvando} onClick={aoCancelar}>
          Cancelar
        </button>
      </div>
    </form>
  )
}
