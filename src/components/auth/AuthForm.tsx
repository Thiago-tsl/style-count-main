import { useState } from "react"
import { supabase } from "@/integrations/supabase/client"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"

export const AuthForm = () => {
  const { toast } = useToast()
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
        toast({ title: "Login realizado", description: "Bem-vindo de volta!" })
      } else {
        const redirectUrl = `${window.location.origin}/`
        const { error, data } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: redirectUrl },
        })
        if (error) throw error
        const needsEmailConfirm = !data.session
        toast({
          title: needsEmailConfirm ? "Cadastro criado" : "Cadastro concluído",
          description: needsEmailConfirm
            ? "Verifique seu email para confirmar o cadastro."
            : "Você foi autenticado com sucesso.",
        })
      }
    } catch (err: any) {
      toast({
        title: isLogin ? "Falha no login" : "Falha no cadastro",
        description: err?.message ?? "Tente novamente.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-lg border bg-card p-6 shadow-sm">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="voce@exemplo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Senha</Label>
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            autoComplete={isLogin ? "current-password" : "new-password"}
          />
        </div>

        {!isLogin && (
          <p className="text-xs text-muted-foreground">Ao cadastrar, você poderá precisar confirmar seu email.</p>
        )}

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? (isLogin ? "Entrando..." : "Cadastrando...") : isLogin ? "Entrar" : "Cadastrar"}
        </Button>

        <div className="text-center text-sm text-muted-foreground">
          {isLogin ? (
            <>
              Não tem conta?{" "}
              <button
                type="button"
                className="underline underline-offset-4 hover:no-underline"
                onClick={() => setIsLogin(false)}
              >
                Cadastre-se
              </button>
            </>
          ) : (
            <>
              Já tem conta?{" "}
              <button
                type="button"
                className="underline underline-offset-4 hover:no-underline"
                onClick={() => setIsLogin(true)}
              >
                Entrar
              </button>
            </>
          )}
        </div>
      </div>
    </form>
  )
}

export default AuthForm
