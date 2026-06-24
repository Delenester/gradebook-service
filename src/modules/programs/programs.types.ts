import type { SubjectProgram, Subject } from "@prisma/client"

export interface CreateProgramInput {
  subjectId: number
  title: string
  description?: string
  order: number
}

export interface UpdateProgramInput {
  title?: string
  description?: string
  order?: number
}

export interface ProgramResponse extends SubjectProgram {
  subject?: Subject
}

export interface ListProgramsQuery {
  subjectId?: number
  order?: number
  page?: number
  limit?: number
}
