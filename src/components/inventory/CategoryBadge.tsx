import { cn } from "@/lib/utils"

interface CategoryBadgeProps {
  categoria: 'camiseta' | 'calca' | 'vestido'
}

const labels: Record<CategoryBadgeProps['categoria'], string> = {
  camiseta: 'Camiseta',
  calca: 'Calça',
  vestido: 'Vestido',
}

export function CategoryBadge({ categoria }: CategoryBadgeProps) {
  return (
    <span
      className={cn(
        'badge-category',
        categoria === 'camiseta' && 'category-camiseta',
        categoria === 'calca' && 'category-calca',
        categoria === 'vestido' && 'category-vestido'
      )}
      aria-label={`Categoria: ${labels[categoria]}`}
    >
      <span className="category-dot" />
      {labels[categoria]}
    </span>
  )
}
