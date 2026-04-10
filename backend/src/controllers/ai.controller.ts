import { Request, Response } from 'express'
import { prisma } from '../config/prisma'
import { prioritizeTasks, updateUserPattern } from '../services/ai.service'

export const analyze = async (req: Request, res: Response) => {
  const tasks = await prisma.task.findMany({
    where: { userId: req.userId, status: 'PENDING' }
  })
  if (!tasks.length) return res.json({ scores: [], suggestion: 'Nenhuma tarefa pendente.' })

  const result = await prioritizeTasks(req.userId!, tasks)

  await Promise.all(
    result.scores.map((s: { id: string; score: number; reason: string }) =>
      prisma.task.update({
        where: { id: s.id },
        data: { aiScore: s.score, aiReason: s.reason }
      })
    )
  )

  res.json(result)
}

export const completeTask = async (req: Request, res: Response) => {
  const { id } = req.params
  const task = await prisma.task.findUnique({ where: { id, userId: req.userId } })
  if (!task) return res.status(404).json({ error: 'Tarefa não encontrada' })

  const hours = (Date.now() - task.createdAt.getTime()) / 3600000
  await updateUserPattern(req.userId!, hours)

  const updated = await prisma.task.update({
    where: { id },
    data: { status: 'DONE', completedAt: new Date() }
  })
  res.json(updated)
}
