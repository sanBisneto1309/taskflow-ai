import { useState } from 'react'
import { Task, useTaskStore } from '../store/taskStore'

const EFFORT_LABEL: Record<string, string> = { LOW: 'baixo', MEDIUM: 'médio', HIGH: 'alto' }
const EFFORT_COLOR: Record<string, string> = {
  LOW:    'bg-green-50 text-green-700',
  MEDIUM: 'bg-yellow-50 text-yellow-700',
  HIGH:   'bg-red-50 text-red-700',
}

function scoreColor(score?: number) {
  if (!score) return 'text-gray-300'
  if (score >= 80) return 'text-red-500'
  if (score >= 60) return 'text-amber-500'
  return 'text-green-600'
}

function deadlineText(deadline?: string) {
  if (!deadline) return null
  const diff = Math.round((new Date(deadline).getTime() - Date.now()) / 86400000)
  if (diff < 0) return { text: 'vencida', color: 'text-red-600 font-medium' }
  if (diff === 0) return { text: 'hoje', color: 'text-red-500 font-medium' }
  if (diff === 1) return { text: 'amanhã', color: 'text-amber-600' }
  return { text: `${diff} dias`, color: 'text-gray-400' }
}

interface Props { task: Task }

export function TaskCard({ task }: Props) {
  const { completeTask, deleteTask } = useTaskStore()
  const [busy, setBusy] = useState(false)
  const isDone = task.status === 'DONE'
  const dl = deadlineText(task.deadline)

  const handleComplete = async () => {
    if (isDone || busy) return
    setBusy(true)
    await completeTask(task.id)
    setBusy(false)
  }

  const handleDelete = async () => {
    setBusy(true)
    await deleteTask(task.id)
  }

  return (
    <div className={`card px-4 py-3 flex items-start gap-3 group transition-opacity ${isDone ? 'opacity-50' : ''}`}>
      {/* Checkbox */}
      <button onClick={handleComplete} disabled={isDone || busy}
        className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors
          ${isDone
            ? 'bg-green-500 border-green-500 text-white'
            : 'border-gray-300 hover:border-brand-500'}`}>
        {isDone && <span className="text-xs">✓</span>}
      </button>

      {/* Body */}
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium leading-snug ${isDone ? 'line-through text-gray-400' : 'text-gray-800'}`}>
          {task.title}
        </p>
        {task.description && (
          <p className="text-xs text-gray-400 mt-0.5 truncate">{task.description}</p>
        )}
        <div className="flex items-center gap-2 mt-1.5 flex-wrap">
          <span className={`badge ${EFFORT_COLOR[task.effort]}`}>
            {EFFORT_LABEL[task.effort]}
          </span>
          {dl && <span className={`text-xs ${dl.color}`}>prazo: {dl.text}</span>}
          {task.aiReason && (
            <span className="text-xs text-brand-500 truncate max-w-[180px]" title={task.aiReason}>
              ✦ {task.aiReason}
            </span>
          )}
        </div>
      </div>

      {/* Score + delete */}
      <div className="flex flex-col items-end gap-1 flex-shrink-0">
        {task.aiScore != null && (
          <span className={`text-lg font-semibold tabular-nums ${scoreColor(task.aiScore)}`}>
            {task.aiScore}
          </span>
        )}
        <button onClick={handleDelete} disabled={busy}
          className="btn btn-danger opacity-0 group-hover:opacity-100 text-xs px-2 py-1">
          ✕
        </button>
      </div>
    </div>
  )
}
