export interface CreateClassInput {
  name: string
  teacherId: number
}

export interface UpdateClassInput {
  name?: string
  teacherId?: number
}

export interface UserBrief {
  id: number
  firstName: string
  lastName: string
  email: string
}

export interface SubjectBrief {
  id: number
  name: string
}

export interface ClassResponse {
  id: number
  name: string
  teacherId: number
  createdAt: string
  updatedAt: string
  teacher: UserBrief
  students: UserBrief[]
  subjects: SubjectBrief[]
}

export interface ClassListResponse {
  id: number
  name: string
  teacherId: number
  createdAt: string
  updatedAt: string
  teacher: UserBrief
  studentsCount: number
}

export interface PaginatedResult<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}
