process.env.NODE_ENV = "test"
process.env.JWT_SECRET = "test-jwt-secret-that-is-at-least-32-characters-long"
process.env.DATABASE_URL = "postgresql://test:test@localhost:5432/test"
process.env.CORS_ORIGIN = "*"
process.env.LOG_LEVEL = "silent"

import jwt from "jsonwebtoken"

export function signTestToken(payload: {
  userId: number
  email?: string
  firstName?: string
  lastName?: string
  role?: "STUDENT" | "TEACHER" | "ADMIN"
}): string {
  return jwt.sign(
    {
      userId: payload.userId,
      email: payload.email ?? "test@test.com",
      firstName: payload.firstName ?? "Test",
      lastName: payload.lastName ?? "User",
      role: payload.role ?? "STUDENT",
    },
    process.env.JWT_SECRET,
    { expiresIn: "1h" },
  )
}
