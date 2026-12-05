import { describe, expect, it } from 'vitest'
import { formatarTelefone } from './texto'

describe('formatarTelefone', () => {
  it('formata celular salvo com +55', () => {
    expect(formatarTelefone('+5511999990000')).toBe('(11) 99999-0000')
  })

  it('formata fixo com 8 dígitos', () => {
    expect(formatarTelefone('+551133334444')).toBe('(11) 3333-4444')
  })

  it('aceita número sem o código do país', () => {
    expect(formatarTelefone('21987654321')).toBe('(21) 98765-4321')
  })

  it('devolve como veio quando não reconhece o formato', () => {
    expect(formatarTelefone('+1 415 555 0100')).toBe('+1 415 555 0100')
  })
})
