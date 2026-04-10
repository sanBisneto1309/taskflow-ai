import { useState } from 'react'

interface Props {
  onLogin: (email: string, password: string) => Promise<unknown>
  onRegister: (name: string, email: string, password: string) => Promise<unknown>
}

export function LoginPage({ onLogin, onRegister }: Props) {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      if (mode === 'login') await onLogin(email, password)
      else await onRegister(name, email, password)
    } catch (err: any) {
      setError(err?.response?.data?.error || 'Erro ao autenticar.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="card w-full max-w-sm p-8">
        <div className="mb-8 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-brand-500 text-white text-xl mb-4">✦</div>
          <h1 className="text-xl font-semibold text-gray-900">TaskFlow AI</h1>
          <p className="text-sm text-gray-500 mt-1">Produtividade com inteligência artificial</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="label">Nome</label>
              <input className="input" type="text" placeholder="Seu nome" value={name}
                onChange={e => setName(e.target.value)} required />
            </div>
          )}
          <div>
            <label className="label">E-mail</label>
            <input className="input" type="email" placeholder="voce@email.com" value={email}
              onChange={e => setEmail(e.target.value)} required />
          </div>
          <div>
            <label className="label">Senha</label>
            <input className="input" type="password" placeholder="••••••••" value={password}
              onChange={e => setPassword(e.target.value)} required />
          </div>

          {error && (
            <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">{error}</p>
          )}

          <button type="submit" disabled={loading}
            className="btn btn-primary w-full justify-center">
            {loading ? 'Aguarde...' : mode === 'login' ? 'Entrar' : 'Criar conta'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          {mode === 'login' ? 'Não tem conta?' : 'Já tem conta?'}{' '}
          <button className="text-brand-600 font-medium hover:underline"
            onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
            {mode === 'login' ? 'Criar conta' : 'Entrar'}
          </button>
        </p>
      </div>
    </div>
  )
}
