import { Response, NextFunction } from "express"
import { AppError } from "@/utils/app-error.util"
import { logger } from "@/utils/logger"
import type { AuthRequest } from "@/types/auth.types"

export const roleMiddleware = (allowedRoles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      logger.warn({ userId: req.user?.userId, role: req.user?.role, allowedRoles, path: req.originalUrl }, "Insufficient permissions")
      next(new AppError("Forbidden", 403))
      return
    }
    next()
  }
}
