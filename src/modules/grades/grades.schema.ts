import { z } from "zod"

export const createGradeSchema = z.object({
  value: z.number().int().min(1).max(5),
  comment: z.string().max(500).optional(),
  studentId: z.number().int().positive(),
  lessonId: z.number().int().positive(),
  subjectId: z.number().int().positive(),
  classId: z.number().int().positive(),
})

export const updateGradeSchema = z.object({
  value: z.number().int().min(1).max(5).optional(),
  comment: z.string().max(500).optional(),
})

export const gradeQuerySchema = z.object({
  studentId: z.coerce.number().int().positive().optional(),
  classId: z.coerce.number().int().positive().optional(),
  subjectId: z.coerce.number().int().positive().optional(),
  lessonId: z.coerce.number().int().positive().optional(),
  minValue: z.coerce.number().int().min(1).max(5).optional(),
  maxValue: z.coerce.number().int().min(1).max(5).optional(),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
  sortBy: z.enum(["value", "createdAt"]).optional().default("createdAt"),
  order: z.enum(["asc", "desc"]).optional().default("desc"),
  page: z.coerce.number().int().positive().optional().default(1),
  limit: z.coerce.number().int().positive().max(100).optional().default(20),
})
