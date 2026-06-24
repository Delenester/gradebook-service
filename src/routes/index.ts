import { Router } from "express"
import classesRoutes from "@/modules/classes/classes.routes"
import subjectsRoutes from "@/modules/subjects/subjects.routes"
import lessonsRoutes from "@/modules/lessons/lessons.routes"
import gradesRoutes from "@/modules/grades/grades.routes"
import labsRoutes from "@/modules/labs/labs.routes"
import programsRoutes from "@/modules/programs/programs.routes"

const router = Router()

router.use("/api/classes", classesRoutes)
router.use("/api/subjects", subjectsRoutes)
router.use("/api/lessons", lessonsRoutes)
router.use("/api/grades", gradesRoutes)
router.use("/api/labs", labsRoutes)
router.use("/api/programs", programsRoutes)

export default router
