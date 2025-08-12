import { useMemo, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import type { Categoria, Product, Tamanho } from '@/types/product'

interface AddProductDialogProps {
  onAdd: (product: Product) => void
}

const categoriaOptions: { value: Categoria; label: string }[] = [
  { value: 'camiseta', label: 'Camiseta' },
  { value: 'calca', label: 'Calça' },
  { value: 'vestido', label: 'Vestido' },
]

const tamanhoOptions: { value: Tamanho; label: string }[] = [
  { value: 'P', label: 'P' },
  { value: 'M', label: 'M' },
  { value: 'G', label: 'G' },
  { value: 'GG', label: 'GG' },
]

export function AddProductDialog({ onAdd }: AddProductDialogProps) {
  const [open, setOpen] = useState(false)
  const [nome, setNome] = useState('')
  const [categoria, setCategoria] = useState<Categoria>('camiseta')
  const [tamanho, setTamanho] = useState<Tamanho>('P')
  const [quantidade, setQuantidade] = useState<number>(1)
  const [observacoes, setObservacoes] = useState('')
  const [file, setFile] = useState<File | null>(null)

  const preview = useMemo(() => (file ? URL.createObjectURL(file) : undefined), [file])

  const handleSubmit = () => {
    if (!nome.trim()) return
    const novo: Product = {
      id: crypto.randomUUID(),
      nome: nome.trim(),
      categoria,
      tamanho,
      quantidade: Math.max(0, Math.floor(Number(quantidade) || 0)),
      foto_url: preview,
      observacoes: observacoes.trim() || undefined,
      criado_em: new Date().toISOString(),
    }
    onAdd(novo)
    setOpen(false)
    setNome('')
    setCategoria('camiseta')
    setTamanho('P')
    setQuantidade(1)
    setObservacoes('')
    setFile(null)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="shadow-sm">Adicionar produto</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[520px]">
        <DialogHeader>
          <DialogTitle>Novo produto</DialogTitle>
        </DialogHeader>

        <div className="grid gap-4 py-2">
          <div className="grid gap-2">
            <Label htmlFor="nome">Nome</Label>
            <Input id="nome" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Ex.: Camiseta básica" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label>Categoria</Label>
              <Select value={categoria} onValueChange={(v: Categoria) => setCategoria(v)}>
                <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                <SelectContent>
                  {categoriaOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>Tamanho</Label>
              <Select value={tamanho} onValueChange={(v: Tamanho) => setTamanho(v)}>
                <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                <SelectContent>
                  {tamanhoOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="quantidade">Quantidade</Label>
              <Input id="quantidade" type="number" min={0} value={quantidade} onChange={(e) => setQuantidade(parseInt(e.target.value))} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="foto">Foto</Label>
              <Input id="foto" type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] || null)} />
            </div>
          </div>

          {preview && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={preview} alt="Pré-visualização" className="h-40 w-full rounded-md object-cover" />
          )}

          <div className="grid gap-2">
            <Label htmlFor="observacoes">Observações</Label>
            <Textarea id="observacoes" value={observacoes} onChange={(e) => setObservacoes(e.target.value)} placeholder="Notas adicionais" />
          </div>
        </div>

        <DialogFooter>
          <Button onClick={handleSubmit} disabled={!nome.trim()}>Salvar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
