import { useAuth } from './hooks/useAuth'
import { LoginPage } from './pages/LoginPage'
import { DashboardPage } from './pages/DashboardPage'

export default function App() {
  const { user, login, register, logout } = useAuth()

  if (!user) return <LoginPage onLogin={login} onRegister={register} />
  return <DashboardPage user={user} onLogout={logout} />
}
