import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CategoryBadge } from "./CategoryBadge"
import type { Product } from "@/types/product"

interface ProductCardProps {
  product: Product
  onIncrement: (id: string) => void
  onDecrement: (id: string) => void
  onDelete: (id: string) => void
}

export function ProductCard({ product, onIncrement, onDecrement, onDelete }: ProductCardProps) {
  return (
    <Card className="group overflow-hidden shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md" aria-label={`Produto ${product.nome}`}>
      <div className="aspect-square overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.foto_url || '/placeholder.svg'}
          alt={`Foto de ${product.nome}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
      <CardContent className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="text-left">
            <h3 className="text-base font-semibold leading-tight">{product.nome}</h3>
            <div className="mt-1 flex items-center gap-2">
              <CategoryBadge categoria={product.categoria} />
              <span className="rounded-md bg-secondary px-2 py-0.5 text-xs">Tam. {product.tamanho}</span>
            </div>
          </div>
          <button
            className="rounded-md border p-2 text-xs opacity-60 transition-opacity hover:opacity-100"
            onClick={() => onDelete(product.id)}
            aria-label={`Excluir ${product.nome}`}
          >
            Excluir
          </button>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Qtd.</span>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" onClick={() => onDecrement(product.id)} aria-label="Remover 1">–</Button>
            <span className="min-w-8 text-center font-semibold" aria-live="polite">{product.quantidade}</span>
            <Button size="sm" onClick={() => onIncrement(product.id)} aria-label="Adicionar 1">+</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
