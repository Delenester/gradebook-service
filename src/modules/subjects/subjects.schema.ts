import { z } from "zod"

export const createSubjectSchema = z.object({
  name: z.string().min(1).max(100),
  classId: z.int().positive(),
})

export const updateSubjectSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  classId: z.int().positive().optional(),
})

export const subjectQuerySchema = z.object({
  classId: z.coerce.number().int().optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
})
