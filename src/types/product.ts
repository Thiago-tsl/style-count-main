export type Categoria = 'camiseta' | 'calca' | 'vestido'
export type Tamanho = 'P' | 'M' | 'G' | 'GG'

export interface Product {
  id: string
  nome: string
  categoria: Categoria
  tamanho: Tamanho
  quantidade: number
  foto_url?: string
  observacoes?: string
  criado_em: string
}
