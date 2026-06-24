import { z } from "zod"

export const createLessonSchema = z.object({
  subjectId: z.number().int().positive(),
  classId: z.number().int().positive(),
  date: z.iso.date(),
  topic: z.string().min(1).max(200),
})

export const updateLessonSchema = z.object({
  date: z.iso.date().optional(),
  topic: z.string().min(1).max(200).optional(),
})

export const lessonQuerySchema = z.object({
  classId: z.coerce.number().int().positive().optional(),
  subjectId: z.coerce.number().int().positive().optional(),
  date: z.string().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  sortBy: z.enum(["date", "createdAt"]).optional(),
  order: z.enum(["asc", "desc"]).optional().default("desc"),
  page: z.coerce.number().int().positive().optional().default(1),
  limit: z.coerce.number().int().positive().optional().default(10),
})
