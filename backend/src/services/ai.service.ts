import Anthropic from '@anthropic-ai/sdk'
import { prisma } from '../config/prisma'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export interface TaskForAI {
  id: string
  title: string
  effort: string
  deadline: Date | null
  description?: string | null
}

export async function prioritizeTasks(userId: string, tasks: TaskForAI[]) {
  const pattern = await prisma.userPattern.findUnique({ where: { userId } })

  const taskList = tasks.map((t, i) => {
    const daysLeft = t.deadline
      ? Math.round((new Date(t.deadline).getTime() - Date.now()) / 86400000)
      : null
    return `${i + 1}. ID:${t.id} | "${t.title}" | esforco:${t.effort} | prazo:${
      daysLeft !== null ? daysLeft + ' dias' : 'sem prazo'
    }${t.description ? ' | ' + t.description : ''}`
  }).join('\n')

  const patternContext = pattern
    ? `\nPadrao do usuario: completa tarefas em media em ${pattern.avgCompletionHours.toFixed(1)}h, prefere foco no periodo ${pattern.preferredFocusTime}.`
    : ''

  const message = await client.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 1000,
    messages: [{
      role: 'user',
      content: `Voce e um assistente de produtividade. Analise as tarefas e retorne JSON com:
1. "scores": array de { id, score (0-99), reason } onde score e baseado em urgencia + esforco + impacto
2. "suggestion": string de 2-3 frases com recomendacao para organizar o dia

Tarefas:
${taskList}
${patternContext}

Responda APENAS com JSON valido, sem markdown ou texto extra.`
    }]
  })

  const raw = message.content[0].type === 'text' ? message.content[0].text : '{}'
  return JSON.parse(raw)
}

export async function updateUserPattern(userId: string, completionHours: number) {
  const existing = await prisma.userPattern.findUnique({ where: { userId } })
  if (existing) {
    const newAvg = (existing.avgCompletionHours * existing.tasksCompleted + completionHours)
      / (existing.tasksCompleted + 1)
    await prisma.userPattern.update({
      where: { userId },
      data: { avgCompletionHours: newAvg, tasksCompleted: { increment: 1 }, updatedAt: new Date() }
    })
  } else {
    await prisma.userPattern.create({
      data: { userId, avgCompletionHours: completionHours, tasksCompleted: 1 }
    })
  }
}
