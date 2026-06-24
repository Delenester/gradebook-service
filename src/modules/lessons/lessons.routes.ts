import { Router } from "express"
import { authMiddleware } from "@/middleware/auth.middleware"
import { roleMiddleware } from "@/middleware/role.middleware"
import { validateMiddleware } from "@/middleware/validate.middleware"
import { lessonsController } from "./lessons.controller"
import { createLessonSchema, updateLessonSchema, lessonQuerySchema } from "./lessons.schema"

const router = Router()

/**
 * @swagger
 * components:
 *   schemas:
 *     Lesson:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         subjectId:
 *           type: integer
 *         classId:
 *           type: integer
 *         teacherId:
 *           type: integer
 *         date:
 *           type: string
 *           format: date
 *         topic:
 *           type: string
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *     CreateLessonInput:
 *       type: object
 *       required:
 *         - subjectId
 *         - classId
 *         - date
 *         - topic
 *       properties:
 *         subjectId:
 *           type: integer
 *         classId:
 *           type: integer
 *         date:
 *           type: string
 *           format: date
 *         topic:
 *           type: string
 *     UpdateLessonInput:
 *       type: object
 *       properties:
 *         date:
 *           type: string
 *           format: date
 *         topic:
 *           type: string
 */

/**
 * @swagger
 * /api/lessons:
 *   get:
 *     tags: [Lessons]
 *     summary: Get all lessons
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: classId
 *         schema:
 *           type: integer
 *       - in: query
 *         name: subjectId
 *         schema:
 *           type: integer
 *       - in: query
 *         name: date
 *         schema:
 *           type: string
 *           format: date
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *           enum: [date, createdAt]
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *           default: desc
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *     responses:
 *       200:
 *         description: Paginated list of lessons
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Lesson'
 *                 meta:
 *                   type: object
 *                   properties:
 *                     page:
 *                       type: integer
 *                     limit:
 *                       type: integer
 *                     total:
 *                       type: integer
 *                     totalPages:
 *                       type: integer
 */
router.get("/", authMiddleware, validateMiddleware(lessonQuerySchema), lessonsController.getAll)

/**
 * @swagger
 * /api/lessons/{id}:
 *   get:
 *     tags: [Lessons]
 *     summary: Get a lesson by ID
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
 *         description: Lesson details with grades
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   $ref: '#/components/schemas/Lesson'
 *       404:
 *         description: Lesson not found
 */
router.get("/:id", authMiddleware, lessonsController.getById)

/**
 * @swagger
 * /api/lessons:
 *   post:
 *     tags: [Lessons]
 *     summary: Create a new lesson
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateLessonInput'
 *     responses:
 *       201:
 *         description: Lesson created
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   $ref: '#/components/schemas/Lesson'
 *       400:
 *         description: Subject does not belong to class
 *       403:
 *         description: Not a teacher
 *       409:
 *         description: Duplicate lesson
 */
router.post("/", authMiddleware, roleMiddleware(["TEACHER"]), validateMiddleware(createLessonSchema), lessonsController.create)

/**
 * @swagger
 * /api/lessons/{id}:
 *   put:
 *     tags: [Lessons]
 *     summary: Update a lesson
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
 *             $ref: '#/components/schemas/UpdateLessonInput'
 *     responses:
 *       200:
 *         description: Lesson updated
 *       404:
 *         description: Lesson not found
 */
router.put("/:id", authMiddleware, roleMiddleware(["TEACHER"]), validateMiddleware(updateLessonSchema), lessonsController.update)

/**
 * @swagger
 * /api/lessons/{id}:
 *   delete:
 *     tags: [Lessons]
 *     summary: Delete a lesson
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
 *         description: Lesson deleted
 *       404:
 *         description: Lesson not found
 */
router.delete("/:id", authMiddleware, roleMiddleware(["TEACHER", "ADMIN"]), lessonsController.remove)

export default router
