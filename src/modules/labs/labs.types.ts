import type {
  Lab,
  LabSubmission,
  LabMaterial,
  LabTeam,
  User,
  Subject,
  Class,
} from "@prisma/client"

export interface CreateLabInput {
  title: string
  description?: string
  subjectId: number
  classId: number
  dueDate: string
  isTeamWork?: boolean
  maxScore?: number
}

export interface UpdateLabInput {
  title?: string
  description?: string
  subjectId?: number
  classId?: number
  dueDate?: string
  isTeamWork?: boolean
  maxScore?: number
}

export interface LabResponse extends Lab {
  subject?: Subject
  class?: Class
  teacher?: User
  submissions?: LabSubmission[]
  materials?: LabMaterial[]
  teams?: (LabTeam & { members: User[] })[]
}

export interface CreateSubmissionInput {
  content?: string
}

export interface GradeSubmissionInput {
  grade: number
  feedback?: string
}

export interface CreateMaterialInput {
  title: string
  url: string
  type: "FILE" | "LINK" | "TEXT"
}

export interface CreateTeamInput {
  name: string
  memberIds?: number[]
}

export interface UpdateTeamInput {
  name?: string
  memberIds?: number[]
}

export interface ListLabsQuery {
  subjectId?: number
  classId?: number
  teacherId?: number
  page?: number
  limit?: number
}
