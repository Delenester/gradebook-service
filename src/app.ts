import express from "express"
import cors from "cors"
import helmet from "helmet"
import cookieParser from "cookie-parser"
import rateLimit from "express-rate-limit"
import path from "path"
import { loggerMiddleware } from "@/middleware/logger.middleware"
import { errorMiddleware } from "@/middleware/error.middleware"
import appRouter from "@/routes"
import { setupSwagger } from "@/config/swagger"

const app = express()

setupSwagger(app)

app.use(cors())
app.use(helmet())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())
app.use(loggerMiddleware)

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
})

app.use(limiter)

app.use("/uploads", express.static(path.join(__dirname, "../uploads")))

app.use(appRouter)

app.use(errorMiddleware)

export default app
