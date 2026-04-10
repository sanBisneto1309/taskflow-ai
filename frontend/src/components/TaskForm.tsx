import { useState } from 'react'
import { useTaskStore } from '../store/taskStore'

export function TaskForm() {
  const { addTask } = useTaskStore()
  const [title, setTitle]       = useState('')
  const [effort, setEffort]     = useState('MEDIUM')
  const [deadline, setDeadline] = useState('')
  const [desc, setDesc]         = useState('')
  const [open, setOpen]         = useState(false)
  const [loading, setLoading]   = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    setLoading(true)
    await addTask({ title: title.trim(), effort, deadline: deadline || undefined, description: desc || undefined })
    setTitle(''); setDeadline(''); setDesc(''); setOpen(false)
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="card p-4 space-y-3">
      <div className="flex gap-2">
        <input className="input flex-1" placeholder="Nova tarefa..."
          value={title} onChange={e => setTitle(e.target.value)} />
        <button type="button" className="btn btn-ghost text-xs"
          onClick={() => setOpen(o => !o)}>
          {open ? '▲ menos' : '▼ mais'}
        </button>
        <button type="submit" disabled={!title.trim() || loading}
          className="btn btn-primary disabled:opacity-40">
          {loading ? '...' : '+ Adicionar'}
        </button>
      </div>

      {open && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          <div>
            <label className="label">Descrição</label>
            <input className="input" placeholder="Contexto opcional..."
              value={desc} onChange={e => setDesc(e.target.value)} />
          </div>
          <div>
            <label className="label">Esforço</label>
            <select className="input" value={effort} onChange={e => setEffort(e.target.value)}>
              <option value="LOW">Baixo</option>
              <option value="MEDIUM">Médio</option>
              <option value="HIGH">Alto</option>
            </select>
          </div>
          <div>
            <label className="label">Prazo</label>
            <input className="input" type="date" value={deadline}
              onChange={e => setDeadline(e.target.value)} />
          </div>
        </div>
      )}
    </form>
  )
}
