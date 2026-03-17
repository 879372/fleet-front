import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { LockKeyhole, Mail, Truck } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'

const loginSchema = z.object({
  username: z.string().min(1, 'Informe o usuario.'),
  password: z.string().min(1, 'Informe a senha.'),
})

type LoginFormValues = z.infer<typeof loginSchema>

export function LoginPage() {
  const { isAuthenticated, login } = useAuth()
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  })

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-8">
      <div className="grid w-full max-w-6xl gap-6 lg:grid-cols-[1.2fr,0.8fr]">
        <section className="rounded-[36px] bg-slate-950 p-8 text-white shadow-2xl shadow-slate-950/15 lg:p-12">
          <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-cyan-200">
            <Truck className="size-4" />
            Fleet Management Platform
          </div>
          <h1 className="mt-8 max-w-xl text-4xl font-black tracking-tight md:text-6xl">
            Gestao de frota com visao operacional e decisao rapida.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300">
            Controle empresas, motoristas, veiculos, locais, abastecimentos e custos em um
            painel administrativo conectado a uma API Django.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {['CRUD tipado', 'Rotas protegidas', 'Axios centralizado'].map((item) => (
              <div key={item} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm font-semibold text-white">{item}</p>
              </div>
            ))}
          </div>
        </section>

        <Card className="p-8 lg:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-700">
            Acesso seguro
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950">Entrar</h2>
          <p className="mt-3 text-sm leading-7 text-slate-500">
            Entre com usuario e senha. O front prioriza o token simples da API e faz fallback para
            sessao quando necessario.
          </p>

          <form
            className="mt-8 space-y-5"
            onSubmit={handleSubmit(async (values) => {
              try {
                setError(null)
                await login(values)
                navigate(from ?? '/dashboard', { replace: true })
              } catch (submitError) {
                setError(
                  submitError instanceof Error
                    ? submitError.message
                    : 'Nao foi possivel autenticar. Verifique suas credenciais.',
                )
              }
            })}
          >
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">Usuario</span>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-4 top-3.5 size-4 text-slate-400" />
                <Input
                  type="text"
                  className="pl-11"
                  error={errors.username?.message}
                  {...register('username')}
                />
              </div>
              {errors.username?.message ? (
                <span className="mt-2 block text-xs font-medium text-rose-500">
                  {errors.username.message}
                </span>
              ) : null}
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">Senha</span>
              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute left-4 top-3.5 size-4 text-slate-400" />
                <Input
                  type="password"
                  className="pl-11"
                  error={errors.password?.message}
                  {...register('password')}
                />
              </div>
              {errors.password?.message ? (
                <span className="mt-2 block text-xs font-medium text-rose-500">
                  {errors.password.message}
                </span>
              ) : null}
            </label>

            {error ? (
              <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {error}
              </div>
            ) : null}

            <Button type="submit" className="w-full justify-center py-3" loading={isSubmitting}>
              Entrar
            </Button>
          </form>
        </Card>
      </div>
    </div>
  )
}
