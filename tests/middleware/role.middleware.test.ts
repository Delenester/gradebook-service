import { describe, it, expect, vi } from "vitest"
import express, { Response, NextFunction } from "express"
import request from "supertest"
import { roleMiddleware } from "@/middleware/role.middleware"
import type { AuthRequest } from "@/types/auth.types"

vi.mock("@/utils/logger", () => ({
  logger: {
    info: vi.fn(),
    warn: vi.fn(),
    error: vi.fn(),
    debug: vi.fn(),
  },
}))

describe("roleMiddleware", () => {
  function setUserRole(role: "STUDENT" | "TEACHER" | "ADMIN") {
    return (req: AuthRequest, _res: Response, next: NextFunction) => {
      req.user = {
        userId: 1,
        email: "test@test.com",
        firstName: "Test",
        lastName: "User",
        role,
      }
      next()
    }
  }

  function errorHandler(err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) {
    const status = err.statusCode ?? 500
    res.status(status).json({ message: err.message ?? "Internal server error" })
  }

  it("should allow ADMIN role to pass ADMIN check", async () => {
    const app = express()
    app.get("/admin", setUserRole("ADMIN"), roleMiddleware(["ADMIN"]), (_req, res) => {
      res.status(200).json({ success: true })
    })
    app.use(errorHandler)

    const res = await request(app).get("/admin")

    expect(res.status).toBe(200)
    expect(res.body.success).toBe(true)
  })

  it("should reject STUDENT role for ADMIN route", async () => {
    const app = express()
    app.get("/admin", setUserRole("STUDENT"), roleMiddleware(["ADMIN"]), (_req, res) => {
      res.status(200).json({ success: true })
    })
    app.use(errorHandler)

    const res = await request(app).get("/admin")

    expect(res.status).toBe(403)
    expect(res.body.message).toBe("Forbidden")
  })

  it("should allow TEACHER role to pass TEACHER|ADMIN check", async () => {
    const app = express()
    app.get("/teacher", setUserRole("TEACHER"), roleMiddleware(["TEACHER", "ADMIN"]), (_req, res) => {
      res.status(200).json({ success: true })
    })
    app.use(errorHandler)

    const res = await request(app).get("/teacher")

    expect(res.status).toBe(200)
    expect(res.body.success).toBe(true)
  })
})
