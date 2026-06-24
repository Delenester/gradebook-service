import type { Response } from "express"
import type { AuthRequest } from "@/types/auth.types"
import { lessonsService } from "./lessons.service"
import type { LessonQueryParams } from "./lessons.types"

export const lessonsController = {
  async getAll(req: AuthRequest, res: Response): Promise<void> {
    const user = req.user!
    const filters = req.query as unknown as LessonQueryParams
    const result = await lessonsService.findAll(filters, user)
    res.json(result)
  },

  async getById(req: AuthRequest, res: Response): Promise<void> {
    const id = Number(req.params.id)
    const result = await lessonsService.findById(id)
    res.json(result)
  },

  async create(req: AuthRequest, res: Response): Promise<void> {
    const user = req.user!
    const result = await lessonsService.create(req.body, user)
    res.status(201).json(result)
  },

  async update(req: AuthRequest, res: Response): Promise<void> {
    const id = Number(req.params.id)
    const result = await lessonsService.update(id, req.body)
    res.json(result)
  },

  async remove(req: AuthRequest, res: Response): Promise<void> {
    const id = Number(req.params.id)
    const result = await lessonsService.delete(id)
    res.json(result)
  },
}
