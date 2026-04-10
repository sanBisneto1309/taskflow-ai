import { Task } from '../store/taskStore'

interface Props { tasks: Task[] }

export function StatsBar({ tasks }: Props) {
  const total   = tasks.length
  const pending = tasks.filter(t => t.status === 'PENDING').length
  const done    = tasks.filter(t => t.status === 'DONE').length
  const rate    = total ? Math.round((done / total) * 100) : 0

  const stats = [
    { label: 'Total',      value: total,          color: 'text-gray-900' },
    { label: 'Pendentes',  value: pending,         color: 'text-amber-600' },
    { label: 'Concluídas', value: done,            color: 'text-green-600' },
    { label: 'Taxa',       value: `${rate}%`,      color: 'text-brand-600' },
  ]

  return (
    <div className="grid grid-cols-4 gap-3">
      {stats.map(s => (
        <div key={s.label} className="card px-4 py-3">
          <p className={`text-xl font-semibold ${s.color}`}>{s.value}</p>
          <p className="text-xs text-gray-400 mt-0.5">{s.label}</p>
        </div>
      ))}
    </div>
  )
}
