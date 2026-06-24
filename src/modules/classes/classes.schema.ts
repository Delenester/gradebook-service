import { z } from "zod"

export const createClassSchema = z.object({
  name: z.string().min(1).max(10),
  teacherId: z.number().int().positive(),
})

export const updateClassSchema = z.object({
  name: z.string().min(1).max(10).optional(),
  teacherId: z.number().int().positive().optional(),
})

export const classQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1).optional(),
  limit: z.coerce.number().int().positive().default(20).optional(),
})
