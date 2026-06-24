import { z } from "zod"

export const createLabSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().max(2000).optional(),
  subjectId: z.number().int().positive(),
  classId: z.number().int().positive(),
  dueDate: z.string().refine(
    (val) => {
      const date = new Date(val)
      return !isNaN(date.getTime()) && date > new Date()
    },
    { message: "Due date must be a future date" },
  ),
  isTeamWork: z.boolean().optional(),
  maxScore: z.number().int().positive().optional(),
})

export const updateLabSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  description: z.string().max(2000).optional(),
  subjectId: z.number().int().positive().optional(),
  classId: z.number().int().positive().optional(),
  dueDate: z
    .string()
    .refine(
      (val) => {
        const date = new Date(val)
        return !isNaN(date.getTime()) && date > new Date()
      },
      { message: "Due date must be a future date" },
    )
    .optional(),
  isTeamWork: z.boolean().optional(),
  maxScore: z.number().int().positive().optional(),
})

export const createSubmissionSchema = z.object({
  content: z.string().max(1000).optional(),
})

export const gradeSubmissionSchema = z.object({
  grade: z.number().int().min(0),
  feedback: z.string().max(2000).optional(),
})
