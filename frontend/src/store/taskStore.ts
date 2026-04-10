import { create } from 'zustand'
import { taskService, aiService } from '../services/api'

export interface Task {
  id: string
  title: string
  description?: string
  effort: 'LOW' | 'MEDIUM' | 'HIGH'
  status: 'PENDING' | 'IN_PROGRESS' | 'DONE' | 'CANCELLED'
  deadline?: string
  aiScore?: number
  aiReason?: string
  createdAt: string
  updatedAt: string
}

interface TaskStore {
  tasks: Task[]
  aiSuggestion: string
  isAnalyzing: boolean
  isLoading: boolean
  fetchTasks: () => Promise<void>
  addTask: (data: Partial<Task>) => Promise<void>
  updateTask: (id: string, data: Partial<Task>) => Promise<void>
  completeTask: (id: string) => Promise<void>
  deleteTask: (id: string) => Promise<void>
  analyzeWithAI: () => Promise<void>
}

export const useTaskStore = create<TaskStore>((set, get) => ({
  tasks: [],
  aiSuggestion: '',
  isAnalyzing: false,
  isLoading: false,

  fetchTasks: async () => {
    set({ isLoading: true })
    const { data } = await taskService.getAll()
    set({ tasks: data, isLoading: false })
  },

  addTask: async (taskData) => {
    const { data } = await taskService.create(taskData as any)
    set(s => ({ tasks: [data, ...s.tasks] }))
  },

  updateTask: async (id, taskData) => {
    const { data } = await taskService.update(id, taskData as any)
    set(s => ({ tasks: s.tasks.map(t => t.id === id ? data : t) }))
  },

  completeTask: async (id) => {
    const { data } = await aiService.complete(id)
    set(s => ({ tasks: s.tasks.map(t => t.id === id ? data : t) }))
  },

  deleteTask: async (id) => {
    await taskService.delete(id)
    set(s => ({ tasks: s.tasks.filter(t => t.id !== id) }))
  },

  analyzeWithAI: async () => {
    set({ isAnalyzing: true })
    try {
      const { data } = await aiService.analyze()
      set(s => ({
        isAnalyzing: false,
        aiSuggestion: data.suggestion,
        tasks: s.tasks
          .map(t => {
            const score = data.scores?.find((sc: any) => sc.id === t.id)
            return score ? { ...t, aiScore: score.score, aiReason: score.reason } : t
          })
          .sort((a, b) => (b.aiScore ?? 0) - (a.aiScore ?? 0))
      }))
    } catch {
      set({ isAnalyzing: false })
    }
  },
}))
