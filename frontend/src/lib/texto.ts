export function primeiroNome(nomeCompleto: string): string {
  return nomeCompleto.trim().split(/\s+/)[0]
}

export function obterIniciais(nomeCompleto: string): string {
  const partes = nomeCompleto.trim().split(/\s+/)
  const primeira = partes[0]?.[0] ?? ''
  const ultima = partes.length > 1 ? partes[partes.length - 1][0] : ''
  return (primeira + ultima).toUpperCase()
}

/**
 * Formata para leitura um telefone brasileiro salvo como +55DDDNÚMERO
 * (ex.: +5511999990000 → (11) 99999-0000). Outros formatos voltam como vieram.
 */
export function formatarTelefone(telefone: string): string {
  const partes = telefone.replace(/[^\d+]/g, '').match(/^(?:\+?55)?(\d{2})(\d{4,5})(\d{4})$/)
  return partes ? `(${partes[1]}) ${partes[2]}-${partes[3]}` : telefone
}
