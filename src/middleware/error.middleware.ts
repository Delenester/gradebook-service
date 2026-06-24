import { Request, Response, NextFunction } from "express"
import { AppError } from "@/utils/app-error.util"
import { logger } from "@/utils/logger"

export const errorMiddleware = (err: Error, req: Request, res: Response, next: NextFunction): void => {
  logger.error({ err, path: req.originalUrl, method: req.method }, "Unhandled error")

  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      error: true,
      message: err.message,
      details: err.details || undefined,
    })
    return
  }

  res.status(500).json({
    error: true,
    message: "Internal server error",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  })
}
