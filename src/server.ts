import app from "@/app"
import { env } from "@/config/env"
import { logger } from "@/utils/logger"
import { prisma } from "@/config/database"

const server = app.listen(env.PORT, () => {
  logger.info(`Server running on port ${env.PORT}`)
})

const gracefulShutdown = (signal: string) => {
  logger.info(`${signal} received. Shutting down gracefully...`)
  server.close(async () => {
    await prisma.$disconnect()
    process.exit(0)
  })
}

process.on("SIGTERM", () => gracefulShutdown("SIGTERM"))
process.on("SIGINT", () => gracefulShutdown("SIGINT"))
