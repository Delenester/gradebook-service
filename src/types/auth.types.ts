import { Request } from "express"

export interface AuthUser {
  userId: number
  email: string
  firstName: string
  lastName: string
  role: "STUDENT" | "TEACHER" | "ADMIN"
}

export interface AuthRequest extends Request {
  user?: AuthUser
}
