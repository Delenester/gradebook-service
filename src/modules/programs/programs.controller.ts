import type { Response, NextFunction } from "express"
import type { AuthRequest } from "@/types/auth.types"
import { programService } from "@/modules/programs/programs.service"
import {
  createProgramSchema,
  updateProgramSchema,
} from "@/modules/programs/programs.schema"

export const programController = {
  async create(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const parsed = createProgramSchema.parse(req.body)
      const program = await programService.create(parsed)
      res.status(201).json(program)
    } catch (error) {
      next(error)
    }
  },

  async findById(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Number(req.params.id)
      const program = await programService.findById(id)

      if (!program) {
        res.status(404).json({ error: "Program not found" })
        return
      }

      res.json(program)
    } catch (error) {
      next(error)
    }
  },

  async list(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const query = {
        subjectId: req.query.subjectId ? Number(req.query.subjectId) : undefined,
        order: req.query.order ? Number(req.query.order) : undefined,
        page: req.query.page ? Number(req.query.page) : 1,
        limit: req.query.limit ? Number(req.query.limit) : 10,
      }

      const result = await programService.list(query)
      res.json(result)
    } catch (error) {
      next(error)
    }
  },

  async update(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Number(req.params.id)
      const parsed = updateProgramSchema.parse(req.body)
      const program = await programService.update(id, parsed)
      res.json(program)
    } catch (error) {
      next(error)
    }
  },

  async delete(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Number(req.params.id)
      await programService.delete(id)
      res.status(204).send()
    } catch (error) {
      next(error)
    }
  },
}
