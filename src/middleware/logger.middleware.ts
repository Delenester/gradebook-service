import { Request, Response, NextFunction } from "express"
import { logger } from "@/utils/logger"

export const loggerMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  const startTime = Date.now()

  logger.debug({ method: req.method, path: req.originalUrl, ip: req.ip }, "Incoming request")

  res.on("finish", () => {
    const duration = Date.now() - startTime
    const logData = {
      method: req.method,
      path: req.originalUrl,
      statusCode: res.statusCode,
      duration: `${duration}ms`,
      userId: (req as any).user?.userId,
    }

    if (res.statusCode >= 400) {
      logger.warn(logData, "Request completed with error")
    } else {
      logger.info(logData, "Request completed")
    }
  })

  next()
}
