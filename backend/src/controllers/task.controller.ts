import { Request, Response } from 'express'
import { prisma } from '../config/prisma'

export const getTasks = async (req: Request, res: Response) => {
  const tasks = await prisma.task.findMany({
    where: { userId: req.userId },
    orderBy: [{ aiScore: 'desc' }, { deadline: 'asc' }, { createdAt: 'desc' }]
  })
  res.json(tasks)
}

export const createTask = async (req: Request, res: Response) => {
  const { title, description, effort, deadline } = req.body
  const task = await prisma.task.create({
    data: {
      title,
      description,
      effort: effort || 'MEDIUM',
      deadline: deadline ? new Date(deadline) : null,
      userId: req.userId!
    }
  })
  res.status(201).json(task)
}

export const updateTask = async (req: Request, res: Response) => {
  const { id } = req.params
  const task = await prisma.task.update({
    where: { id, userId: req.userId },
    data: { ...req.body, updatedAt: new Date() }
  })
  res.json(task)
}

export const deleteTask = async (req: Request, res: Response) => {
  await prisma.task.delete({ where: { id: req.params.id, userId: req.userId } })
  res.json({ success: true })
}
