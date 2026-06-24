import { Response, NextFunction } from "express"
import { verifyToken } from "@/utils/jwt.util"
import { logger } from "@/utils/logger"
import { AppError } from "@/utils/app-error.util"
import type { AuthRequest } from "@/types/auth.types"

export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction): void => {
  try {
    const token = req.cookies?.token
    if (!token) {
      throw new AppError("Token required", 401)
    }
    const decoded = verifyToken(token)
    req.user = {
      userId: decoded.userId,
      email: decoded.email,
      firstName: decoded.firstName,
      lastName: decoded.lastName,
      role: decoded.role,
    }
    logger.info({ userId: decoded.userId, role: decoded.role, path: req.originalUrl }, "User authenticated")
    next()
  } catch {
    next(new AppError("Invalid token", 401))
  }
}
