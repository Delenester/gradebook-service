import { Router } from "express"
import { programController } from "@/modules/programs/programs.controller"
import { authMiddleware } from "@/middleware/auth.middleware"

const router = Router()

/**
 * @swagger
 * /api/programs:
 *   post:
 *     tags: [Programs]
 *     summary: Create a new subject program entry
 *     security:
 *       - cookieAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - subjectId
 *               - classId
 *               - weekNumber
 *               - type
 *               - title
 *             properties:
 *               subjectId:
 *                 type: integer
 *               classId:
 *                 type: integer
 *               weekNumber:
 *                 type: integer
 *               type:
 *                 type: string
 *                 enum: [LAB, THEORY, PRACTICE, TEST]
 *               title:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 200
 *               description:
 *                 type: string
 *                 maxLength: 2000
 *     responses:
 *       201:
 *         description: Program entry created
 *       400:
 *         description: Validation error
 */
router.post("/", authMiddleware, programController.create)

/**
 * @swagger
 * /api/programs:
 *   get:
 *     tags: [Programs]
 *     summary: List subject program entries
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: query
 *         name: subjectId
 *         schema:
 *           type: integer
 *       - in: query
 *         name: classId
 *         schema:
 *           type: integer
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [LAB, THEORY, PRACTICE, TEST]
 *       - in: query
 *         name: weekNumber
 *         schema:
 *           type: integer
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
 *         description: Paginated list of program entries
 */
router.get("/", authMiddleware, programController.list)

/**
 * @swagger
 * /api/programs/{id}:
 *   get:
 *     tags: [Programs]
 *     summary: Get a program entry by ID
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Program entry details
 *       404:
 *         description: Program entry not found
 */
router.get("/:id", authMiddleware, programController.findById)

/**
 * @swagger
 * /api/programs/{id}:
 *   put:
 *     tags: [Programs]
 *     summary: Update a program entry
 *     security:
 *       - cookieAuth: []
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
 *               weekNumber:
 *                 type: integer
 *               type:
 *                 type: string
 *                 enum: [LAB, THEORY, PRACTICE, TEST]
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Program entry updated
 *       404:
 *         description: Program entry not found
 */
router.put("/:id", authMiddleware, programController.update)

/**
 * @swagger
 * /api/programs/{id}:
 *   delete:
 *     tags: [Programs]
 *     summary: Delete a program entry
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Program entry deleted
 */
router.delete("/:id", authMiddleware, programController.delete)

export default router
