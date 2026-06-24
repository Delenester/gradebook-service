import { z } from "zod"

export const createProgramSchema = z.object({
  subjectId: z.number().int().positive(),
  title: z.string().min(1).max(200),
  description: z.string().max(2000).optional(),
  order: z.number().int(),
})

export const updateProgramSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  description: z.string().max(2000).optional(),
  order: z.number().int().optional(),
})
