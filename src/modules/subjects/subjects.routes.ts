import { Router } from "express"
import { authMiddleware } from "@/middleware/auth.middleware"
import { roleMiddleware } from "@/middleware/role.middleware"
import { validateMiddleware } from "@/middleware/validate.middleware"
import { createSubjectSchema, updateSubjectSchema } from "./subjects.schema"
import * as subjectsController from "./subjects.controller"

const router = Router()

/**
 * @swagger
 * /api/subjects:
 *   get:
 *     summary: Get all subjects
 *     tags: [Subjects]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: classId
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
 *         description: List of subjects
 */
router.get("/", authMiddleware, subjectsController.getAll)

/**
 * @swagger
 * /api/subjects/{id}:
 *   get:
 *     summary: Get subject by ID
 *     tags: [Subjects]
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
 *         description: Subject details
 *       404:
 *         description: Subject not found
 */
router.get("/:id", authMiddleware, subjectsController.getById)

/**
 * @swagger
 * /api/subjects:
 *   post:
 *     summary: Create a new subject
 *     tags: [Subjects]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               classId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Subject created
 *       404:
 *         description: Class not found
 */
router.post(
  "/",
  authMiddleware,
  roleMiddleware(["TEACHER", "ADMIN"]),
  validateMiddleware(createSubjectSchema),
  subjectsController.create,
)

/**
 * @swagger
 * /api/subjects/{id}:
 *   put:
 *     summary: Update a subject
 *     tags: [Subjects]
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
 *               name:
 *                 type: string
 *               classId:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Subject updated
 *       404:
 *         description: Subject not found
 */
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware(["TEACHER", "ADMIN"]),
  validateMiddleware(updateSubjectSchema),
  subjectsController.update,
)

/**
 * @swagger
 * /api/subjects/{id}:
 *   delete:
 *     summary: Delete a subject
 *     tags: [Subjects]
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
 *         description: Subject deleted
 *       404:
 *         description: Subject not found
 */
router.delete("/:id", authMiddleware, roleMiddleware(["ADMIN"]), subjectsController.remove)

export default router
