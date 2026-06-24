export interface UserPayload {
  userId: number
  email: string
  role: "ADMIN" | "TEACHER" | "STUDENT"
  teacherId?: number
  studentId?: number
}

export interface CreateLessonInput {
  subjectId: number
  classId: number
  date: string
  title: string
}

export interface UpdateLessonInput {
  date?: string
  title?: string
}

export interface LessonQueryParams {
  classId?: number
  subjectId?: number
  date?: string
  startDate?: string
  endDate?: string
  sortBy?: "date" | "createdAt"
  order?: "asc" | "desc"
  page?: number
  limit?: number
}

export interface PaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}
