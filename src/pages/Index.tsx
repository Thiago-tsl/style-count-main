import { useMemo, useState, useEffect } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '@/integrations/supabase/client'
import { AuthForm } from '@/components/auth/AuthForm'
import { AddProductDialog } from '@/components/inventory/AddProductDialog'
import { ProductCard } from '@/components/inventory/ProductCard'
import type { Categoria, Product } from '@/types/product'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useToast } from '@/hooks/use-toast'

const categorias: { value: 'todas' | Categoria; label: string }[] = [
  { value: 'todas', label: 'Todas' },
  { value: 'camiseta', label: 'Camiseta' },
  { value: 'calca', label: 'Calça' },
  { value: 'vestido', label: 'Vestido' },
]

const Index = () => {
  const [products, setProducts] = useState<Product[]>([])
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState<'todas' | Categoria>('todas')
  const { toast } = useToast()

  // Auth state
  const [session, setSession] = useState<Session | null>(null)
  const [authReady, setAuthReady] = useState(false)

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
    }).finally(() => setAuthReady(true))

    return () => subscription.unsubscribe()
  }, [])
  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCat = cat === 'todas' || p.categoria === cat
      const matchesSearch = p.nome.toLowerCase().includes(search.toLowerCase())
      return matchesCat && matchesSearch
    })
  }, [products, search, cat])

  const handleAdd = (product: Product) => {
    setProducts((prev) => [product, ...prev])
    toast({ title: 'Produto adicionado', description: 'Conecte ao Supabase para salvar permanentemente.' })
  }

  const inc = (id: string) => setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, quantidade: p.quantidade + 1 } : p)))
  const dec = (id: string) => setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, quantidade: Math.max(0, p.quantidade - 1) } : p)))
  const del = (id: string) => setProducts((prev) => prev.filter((p) => p.id !== id))

  if (!authReady) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-10">
        <div className="h-24 animate-pulse rounded-lg bg-muted" />
      </main>
    )
  }

  if (!session) {
    return (
      <main className="mx-auto max-w-md px-4 py-10">
        <h1 className="text-balance text-2xl font-bold tracking-tight md:text-3xl">Gerenciador de Estoque de Roupas</h1>
        <p className="mt-1 text-sm text-muted-foreground">Entre com seu email e senha para continuar.</p>
        <div className="mt-6">
          <AuthForm />
        </div>
      </main>
    )
  }

  return (
    <div>
      <header className="sticky top-0 z-10 border-b bg-gradient-to-b from-background to-transparent/20 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="mx-auto max-w-6xl px-4 py-5">
          <h1 className="text-balance text-2xl font-bold tracking-tight md:text-3xl">Gerenciador de Estoque de Roupas</h1>
          <p className="mt-1 text-sm text-muted-foreground">Controle simples de peças com fotos, categorias, tamanhos e quantidades.</p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        <section aria-label="Ações" className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
            <div className="w-full sm:w-72">
              <Input placeholder="Buscar por nome" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Buscar por nome" />
            </div>
            <Select value={cat} onValueChange={(v: 'todas' | Categoria) => setCat(v)}>
              <SelectTrigger className="w-full sm:w-56"><SelectValue placeholder="Categoria" /></SelectTrigger>
              <SelectContent>
                {categorias.map((c) => (
                  <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <AddProductDialog onAdd={handleAdd} />
        </section>

        <section aria-label="Lista de produtos" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} onIncrement={inc} onDecrement={dec} onDelete={del} />
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full rounded-lg border p-10 text-center text-muted-foreground">
              Nenhum produto. Adicione um novo para começar.
            </div>
          )}
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto max-w-6xl px-4 py-6 text-center text-xs text-muted-foreground">
          Dados locais apenas nesta etapa. Ative o Supabase para salvar e ver atualizações em tempo real.
        </div>
      </footer>
    </div>
  )
}

export default Index
