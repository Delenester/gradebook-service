import type { User, Lesson, Subject } from "@prisma/client"

export interface GradeResponse {
  id: number
  value: number
  comment: string | null
  studentId: number
  lessonId: number
  subjectId: number
  classId: number
  createdAt: Date
  updatedAt: Date
  student: Pick<User, "id" | "firstName" | "lastName" | "email">
  lesson: Pick<Lesson, "id" | "title" | "date">
  subject: Pick<Subject, "id" | "name" | "code">
}

export interface CreateGradeInput {
  value: number
  comment?: string
  studentId: number
  lessonId: number
  subjectId: number
  classId: number
}

export interface UpdateGradeInput {
  value?: number
  comment?: string
}

export interface GradeQueryParams {
  studentId?: number
  classId?: number
  subjectId?: number
  lessonId?: number
  minValue?: number
  maxValue?: number
  startDate?: string
  endDate?: string
  sortBy?: "value" | "createdAt"
  order?: "asc" | "desc"
  page?: number
  limit?: number
}

export interface PaginatedResponse<T> {
  data: T[]
  meta: {
    total: number
    page: number
    limit: number
    totalPages: number
  }
}
