import { resolverUrlDaApi } from '../../lib/api'
import type { Anuncio } from './types'

const GRADIENTES_PLACEHOLDER = [
  'linear-gradient(140deg,#33526F,#16314B)',
  'linear-gradient(140deg,#4A3B34,#2A211C)',
  'linear-gradient(140deg,#3E4A57,#222B34)',
  'linear-gradient(140deg,#5A4531,#31241A)',
  'linear-gradient(140deg,#42566B,#1F2E3E)',
  'linear-gradient(140deg,#4C5358,#262B2F)',
]

/** Fundo estável por anúncio para quando ele ainda não tem foto. */
export function corPlaceholder(id: string): string {
  const soma = Array.from(id).reduce((acumulado, caractere) => acumulado + caractere.charCodeAt(0), 0)
  return GRADIENTES_PLACEHOLDER[soma % GRADIENTES_PLACEHOLDER.length]
}

export function imagemCapa(anuncio: Anuncio): string | null {
  const url = anuncio.imagem_capa_url ?? anuncio.imagem_url
  return url ? resolverUrlDaApi(url) : null
}

export function textoQuantidade(quantidade: number): string {
  return `${quantidade} ${quantidade === 1 ? 'unidade disponível' : 'unidades disponíveis'}`
}

/** Sigla de duas letras da categoria, no estilo do código de lote de material. */
export function siglaCategoria(nome: string): string {
  const palavras = nome.trim().split(/\s+/).filter((palavra) => palavra.length > 2)
  if (palavras.length >= 2) return (palavras[0][0] + palavras[1][0]).toUpperCase()
  const unica = palavras[0] ?? nome.trim()
  return (unica.slice(0, 1).toUpperCase() + unica.slice(1, 2).toLowerCase()) || '—'
}
