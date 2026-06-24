import { Request, Response, NextFunction } from "express"
import { ZodError, ZodSchema } from "zod"
import { AppError } from "@/utils/app-error.util"
import { logger } from "@/utils/logger"

export const validateMiddleware = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      const parsed = schema.parse(req.body)
      req.body = parsed
      next()
    } catch (error) {
      if (error instanceof ZodError) {
        const formatted = error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        }))
        logger.warn({ errors: formatted, path: req.originalUrl }, "Validation failed")
        next(new AppError("Validation failed", 400, formatted))
        return
      }
      next(error)
    }
  }
}
