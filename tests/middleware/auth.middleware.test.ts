import { describe, it, expect, vi } from "vitest"
import express from "express"
import cookieParser from "cookie-parser"
import request from "supertest"
import { authMiddleware } from "@/middleware/auth.middleware"
import { signTestToken } from "../setup"

vi.mock("@/utils/logger", () => ({
  logger: {
    info: vi.fn(),
    warn: vi.fn(),
    error: vi.fn(),
    debug: vi.fn(),
  },
}))

describe("authMiddleware", () => {
  function errorHandler(err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) {
    const status = err.statusCode ?? 500
    res.status(status).json({ message: err.message ?? "Internal server error" })
  }

  it("should return 401 if no token is provided", async () => {
    const app = express()
    app.use(cookieParser())
    app.get("/test", authMiddleware, (_req, res) => {
      res.status(200).json({ success: true })
    })
    app.use(errorHandler)

    const res = await request(app).get("/test")

    expect(res.status).toBe(401)
    expect(res.body.message).toBe("Invalid token")
  })

  it("should return 401 if token is invalid", async () => {
    const app = express()
    app.use(cookieParser())
    app.get("/test", authMiddleware, (_req, res) => {
      res.status(200).json({ success: true })
    })
    app.use(errorHandler)

    const res = await request(app).get("/test").set("Cookie", "token=invalid-token")

    expect(res.status).toBe(401)
    expect(res.body.message).toBe("Invalid token")
  })

  it("should call next handler if token is valid", async () => {
    const token = signTestToken({ userId: 1 })

    const app = express()
    app.use(cookieParser())
    app.get("/test", authMiddleware, (_req, res) => {
      res.status(200).json({ success: true })
    })
    app.use(errorHandler)

    const res = await request(app).get("/test").set("Cookie", `token=${token}`)

    expect(res.status).toBe(200)
    expect(res.body.success).toBe(true)
  })
})
