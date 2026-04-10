import { useEffect } from 'react'
import { useTaskStore } from '../store/taskStore'
import { TaskForm } from '../components/TaskForm'
import { TaskCard } from '../components/TaskCard'
import { AISuggestion } from '../components/AISuggestion'
import { StatsBar } from '../components/StatsBar'

interface Props {
  user: { name: string; email: string }
  onLogout: () => void
}

export function DashboardPage({ user, onLogout }: Props) {
  const { tasks, isAnalyzing, aiSuggestion, fetchTasks, analyzeWithAI } = useTaskStore()

  useEffect(() => { fetchTasks() }, [])

  const pending = tasks.filter(t => t.status === 'PENDING' || t.status === 'IN_PROGRESS')
  const done    = tasks.filter(t => t.status === 'DONE')

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-brand-500 text-white flex items-center justify-center text-sm">✦</span>
            <span className="font-semibold text-gray-900">TaskFlow AI</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500 hidden sm:block">{user.name}</span>
            <button onClick={onLogout} className="btn btn-ghost text-xs">Sair</button>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6 space-y-6">
        <StatsBar tasks={tasks} />

        <TaskForm />

        {aiSuggestion && <AISuggestion text={aiSuggestion} />}

        {/* Actions */}
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-medium text-gray-700">
            Pendentes <span className="text-gray-400 font-normal ml-1">({pending.length})</span>
          </h2>
          <button onClick={analyzeWithAI} disabled={isAnalyzing || pending.length === 0}
            className="btn btn-secondary text-xs gap-1.5 disabled:opacity-40">
            <span className="text-brand-500">✦</span>
            {isAnalyzing ? 'Analisando...' : 'Priorizar com IA'}
          </button>
        </div>

        {pending.length === 0 && (
          <div className="card p-10 text-center text-gray-400 text-sm">
            Nenhuma tarefa pendente. Adicione uma acima!
          </div>
        )}

        <div className="space-y-2">
          {pending.map(t => <TaskCard key={t.id} task={t} />)}
        </div>

        {done.length > 0 && (
          <>
            <h2 className="text-sm font-medium text-gray-400 mt-4">
              Concluídas <span className="font-normal ml-1">({done.length})</span>
            </h2>
            <div className="space-y-2 opacity-60">
              {done.slice(0, 5).map(t => <TaskCard key={t.id} task={t} />)}
            </div>
          </>
        )}
      </main>
    </div>
  )
}
