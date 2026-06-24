import { Router } from "express"
import { authMiddleware } from "@/middleware/auth.middleware"
import { roleMiddleware } from "@/middleware/role.middleware"
import { validateMiddleware } from "@/middleware/validate.middleware"
import { createGradeSchema, updateGradeSchema } from "./grades.schema"
import * as gradesController from "./grades.controller"

const router = Router()

/**
 * @swagger
 * /api/grades:
 *   get:
 *     summary: Get all grades
 *     tags: [Grades]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: studentId
 *         schema:
 *           type: integer
 *       - in: query
 *         name: classId
 *         schema:
 *           type: integer
 *       - in: query
 *         name: subjectId
 *         schema:
 *           type: integer
 *       - in: query
 *         name: lessonId
 *         schema:
 *           type: integer
 *       - in: query
 *         name: minValue
 *         schema:
 *           type: integer
 *       - in: query
 *         name: maxValue
 *         schema:
 *           type: integer
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date-time
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date-time
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *           enum: [value, createdAt]
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: List of grades
 */
router.get("/", authMiddleware, gradesController.getAll)

/**
 * @swagger
 * /api/grades/{id}:
 *   get:
 *     summary: Get a grade by ID
 *     tags: [Grades]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Grade details
 *       404:
 *         description: Grade not found
 */
router.get("/:id", authMiddleware, gradesController.getById)

/**
 * @swagger
 * /api/grades:
 *   post:
 *     summary: Create a new grade
 *     tags: [Grades]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - value
 *               - studentId
 *               - lessonId
 *               - subjectId
 *               - classId
 *             properties:
 *               value:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 5
 *               comment:
 *                 type: string
 *               studentId:
 *                 type: integer
 *               lessonId:
 *                 type: integer
 *               subjectId:
 *                 type: integer
 *               classId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Grade created
 *       409:
 *         description: Validation conflict
 */
router.post(
  "/",
  authMiddleware,
  roleMiddleware(["TEACHER"]),
  validateMiddleware(createGradeSchema),
  gradesController.create,
)

/**
 * @swagger
 * /api/grades/{id}:
 *   put:
 *     summary: Update a grade
 *     tags: [Grades]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               value:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 5
 *               comment:
 *                 type: string
 *     responses:
 *       200:
 *         description: Grade updated
 *       404:
 *         description: Grade not found
 */
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware(["TEACHER"]),
  validateMiddleware(updateGradeSchema),
  gradesController.update,
)

/**
 * @swagger
 * /api/grades/{id}:
 *   delete:
 *     summary: Delete a grade
 *     tags: [Grades]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Grade deleted
 *       404:
 *         description: Grade not found
 */
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware(["TEACHER", "ADMIN"]),
  gradesController.remove,
)

export default router
