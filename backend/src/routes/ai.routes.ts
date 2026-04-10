import { Router } from 'express'
import { analyze, completeTask } from '../controllers/ai.controller'
import { authMiddleware } from '../middlewares/auth.middleware'

export const aiRoutes = Router()
aiRoutes.use(authMiddleware)
aiRoutes.post('/analyze', analyze)
aiRoutes.post('/complete/:id', completeTask)
