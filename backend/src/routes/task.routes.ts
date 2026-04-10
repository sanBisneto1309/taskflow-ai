import { Router } from 'express'
import { getTasks, createTask, updateTask, deleteTask } from '../controllers/task.controller'
import { authMiddleware } from '../middlewares/auth.middleware'

export const taskRoutes = Router()
taskRoutes.use(authMiddleware)
taskRoutes.get('/', getTasks)
taskRoutes.post('/', createTask)
taskRoutes.patch('/:id', updateTask)
taskRoutes.delete('/:id', deleteTask)
