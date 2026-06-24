import jwt from "jsonwebtoken"
import { env } from "../config/env"

export interface JwtPayload {
  userId: number
  email: string
  firstName: string
  lastName: string
  role: "STUDENT" | "TEACHER" | "ADMIN"
}

export function verifyToken(token: string): JwtPayload {
  return jwt.verify(token, env.JWT_SECRET) as JwtPayload
}
