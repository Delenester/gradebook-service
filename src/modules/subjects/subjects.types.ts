export interface CreateSubjectInput {
  name: string
  classId: number
}

export interface UpdateSubjectInput {
  name?: string
  classId?: number
}

export interface SubjectResponse {
  id: number
  name: string
  classId: number
  createdAt: Date
  updatedAt: Date
  class?: {
    id: number
    name: string
    teacher?: {
      id: number
      firstName: string
      lastName: string
    }
  }
  lessons?: Array<{
    id: number
    title: string
  }>
  lessonsCount?: number
  teachersCount?: number
}
